import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, Mail, MessageCircle, Phone } from 'lucide-react';
import type { SiteSettings } from '../../shared/types';

interface ContactViewProps {
  settings: SiteSettings;
}

const FAQ_ITEMS = [
  {
    q: 'Do I need to create an account to place an iPhone order?',
    a: 'No. YOUR iPHONE CHOICE supports fast guest checkout. Simply choose your iPhone, enter your delivery details, and receive a unique order number to track your status anytime.',
  },
  {
    q: 'How are prices displayed in NGN, USD, and IDR?',
    a: 'You can switch between Nigerian Naira (NGN), US Dollars (USD), and Indonesian Rupiah (IDR) at any time from the top bar. Selling prices are set by the store administrator and converted using live or administrator-configured exchange rates.',
  },
  {
    q: 'How do payments work right now?',
    a: 'Online payment gateways are not activated yet. Once you submit your order, the administrator reviews stock and regional delivery arrangements and provides payment instructions once the payment system is configured.',
  },
  {
    q: 'Is international shipping available to my country?',
    a: 'You can submit orders from Nigeria, the United States, Indonesia, and supported countries worldwide. Worldwide delivery timelines and regional shipping fees are confirmed once the necessary shipping arrangements have been configured by the administrator.',
  },
  {
    q: 'How can I enquire about an existing order?',
    a: 'Use the Track Order page with your Order Number and checkout email/phone, or submit an enquiry below including your Order Number in the dedicated field.',
  },
];

export const ContactView: React.FC<ContactViewProps> = ({ settings }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [orderNumber, setOrderNumber] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const cleanWhatsapp = settings.whatsappNumber.replace(/[^\d]/g, '');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, subject, orderNumber, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to send your message.');
        return;
      }
      setSent(true);
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setOrderNumber('');
      setMessage('');
    } catch {
      setError('Network error while sending message.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-zinc-500">
            Customer Support &amp; Enquiries
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950">
            Contact YOUR iPHONE CHOICE
          </h1>
          <p className="text-sm text-zinc-600">
            Reach out for device availability questions, regional delivery verification, or existing order enquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Channels + Order Enquiry Instructions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl border border-zinc-200 bg-zinc-50 space-y-5">
              <h2 className="text-base font-bold text-zinc-950">Direct Support Channels</h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-zinc-700 mt-1 shrink-0" />
                  <div>
                    <p className="text-xs text-zinc-500">Customer Support Email</p>
                    <p className="font-medium text-zinc-950">
                      {settings.supportEmail || 'Not configured yet (set by Admin)'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-zinc-700 mt-1 shrink-0" />
                  <div>
                    <p className="text-xs text-zinc-500">Support Telephone</p>
                    <p className="font-medium text-zinc-950">
                      {settings.supportPhone || 'Not configured yet (set by Admin)'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-zinc-700 mt-1 shrink-0" />
                  <div>
                    <p className="text-xs text-zinc-500">WhatsApp Concierge</p>
                    {cleanWhatsapp ? (
                      <a
                        href={`https://wa.me/${cleanWhatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-zinc-950 underline underline-offset-4 hover:text-zinc-700"
                      >
                        Chat on WhatsApp ({settings.whatsappNumber})
                      </a>
                    ) : (
                      <p className="font-medium text-zinc-950">
                        Not configured yet (set by Admin)
                      </p>
                    )}
                  </div>
                </div>

                {settings.businessAddress && (
                  <div className="pt-3 border-t border-zinc-200 text-xs text-zinc-600">
                    <span className="font-semibold text-zinc-800 block mb-0.5">
                      Business Location
                    </span>
                    {settings.businessAddress}
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-zinc-200 bg-white space-y-2">
              <h2 className="text-base font-bold text-zinc-950">Order Enquiry Instructions</h2>
              <ol className="text-sm text-zinc-600 space-y-1.5 list-decimal list-inside">
                <li>Locate your unique Order Number (e.g. YIC-261217-XXXXXX).</li>
                <li>Check real-time status anytime on the Track Order page.</li>
                <li>
                  For delivery updates or changes, include your Order Number in the contact form alongside your checkout email.
                </li>
              </ol>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-zinc-200 bg-white space-y-4"
          >
            <h2 className="text-lg font-bold text-zinc-950">Send a Message</h2>

            {sent && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-sm text-emerald-900">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                <span>Your enquiry has been saved for administrator review.</span>
              </div>
            )}

            {error && (
              <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Order Number (Optional)
                </label>
                <input
                  type="text"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  placeholder="YIC-..."
                  className="w-full px-3.5 py-2.5 text-sm font-mono border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-zinc-700 mb-1">Subject *</label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-zinc-700 mb-1">Message *</label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-lg focus:outline-none focus:border-zinc-950"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3 bg-zinc-950 text-white text-sm font-semibold rounded-lg hover:bg-zinc-800 disabled:opacity-60 cursor-pointer"
            >
              {submitting ? 'Sending...' : 'Submit Enquiry'}
            </button>
          </form>
        </div>

        {/* FAQ */}
        <div className="border-t border-zinc-200 pt-10 space-y-5">
          <h2 className="text-2xl font-bold text-zinc-950">Frequently Asked Questions</h2>
          <div className="divide-y divide-zinc-200 border border-zinc-200 rounded-2xl overflow-hidden">
            {FAQ_ITEMS.map((item, idx) => (
              <div key={item.q} className="bg-white">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-zinc-50 cursor-pointer"
                >
                  <span className="text-sm font-semibold text-zinc-950">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-zinc-500 transition-transform shrink-0 ${
                      openFaq === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-4 text-sm text-zinc-600 leading-relaxed">{item.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

interface LegalPageViewProps {
  page: 'privacy' | 'terms' | 'shipping';
  settings: SiteSettings;
  onBack: () => void;
}

export const LegalPageView: React.FC<LegalPageViewProps> = ({ page, settings, onBack }) => {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
        <button
          type="button"
          onClick={onBack}
          className="text-sm font-medium text-zinc-600 hover:text-zinc-950 cursor-pointer"
        >
          ← Back to Storefront
        </button>

        {page === 'privacy' && (
          <article className="space-y-4">
            <h1 className="text-3xl font-bold text-zinc-950">Privacy Policy</h1>
            <p className="text-sm text-zinc-600 leading-relaxed">
              YOUR iPHONE CHOICE operates exclusively with guest ordering. We collect only the contact and delivery details you submit at checkout (name, email address, phone number, country, state/region, and delivery address) to process and track your order.
            </p>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Customer order records are protected on our server and are never listed publicly. Individual order details can only be retrieved through verified order tracking using both your unique order number and matching checkout email or phone number.
            </p>
          </article>
        )}

        {page === 'terms' && (
          <article className="space-y-4">
            <h1 className="text-3xl font-bold text-zinc-950">Terms &amp; Conditions</h1>
            <p className="text-sm text-zinc-600 leading-relaxed">
              All orders submitted on YOUR iPHONE CHOICE are reviewed and approved by the store administrator prior to fulfillment. Stock availability and selling prices are verified server-side at checkout.
            </p>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {settings.paymentNotice}
            </p>
          </article>
        )}

        {page === 'shipping' && (
          <article className="space-y-4">
            <h1 className="text-3xl font-bold text-zinc-950">Shipping Information</h1>
            <p className="text-sm text-zinc-600 leading-relaxed">
              {settings.shippingConfigured
                ? 'Regional delivery logistics are configured for supported destinations. Courier fees and estimated delivery dates are confirmed with your order approval.'
                : settings.shippingNotice}
            </p>
            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-sm text-zinc-700">
              <strong className="block mb-1 text-zinc-950">Selectable Checkout Regions</strong>
              <p>{settings.enabledCountries.join(' · ')}</p>
            </div>
          </article>
        )}
      </div>
    </section>
  );
};
