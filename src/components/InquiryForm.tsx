import { useState, useEffect } from 'react';
import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../data/brandexData';

interface InquiryFormProps {
  defaultService?: string;
  defaultMessage?: string;
  heading?: string;
  subtitle?: string;
  submitLabel?: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export function InquiryForm({
  defaultService = 'TradeMark Registration',
  defaultMessage = '',
  heading = 'Submit Your Request',
  subtitle = 'Preview form: validate your inquiry details here before sending via WhatsApp or email.',
  submitLabel = 'Submit Request',
}: InquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    service: defaultService,
    message: defaultMessage,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      service: defaultService || prev.service,
      message: defaultMessage !== undefined && defaultMessage !== '' ? defaultMessage : prev.message,
    }));
  }, [defaultService, defaultMessage]);

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim().length < 7) next.phone = 'Please enter a valid phone or WhatsApp number.';
    if (form.message.trim().length < 10) {
      next.message = 'Please briefly describe your request (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    // Preview-only form handling: no live submission sent until owner approves
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello Brandex.pk, my name is ${form.name || 'a prospective client'}. Service: ${form.service}. ${form.message}`
  );
  const emailSubject = encodeURIComponent(`Brandex.pk Inquiry: ${form.service}`);
  const emailBody = encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nPhone/WhatsApp: ${form.phone}\nService: ${form.service}\n\nDetails:\n${form.message}`
  );
  const mailtoUrl = `${CONTACT_INFO.emailHref}&subject=${emailSubject}&body=${emailBody}`;

  if (submitted) {
    return (
      <div className="bg-white border border-[#e4dfef] rounded-xl p-6 sm:p-8 animate-journal-reveal">
        <div className="w-11 h-11 rounded-full bg-[#f5f3fa] flex items-center justify-center mb-4">
          <CheckCircle2 className="w-6 h-6 text-[#231e5c]" aria-hidden="true" />
        </div>
        <h3 className="font-display text-2xl text-[#231e5c] mb-2">
          Thank you, {form.name.trim()}.
        </h3>
        <p className="text-sm text-[#49445a] leading-relaxed mb-5">
          This preview form validated your inquiry regarding <strong className="font-sans text-[#231e5c]">{form.service}</strong> (test mode—no external submission was sent automatically). Send directly via WhatsApp or email <a href={mailtoUrl} className="text-[#c4540c] underline underline-offset-2">{CONTACT_INFO.email}</a> (CC: {CONTACT_INFO.ccEmail}).
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`${CONTACT_INFO.whatsappHref}?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#231e5c] hover:bg-[#1a1647] rounded-md transition-colors bx-hover-glow"
          >
            <MessageCircle className="w-4 h-4 text-[#ed791f]" aria-hidden="true" />
            <span>Open in WhatsApp</span>
          </a>
          <a
            href={mailtoUrl}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#ed791f] hover:bg-[#d96712] rounded-md transition-colors bx-hover-glow"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Send via Email</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setForm({
                name: '',
                email: '',
                phone: '',
                service: defaultService,
                message: '',
              });
            }}
            className="px-4 py-2.5 text-sm font-medium text-[#231e5c] border border-[#e4dfef] hover:border-[#231e5c] rounded-md transition-colors cursor-pointer"
          >
            Edit / New Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#e4dfef] rounded-xl p-6 sm:p-8 space-y-5"
    >
      <div>
        <h3 className="font-display text-2xl text-[#231e5c]">{heading}</h3>
        <p className="text-sm text-[#5b5869] mt-1 leading-relaxed">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="inquiry-name" className="block text-xs font-medium text-[#231e5c] mb-1.5">
            Full Name *
          </label>
          <input
            id="inquiry-name"
            type="text"
            value={form.name}
            onChange={(e) => {
              setForm({ ...form, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            placeholder="Your name"
            className={`w-full h-11 px-3.5 text-sm text-[#231e5c] bg-[#f5f3fa] border rounded-md transition-colors focus:bg-white ${
              errors.name ? 'border-[#c4540c]' : 'border-[#e4dfef] focus:border-[#231e5c]'
            }`}
          />
          {errors.name && <p className="mt-1 font-sans text-xs text-[#c4540c]">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="inquiry-phone" className="block text-xs font-medium text-[#231e5c] mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            id="inquiry-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => {
              setForm({ ...form, phone: e.target.value });
              if (errors.phone) setErrors({ ...errors, phone: undefined });
            }}
            placeholder="+92-3XX-XXXXXXX"
            className={`w-full h-11 px-3.5 text-sm text-[#231e5c] bg-[#f5f3fa] border rounded-md transition-colors focus:bg-white tabular-nums ${
              errors.phone ? 'border-[#c4540c]' : 'border-[#e4dfef] focus:border-[#231e5c]'
            }`}
          />
          {errors.phone && <p className="mt-1 font-sans text-xs text-[#c4540c]">{errors.phone}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="inquiry-email" className="block text-xs font-medium text-[#231e5c] mb-1.5">
            Email Address *
          </label>
          <input
            id="inquiry-email"
            type="email"
            value={form.email}
            onChange={(e) => {
              setForm({ ...form, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            placeholder="you@company.com"
            className={`w-full h-11 px-3.5 text-sm text-[#231e5c] bg-[#f5f3fa] border rounded-md transition-colors focus:bg-white ${
              errors.email ? 'border-[#c4540c]' : 'border-[#e4dfef] focus:border-[#231e5c]'
            }`}
          />
          {errors.email && <p className="mt-1 font-sans text-xs text-[#c4540c]">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="inquiry-service" className="block text-xs font-medium text-[#231e5c] mb-1.5">
            Service Required
          </label>
          <select
            id="inquiry-service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="w-full h-11 px-3.5 text-sm text-[#231e5c] bg-[#f5f3fa] border border-[#e4dfef] rounded-md focus:border-[#231e5c] focus:bg-white cursor-pointer"
          >
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="General Legal Inquiry">General Legal Inquiry</option>
            <option value="Careers / Internship">Careers / Internship</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="inquiry-message" className="block text-xs font-medium text-[#231e5c] mb-1.5">
          Details of Your Request *
        </label>
        <textarea
          id="inquiry-message"
          rows={4}
          value={form.message}
          onChange={(e) => {
            setForm({ ...form, message: e.target.value });
            if (errors.message) setErrors({ ...errors, message: undefined });
          }}
          placeholder="Tell us your brand name, business activity, or compliance question..."
          className={`w-full p-3.5 text-sm text-[#231e5c] bg-[#f5f3fa] border rounded-md transition-colors focus:bg-white resize-y ${
            errors.message ? 'border-[#c4540c]' : 'border-[#e4dfef] focus:border-[#231e5c]'
          }`}
        />
        {errors.message && <p className="mt-1 font-sans text-xs text-[#c4540c]">{errors.message}</p>}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#ed791f] hover:bg-[#d96712] rounded-md transition-colors cursor-pointer whitespace-nowrap"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{submitLabel}</span>
        </button>

        <span className="font-sans text-xs text-[#5b5869]">
          Test-only preview · Direct call:{' '}
          <a href={CONTACT_INFO.primaryTel} className="font-semibold text-[#231e5c] hover:text-[#c4540c] tabular-nums">
            {CONTACT_INFO.primaryPhone}
          </a>
        </span>
      </div>
    </form>
  );
}
