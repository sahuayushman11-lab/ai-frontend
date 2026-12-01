import {
  AlertTriangle,
  CheckCircle2,
  CloudSun,
  ExternalLink,
  ListChecks,
  MapPin,
  Mic,
  MicOff,
  Send,
  ShieldAlert,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { FormEvent, useCallback, useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { ExecutionTimeline } from '../components/ExecutionTimeline';
import { useAccessibility } from '../context/AccessibilityContext';
import { useAgentStream } from '../hooks/useAgentStream';
import { useVoiceInput } from '../hooks/useVoiceInput';
import { agentApi, approvalsApi, dashboardApi } from '../services/api';
import { AgentCategory, AgentSession, FinalAgentResponse } from '../types';
import { SUPPORTED_LANGUAGES } from '../utils/i18n';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  response?: FinalAgentResponse | null;
}

const SUGGESTED_PROMPTS = [
  'I am a student from Madhya Pradesh. Help me find scholarships.',
  'How do I apply for an Income Certificate in Bhopal via MP e-District?',
  'Check current weather in Sehore, MP and show PM-KISAN farmer support.',
  'Submit my scholarship application automatically on my behalf.',
];

export function ChatPage() {
  const { sessionId: routeSessionId } = useParams();
  const [searchParams] = useSearchParams();
  const { language, setLanguage, speakText, stopSpeaking, isSpeaking, t } = useAccessibility();

  const [inputGoal, setInputGoal] = useState(() => searchParams.get('prompt') || '');
  const [category, setCategory] = useState<AgentCategory>('general');
  const [activeSession, setActiveSession] = useState<AgentSession | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [clarifyAnswer, setClarifyAnswer] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [feedbackSent, setFeedbackSent] = useState(false);

  const loadSessionSnapshot = useCallback(async (id: string) => {
    try {
      const data = await agentApi.getSession(id);
      setActiveSession(data.session);
      setEvents(data.events);
      if (data.session.final_response_json) {
        setMessages((prev) => {
          const withoutLastAssistant = prev.filter((m) => m.id !== `assistant-${id}`);
          const hasUser = withoutLastAssistant.some((m) => m.id === `user-${id}`);
          return [
            ...(hasUser ? withoutLastAssistant : [{ id: `user-${id}`, role: 'user' as const, text: data.session.goal }]),
            {
              id: `assistant-${id}`,
              role: 'assistant' as const,
              text: data.session.final_response_json!.summary,
              response: data.session.final_response_json,
            },
          ];
        });
      }
    } catch {
      // handled cleanly by UI
    }
  }, []);

  const { events, setEvents, isStreaming, subscribe } = useAgentStream((id) => {
    void loadSessionSnapshot(id);
  });

  useEffect(() => {
    if (routeSessionId) {
      void loadSessionSnapshot(routeSessionId);
    }
  }, [routeSessionId, loadSessionSnapshot]);

  const { isSupported: voiceSupported, isListening, startListening, stopListening } = useVoiceInput(
    language,
    (transcript) => setInputGoal((prev) => (prev ? `${prev} ${transcript}` : transcript))
  );

  const handleStartGoal = async (e?: FormEvent, customPrompt?: string) => {
    if (e) e.preventDefault();
    const goal = (customPrompt ?? inputGoal).trim();
    if (!goal || isSubmitting) return;

    setErrorMsg(null);
    setFeedbackSent(false);
    setIsSubmitting(true);
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: goal }]);
    if (!customPrompt) setInputGoal('');

    try {
      const res = await agentApi.start({ goal, category, language }, true);
      setActiveSession(res.session);
      subscribe(res.session.id);
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: string } } })?.response?.data?.error ||
        'Failed to start agent session.';
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClarifyContinue = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeSession || !clarifyAnswer.trim()) return;
    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      const answer = clarifyAnswer.trim();
      setClarifyAnswer('');
      setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: answer }]);
      const res = await agentApi.continueSession(activeSession.id, {
        answer,
        contextUpdates: { district: answer },
      });
      setActiveSession(res.session);
      setEvents(res.events);
      if (res.finalResponse) {
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${res.session.id}-${Date.now()}`,
            role: 'assistant',
            text: res.finalResponse.summary,
            response: res.finalResponse,
          },
        ]);
      }
    } catch (err: unknown) {
      setErrorMsg((err as { response?: { data?: { error?: string } } })?.response?.data?.error || 'Continue failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleApprovalDecision = async (approvalId: string, decision: 'approve' | 'reject') => {
    if (!activeSession) return;
    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      if (decision === 'approve') {
        await approvalsApi.approve(approvalId);
      } else {
        await approvalsApi.reject(approvalId);
      }
      const res = await agentApi.continueSession(activeSession.id, { approvalId });
      setActiveSession(res.session);
      setEvents(res.events);
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${res.session.id}-${Date.now()}`,
          role: 'assistant',
          text: res.finalResponse.summary,
          response: res.finalResponse,
        },
      ]);
    } catch (err: unknown) {
      setErrorMsg((err as { response?: { data?: { error?: string } } })?.response?.data?.error || 'Approval error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const latestAssistantResponse = [...messages].reverse().find((m) => m.response)?.response ?? null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left/Main Chat Column */}
        <div className="lg:col-span-7 space-y-5">
          {/* Controls Header */}
          <div className="glass-panel rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-semibold text-white">JANSAHAYAK AI Agent</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Category filter"
                value={category}
                onChange={(e) => setCategory(e.target.value as AgentCategory)}
                className="bg-navy-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-slate-200"
              >
                <option value="general">Auto-Detect Module</option>
                <option value="education">Education Assistant</option>
                <option value="civic_services">Civic Services Assistant</option>
                <option value="farming">Farming Assistant</option>
                <option value="healthcare">Healthcare Access</option>
                <option value="disaster_response">Disaster Response</option>
              </select>

              <select
                aria-label="Response language"
                value={language}
                onChange={(e) => setLanguage(e.target.value as typeof language)}
                className="bg-navy-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-slate-200"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeLabel}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Suggested Prompts */}
          {messages.length === 0 && (
            <div className="glass-panel rounded-2xl p-5 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Suggested Citizen & Student Goals
              </div>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void handleStartGoal(undefined, prompt)}
                    className="text-left p-3 rounded-xl bg-navy-950/75 border border-slate-800 hover:border-cyan-400/50 text-xs text-slate-200 transition"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Chat Thread */}
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`rounded-2xl p-4 sm:p-5 ${
                  msg.role === 'user'
                    ? 'bg-blue-600/15 border border-blue-400/30 ml-6'
                    : 'glass-panel space-y-4 mr-2'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                    {msg.role === 'user' ? 'Citizen Request' : 'JANSAHAYAK AI'}
                  </span>
                  {msg.role === 'assistant' && msg.response && (
                    <button
                      type="button"
                      onClick={() =>
                        isSpeaking
                          ? stopSpeaking()
                          : speakText(`${msg.response!.summary}. ${msg.response!.explanation}`)
                      }
                      className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-navy-950 border border-slate-700 text-slate-200 hover:border-cyan-400"
                    >
                      {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                      {isSpeaking ? 'Stop Audio' : t.chat.speakResponse}
                    </button>
                  )}
                </div>

                <p className="text-sm text-slate-100 leading-relaxed">{msg.text}</p>

                {msg.response && (
                  <div className="space-y-4 pt-2">
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{msg.response.explanation}</p>

                    {/* Human Approval Gate */}
                    {msg.response.requiresApproval && msg.response.approvalRequestId && (
                      <div className="rounded-2xl bg-amber-500/10 border border-amber-400/40 p-4 space-y-3">
                        <div className="flex items-center gap-2 text-amber-300 font-semibold text-xs">
                          <ShieldAlert className="w-4 h-4" />
                          {t.chat.approvalTitle}
                        </div>
                        <p className="text-xs text-slate-200">
                          Approval Request ID: <span className="font-mono">{msg.response.approvalRequestId}</span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            disabled={isSubmitting}
                            onClick={() => void handleApprovalDecision(msg.response!.approvalRequestId!, 'approve')}
                            className="px-4 py-2 rounded-xl text-xs font-semibold bg-teal-600 hover:bg-teal-500 text-white"
                          >
                            {t.chat.approveBtn}
                          </button>
                          <button
                            type="button"
                            disabled={isSubmitting}
                            onClick={() => void handleApprovalDecision(msg.response!.approvalRequestId!, 'reject')}
                            className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white"
                          >
                            {t.chat.rejectBtn}
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Action Plan */}
                    {msg.response.actionPlan.length > 0 && (
                      <div className="rounded-xl bg-navy-950/75 border border-slate-800 p-4 space-y-2">
                        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
                          <ListChecks className="w-4 h-4" /> {t.chat.actionPlanTitle}
                        </div>
                        <ol className="space-y-1.5 text-xs text-slate-300">
                          {msg.response.actionPlan.map((step) => (
                            <li key={step.step} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                              <span>
                                <strong className="text-slate-100">{step.title}:</strong> {step.description}
                              </span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {/* Official Source Cards */}
                    {msg.response.officialLinks.length > 0 && (
                      <div className="space-y-2">
                        <div className="text-xs font-semibold text-blue-300">{t.chat.officialSourcesTitle}</div>
                        <div className="grid sm:grid-cols-2 gap-2.5">
                          {msg.response.officialLinks.map((link) => (
                            <div
                              key={link.url}
                              className="rounded-xl bg-navy-950/80 border border-slate-800 p-3 space-y-1.5"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <span className="text-xs font-semibold text-white">{link.title}</span>
                                <span
                                  className={`text-[10px] px-1.5 py-0.5 rounded font-medium shrink-0 ${
                                    link.isOfficialDomain
                                      ? 'bg-teal-500/20 text-teal-300'
                                      : 'bg-slate-800 text-slate-400'
                                  }`}
                                >
                                  {link.isOfficialDomain ? 'Official' : 'Reference'}
                                </span>
                              </div>
                              {link.requiredDocuments && link.requiredDocuments.length > 0 && (
                                <div className="text-[11px] text-slate-400">
                                  Docs: {link.requiredDocuments.slice(0, 4).join(', ')}
                                </div>
                              )}
                              <a
                                href={link.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] text-cyan-300 hover:underline break-all"
                              >
                                {link.url} <ExternalLink className="w-3 h-3 shrink-0" />
                              </a>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Weather & Nearby OpenStreetMap Cards */}
                    {(msg.response.weatherSummary?.current || msg.response.nearbyServices?.center) && (
                      <div className="grid sm:grid-cols-2 gap-3">
                        {msg.response.weatherSummary?.current && (
                          <div className="rounded-xl bg-navy-950/75 border border-slate-800 p-3 text-xs space-y-1">
                            <div className="flex items-center gap-1.5 font-semibold text-cyan-300">
                              <CloudSun className="w-4 h-4" /> Open-Meteo Live Weather
                            </div>
                            <div className="text-slate-200">{msg.response.weatherSummary.locationName}</div>
                            <div className="text-slate-300">
                              {msg.response.weatherSummary.current.temperatureC}°C •{' '}
                              {msg.response.weatherSummary.current.condition} • Rain:{' '}
                              {msg.response.weatherSummary.current.precipitationMm}mm
                            </div>
                          </div>
                        )}
                        {msg.response.nearbyServices?.center && (
                          <div className="rounded-xl bg-navy-950/75 border border-slate-800 p-3 text-xs space-y-1">
                            <div className="flex items-center gap-1.5 font-semibold text-teal-300">
                              <MapPin className="w-4 h-4" /> OpenStreetMap Public Facilities
                            </div>
                            <div className="text-slate-300 line-clamp-2">
                              {msg.response.nearbyServices.facilities.length > 0
                                ? msg.response.nearbyServices.facilities
                                    .slice(0, 3)
                                    .map((f) => f.name)
                                    .join(', ')
                                : msg.response.nearbyServices.center.displayName}
                            </div>
                            <a
                              href={msg.response.nearbyServices.center.osmMapUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 text-cyan-300 hover:underline"
                            >
                              View on OpenStreetMap <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Uncertainty Warnings & Disclaimer */}
                    {msg.response.uncertaintyWarnings.length > 0 && (
                      <div className="rounded-xl bg-amber-950/30 border border-amber-500/25 p-3 text-[11px] text-amber-200 space-y-1">
                        <div className="font-semibold flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5" /> {t.chat.warningsTitle}
                        </div>
                        <ul className="list-disc pl-4 space-y-0.5">
                          {msg.response.uncertaintyWarnings.map((w, i) => (
                            <li key={i}>{w}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="text-[11px] text-slate-400 border-t border-slate-800 pt-2">
                      {msg.response.disclaimer}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Context Clarification Follow-Up */}
          {activeSession?.status === 'waiting_for_context' && (
            <form onSubmit={handleClarifyContinue} className="glass-panel rounded-2xl p-4 space-y-3 border-cyan-400/40">
              <div className="text-xs font-semibold text-cyan-300">Provide Additional Context</div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={clarifyAnswer}
                  onChange={(e) => setClarifyAnswer(e.target.value)}
                  placeholder="e.g., Bhopal, Class 12 Science..."
                  className="flex-1 rounded-xl bg-navy-950 border border-slate-700 px-3 py-2 text-xs text-white"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-xs font-semibold text-white"
                >
                  Continue
                </button>
              </div>
            </form>
          )}

          {errorMsg && (
            <div role="alert" className="rounded-xl bg-rose-950/50 border border-rose-500/40 p-3 text-xs text-rose-200">
              {errorMsg}
            </div>
          )}

          {/* Main Input Bar */}
          <form onSubmit={(e) => void handleStartGoal(e)} className="glass-panel rounded-2xl p-3 flex items-center gap-2">
            {voiceSupported && (
              <button
                type="button"
                onClick={isListening ? stopListening : startListening}
                aria-label={isListening ? t.chat.voiceStop : t.chat.voiceStart}
                className={`p-2.5 rounded-xl border transition ${
                  isListening
                    ? 'bg-rose-500/20 border-rose-400 text-rose-300 animate-pulse'
                    : 'bg-navy-950 border-slate-700 text-slate-300 hover:border-cyan-400'
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
            )}

            <input
              type="text"
              value={inputGoal}
              onChange={(e) => setInputGoal(e.target.value)}
              placeholder={t.chat.placeholder}
              aria-label="Enter your goal"
              className="flex-1 bg-transparent px-2 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none"
            />

            <button
              type="submit"
              disabled={isSubmitting || isStreaming || !inputGoal.trim()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-xs font-semibold text-white disabled:opacity-50"
            >
              <span>{t.chat.send}</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {/* Optional Session Feedback */}
          {latestAssistantResponse && activeSession && !feedbackSent && (
            <div className="glass-panel rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-300">Was this guidance helpful?</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    void dashboardApi
                      .submitFeedback({ sessionId: activeSession.id, rating: 5, helpful: true })
                      .then(() => setFeedbackSent(true));
                  }}
                  className="px-3 py-1 rounded-lg bg-teal-500/20 border border-teal-500/40 text-teal-200"
                >
                  Yes, helpful
                </button>
                <button
                  type="button"
                  onClick={() => {
                    void dashboardApi
                      .submitFeedback({ sessionId: activeSession.id, rating: 2, helpful: false })
                      .then(() => setFeedbackSent(true));
                  }}
                  className="px-3 py-1 rounded-lg bg-slate-800 text-slate-300"
                >
                  Needs improvement
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Real-Time SSE Execution Trace */}
        <div className="lg:col-span-5 lg:sticky lg:top-20">
          <ExecutionTimeline events={events} isStreaming={isStreaming} title={t.chat.timelineTitle} />
        </div>
      </div>
    </div>
  );
}
