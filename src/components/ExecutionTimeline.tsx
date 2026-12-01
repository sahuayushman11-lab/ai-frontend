import { motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Cpu,
  Loader2,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { AgentEvent, EventStatus } from '../types';

function StatusBadge({ status }: { status: EventStatus }) {
  switch (status) {
    case 'completed':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-teal-500/15 text-teal-300 border border-teal-500/30">
          <CheckCircle2 className="w-3 h-3" /> Completed
        </span>
      );
    case 'running':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-blue-500/20 text-blue-300 border border-blue-400/40">
          <Loader2 className="w-3 h-3 animate-spin" /> Running
        </span>
      );
    case 'failed':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-rose-500/20 text-rose-300 border border-rose-500/40">
          <AlertTriangle className="w-3 h-3" /> Failed
        </span>
      );
    case 'waiting_for_approval':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/20 text-amber-300 border border-amber-400/40">
          <ShieldAlert className="w-3 h-3" /> Waiting for approval
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-slate-700/40 text-slate-300 border border-slate-600">
          <Clock className="w-3 h-3" /> Pending
        </span>
      );
  }
}

export function ExecutionTimeline({
  events,
  isStreaming,
  title,
}: {
  events: AgentEvent[];
  isStreaming: boolean;
  title: string;
}) {
  return (
    <div className="glass-panel rounded-2xl p-4 sm:p-5" aria-live="polite">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-cyan-400" />
          <h3 className="text-sm font-semibold text-slate-100 tracking-wide">{title}</h3>
        </div>
        {isStreaming && (
          <span className="inline-flex items-center gap-1.5 text-xs text-cyan-300">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Live SSE
          </span>
        )}
      </div>

      {events.length === 0 ? (
        <div className="text-xs text-slate-400 py-6 text-center border border-dashed border-slate-800 rounded-xl">
          Submit a goal to observe real-time LangGraph planning, tool execution, and source verification.
        </div>
      ) : (
        <ol className="space-y-3 max-h-[520px] overflow-y-auto pr-1">
          {events.map((ev, idx) => (
            <motion.li
              key={ev.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: Math.min(idx * 0.02, 0.2) }}
              className="rounded-xl bg-navy-950/75 border border-slate-800/90 p-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300">
                    #{ev.step_number}
                  </span>
                  <span className="text-xs font-semibold text-slate-100">{ev.task_name}</span>
                </div>
                <StatusBadge status={ev.status} />
              </div>

              {ev.tool_name && (
                <div className="inline-flex items-center gap-1 text-[11px] text-blue-300 mb-1">
                  <Wrench className="w-3 h-3" />
                  <span>Tool: {ev.tool_name}</span>
                </div>
              )}

              <p className="text-xs text-slate-300 leading-relaxed">{ev.observation}</p>

              {ev.error_details && (
                <p className="text-[11px] text-rose-300 mt-1.5 bg-rose-950/40 border border-rose-500/20 rounded-lg px-2 py-1">
                  Error: {ev.error_details}
                </p>
              )}

              <div className="text-[10px] text-slate-500 mt-1.5 font-mono">
                {new Date(ev.created_at).toLocaleTimeString()}
              </div>
            </motion.li>
          ))}
        </ol>
      )}
    </div>
  );
}
