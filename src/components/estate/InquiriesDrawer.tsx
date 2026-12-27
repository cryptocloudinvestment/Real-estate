import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Trash2, X } from 'lucide-react';
import type { QuoteStatus, QuoteSubmission } from '../../../shared/oikTypes';
import { LUXURY_EASE } from './EstateMotionPrimitives';

interface InquiriesDrawerProps {
  open: boolean;
  onClose: () => void;
  onCountChange: (count: number) => void;
  onNotify: (message: string, type?: 'success' | 'error') => void;
}

const STATUS_LABELS: QuoteStatus[] = ['new', 'reviewed', 'quoted', 'archived'];

export function InquiriesDrawer({
  open,
  onClose,
  onCountChange,
  onNotify,
}: InquiriesDrawerProps) {
  const [items, setItems] = useState<QuoteSubmission[]>([]);
  const [loading, setLoading] = useState(false);
  const getAdminToken = () => {
    let token = window.sessionStorage.getItem('oik-inquiries-admin-token') || '';
    if (!token) {
      token = window.prompt('Enter the inquiry administrator token')?.trim() || '';
      if (token) {
        window.sessionStorage.setItem('oik-inquiries-admin-token', token);
      }
    }
    return token;
  };

  const loadItems = useCallback(async () => {
    setLoading(true);
    try {
      const token = getAdminToken();
      const res = await fetch('/api/quotes', {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (res.status === 401) {
        window.sessionStorage.removeItem('oik-inquiries-admin-token');
        throw new Error('Invalid administrator token.');
      }
      if (!res.ok) throw new Error('Unable to load inquiries.');
      const data = (await res.json()) as { submissions?: QuoteSubmission[] };
      const list = Array.isArray(data.submissions) ? data.submissions : [];
      setItems(list);
      onCountChange(list.length);
    } catch {
      onNotify('Unable to load saved inquiries right now.', 'error');
    } finally {
      setLoading(false);
    }
  }, [onCountChange, onNotify]);

  useEffect(() => {
    if (open) {
      void loadItems();
    }
  }, [open, loadItems]);

  const updateStatus = async (id: string, status: QuoteStatus) => {
    try {
      const token = getAdminToken();
      const res = await fetch(`/api/quotes/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error('Update failed');
      const data = (await res.json()) as { submission?: QuoteSubmission };
      if (data.submission) {
        setItems((prev) => prev.map((it) => (it.id === id ? data.submission! : it)));
        onNotify(`Inquiry marked as ${status}.`);
      }
    } catch {
      onNotify('Could not update inquiry status.', 'error');
    }
  };

  const removeItem = async (id: string) => {
    try {
      const token = getAdminToken();
      const res = await fetch(`/api/quotes/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error('Delete failed');
      setItems((prev) => {
        const next = prev.filter((it) => it.id !== id);
        onCountChange(next.length);
        return next;
      });
      onNotify('Inquiry removed.');
    } catch {
      onNotify('Could not remove inquiry.', 'error');
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Submitted Inquiries"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.38, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xl flex-col border-l border-white/12 bg-[#0D0F14] text-[#F5F2EB]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <div>
                <h2 className="font-display text-2xl font-semibold">Submitted Inquiries</h2>
                <p className="text-xs text-[#F5F2EB]/60 tabular-nums">
                  {items.length} saved consultation request{items.length === 1 ? '' : 's'}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close inquiries drawer"
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-[#F5F2EB] hover:border-[#C9A44C] hover:text-[#DFC178] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {loading ? (
                <p className="py-12 text-center text-sm text-[#F5F2EB]/60">Loading inquiries…</p>
              ) : items.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="font-display text-2xl text-[#F5F2EB]/85">No inquiries yet</p>
                  <p className="mt-2 text-xs text-[#F5F2EB]/55">
                    Viewing requests submitted from the consultation form will appear here.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-lg border border-white/10 bg-[#141720] p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-mono text-xs text-[#DFC178]">{item.referenceCode}</p>
                        <h3 className="mt-0.5 text-base font-semibold text-[#F5F2EB]">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#F5F2EB]/65">
                          <span className="font-mono">{item.phone}</span>
                          <span aria-hidden="true" className="mx-1.5">
                            ·
                          </span>
                          <span>{item.email}</span>
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Delete inquiry from ${item.name}`}
                        onClick={() => void removeItem(item.id)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#F5F2EB]/45 hover:bg-red-950/60 hover:text-red-300 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs font-medium text-[#DFC178]/90">{item.service}</p>
                    <p className="text-sm leading-relaxed text-[#F5F2EB]/78">{item.message}</p>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
                      <span className="font-mono text-[11px] text-[#F5F2EB]/45">
                        {new Date(item.createdAt).toLocaleString()}
                      </span>
                      <select
                        aria-label="Update inquiry status"
                        value={item.status}
                        onChange={(e) => void updateStatus(item.id, e.target.value as QuoteStatus)}
                        className="rounded-md border border-white/15 bg-[#0D0F14] px-2.5 py-1.5 text-xs text-[#F5F2EB] focus:border-[#C9A44C] focus:outline-none"
                      >
                        {STATUS_LABELS.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
