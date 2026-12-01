import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { BookmarkCheck, ExternalLink, FileText, Search } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { resourcesApi } from '../services/api';

export function ResourcesPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [category, setCategory] = useState('all');
  const [keyword, setKeyword] = useState('');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['resources', category, keyword],
    queryFn: () =>
      resourcesApi.list({
        category: category === 'all' ? undefined : category,
        q: keyword.trim() || undefined,
      }),
  });

  const saveMutation = useMutation({
    mutationFn: (resourceId: string) => resourcesApi.save(resourceId),
    onSuccess: (res) => {
      setSavedNotice(`Saved "${res.resource.title}" to your dashboard.`);
      void queryClient.invalidateQueries({ queryKey: ['dashboard-summary'] });
    },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="glass-panel rounded-3xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Verified Community & Government Resources
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Curated Madhya Pradesh and National portals. Clearly labeled sample records include required document
              checklists.
            </p>
          </div>
          {data?.sourceStore && (
            <span className="text-[11px] px-2.5 py-1 rounded-full bg-slate-800 text-slate-300">
              Source: {data.sourceStore}
            </span>
          )}
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search scholarships, Samagra, e-District, Ayushman..."
              aria-label="Search verified resources"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-950 border border-slate-700 text-sm text-white"
            />
          </div>

          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl bg-navy-950 border border-slate-700 px-3 py-2.5 text-sm text-slate-200"
          >
            <option value="all">All Categories</option>
            <option value="education">Education & Scholarships</option>
            <option value="civic_services">Civic Services</option>
            <option value="farming">Farming & Agriculture</option>
            <option value="healthcare">Healthcare Access</option>
            <option value="disaster_response">Disaster Response</option>
          </select>
        </div>
      </div>

      {savedNotice && (
        <div className="rounded-xl bg-teal-500/15 border border-teal-400/40 px-4 py-2.5 text-xs text-teal-200">
          {savedNotice}
        </div>
      )}

      {isLoading ? (
        <div className="text-sm text-slate-400 py-8 text-center">Loading official resource catalog...</div>
      ) : !data?.resources.length ? (
        <div className="glass-panel rounded-2xl p-8 text-center text-sm text-slate-400">
          No matching resources found for your current filter.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {data.resources.map((res) => (
            <div key={res.id} className="glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                    {res.category.replace('_', ' ')}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {res.state} • {res.district}
                  </span>
                </div>

                <h2 className="text-base font-semibold text-white">{res.title}</h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{res.description}</p>

                <div className="text-xs text-slate-400">
                  <strong className="text-slate-200">Eligibility:</strong> {res.eligibility_summary}
                </div>

                {res.required_documents.length > 0 && (
                  <div className="rounded-xl bg-navy-950/70 border border-slate-800 p-3 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-300">
                      <FileText className="w-3.5 h-3.5" /> Required Document Checklist
                    </div>
                    <div className="text-[11px] text-slate-300">{res.required_documents.join(' • ')}</div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                <a
                  href={res.official_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:underline"
                >
                  Open Official Portal <ExternalLink className="w-3.5 h-3.5" />
                </a>

                {user && (
                  <button
                    type="button"
                    onClick={() => saveMutation.mutate(res.id)}
                    disabled={saveMutation.isPending}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-100"
                  >
                    <BookmarkCheck className="w-3.5 h-3.5 text-teal-400" />
                    Save Resource
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
