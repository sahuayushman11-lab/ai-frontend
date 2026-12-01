import { useQuery } from '@tanstack/react-query';
import {
  Accessibility,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Bookmark,
  BookOpen,
  Building2,
  Clock,
  ExternalLink,
  HeartPulse,
  Search,
  ShieldAlert,
  Sprout,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AccessibilityBar } from '../components/AccessibilityBar';
import { useAccessibility } from '../context/AccessibilityContext';
import { useAuth } from '../context/AuthContext';
import { dashboardApi } from '../services/api';

export function DashboardPage() {
  const { user } = useAuth();
  const { t } = useAccessibility();
  const [quickPrompt, setQuickPrompt] = useState('');
  const navigate = useNavigate();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['dashboard-summary'],
    queryFn: dashboardApi.summary,
  });

  const handleLaunch = (e: FormEvent) => {
    e.preventDefault();
    const q = quickPrompt.trim();
    if (!q) return;
    navigate(`/chat?prompt=${encodeURIComponent(q)}`);
  };

  const modules = [
    {
      title: t.modules.educationTitle,
      desc: t.modules.educationDesc,
      icon: BookOpen,
      badge: t.modules.mvpReady,
      prompt: 'I am a college student in Bhopal, Madhya Pradesh looking for Post-Matric or MMVY scholarships.',
      highlight: true,
    },
    {
      title: t.modules.civicTitle,
      desc: t.modules.civicDesc,
      icon: Building2,
      badge: t.modules.mvpReady,
      prompt: 'Explain how to get a Domicile and Income Certificate through MP e-District in Indore.',
      highlight: true,
    },
    {
      title: t.modules.farmingTitle,
      desc: t.modules.farmingDesc,
      icon: Sprout,
      badge: t.modules.extensible,
      prompt: 'Show weather forecast for Sehore, MP and PM-KISAN agricultural support portal.',
      highlight: false,
    },
    {
      title: t.modules.healthTitle,
      desc: t.modules.healthDesc,
      icon: HeartPulse,
      badge: t.modules.extensible,
      prompt: 'Show Ayushman Bharat eligibility portal and nearby public hospitals in Jabalpur.',
      highlight: false,
    },
    {
      title: t.modules.accessTitle,
      desc: t.modules.accessDesc,
      icon: Accessibility,
      badge: t.modules.extensible,
      prompt: 'Explain Samagra ID and UMANG portal in very simple language.',
      highlight: false,
    },
    {
      title: t.modules.disasterTitle,
      desc: t.modules.disasterDesc,
      icon: AlertTriangle,
      badge: t.modules.extensible,
      prompt: 'Check weather conditions in Bhopal and provide NDMA Sachet emergency portal links.',
      highlight: false,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {isError && (
        <div role="alert" className="rounded-xl border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-sm text-rose-200">
          The dashboard could not load its data. Check that the backend is running and that VITE_API_URL points to it.
        </div>
      )}
      {/* Welcome + Search */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5 shadow-glow">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase tracking-widest text-cyan-300 font-semibold">
              JANSAHAYAK AI Workspace
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
              {t.dashboard.welcome}, {user?.fullName || 'Citizen'}
            </h1>
          </div>

          {data && data.pendingApprovalsCount > 0 && (
            <Link
              to="/approvals"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-semibold"
            >
              <ShieldAlert className="w-4 h-4" />
              {data.pendingApprovalsCount} Pending Approval(s)
            </Link>
          )}
        </div>

        <form onSubmit={handleLaunch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={quickPrompt}
              onChange={(e) => setQuickPrompt(e.target.value)}
              placeholder={t.dashboard.searchPlaceholder}
              aria-label="Ask JANSAHAYAK AI Agent"
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-navy-950 border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3.5 rounded-2xl font-semibold text-sm bg-gradient-to-r from-blue-600 to-cyan-500 hover:brightness-110 text-white shadow-glow-blue shrink-0"
          >
            {t.dashboard.launchAgent}
          </button>
        </form>
      </section>

      {/* Accessibility & Language */}
      <AccessibilityBar />

      {/* Modules Grid */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-white">Assistance Modules</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.title}
                className={`glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between gap-4 ${
                  mod.highlight ? 'border-cyan-400/35' : ''
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Icon className="w-5 h-5 text-cyan-300" />
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                        mod.highlight ? 'bg-cyan-500/20 text-cyan-200' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {mod.badge}
                    </span>
                  </div>
                  <h3 className="font-semibold text-white">{mod.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{mod.desc}</p>
                </div>
                <Link
                  to={`/chat?prompt=${encodeURIComponent(mod.prompt)}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                >
                  Open Assistant <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Sessions & Saved Resources */}
      <div className="grid lg:grid-cols-2 gap-6">
        <section className="glass-panel rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-cyan-400" /> {t.dashboard.recentSessions}
            </h2>
            <Link to="/chat" className="text-xs text-cyan-300 hover:underline">
              New Session
            </Link>
          </div>

          {isLoading ? (
            <div className="text-xs text-slate-400 py-4">Loading sessions...</div>
          ) : !data?.recentSessions.length ? (
            <div className="text-xs text-slate-400 py-6 text-center border border-dashed border-slate-800 rounded-xl">
              No sessions yet. Start an AI Agent session above.
            </div>
          ) : (
            <ul className="space-y-2.5">
              {data.recentSessions.map((sess) => (
                <li key={sess.id}>
                  <Link
                    to={`/chat/${sess.id}`}
                    className="block rounded-xl bg-navy-950/70 border border-slate-800 hover:border-cyan-400/40 p-3 transition"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-slate-100 line-clamp-1">{sess.goal}</span>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-cyan-300 shrink-0">
                        {sess.status}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">
                      {sess.category} • {sess.language.toUpperCase()} • {new Date(sess.created_at).toLocaleString()}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="glass-panel rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-white flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-teal-400" /> {t.dashboard.savedResources}
            </h2>
            <Link to="/resources" className="text-xs text-cyan-300 hover:underline">
              Browse Catalog
            </Link>
          </div>

          {!data?.savedResources.length ? (
            <div className="text-xs text-slate-400 py-6 text-center border border-dashed border-slate-800 rounded-xl">
              No saved resources yet. Bookmark portals from the Resources explorer.
            </div>
          ) : (
            <ul className="space-y-2.5">
              {data.savedResources.map((res) => (
                <li
                  key={res.id}
                  className="rounded-xl bg-navy-950/70 border border-slate-800 p-3 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-xs font-semibold text-white">{res.title}</div>
                    <div className="text-[11px] text-slate-400">{res.state}</div>
                  </div>
                  <a
                    href={res.official_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-cyan-300 inline-flex items-center gap-1 shrink-0 hover:underline"
                  >
                    Visit <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Real-world Impact Metrics */}
      {data?.impact && (
        <section className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-cyan-400" /> {t.dashboard.impactTitle}
            </h2>
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300">
              Store: {data.impact.storageMode}
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-navy-950/75 border border-cyan-500/25 p-4 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                {t.dashboard.measuredLabel}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-2.5 rounded-xl bg-navy-900/90 border border-slate-800">
                  <div className="text-lg font-bold text-white">{data.impact.measured.usersAssisted}</div>
                  <div className="text-slate-400">Users Assisted</div>
                </div>
                <div className="p-2.5 rounded-xl bg-navy-900/90 border border-slate-800">
                  <div className="text-lg font-bold text-white">{data.impact.measured.successfulSessions}</div>
                  <div className="text-slate-400">Successful Sessions</div>
                </div>
                <div className="p-2.5 rounded-xl bg-navy-900/90 border border-slate-800">
                  <div className="text-lg font-bold text-white">{data.impact.measured.officialServiceReferrals}</div>
                  <div className="text-slate-400">Official Referrals</div>
                </div>
                <div className="p-2.5 rounded-xl bg-navy-900/90 border border-slate-800">
                  <div className="text-lg font-bold text-white">
                    {data.impact.measured.verifiedResourcesCatalogCount}
                  </div>
                  <div className="text-slate-400">Catalog Portals</div>
                </div>
                <div className="p-2.5 rounded-xl bg-navy-900/90 border border-slate-800">
                  <div className="text-lg font-bold text-white">
                    {data.impact.measured.averageSessionDurationMs !== null
                      ? `${data.impact.measured.averageSessionDurationMs} ms`
                      : 'N/A'}
                  </div>
                  <div className="text-slate-400">Avg. Lookup Time</div>
                </div>
                <div className="p-2.5 rounded-xl bg-navy-900/90 border border-slate-800">
                  <div className="text-lg font-bold text-white">
                    EN:{data.impact.measured.languageBreakdown.en} HI:{data.impact.measured.languageBreakdown.hi} HG:
                    {data.impact.measured.languageBreakdown.hinglish}
                  </div>
                  <div className="text-slate-400">Language Usage</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-navy-950/75 border border-slate-800 p-4 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                {t.dashboard.pilotLabel}
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs">
                <div className="p-2.5 rounded-xl bg-navy-900/60 border border-slate-800">
                  <div className="text-lg font-bold text-slate-200">{data.impact.pilotTargets.targetUsersAssisted}</div>
                  <div className="text-slate-400">Pilot User Goal</div>
                </div>
                <div className="p-2.5 rounded-xl bg-navy-900/60 border border-slate-800">
                  <div className="text-lg font-bold text-slate-200">{data.impact.pilotTargets.targetDistrictsInMP}</div>
                  <div className="text-slate-400">MP Districts</div>
                </div>
                <div className="p-2.5 rounded-xl bg-navy-900/60 border border-slate-800">
                  <div className="text-lg font-bold text-slate-200">
                    {data.impact.pilotTargets.targetCompletionRatePercent}%
                  </div>
                  <div className="text-slate-400">Target Completion</div>
                </div>
              </div>
              <p className="text-[11px] text-slate-400">{data.impact.pilotTargets.note}</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
