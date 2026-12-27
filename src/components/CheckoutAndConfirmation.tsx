import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Info, Lock } from 'lucide-react';
import {
  SUPPORTED_COUNTRIES,
  type CartItem,
  type CurrencyCode,
  type OrderRecord,
  type SiteSettings,
} from '../../shared/types';
import { formatCurrency, getVariantDisplayPrice } from '../utils/currency';

interface CheckoutViewProps {
  items: CartItem[];
  currency: CurrencyCode;
  defaultCountry: string;
  settings: SiteSettings;
  onBackToStore: () => void;
  onOrderSuccess: (order: OrderRecord) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  items,
  currency,
  defaultCountry,
  settings,
  onBackToStore,
  onOrderSuccess,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [country, setCountry] = useState(defaultCountry || 'Nigeria');
  const [stateRegion, setStateRegion] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState(
    'Standard Regional Courier (Confirmed upon Order Review)',
  );
  const [orderNotes, setOrderNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const baseCurrency = settings.baseCurrency || 'NGN';
  const subtotal = items.reduce((sum, item) => {
    return sum + getVariantDisplayPrice(item, currency, settings.exchangeRates) * item.quantity;
  }, 0);
  const baseSubtotal = items.reduce((sum, item) => {
    return sum + getVariantDisplayPrice(item, baseCurrency, settings.exchangeRates) * item.quantity;
  }, 0);

  const rawCountryList =
    settings.enabledCountries.length > 0
      ? settings.enabledCountries
      : Array.from(SUPPORTED_COUNTRIES);
  const countryList =
    defaultCountry && !rawCountryList.includes(defaultCountry)
      ? [defaultCountry, ...rawCountryList]
      : rawCountryList;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (items.length === 0) {
      setError('Your shopping cart is empty.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          country,
          stateRegion,
          deliveryAddress,
          deliveryMethod,
          orderNotes,
          currency,
          items: items.map((i) => ({
            variantId: i.variantId,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Unable to submit your order.');
        return;
      }
      onOrderSuccess(data.order as OrderRecord);
    } catch {
      setError('Network error while submitting your order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-zinc-950">Your Shopping Cart is Empty</h1>
        <p className="text-sm text-zinc-600">
          Add an iPhone from our catalogue before proceeding to guest checkout.
        </p>
        <button
          type="button"
          onClick={onBackToStore}
          className="px-6 py-3 bg-zinc-950 text-white text-sm font-semibold rounded-lg hover:bg-zinc-800 cursor-pointer"
        >
          Return to Catalogue
        </button>
      </section>
    );
  }

  return (
    <section className="bg-zinc-50 py-10 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToStore}
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-950 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </button>
          <span className="text-xs font-medium text-zinc-500">
            Guest Checkout · No Customer Account Required
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Checkout Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div className="space-y-1 border-b border-zinc-200 pb-4">
              <h1 className="text-2xl font-bold tracking-tight text-zinc-950">
                Guest Order &amp; Delivery Details
              </h1>
              <p className="text-sm text-zinc-600">
                Place your order directly without creating an account. Keep your email or phone number handy to track your order status.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="chk-name" className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Full Name *
                </label>
                <input
                  id="chk-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>

              <div>
                <label htmlFor="chk-email" className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Email Address *
                </label>
                <input
                  id="chk-email"
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>

              <div>
                <label htmlFor="chk-phone" className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Phone Number *
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+234 / +1 / +62 ..."
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>

              <div>
                <label htmlFor="chk-country" className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Country *
                </label>
                <select
                  id="chk-country"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg bg-white focus:outline-none focus:border-zinc-950"
                >
                  {countryList.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="chk-state" className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  State or Region *
                </label>
                <input
                  id="chk-state"
                  type="text"
                  required
                  value={stateRegion}
                  onChange={(e) => setStateRegion(e.target.value)}
                  placeholder="e.g. Lagos, California, Jakarta"
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="chk-address" className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Delivery Address *
                </label>
                <textarea
                  id="chk-address"
                  required
                  rows={2}
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Street address, apartment or suite, city, postal code"
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="chk-delivery" className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Preferred Delivery Method
                </label>
                <select
                  id="chk-delivery"
                  value={deliveryMethod}
                  onChange={(e) => setDeliveryMethod(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg bg-white focus:outline-none focus:border-zinc-950"
                >
                  <option value="Standard Regional Courier (Confirmed upon Order Review)">
                    Standard Regional Courier (Confirmed upon Order Review)
                  </option>
                  <option value="Express Air Dispatch (Subject to Regional Availability)">
                    Express Air Dispatch (Subject to Regional Availability)
                  </option>
                  <option value="Showroom Pickup / Direct Collection (Where Configured)">
                    Showroom Pickup / Direct Collection (Where Configured)
                  </option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="chk-notes" className="block text-xs font-semibold text-zinc-700 mb-1.5">
                  Order Notes (Optional)
                </label>
                <textarea
                  id="chk-notes"
                  rows={2}
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder="Delivery timing preference or special instructions"
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>
            </div>

            {/* Payment, FX Estimate & Shipping Disclosures */}
            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 space-y-2 text-xs text-zinc-700">
              <div className="flex items-start gap-2">
                <Lock className="w-4 h-4 text-zinc-900 shrink-0 mt-0.5" />
                <p>
                  <strong>Payment Notice:</strong> {settings.paymentNotice}
                </p>
              </div>
              {currency !== baseCurrency && (
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 text-zinc-900 shrink-0 mt-0.5" />
                  <p>
                    <strong>Currency Estimate Notice:</strong> Prices displayed in {currency} are live exchange-rate estimates converted from our store base currency ({baseCurrency}). If payment is later collected in {baseCurrency}, the exact {baseCurrency} total ({formatCurrency(baseSubtotal, baseCurrency)}) and converted equivalent are both recorded on your order.
                  </p>
                </div>
              )}
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-zinc-900 shrink-0 mt-0.5" />
                <p>
                  <strong>Delivery Notice:</strong>{' '}
                  {settings.shippingConfigured
                    ? 'Regional courier rates and timelines will be confirmed with your order approval.'
                    : settings.shippingNotice}
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 px-6 bg-zinc-950 text-white text-sm font-semibold rounded-lg hover:bg-zinc-800 disabled:opacity-60 transition-colors cursor-pointer min-h-[48px]"
            >
              {submitting ? 'Submitting Order...' : `Submit Order (${formatCurrency(subtotal, currency)})`}
            </button>
          </form>

          {/* Order Summary Sidebar */}
          <aside className="lg:col-span-5 bg-white border border-zinc-200 rounded-2xl p-6 space-y-5">
            <h2 className="text-lg font-bold text-zinc-950 border-b border-zinc-200 pb-3">
              Order Summary
            </h2>

            <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
              {items.map((item) => {
                const unitPrice = getVariantDisplayPrice(item, currency, settings.exchangeRates);
                return (
                  <div
                    key={item.variantId}
                    className="flex items-start justify-between gap-3 text-sm pb-3 border-b border-zinc-100 last:border-none"
                  >
                    <div>
                      <p className="font-semibold text-zinc-950">{item.productName}</p>
                      <p className="text-xs text-zinc-500">
                        {item.storage} · {item.color} · {item.condition}
                      </p>
                      <p className="text-xs text-zinc-500 mt-0.5">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-mono tabular-nums font-semibold text-zinc-950 shrink-0">
                      {formatCurrency(unitPrice * item.quantity, currency)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-zinc-200 space-y-2 text-sm">
              <div className="flex items-center justify-between text-zinc-600">
                <span>Subtotal ({currency})</span>
                <span className="font-mono tabular-nums font-medium text-zinc-950">
                  {formatCurrency(subtotal, currency)}
                </span>
              </div>
              <div className="flex items-center justify-between text-zinc-600 text-xs">
                <span>International / Regional Shipping</span>
                <span>Pending configuration</span>
              </div>
              <div className="pt-2 border-t border-zinc-200 flex items-center justify-between text-base font-bold text-zinc-950">
                <span>Order Total ({currency})</span>
                <span className="font-mono tabular-nums">{formatCurrency(subtotal, currency)}</span>
              </div>
              {currency !== baseCurrency && (
                <div className="flex items-center justify-between text-xs text-zinc-500 pt-1">
                  <span>Store Base Reference ({baseCurrency})</span>
                  <span className="font-mono tabular-nums">
                    {formatCurrency(baseSubtotal, baseCurrency)}
                  </span>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

interface OrderConfirmationViewProps {
  order: OrderRecord;
  settings: SiteSettings;
  onTrackOrder: (orderNumber: string) => void;
  onContinueShopping: () => void;
}

export const OrderConfirmationView: React.FC<OrderConfirmationViewProps> = ({
  order,
  settings,
  onTrackOrder,
  onContinueShopping,
}) => {
  return (
    <section className="bg-zinc-50 py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="bg-white border border-zinc-200 rounded-2xl p-6 sm:p-10 space-y-8">
          <div className="flex items-start gap-4 border-b border-zinc-200 pb-6">
            <CheckCircle2 className="w-8 h-8 text-emerald-700 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-500">
                Order Received
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-zinc-950">
                Thank you, {order.customerName}
              </h1>
              <p className="text-sm text-zinc-600">
                Your unique order number is{' '}
                <strong className="font-mono text-zinc-950">{order.orderNumber}</strong>. Save this number along with your email or phone to track your order status anytime.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-sm">
            <div>
              <p className="text-xs text-zinc-500">Order Number</p>
              <p className="font-mono font-bold text-zinc-950 mt-0.5">{order.orderNumber}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500">Current Order Status</p>
              <p className="font-semibold text-zinc-950 capitalize mt-0.5">{order.status}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-500">Total Amount ({order.currency})</p>
              <p className="font-mono font-bold tabular-nums text-zinc-950 mt-0.5">
                {formatCurrency(order.totalDisplayAmount, order.currency)}
              </p>
              {order.currency !== order.baseCurrency && (
                <p className="text-[11px] font-mono text-zinc-500 mt-0.5">
                  Base: {formatCurrency(order.baseTotal, order.baseCurrency)} ({order.baseCurrency})
                </p>
              )}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-zinc-950 text-zinc-100 text-xs leading-relaxed space-y-1">
            <p>
              <strong>Payment Information:</strong> {settings.paymentNotice}
            </p>
            {order.currency !== order.baseCurrency && (
              <p className="text-zinc-300">
                Local total in {order.currency} is an estimated conversion (1 {order.baseCurrency} ={' '}
                {order.exchangeRateUsed.toFixed(6)} {order.currency}). Store accounting base total:{' '}
                {formatCurrency(order.baseTotal, order.baseCurrency)} ({order.baseCurrency}).
              </p>
            )}
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-600">
              Purchased iPhones
            </h2>
            <div className="divide-y divide-zinc-100 border border-zinc-200 rounded-xl">
              {order.items.map((item) => (
                <div key={item.id} className="p-4 flex items-center justify-between gap-4 text-sm">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-t border-zinc-200 pt-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
                Delivery Destination
              </h3>
              <p className="font-medium text-zinc-950">{order.customerName}</p>
              <p className="text-zinc-600">{order.deliveryAddress}</p>
              <p className="text-zinc-600">
                {order.stateRegion}, {order.country}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
                Contact &amp; Dispatch
              </h3>
              <p className="text-zinc-600">{order.customerEmail}</p>
              <p className="text-zinc-600">{order.customerPhone}</p>
              <p className="text-zinc-600 mt-1">{order.deliveryMethod}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onTrackOrder(order.orderNumber)}
              className="px-6 py-3 bg-zinc-950 text-white text-sm font-semibold rounded-lg hover:bg-zinc-800 cursor-pointer"
            >
              Track Order Status
            </button>
            <button
              type="button"
              onClick={onContinueShopping}
              className="px-6 py-3 bg-white border border-zinc-300 text-zinc-900 text-sm font-semibold rounded-lg hover:bg-zinc-100 cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
