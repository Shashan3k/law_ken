import { useState, type FormEvent } from 'react';
import { AlertCircle, Check, Copy, ExternalLink, Info } from 'lucide-react';
import { FIRM_INFO } from '../data/chambersData';
import { PageBanner } from '../components/PageBanner';

interface FormErrors {
  fullName?: string;
  email?: string;
  contactNumber?: string;
  subject?: string;
  message?: string;
  acknowledged?: string;
}

export function ContactPage() {
  const [copied, setCopied] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [acknowledged, setAcknowledged] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`KEN Advocates, ${FIRM_INFO.address}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!contactNumber.trim()) {
      next.contactNumber = 'Please enter a contact telephone number.';
    }
    if (!subject) {
      next.subject = 'Please select the nature of your query.';
    }
    if (!message.trim()) {
      next.message = 'Please enter a brief non-confidential message.';
    }
    if (!acknowledged) {
      next.acknowledged =
        'You must confirm that you have read the disclaimer and that this inquiry is self-initiated.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setContactNumber('');
    setSubject('');
    setMessage('');
    setAcknowledged(false);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="bg-[#F7F5EF]">
      <PageBanner
        eyebrow={FIRM_INFO.locationLabel}
        title="Chambers & Contact Information"
      />

      {/* Chambers Address & Map Grid */}
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Address & Particulars */}
          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E5E0D5] rounded-[2px] p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <h2 className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#101D32]">
                Chambers Address
              </h2>
              <div className="mt-3 h-px w-8 bg-[#B69A62]" aria-hidden="true" />
              <address className="not-italic mt-5 font-serif text-[24px] leading-[1.4] text-[#101D32]">
                KEN Advocates
                <span className="block mt-1 font-sans text-[16px] leading-[1.65] text-[#343B46]">
                  {FIRM_INFO.address}
                </span>
              </address>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="focus-ring-light inline-flex min-h-[44px] items-center gap-2 px-3.5 py-2 border border-[#E5E0D5] bg-[#F7F5EF] rounded-[2px] font-sans text-[13px] font-medium text-[#101D32] hover:border-[#B69A62] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#101D32]" strokeWidth={1.5} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#B69A62]" strokeWidth={1.35} />
                      <span>Copy address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <dl className="mt-8 pt-6 border-t border-[#E5E0D5] space-y-5">
              <div>
                <dt className="font-sans text-[11px] font-medium tracking-[0.14em] uppercase text-[#101D32]">
                  Telephone
                </dt>
                <dd className="mt-1 font-sans text-[14.5px] italic text-[#343B46]">
                  {FIRM_INFO.telephonePlaceholder}
                  <span className="ml-2 text-[11px] not-italic tracking-[0.12em] uppercase text-[#343B46]">
                    (To be verified)
                  </span>
                </dd>
              </div>

              <div>
                <dt className="font-sans text-[11px] font-medium tracking-[0.14em] uppercase text-[#101D32]">
                  Electronic Mail
                </dt>
                <dd className="mt-1 font-sans text-[15px]">
                  <a
                    href={`mailto:${FIRM_INFO.email}`}
                    className="focus-ring-light text-[#101D32] underline underline-offset-4 decoration-[#B69A62]"
                  >
                    {FIRM_INFO.email}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="font-sans text-[11px] font-medium tracking-[0.14em] uppercase text-[#101D32]">
                  Office Hours
                </dt>
                <dd className="mt-1 font-sans text-[15px] text-[#343B46]">
                  {FIRM_INFO.officeHours}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Muted Precinct Map Schematic */}
          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E5E0D5] rounded-[2px] p-5 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-[#E5E0D5]">
                <span className="font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#101D32]">
                  George Town · Parry’s Corner Precinct
                </span>
                <span className="font-sans text-[12px] text-[#343B46] tabular-nums">
                  13.0897° N, 80.2877° E
                </span>
              </div>

              {/* Desaturated Monochrome Cartographic SVG */}
              <div className="mt-4 border border-[#E5E0D5] bg-[#F7F5EF] aspect-[16/10] w-full overflow-hidden">
                <svg
                  viewBox="0 0 640 400"
                  className="h-full w-full"
                  role="img"
                  aria-label="Schematic street reference showing Moore Street, Parry's Corner, and the High Court of Judicature at Madras in George Town, Chennai"
                >
                  <rect width="640" height="400" fill="#F7F5EF" />
                  {/* Grid blocks */}
                  <g stroke="#E5E0D5" strokeWidth="1">
                    <line x1="0" y1="80" x2="640" y2="80" />
                    <line x1="0" y1="160" x2="640" y2="160" />
                    <line x1="0" y1="240" x2="640" y2="240" />
                    <line x1="0" y1="320" x2="640" y2="320" />
                    <line x1="120" y1="0" x2="120" y2="400" />
                    <line x1="260" y1="0" x2="260" y2="400" />
                    <line x1="400" y1="0" x2="400" y2="400" />
                    <line x1="530" y1="0" x2="530" y2="400" />
                  </g>

                  {/* Principal Streets */}
                  <g stroke="#FFFFFF" strokeWidth="10" fill="none">
                    <line x1="260" y1="0" x2="260" y2="400" />
                    <line x1="0" y1="220" x2="640" y2="220" />
                    <line x1="400" y1="0" x2="400" y2="400" />
                    <line x1="0" y1="115" x2="640" y2="115" />
                  </g>
                  <g stroke="#D6D0C4" strokeWidth="1.2" fill="none">
                    <line x1="260" y1="0" x2="260" y2="400" />
                    <line x1="0" y1="220" x2="640" y2="220" />
                    <line x1="400" y1="0" x2="400" y2="400" />
                    <line x1="0" y1="115" x2="640" y2="115" />
                  </g>

                  {/* Madras High Court Campus Block */}
                  <rect
                    x="284"
                    y="246"
                    width="180"
                    height="112"
                    fill="#101D32"
                    fillOpacity="0.06"
                    stroke="#858B95"
                    strokeWidth="1"
                  />
                  <text
                    x="374"
                    y="298"
                    textAnchor="middle"
                    fill="#101D32"
                    fontSize="11"
                    fontFamily="Manrope, sans-serif"
                    letterSpacing="1.6"
                  >
                    HIGH COURT OF JUDICATURE
                  </text>
                  <text
                    x="374"
                    y="316"
                    textAnchor="middle"
                    fill="#343B46"
                    fontSize="10"
                    fontFamily="Manrope, sans-serif"
                    letterSpacing="1.2"
                  >
                    AT MADRAS
                  </text>

                  {/* Street Labels */}
                  <text
                    x="248"
                    y="170"
                    textAnchor="end"
                    fill="#343B46"
                    fontSize="10"
                    fontFamily="Manrope, sans-serif"
                    letterSpacing="1.5"
                  >
                    MOORE STREET
                  </text>
                  <text
                    x="130"
                    y="212"
                    fill="#343B46"
                    fontSize="10"
                    fontFamily="Manrope, sans-serif"
                    letterSpacing="1.5"
                  >
                    NSC BOSE ROAD · PARRY’S CORNER
                  </text>
                  <text
                    x="412"
                    y="108"
                    fill="#343B46"
                    fontSize="10"
                    fontFamily="Manrope, sans-serif"
                    letterSpacing="1.5"
                  >
                    RAJAJI SALAI
                  </text>

                  {/* Chambers Pin */}
                  <circle cx="260" cy="145" r="14" fill="#B69A62" fillOpacity="0.22" />
                  <circle cx="260" cy="145" r="6" fill="#101D32" stroke="#F7F5EF" strokeWidth="2" />
                  <rect
                    x="104"
                    y="124"
                    width="136"
                    height="36"
                    fill="#101D32"
                    rx="1"
                  />
                  <text
                    x="172"
                    y="141"
                    textAnchor="middle"
                    fill="#F7F5EF"
                    fontSize="10"
                    fontFamily="Cormorant Garamond, serif"
                    letterSpacing="1.4"
                    fontWeight="600"
                  >
                    KEN ADVOCATES
                  </text>
                  <text
                    x="172"
                    y="153"
                    textAnchor="middle"
                    fill="#C7AD7A"
                    fontSize="8.5"
                    fontFamily="Manrope, sans-serif"
                  >
                    No. 148, Moore Street
                  </text>
                </svg>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E5E0D5] flex items-center justify-between">
              <span className="font-sans text-[13px] text-[#343B46]">
                George Town, Chennai – 600001
              </span>
              <a
                href="https://maps.google.com/?q=148+Moore+Street+Parrys+Corner+George+Town+Chennai+600001"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring-light inline-flex items-center gap-1.5 font-sans text-[13px] font-medium text-[#101D32] border-b border-[#B69A62] pb-0.5"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#B69A62]" strokeWidth={1.35} />
              </a>
            </div>
          </div>
        </div>

        {/* General Inquiry Form */}
        <section className="mt-12 bg-[#FFFFFF] border border-[#E5E0D5] rounded-[2px] p-7 sm:p-10">
          <div className="max-w-[780px]">
            <h2 className="font-serif text-[30px] sm:text-[34px] font-medium text-[#101D32]">
              General Inquiry Form
            </h2>
            <div className="mt-3 h-px w-10 bg-[#B69A62]" aria-hidden="true" />

            {/* Prominent Warning Panel Above Form — EXACT TEXT */}
            <div
              className="mt-6 border border-[#B69A62] bg-[#F7F5EF] px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-3.5"
              role="note"
            >
              <Info className="h-5 w-5 text-[#101D32] shrink-0 mt-0.5" strokeWidth={1.35} aria-hidden="true" />
              <p className="font-sans text-[14.5px] leading-[1.65] text-[#101D32]">
                {FIRM_INFO.contactWarningText}
              </p>
            </div>

            {submitted ? (
              <div
                className="mt-8 border border-[#E5E0D5] bg-[#F7F5EF] p-7 sm:p-8"
                role="status"
                aria-live="polite"
              >
                <div className="flex items-center gap-2.5 text-[#101D32]">
                  <Check className="h-5 w-5 text-[#B69A62]" strokeWidth={1.6} />
                  <h3 className="font-serif text-[24px] font-medium">
                    Your inquiry has been received.
                  </h3>
                </div>
                <p className="mt-3 font-sans text-[15px] leading-[1.65] text-[#343B46]">
                  Thank you for writing to KEN Advocates. Please note that transmitting this inquiry does not create an advocate–client relationship.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="focus-ring-light mt-6 inline-flex min-h-[44px] items-center px-5 py-2.5 border border-[#101D32] bg-[#FFFFFF] text-[#101D32] font-sans text-[14px] font-medium rounded-[2px] hover:bg-[#F7F5EF] transition-colors cursor-pointer"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="block font-sans text-[12px] font-medium tracking-[0.12em] uppercase text-[#101D32] mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-full-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                      className={`focus-ring-light w-full min-h-[44px] px-3.5 py-2.5 bg-[#FFFFFF] border rounded-[2px] font-sans text-[15px] text-[#101D32] ${
                        errors.fullName ? 'border-[#101D32]' : 'border-[#E5E0D5]'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="error-full-name"
                        className="mt-1.5 flex items-center gap-1.5 font-sans text-[13px] text-[#101D32]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 text-[#B69A62] shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-sans text-[12px] font-medium tracking-[0.12em] uppercase text-[#101D32] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`focus-ring-light w-full min-h-[44px] px-3.5 py-2.5 bg-[#FFFFFF] border rounded-[2px] font-sans text-[15px] text-[#101D32] ${
                        errors.email ? 'border-[#101D32]' : 'border-[#E5E0D5]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="error-email"
                        className="mt-1.5 flex items-center gap-1.5 font-sans text-[13px] text-[#101D32]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 text-[#B69A62] shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Contact Number */}
                  <div>
                    <label
                      htmlFor="contact-number"
                      className="block font-sans text-[12px] font-medium tracking-[0.12em] uppercase text-[#101D32] mb-2"
                    >
                      Contact Number
                    </label>
                    <input
                      id="contact-number"
                      type="tel"
                      value={contactNumber}
                      onChange={(e) => {
                        setContactNumber(e.target.value);
                        if (errors.contactNumber)
                          setErrors((prev) => ({ ...prev, contactNumber: undefined }));
                      }}
                      aria-invalid={Boolean(errors.contactNumber)}
                      aria-describedby={errors.contactNumber ? 'error-contact-number' : undefined}
                      className={`focus-ring-light w-full min-h-[44px] px-3.5 py-2.5 bg-[#FFFFFF] border rounded-[2px] font-sans text-[15px] text-[#101D32] ${
                        errors.contactNumber ? 'border-[#101D32]' : 'border-[#E5E0D5]'
                      }`}
                    />
                    {errors.contactNumber && (
                      <p
                        id="error-contact-number"
                        className="mt-1.5 flex items-center gap-1.5 font-sans text-[13px] text-[#101D32]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 text-[#B69A62] shrink-0" />
                        <span>{errors.contactNumber}</span>
                      </p>
                    )}
                  </div>

                  {/* Subject / Nature of Query */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-sans text-[12px] font-medium tracking-[0.12em] uppercase text-[#101D32] mb-2"
                    >
                      Subject / Nature of Query
                    </label>
                    <select
                      id="contact-subject"
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                      }}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'error-subject' : undefined}
                      className={`focus-ring-light w-full min-h-[44px] px-3.5 py-2.5 bg-[#FFFFFF] border rounded-[2px] font-sans text-[15px] text-[#101D32] ${
                        errors.subject ? 'border-[#101D32]' : 'border-[#E5E0D5]'
                      }`}
                    >
                      <option value="">Select nature of query</option>
                      <option value="General Information">General Information</option>
                      <option value="Academic & Publications">Academic & Publications</option>
                      <option value="Careers & Internships">Careers & Internships</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.subject && (
                      <p
                        id="error-subject"
                        className="mt-1.5 flex items-center gap-1.5 font-sans text-[13px] text-[#101D32]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 text-[#B69A62] shrink-0" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Brief Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-sans text-[12px] font-medium tracking-[0.12em] uppercase text-[#101D32] mb-2"
                  >
                    Brief Message (Non-Confidential)
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className={`focus-ring-light w-full px-3.5 py-3 bg-[#FFFFFF] border rounded-[2px] font-sans text-[15px] leading-[1.6] text-[#101D32] ${
                      errors.message ? 'border-[#101D32]' : 'border-[#E5E0D5]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      className="mt-1.5 flex items-center gap-1.5 font-sans text-[13px] text-[#101D32]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 text-[#B69A62] shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Unticked Acknowledgement Checkbox */}
                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={acknowledged}
                      onChange={(e) => {
                        setAcknowledged(e.target.checked);
                        if (errors.acknowledged)
                          setErrors((prev) => ({ ...prev, acknowledged: undefined }));
                      }}
                      className="focus-ring-light mt-1 h-4 w-4 accent-[#101D32] shrink-0 cursor-pointer"
                    />
                    <span className="font-sans text-[14px] leading-[1.6] text-[#343B46]">
                      I acknowledge the disclaimer above and confirm that this inquiry is self-initiated, contains no confidential or privileged material, and does not create an advocate–client relationship.
                    </span>
                  </label>
                  {errors.acknowledged && (
                    <p className="mt-2 flex items-center gap-1.5 font-sans text-[13px] text-[#101D32]">
                      <AlertCircle className="h-3.5 w-3.5 text-[#B69A62] shrink-0" />
                      <span>{errors.acknowledged}</span>
                    </p>
                  )}
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="focus-ring-light min-h-[44px] px-7 py-3 bg-[#101D32] text-[#F7F5EF] font-sans text-[14px] font-medium tracking-[0.04em] rounded-[2px] hover:bg-[#0A1424] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {submitting ? 'Submitting…' : 'Submit Inquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
