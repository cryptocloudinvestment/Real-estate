import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Copy, Phone } from 'lucide-react';
import { OIK_CONTACT, SERVICE_OPTIONS } from '../../data/oikContent';
import type { QuoteSubmission } from '../../../shared/oikTypes';

interface OikQuoteSectionProps {
  selectedService: string;
  onQuoteSubmitted: (submission: QuoteSubmission) => void;
  onOpenForms: () => void;
  onNotify: (message: string, type?: 'success' | 'error') => void;
}

export function OikQuoteSection({
  selectedService,
  onQuoteSubmitted,
  onOpenForms,
  onNotify,
}: OikQuoteSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<string>(selectedService || SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<QuoteSubmission | null>(null);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onNotify(`${label} copied.`);
    } catch {
      onNotify(`Copy manually: ${text}`, 'error');
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone number we can call back.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (cleanMessage.length < 10) {
      setError('Please include a brief note on your project location, size, or timeline.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          email: cleanEmail,
          service,
          message: cleanMessage,
        }),
      });

      const payload = (await response.json()) as {
        submission?: QuoteSubmission;
        error?: string;
      };

      if (!response.ok || !payload.submission) {
        throw new Error(payload.error || 'Could not save your quote request.');
      }

      setSubmitted(payload.submission);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      onQuoteSubmitted(payload.submission);
      onNotify(`Quote request ${payload.submission.referenceCode} saved.`);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to submit right now. Please call 08033133990.';
      setError(msg);
      onNotify(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="quote"
      className="bg-[#0A0D10] text-white py-20 md:py-28 lg:py-32 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Column: Oversized Direct Phone & Yard Details */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            <div>
              <p className="text-xs font-mono text-amber-400 tracking-wide mb-4">
                Get a quote
              </p>
              <h2
                className="font-display font-bold tracking-[-0.025em] text-white leading-[1.06]"
                style={{
                  fontSize: 'clamp(1.875rem, 3.4vw, 3rem)',
                  textWrap: 'balance',
                }}
              >
                Speak straight to the site desk.
              </h2>
              <p className="mt-5 text-base text-white/75 leading-relaxed max-w-md">
                Share your plot location, approximate span, or materials list. One foreman follows
                your quote from first measurement to final handover.
              </p>
            </div>

            <div className="pt-8 border-t border-white/15">
              <p className="text-xs font-mono text-white/55 mb-2">Direct call line</p>
              <a
                href={OIK_CONTACT.phoneHref}
                className="font-display font-bold tracking-[-0.03em] text-white hover:text-amber-400 transition-colors tabular-nums block leading-none"
                style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.6rem)' }}
              >
                {OIK_CONTACT.phoneDisplay}
              </a>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <a
                  href={OIK_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white rounded-md transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call now</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyText(OIK_CONTACT.phoneDisplay, 'Phone number')}
                  className="inline-flex items-center gap-2 text-xs font-medium text-white/75 hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy number</span>
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-4 text-sm text-white/75">
              <div>
                <p className="text-xs font-mono text-white/50 mb-1">Yard address</p>
                <p>{OIK_CONTACT.addressLine1}</p>
                <p>{OIK_CONTACT.addressLine2}</p>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-mono text-white/50 mb-1">Plus Code</p>
                  <p className="font-mono text-white">{OIK_CONTACT.plusCode}</p>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(OIK_CONTACT.plusCode, 'Plus Code')}
                  className="text-xs font-medium text-amber-400 hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Copy code
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Quote Request Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#12171D] border border-white/10 rounded-xl p-6 sm:p-9">
              {submitted ? (
                <div className="py-6 space-y-6">
                  <div className="flex items-center gap-3 text-amber-400">
                    <CheckCircle2 className="w-6 h-6 shrink-0" />
                    <span className="font-mono text-xs tracking-wide">
                      Quote request logged · {submitted.referenceCode}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    Thank you, {submitted.name}.
                  </h3>
                  <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-lg">
                    Your inquiry for <span className="text-white font-medium">{submitted.service}</span>{' '}
                    has been saved to our Forms page. Our site desk will reach out on{' '}
                    <span className="font-mono text-white">{submitted.phone}</span> or{' '}
                    <span className="text-white">{submitted.email}</span>.
                  </p>
                  <div className="pt-4 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={onOpenForms}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 rounded-md transition-colors cursor-pointer"
                    >
                      <span>View in Forms page</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="px-4 py-3 text-sm font-medium text-white/80 hover:text-white transition-colors cursor-pointer"
                    >
                      Send another request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="mb-2">
                    <h3 className="font-display text-xl font-bold text-white">
                      Request a written estimate
                    </h3>
                    <p className="mt-1 text-xs text-white/60">
                      Every submission is stored in the Forms page for review and follow-up.
                    </p>
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="px-4 py-3 rounded-lg bg-red-950/60 border border-red-400/30 text-sm text-red-200"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="quote-name" className="block text-xs font-medium text-white/80 mb-2">
                        Full name
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Engr. Samuel Adeyemi"
                        className="w-full h-11 px-3.5 rounded-md bg-[#0A0D10] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="quote-phone" className="block text-xs font-medium text-white/80 mb-2">
                        Phone number
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0803 000 0000"
                        className="w-full h-11 px-3.5 rounded-md bg-[#0A0D10] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-amber-400 transition-colors font-mono"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="quote-email" className="block text-xs font-medium text-white/80 mb-2">
                        Email address
                      </label>
                      <input
                        id="quote-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full h-11 px-3.5 rounded-md bg-[#0A0D10] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-amber-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="quote-service" className="block text-xs font-medium text-white/80 mb-2">
                        Service needed
                      </label>
                      <select
                        id="quote-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-md bg-[#0A0D10] border border-white/15 text-sm text-white focus:outline-none focus:border-amber-400 transition-colors cursor-pointer"
                      >
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option} className="bg-[#0A0D10] text-white">
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="quote-message" className="block text-xs font-medium text-white/80 mb-2">
                      Project details
                    </label>
                    <textarea
                      id="quote-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Site location, approximate dimensions or tonnage, and target start date..."
                      className="w-full p-3.5 rounded-md bg-[#0A0D10] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-amber-400 transition-colors resize-y"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 disabled:opacity-60 transition-colors rounded-md cursor-pointer whitespace-nowrap"
                    >
                      <span>{submitting ? 'Sending request...' : 'Submit quote request'}</span>
                      {!submitting && <ArrowRight className="w-4 h-4" />}
                    </button>

                    <button
                      type="button"
                      onClick={onOpenForms}
                      className="text-xs font-medium text-white/60 hover:text-amber-300 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Open Forms page
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
