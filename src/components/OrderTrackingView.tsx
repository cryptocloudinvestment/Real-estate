import React, { useState } from 'react';
import { Search, Clock, PackageCheck } from 'lucide-react';
import type { OrderRecord, OrderStatus } from '../../shared/types';
import { formatCurrency } from '../utils/currency';

interface OrderTrackingViewProps {
  initialOrderNumber?: string;
}

const STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Pending Review',
  approved: 'Approved',
  rejected: 'Rejected',
  processing: 'Processing',
  shipped: 'Shipped',
  delivered: 'Delivered',
};

const STATUS_TONES: Record<OrderStatus, string> = {
  pending: 'bg-amber-50 text-amber-800 border-amber-200',
  approved: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  rejected: 'bg-red-50 text-red-800 border-red-200',
  processing: 'bg-zinc-100 text-zinc-800 border-zinc-300',
  shipped: 'bg-blue-50 text-blue-800 border-blue-200',
  delivered: 'bg-emerald-100 text-emerald-900 border-emerald-300',
};

export const OrderTrackingView: React.FC<OrderTrackingViewProps> = ({
  initialOrderNumber = '',
}) => {
  const [orderNumber, setOrderNumber] = useState(initialOrderNumber);
  const [verification, setVerification] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [order, setOrder] = useState<OrderRecord | null>(null);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/orders/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderNumber, verification }),
      });
      const data = await res.json();
      if (!res.ok) {
        setOrder(null);
        setError(data.error || 'Order not found.');
        return;
      }
      setOrder(data.order as OrderRecord);
    } catch {
      setError('Unable to reach the tracking service. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-zinc-50 py-12 sm:py-16 min-h-[70vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-2 text-center">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-zinc-500">
            Secure Guest Order Lookup
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-950">
            Track Your iPhone Order
          </h1>
          <p className="text-sm text-zinc-600 max-w-xl mx-auto">
            Enter your unique order number and verify with the email address or phone number used at checkout.
          </p>
        </div>

        <form
          onSubmit={handleTrack}
          className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
        >
          <div className="md:col-span-5">
            <label htmlFor="trk-num" className="block text-xs font-semibold text-zinc-700 mb-1.5">
              Order Number *
            </label>
            <input
              id="trk-num"
              type="text"
              required
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="e.g. YIC-261217-A1B2C3"
              className="w-full px-3.5 py-2.5 text-sm font-mono border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
            />
          </div>

          <div className="md:col-span-5">
            <label htmlFor="trk-verify" className="block text-xs font-semibold text-zinc-700 mb-1.5">
              Checkout Email or Phone *
            </label>
            <input
              id="trk-verify"
              type="text"
              required
              value={verification}
              onChange={(e) => setVerification(e.target.value)}
              placeholder="you@example.com or +234..."
              className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-zinc-950 text-white text-sm font-semibold rounded-lg hover:bg-zinc-800 disabled:opacity-60 inline-flex items-center justify-center gap-2 cursor-pointer min-h-[42px]"
            >
              <Search className="w-4 h-4" />
              <span>{loading ? '...' : 'Track'}</span>
            </button>
          </div>
        </form>

        {error && (
          <div
            role="alert"
            className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800 text-center"
          >
            {error}
          </div>
        )}

        {order && (
          <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-5">
              <div>
                <p className="text-xs font-mono text-zinc-500">Order #{order.orderNumber}</p>
                <h2 className="text-xl font-bold text-zinc-950 mt-0.5">
                  {order.customerName} · {order.country}
                </h2>
              </div>
              <div
                className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold ${
                  STATUS_TONES[order.status]
                }`}
              >
                Status: {STATUS_LABELS[order.status]}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-xs text-zinc-500">Order Total ({order.currency})</p>
                <p className="font-mono font-bold tabular-nums text-zinc-950 mt-0.5">
                  {formatCurrency(order.totalDisplayAmount, order.currency)}
                </p>
                {order.currency !== order.baseCurrency && (
                  <p className="text-[11px] font-mono text-zinc-500 mt-0.5">
                    Store base: {formatCurrency(order.baseTotal, order.baseCurrency)} ({order.baseCurrency})
                  </p>
                )}
              </div>
              <div>
                <p className="text-xs text-zinc-500">Delivery Destination</p>
                <p className="font-medium text-zinc-950 mt-0.5">
                  {order.stateRegion}, {order.country}
                </p>
              </div>
              <div>
                <p className="text-xs text-zinc-500">Placed On</p>
                <p className="font-mono text-zinc-950 mt-0.5">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Items */}
            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
                <PackageCheck className="w-3.5 h-3.5" />
                <span>Ordered iPhones</span>
              </h3>
              <div className="border border-zinc-200 rounded-xl divide-y divide-zinc-100">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 flex items-center justify-between gap-4 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-zinc-950">{item.productName}</p>
                      <p className="text-xs text-zinc-500">
                        {item.storage} · {item.color} · {item.condition} · Qty {item.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-mono tabular-nums font-semibold text-zinc-950 block">
                        {formatCurrency(item.displayLineTotal, item.displayCurrency || order.currency)}
                      </span>
                      {order.currency !== order.baseCurrency && (
                        <span className="text-[11px] font-mono text-zinc-500">
                          {formatCurrency(item.baseLineTotal, item.baseCurrency)} {item.baseCurrency}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Status History */}
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>Order Status History</span>
              </h3>
              <div className="space-y-2.5">
                {order.history.map((h) => (
                  <div
                    key={h.id}
                    className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <span className="font-semibold text-zinc-950 uppercase">
                        {STATUS_LABELS[h.newStatus]}
                      </span>
                      <p className="text-zinc-600 mt-0.5">{h.note}</p>
                    </div>
                    <span className="font-mono text-zinc-500 shrink-0">
                      {new Date(h.createdAt).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
