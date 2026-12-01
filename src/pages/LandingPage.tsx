import { motion } from 'framer-motion';
import {
  Accessibility,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Cpu,
  Globe,
  HeartPulse,
  Lock,
  ShieldCheck,
  Sprout,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatedLogo } from '../components/AnimatedLogo';
import { useAccessibility } from '../context/AccessibilityContext';
import { useAuth } from '../context/AuthContext';

export function LandingPage() {
  const { t } = useAccessibility();
  const { user } = useAuth();

  const modules = [
    {
      title: t.modules.educationTitle,
      desc: t.modules.educationDesc,
      icon: BookOpen,
      badge: t.modules.mvpReady,
      full: true,
      accent: 'from-blue-500/20 to-cyan-500/10 border-blue-400/35',
      prompt: 'I am a student from Madhya Pradesh. Help me find scholarships and required documents.',
    },
    {
      title: t.modules.civicTitle,
      desc: t.modules.civicDesc,
      icon: Building2,
      badge: t.modules.mvpReady,
      full: true,
      accent: 'from-cyan-500/20 to-teal-500/10 border-cyan-400/35',
      prompt: 'How do I apply for an Income and Domicile Certificate in Bhopal via MP e-District?',
    },
    {
      title: t.modules.farmingTitle,
      desc: t.modules.farmingDesc,
      icon: Sprout,
      badge: t.modules.extensible,
      full: false,
      accent: 'from-emerald-500/15 to-teal-500/5 border-slate-700/80',
      prompt: 'Check weather in Sehore, Madhya Pradesh and show PM-KISAN support resources.',
    },
    {
      title: t.modules.healthTitle,
      desc: t.modules.healthDesc,
      icon: HeartPulse,
      badge: t.modules.extensible,
      full: false,
      accent: 'from-rose-500/15 to-blue-500/5 border-slate-700/80',
      prompt: 'Find Ayushman Bharat portal details and nearby public hospitals in Indore.',
    },
    {
      title: t.modules.accessTitle,
      desc: t.modules.accessDesc,
      icon: Accessibility,
      badge: t.modules.extensible,
      full: false,
      accent: 'from-indigo-500/15 to-cyan-500/5 border-slate-700/80',
      prompt: 'Explain myScheme and Samagra ID in simple Hindi or Hinglish.',
    },
    {
      title: t.modules.disasterTitle,
      desc: t.modules.disasterDesc,
      icon: AlertTriangle,
      badge: t.modules.extensible,
      full: false,
      accent: 'from-amber-500/15 to-orange-500/5 border-slate-700/80',
      prompt: 'Check weather conditions in Jabalpur and show official NDMA Sachet alert portals.',
    },
  ];

  const workflowSteps = [
    { step: '01', title: 'Understand Goal', desc: 'Extracts intent, language (EN/HI/Hinglish), MP district, and risk level.' },
    { step: '02', title: 'Plan & Select Tools', desc: 'LangGraph builds a transparent plan and picks verified tools.' },
    { step: '03', title: 'Execute Real Tools', desc: 'Queries official portals, Supabase catalog, Open-Meteo, and OpenStreetMap.' },
    { step: '04', title: 'Validate & Gate Risk', desc: 'Checks source domains, surfaces uncertainties, and pauses high-risk actions for approval.' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-16 space-y-20">
      {/* HERO */}
      <section className="relative pt-4 sm:pt-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs font-medium">
              <AnimatedLogo size={22} />
              <span>JANSAHAYAK AI • {t.hero.badge}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-white">
              {t.hero.heading.split('Help Accessible')[0]}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-teal-300 bg-clip-text text-transparent">
                Help Accessible.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">{t.hero.subtitle}</p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to={user ? '/chat' : '/auth'}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 hover:brightness-110 text-white shadow-glow transition"
              >
                <span>{t.hero.startJourney}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/resources"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm glass-panel hover:border-cyan-400/50 text-slate-100 transition"
              >
                <span>{t.hero.exploreServices}</span>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 max-w-xl text-xs">
              <div className="glass-panel rounded-xl p-3">
                <div className="text-cyan-300 font-semibold">9-Node LangGraph</div>
                <div className="text-slate-400 mt-0.5">Live SSE Trace</div>
              </div>
              <div className="glass-panel rounded-xl p-3">
                <div className="text-teal-300 font-semibold">4 Real Tools</div>
                <div className="text-slate-400 mt-0.5">Search, DB, Weather, OSM</div>
              </div>
              <div className="glass-panel rounded-xl p-3">
                <div className="text-blue-300 font-semibold">EN • HI • Hinglish</div>
                <div className="text-slate-400 mt-0.5">Voice + A11y Ready</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <div className="glass-panel rounded-3xl p-6 shadow-glow space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    Agentic Execution Preview
                  </span>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-300 border border-teal-500/30">
                  Verified Flow
                </span>
              </div>

              <div className="rounded-xl bg-navy-950/80 border border-slate-800 p-3 text-xs text-slate-200">
                <span className="text-cyan-400 font-semibold">Citizen Goal:</span> &ldquo;I am a Class 12 student in
                Bhopal, MP. Which scholarships can I apply for?&rdquo;
              </div>

              <div className="space-y-2 text-xs">
                {[
                  { name: 'GOAL UNDERSTANDING', status: 'Completed', color: 'text-teal-300' },
                  { name: 'CREATING ACTION PLAN', status: 'Completed', color: 'text-teal-300' },
                  { name: 'OFFICIAL SEARCH + SUPABASE DB', status: 'Completed', color: 'text-teal-300' },
                  { name: 'VERIFYING .GOV.IN / .NIC.IN LINKS', status: 'Completed', color: 'text-teal-300' },
                  { name: 'HUMAN APPROVAL GATE', status: 'Low Risk — Safe', color: 'text-cyan-300' },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between rounded-xl bg-navy-950/60 border border-slate-800/80 px-3 py-2"
                  >
                    <span className="text-slate-300 font-mono text-[11px]">{item.name}</span>
                    <span className={`${item.color} font-medium`}>{item.status}</span>
                  </div>
                ))}
              </div>

              <div className="text-[11px] text-slate-400 flex items-center gap-2 pt-1">
                <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
                <span>Every session streams real backend SSE events and cites official sources honestly.</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SIX MODULES */}
      <section className="space-y-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">{t.modules.title}</h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2">{t.modules.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.title}
                className={`glass-panel glass-panel-hover rounded-2xl p-6 bg-gradient-to-br ${mod.accent} flex flex-col justify-between gap-5`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-navy-950/80 border border-slate-700/70 text-cyan-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[11px] px-2.5 py-0.5 rounded-full font-medium border ${
                        mod.full
                          ? 'bg-cyan-500/15 text-cyan-300 border-cyan-400/35'
                          : 'bg-slate-800/80 text-slate-300 border-slate-700'
                      }`}
                    >
                      {mod.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{mod.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{mod.desc}</p>
                </div>

                <Link
                  to={user ? `/chat?prompt=${encodeURIComponent(mod.prompt)}` : '/auth'}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                >
                  <span>Try with Agent</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="space-y-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">How the Agent Works</h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2">
            Built on a stateful 9-node LangGraph pipeline with real backend tool calls and live Server-Sent Events.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {workflowSteps.map((s) => (
            <div key={s.step} className="glass-panel rounded-2xl p-5 space-y-2">
              <div className="text-xs font-mono text-cyan-400 font-bold">STEP {s.step}</div>
              <h3 className="text-base font-semibold text-white">{s.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* REAL-WORLD IMPACT & TRUST */}
      <section className="grid lg:grid-cols-2 gap-6">
        <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-teal-300 text-xs font-semibold uppercase tracking-wider">
            <Globe className="w-4 h-4" /> Real-World Impact (Madhya Pradesh Pilot Focus)
          </div>
          <h3 className="font-display text-2xl font-bold text-white">Bridging the Rural Information Divide</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Designed for first-generation students, rural households, and citizens with limited digital literacy in
            Madhya Pradesh. Our dashboard separates live measured telemetry from pilot targets — never fabricating
            impact numbers.
          </p>
          <div className="grid grid-cols-3 gap-3 pt-2 text-center">
            <div className="rounded-xl bg-navy-950/70 border border-slate-800 p-3">
              <div className="text-lg font-bold text-cyan-300">55</div>
              <div className="text-[11px] text-slate-400">MP Districts Target</div>
            </div>
            <div className="rounded-xl bg-navy-950/70 border border-slate-800 p-3">
              <div className="text-lg font-bold text-teal-300">12+</div>
              <div className="text-[11px] text-slate-400">Seeded Official Portals</div>
            </div>
            <div className="rounded-xl bg-navy-950/70 border border-slate-800 p-3">
              <div className="text-lg font-bold text-blue-300">3</div>
              <div className="text-[11px] text-slate-400">Languages at Launch</div>
            </div>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-blue-300 text-xs font-semibold uppercase tracking-wider">
            <Lock className="w-4 h-4" /> Trust, Security & Human Safety Gates
          </div>
          <h3 className="font-display text-2xl font-bold text-white">Honest AI With Guardrails</h3>
          <ul className="space-y-2.5 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <span>Official government links (.gov.in / .nic.in) are never translated or altered.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <span>High-risk requests pause for backend-verified human approval before proceeding.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Wrench className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
              <span>Gemini API keys and Supabase service keys remain strictly server-side.</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
