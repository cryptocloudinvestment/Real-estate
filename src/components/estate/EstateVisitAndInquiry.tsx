import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  OIK_CONTACT,
  OPENING_HOURS,
  SERVICE_OPTIONS,
} from '../../data/realEstateData';
import { getPortHarcourtHoursStatus } from '../../utils/businessHours';
import {
  ArchitecturalReveal,
  LUXURY_EASE,
  RevealLine,
} from './EstateMotionPrimitives';
import type { QuoteSubmission } from '../../../shared/oikTypes';

interface EstateVisitAndInquiryProps {
  preselectedService: string;
  onInquirySaved: () => void;
  onNotify: (message: string, type?: 'success' | 'error') => void;
}

export function EstateVisitAndInquiry({
  preselectedService,
  onInquirySaved,
  onNotify,
}: EstateVisitAndInquiryProps) {
  const [statusInfo, setStatusInfo] = useState(() => getPortHarcourtHoursStatus());
  const [copiedKey, setCopiedKey] = useState<'plus' | 'phone' | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(preselectedService || SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<QuoteSubmission | null>(null);

  useEffect(() => {
    if (preselectedService) setService(preselectedService);
  }, [preselectedService]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStatusInfo(getPortHarcourtHoursStatus());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const copyText = async (value: string, key: 'plus' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      onNotify(key === 'plus' ? 'Plus Code copied.' : 'Phone number copied.');
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onNotify('Copy unavailable. Please select and copy directly.', 'error');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setErrorMsg('Please provide a valid phone number so our team can reach you.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg('Tell us briefly what property, plot size, or corridor you have in mind.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          service,
          message: message.trim(),
        }),
      });
      const data = (await res.json()) as {
        submission?: QuoteSubmission;
        error?: string;
      };
      if (!res.ok || !data.submission) {
        throw new Error(
          data.error || 'Could not submit your inquiry right now. Please call 0803 313 3990.'
        );
      }

      setReceipt(data.submission);
      onInquirySaved();
      onNotify('Viewing request received. Our advisors will contact you shortly.');
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to send inquiry right now. Please call 0803 313 3990.';
      setErrorMsg(msg);
      onNotify(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="location"
      className="relative bg-[#F6F4EE] py-24 md:py-32 text-[#111319]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Heading */}
        <div className="max-w-3xl border-b border-black/12 pb-10">
          <p className="mb-3 text-xs md:text-sm font-semibold tracking-wide text-[#9E7C2F]">
            Visit Our Port Harcourt Office · Book a Viewing
          </p>
          <h2 className="font-display text-balance text-[clamp(2.2rem,4vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-[#0D0F14]">
            <RevealLine>Meet us in Rumuodara</RevealLine>
            <RevealLine delay={0.1}>
              <span className="italic font-medium text-[#8C6B23]">or schedule a private call.</span>
            </RevealLine>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Address, Plus Code, Phone & Full Opening Hours */}
          <ArchitecturalReveal className="lg:col-span-5 space-y-10">
            {/* Address & Plus Code */}
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#9E7C2F] shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#5C6372]">Office Address</p>
                  <p className="mt-1 text-base font-medium leading-relaxed text-[#0D0F14]">
                    {OIK_CONTACT.address}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs text-[#3A404D]">
                      Plus Code: {OIK_CONTACT.plusCode}
                    </span>
                    <button
                      type="button"
                      onClick={() => void copyText(OIK_CONTACT.plusCode, 'plus')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6B23] hover:text-[#0D0F14] transition-colors cursor-pointer"
                    >
                      {copiedKey === 'plus' ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={OIK_CONTACT.mapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-black/15 bg-white px-4 py-2 text-xs font-semibold text-[#0D0F14] transition-colors hover:border-[#9E7C2F] hover:text-[#8C6B23]"
                    >
                      <span>Open in Google Maps</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={OIK_CONTACT.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-black/15 bg-white px-4 py-2 text-xs font-semibold text-[#0D0F14] transition-colors hover:border-[#9E7C2F] hover:text-[#8C6B23]"
                    >
                      <span>WhatsApp Desk</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="border-t border-black/10 pt-5 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#9E7C2F] shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#5C6372]">Direct Line</p>
                  <div className="mt-1 flex flex-wrap items-center gap-4">
                    <a
                      href={OIK_CONTACT.phoneHref}
                      className="font-mono text-xl font-semibold text-[#0D0F14] hover:text-[#8C6B23] transition-colors"
                    >
                      {OIK_CONTACT.phoneRaw}
                    </a>
                    <button
                      type="button"
                      onClick={() => void copyText(OIK_CONTACT.phoneRaw, 'phone')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6B23] hover:text-[#0D0F14] transition-colors cursor-pointer"
                    >
                      {copiedKey === 'phone' ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy number</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Opening Hours Table */}
            <div className="border-t border-black/12 pt-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#9E7C2F]" />
                  <h3 className="text-sm font-semibold text-[#0D0F14]">Opening Hours</h3>
                </div>
                <p className="text-xs font-medium text-[#3A404D]">
                  <span className="font-semibold text-[#0D0F14]">{statusInfo.label}</span>
                  <span aria-hidden="true" className="mx-1.5 text-black/30">
                    ·
                  </span>
                  <span>{statusInfo.detail}</span>
                </p>
              </div>

              <div className="divide-y divide-black/10 border-y border-black/10">
                {OPENING_HOURS.map((entry) => {
                  const isToday = entry.dayIndex === statusInfo.currentDayIndex;
                  return (
                    <div
                      key={entry.day}
                      className={`flex items-start justify-between gap-4 py-3 text-sm ${
                        isToday ? 'text-[#0D0F14] font-semibold' : 'text-[#3A404D]'
                      }`}
                    >
                      <div>
                        <span>{entry.day}</span>
                        {isToday && (
                          <span className="ml-2 text-xs font-medium text-[#8C6B23]">Today</span>
                        )}
                        {entry.holiday && (
                          <p className="text-xs font-normal text-[#646B7A]">
                            ({entry.holiday})
                          </p>
                        )}
                      </div>

                      <div className="text-right font-mono text-xs sm:text-[13px] tabular-nums space-y-0.5">
                        {entry.slots.map((slot) => (
                          <div key={slot}>{slot}</div>
                        ))}
                        {entry.note && (
                          <div className="font-sans text-[11px] font-medium text-[#8C6B23]">
                            {entry.note}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </ArchitecturalReveal>

          {/* Right Column: Obsidian Inquiry Card */}
          <ArchitecturalReveal
            delay={0.12}
            className="lg:col-span-7 rounded-xl bg-[#0D0F14] p-7 sm:p-10 text-[#F5F2EB] border border-white/10"
          >
            <AnimatePresence mode="wait">
              {receipt ? (
                <motion.div
                  key="receipt"
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: LUXURY_EASE }}
                  className="py-8 space-y-6"
                >
                  <CheckCircle2 className="w-11 h-11 text-[#DFC178]" />
                  <div>
                    <p className="font-mono text-xs text-[#DFC178]">
                      Reference · {receipt.referenceCode}
                    </p>
                    <h3 className="mt-2 font-display text-3xl md:text-4xl font-semibold text-[#F5F2EB]">
                      Your consultation request is confirmed.
                    </h3>
                    <p className="mt-3 max-w-lg text-sm md:text-base leading-relaxed text-[#F5F2EB]/75">
                      Thank you, {receipt.name}. Our Port Harcourt property desk has recorded your inquiry for{' '}
                      <span className="text-[#F5F2EB] font-medium">{receipt.service}</span> and will reach out to{' '}
                      <span className="font-mono text-[#DFC178]">{receipt.phone}</span> shortly.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href={OIK_CONTACT.phoneHref}
                      className="oik-cta-sheen inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#C9A44C] px-6 py-3 text-sm font-semibold text-[#090A0D] hover:bg-[#DFC178]"
                    >
                      <span>Call {OIK_CONTACT.phoneDisplay} Now</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="inline-flex min-h-[46px] items-center rounded-md border border-white/20 px-5 py-3 text-sm font-medium text-[#F5F2EB] hover:border-[#C9A44C] hover:text-[#DFC178] cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  id="inquiry-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={(e) => void handleSubmit(e)}
                  noValidate
                  className="space-y-6"
                >
                  <div>
                    <h3 className="font-display text-3xl md:text-4xl font-semibold text-[#F5F2EB]">
                      Request a Private Viewing
                    </h3>
                    <p className="mt-2 text-sm text-[#F5F2EB]/70">
                      Share your preferred service, budget corridor, or viewing time. Direct phone response available 7 days a week.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="oik-name" className="block text-xs font-medium text-[#F5F2EB]/80 mb-2">
                        Full Name
                      </label>
                      <input
                        id="oik-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Chukwuemeka Obi"
                        className="w-full rounded-md border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-white/35 transition-colors focus:border-[#C9A44C] focus:outline-none focus:ring-1 focus:ring-[#C9A44C]"
                      />
                    </div>

                    <div>
                      <label htmlFor="oik-phone" className="block text-xs font-medium text-[#F5F2EB]/80 mb-2">
                        Phone Number
                      </label>
                      <input
                        id="oik-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 0803 313 3990"
                        className="w-full rounded-md border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-mono text-[#F5F2EB] placeholder:font-sans placeholder:text-white/35 transition-colors focus:border-[#C9A44C] focus:outline-none focus:ring-1 focus:ring-[#C9A44C]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="oik-email" className="block text-xs font-medium text-[#F5F2EB]/80 mb-2">
                        Email Address
                      </label>
                      <input
                        id="oik-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-md border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-white/35 transition-colors focus:border-[#C9A44C] focus:outline-none focus:ring-1 focus:ring-[#C9A44C]"
                      />
                    </div>

                    <div>
                      <label htmlFor="oik-service" className="block text-xs font-medium text-[#F5F2EB]/80 mb-2">
                        Service of Interest
                      </label>
                      <select
                        id="oik-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-md border border-white/15 bg-[#161922] px-4 py-3 text-sm text-[#F5F2EB] transition-colors focus:border-[#C9A44C] focus:outline-none focus:ring-1 focus:ring-[#C9A44C]"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#111319] text-[#F5F2EB]">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="oik-message" className="block text-xs font-medium text-[#F5F2EB]/80 mb-2">
                      Property Requirements & Preferred Time
                    </label>
                    <textarea
                      id="oik-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe the location, property type, number of bedrooms or plots, and when you would like to inspect..."
                      className="w-full rounded-md border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-[#F5F2EB] placeholder:text-white/35 transition-colors focus:border-[#C9A44C] focus:outline-none focus:ring-1 focus:ring-[#C9A44C] resize-y"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-md border border-red-500/40 bg-red-950/50 px-4 py-3 text-xs font-medium text-red-200"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-2">
                    <motion.button
                      type="submit"
                      disabled={submitting}
                      whileHover={{ scale: submitting ? 1 : 1.02 }}
                      whileTap={{ scale: submitting ? 1 : 0.98 }}
                      className="oik-cta-sheen inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#C9A44C] px-7 py-3.5 text-sm font-semibold text-[#090A0D] transition-colors hover:bg-[#DFC178] disabled:opacity-60 cursor-pointer whitespace-nowrap"
                    >
                      <span>{submitting ? 'Sending Request…' : 'Confirm Consultation Request'}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </motion.button>

                    <p className="text-xs text-[#F5F2EB]/55">
                      Prefer voice? Call{' '}
                      <a
                        href={OIK_CONTACT.phoneHref}
                        className="font-mono text-[#DFC178] hover:underline"
                      >
                        {OIK_CONTACT.phoneRaw}
                      </a>
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </ArchitecturalReveal>
        </div>
      </div>
    </section>
  );
}
