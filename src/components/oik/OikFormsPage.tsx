import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, RefreshCw, Search, Trash2 } from 'lucide-react';
import type { QuoteStatus, QuoteSubmission } from '../../../shared/oikTypes';

interface OikFormsPageProps {
  onBackHome: () => void;
  onCountChange: (count: number) => void;
  onNotify: (message: string, type?: 'success' | 'error') => void;
}

const STATUS_TABS: Array<{ id: 'all' | QuoteStatus; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'new', label: 'New' },
  { id: 'reviewed', label: 'Reviewed' },
  { id: 'quoted', label: 'Quoted' },
  { id: 'archived', label: 'Archived' },
];

const STATUS_TEXT: Record<QuoteStatus, string> = {
  new: 'New',
  reviewed: 'Reviewed',
  quoted: 'Quoted',
  archived: 'Archived',
};

const STATUS_COLOR: Record<QuoteStatus, string> = {
  new: 'text-amber-700',
  reviewed: 'text-sky-700',
  quoted: 'text-emerald-700',
  archived: 'text-slate-500',
};

export function OikFormsPage({ onBackHome, onCountChange, onNotify }: OikFormsPageProps) {
  const [submissions, setSubmissions] = useState<QuoteSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | QuoteStatus>('all');
  const [search, setSearch] = useState('');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const loadSubmissions = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/quotes');
      const data = (await res.json()) as {
        submissions?: QuoteSubmission[];
        error?: string;
      };
      if (!res.ok) throw new Error(data.error || 'Could not load submissions.');
      const list = data.submissions || [];
      setSubmissions(list);
      onCountChange(list.length);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load form submissions.');
    } finally {
      setLoading(false);
    }
  }, [onCountChange]);

  useEffect(() => {
    void loadSubmissions();
  }, [loadSubmissions]);

  const handleStatusChange = async (id: string, nextStatus: QuoteStatus) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/quotes/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = (await res.json()) as { submission?: QuoteSubmission; error?: string };
      if (!res.ok || !data.submission) {
        throw new Error(data.error || 'Failed to update status.');
      }
      setSubmissions((prev) =>
        prev.map((item) => (item.id === id ? data.submission! : item)),
      );
      onNotify(`Marked as ${STATUS_TEXT[nextStatus]}.`);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Could not update status.', 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/quotes/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Failed to delete submission.');
      setSubmissions((prev) => {
        const next = prev.filter((item) => item.id !== id);
        onCountChange(next.length);
        return next;
      });
      setPendingDeleteId(null);
      onNotify('Submission removed.');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Could not delete submission.', 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  const q = search.trim().toLowerCase();
  const filtered = submissions.filter((item) => {
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.phone.toLowerCase().includes(q) ||
      item.service.toLowerCase().includes(q) ||
      item.referenceCode.toLowerCase().includes(q) ||
      item.message.toLowerCase().includes(q)
    );
  });

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat('en-NG', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  const countByStatus = (status: 'all' | QuoteStatus) =>
    status === 'all'
      ? submissions.length
      : submissions.filter((item) => item.status === status).length;

  return (
    <section className="min-h-[80vh] bg-[#F6F7F8] text-slate-900 pt-28 md:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-slate-900/10">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-slate-950 transition-colors mb-4 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to main site</span>
            </button>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Forms submissions
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Quote requests submitted through the OIK Optimum Concept website.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadSubmissions()}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border border-slate-900/15 bg-white hover:bg-slate-950 hover:text-white rounded-md transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit"
            role="tablist"
            aria-label="Filter submissions by status"
          >
            {STATUS_TABS.map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label} · {countByStatus(tab.id)}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, ref, service..."
              className="w-full h-10 pl-9 pr-3 rounded-md bg-white border border-slate-900/15 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-amber-600"
            />
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800 flex items-center justify-between gap-4"
          >
            <span>{error}</span>
            <button
              type="button"
              onClick={() => void loadSubmissions()}
              className="text-xs font-semibold underline cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {loading && submissions.length === 0 ? (
          <div className="py-20 text-center text-sm text-slate-500">
            Loading quote submissions...
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white border border-slate-900/10 rounded-xl p-12 text-center">
            <p className="font-display text-lg font-semibold text-slate-950">
              {submissions.length === 0 ? 'No quote requests yet' : 'No matching submissions'}
            </p>
            <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
              {submissions.length === 0
                ? 'Submissions sent through the Request a quote form on the main page will appear here immediately.'
                : 'Try clearing your search or selecting another status filter.'}
            </p>
            {submissions.length === 0 && (
              <button
                type="button"
                onClick={onBackHome}
                className="mt-6 px-5 py-2.5 text-sm font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 rounded-md transition-colors cursor-pointer"
              >
                Go to quote form
              </button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-slate-900/10 bg-white border border-slate-900/10 rounded-xl overflow-hidden">
            {filtered.map((item) => (
              <article key={item.id} className="p-6 sm:p-7">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  <div className="space-y-2.5 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-slate-500">
                      <span className="text-slate-900 font-medium">{item.referenceCode}</span>
                      <span aria-hidden="true">·</span>
                      <span className={STATUS_COLOR[item.status]}>{STATUS_TEXT[item.status]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.service}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{formatDate(item.createdAt)}</span>
                    </div>

                    <h2 className="font-display text-xl font-bold text-slate-950">
                      {item.name}
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
                      <a
                        href={`tel:${item.phone.replace(/\s+/g, '')}`}
                        className="font-mono text-slate-900 hover:text-amber-700"
                      >
                        {item.phone}
                      </a>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <a href={`mailto:${item.email}`} className="hover:text-amber-700">
                        {item.email}
                      </a>
                    </div>

                    <p className="pt-2 text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-wrap">
                      {item.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap lg:flex-col items-center lg:items-end gap-3 shrink-0">
                    <select
                      aria-label={`Status for ${item.referenceCode}`}
                      disabled={updatingId === item.id}
                      value={item.status}
                      onChange={(e) =>
                        void handleStatusChange(item.id, e.target.value as QuoteStatus)
                      }
                      className="h-9 px-3 rounded-md bg-slate-50 border border-slate-900/15 text-xs font-medium text-slate-900 focus:outline-none focus:border-amber-600 cursor-pointer"
                    >
                      <option value="new">New</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="quoted">Quoted</option>
                      <option value="archived">Archived</option>
                    </select>

                    {pendingDeleteId === item.id ? (
                      <div className="flex items-center gap-2 text-xs">
                        <button
                          type="button"
                          disabled={updatingId === item.id}
                          onClick={() => void handleDelete(item.id)}
                          className="px-2.5 py-1.5 rounded bg-red-600 text-white font-semibold hover:bg-red-700 cursor-pointer"
                        >
                          Confirm delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(null)}
                          className="px-2 py-1.5 text-slate-600 hover:text-slate-900 cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPendingDeleteId(item.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
