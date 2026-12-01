import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CheckCircle2, ShieldAlert, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { agentApi, approvalsApi } from '../services/api';

export function ApprovalsPage() {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['approvals'],
    queryFn: approvalsApi.list,
  });

  const decisionMutation = useMutation({
    mutationFn: async ({
      id,
      sessionId,
      decision,
    }: {
      id: string;
      sessionId: string;
      decision: 'approve' | 'reject';
    }) => {
      if (decision === 'approve') {
        await approvalsApi.approve(id);
      } else {
        await approvalsApi.reject(id);
      }
      await agentApi.continueSession(sessionId, { approvalId: id });
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['approvals'] });
      void queryClient.invalidateQueries({ queryKey: ['dashboard-summary'] });
    },
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="glass-panel rounded-3xl p-6 space-y-2">
        <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold uppercase tracking-wider">
          <ShieldAlert className="w-4 h-4" /> Human-In-The-Loop Governance
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">Action Approval Requests</h1>
        <p className="text-xs sm:text-sm text-slate-400">
          High-risk requests (application handoffs, external messages, or sharing citizen details) pause until you
          explicitly approve or reject them on the backend.
        </p>
      </div>

      {isLoading ? (
        <div className="text-sm text-slate-400 text-center py-8">Loading approval requests...</div>
      ) : !data?.approvals.length ? (
        <div className="glass-panel rounded-2xl p-8 text-center text-sm text-slate-400">
          No approval requests recorded yet.
        </div>
      ) : (
        <div className="space-y-4">
          {data.approvals.map((item) => (
            <div key={item.id} className="glass-panel rounded-2xl p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`text-[11px] font-semibold uppercase px-2.5 py-0.5 rounded-full border ${
                    item.risk_level === 'high'
                      ? 'bg-rose-500/15 border-rose-400/40 text-rose-300'
                      : 'bg-amber-500/15 border-amber-400/40 text-amber-300'
                  }`}
                >
                  Risk: {item.risk_level}
                </span>

                <span className="text-xs font-mono text-slate-400">Status: {item.approval_status}</span>
              </div>

              <p className="text-sm text-slate-100">{item.action_description}</p>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                <Link to={`/chat/${item.session_id}`} className="text-xs text-cyan-300 hover:underline">
                  View Agent Session
                </Link>

                {item.approval_status === 'pending' && (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={decisionMutation.isPending}
                      onClick={() =>
                        decisionMutation.mutate({
                          id: item.id,
                          sessionId: item.session_id,
                          decision: 'approve',
                        })
                      }
                      className="inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-semibold bg-teal-600 hover:bg-teal-500 text-white"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                    </button>
                    <button
                      type="button"
                      disabled={decisionMutation.isPending}
                      onClick={() =>
                        decisionMutation.mutate({
                          id: item.id,
                          sessionId: item.session_id,
                          decision: 'reject',
                        })
                      }
                      className="inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
