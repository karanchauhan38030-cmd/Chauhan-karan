import {useState, type FormEvent} from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {PERSONAL_INFO} from '../data/portfolioData';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (data.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject (at least 3 characters).';
    }
    if (data.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({...prev, [field]: value}));
    if (errors[field]) {
      setErrors((prev) => ({...prev, [field]: undefined}));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
    setValues(INITIAL_VALUES);
  };

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const getMailtoLink = (data: FormValues) => {
    const subject = encodeURIComponent(data.subject);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`,
    );
    return `mailto:${PERSONAL_INFO.contact.email}?subject=${subject}&body=${body}`;
  };

  const getWhatsAppLink = (data: FormValues) => {
    const text = encodeURIComponent(
      `Hello Chauhan Karan, my name is ${data.name} (${data.email}). Subject: ${data.subject}\n\n${data.message}`,
    );
    return `${PERSONAL_INFO.contact.whatsappUrl}?text=${text}`;
  };

  return (
    <section
      id="contact"
      className="bg-gradient-to-b from-white via-[#F5F9FF] to-[#EDF4FF]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#2563EB] uppercase">
            Contact
          </p>
          <h2 className="mt-3 text-balance font-[var(--font-display)] text-2xl font-bold tracking-tight text-[#171717] sm:text-3xl">
            Let&apos;s Work Together
          </h2>
          <p className="mt-3 text-base text-neutral-600">
            Have a project, internship, or opportunity? Let&apos;s connect and create something meaningful.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between rounded-2xl border border-blue-100/90 bg-white/80 p-6 backdrop-blur-md shadow-[0_8px_30px_rgba(37,99,235,0.06)] sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#171717]">
                Contact Information
              </h3>
              <p className="mt-1.5 text-sm text-neutral-500">
                Reach out directly via WhatsApp, phone, or email.
              </p>

              <dl className="mt-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-neutral-500">Name &amp; Location</dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#171717]">
                      {PERSONAL_INFO.contact.name} · {PERSONAL_INFO.contact.location}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-neutral-500">Phone</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#171717] tabular-nums">
                        <a
                          href={`tel:+${PERSONAL_INFO.contact.phoneRaw}`}
                          className="transition-colors hover:text-[#2563EB]"
                        >
                          {PERSONAL_INFO.contact.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.contact.phoneDisplay, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-white text-neutral-500 transition-colors hover:bg-blue-50 hover:text-[#171717]"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="text-xs text-neutral-500">Email</dt>
                      <dd className="mt-0.5 truncate text-sm font-medium text-[#171717]">
                        <a
                          href={`mailto:${PERSONAL_INFO.contact.email}`}
                          className="transition-colors hover:text-[#2563EB]"
                        >
                          {PERSONAL_INFO.contact.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.contact.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-white text-neutral-500 transition-colors hover:bg-blue-50 hover:text-[#171717]"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </dl>
            </div>

            <div className="mt-8 border-t border-blue-100/70 pt-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={PERSONAL_INFO.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white shadow-[0_6px_18px_rgba(37,99,235,0.2)] transition-all hover:bg-[#1D4ED8] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>

                <a
                  href={`mailto:${PERSONAL_INFO.contact.email}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-blue-100 bg-white px-4 py-2.5 text-sm font-medium text-[#171717] transition-colors hover:border-blue-200 hover:bg-blue-50/50 whitespace-nowrap"
                >
                  <Mail className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                  Email Me
                </a>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 pt-2 text-xs text-neutral-500">
                <a
                  href={PERSONAL_INFO.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Editable Instagram profile placeholder"
                  className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-neutral-600 transition-colors hover:text-[#2563EB]"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>Instagram ({PERSONAL_INFO.contact.instagramHandle})</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>

                <a
                  href={PERSONAL_INFO.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Editable LinkedIn profile placeholder"
                  className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-neutral-600 transition-colors hover:text-[#2563EB]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-blue-100/90 bg-white/80 p-6 backdrop-blur-md shadow-[0_8px_30px_rgba(37,99,235,0.06)] sm:p-8 lg:col-span-7">
            {submittedData ? (
              <div className="flex h-full flex-col justify-center py-6">
                <div className="flex items-center gap-3 text-emerald-700">
                  <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <h3 className="font-[var(--font-display)] text-xl font-semibold text-[#171717]">
                    Message Ready to Send
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  Thank you, <span className="font-medium text-[#171717]">{submittedData.name}</span>. Your message has been validated. Choose your preferred channel below to send it directly to Chauhan Karan:
                </p>

                <div className="mt-5 rounded-xl border border-blue-100 bg-[#F8FAFF] p-4 text-sm text-neutral-700">
                  <p className="font-medium text-[#171717]">{submittedData.subject}</p>
                  <p className="mt-1 whitespace-pre-line text-neutral-600">{submittedData.message}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={getMailtoLink(submittedData)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Send via Email
                  </a>

                  <a
                    href={getWhatsAppLink(submittedData)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-blue-100 bg-white px-5 py-2.5 text-sm font-medium text-[#171717] transition-colors hover:bg-blue-50/50"
                  >
                    <MessageCircle className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    Send via WhatsApp
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="inline-flex min-h-[44px] items-center justify-center px-4 py-2.5 text-sm font-medium text-neutral-500 transition-colors hover:text-[#171717]"
                  >
                    Write Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#171717]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`mt-1.5 block w-full rounded-lg border bg-white/90 px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-neutral-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 ${
                        errors.name
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-blue-100 focus:border-[#2563EB]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#171717]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`mt-1.5 block w-full rounded-lg border bg-white/90 px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-neutral-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 ${
                        errors.email
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-blue-100 focus:border-[#2563EB]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#171717]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Project inquiry or opportunity"
                    value={values.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className={`mt-1.5 block w-full rounded-lg border bg-white/90 px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-neutral-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 ${
                      errors.subject
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-blue-100 focus:border-[#2563EB]'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#171717]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Tell me about your project, goals, or role..."
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`mt-1.5 block w-full resize-y rounded-lg border bg-white/90 px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-neutral-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 ${
                      errors.message
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-blue-100 focus:border-[#2563EB]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-2.5 text-sm font-medium text-white shadow-[0_6px_18px_rgba(37,99,235,0.2)] transition-all duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
