'use client';

import { Clock, Mail, MapPin, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { NavPill } from '@/components/home/NavPill';

const CONTACT_DETAILS = [
  { Icon: Mail, label: 'matildecosta.freelancing@gmail.com' },
  { Icon: MapPin, label: 'Lisbon, PT · Open to remote work' },
  { Icon: Clock, label: 'Response within 48 hours' },
  { Icon: MessageSquare, label: 'Open to new projects' },
];

const SERVICE_OPTIONS = [
  { value: '', label: 'Select a service' },
  { value: 'react', label: 'Web Development' },
  { value: 'webflow', label: 'Landing Page/Site' },
  { value: 'debugging', label: 'Frontend Debugging' },
  { value: 'documentation', label: 'Documentation Services' },
  { value: 'other', label: 'Other/Multiple Services' },
];

const fieldClasses =
  'w-full rounded-[8px] border border-[#F4EFF1] bg-[#FDFDFD]/75 px-3 py-2 text-sm text-black placeholder:text-black/60 focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 transition-colors md:rounded-[10px] lg:rounded-[12px]';

export function ContactFormContent() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus({
          type: 'success',
          message: "Thank you for reaching out! I'll get back to you within 48 hours.",
        });
        setFormData({ name: '', email: '', service: '', message: '' });
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.error || 'Failed to send message. Please try again.',
        });
      }
    } catch {
      setSubmitStatus({
        type: 'error',
        message: 'Network error. Please try again or email me directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="mb-1 text-base font-semibold text-black lg:text-lg">Let&apos;s work together</h3>
        <p className="text-sm font-light text-black/70 lg:text-base">
          If you know what you need or just want to have a first conversation, I&apos;d love to
          hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-1.5 text-xs text-black sm:grid-cols-2 sm:gap-x-6 sm:gap-y-2 md:text-sm">
        {CONTACT_DETAILS.map(({ Icon, label }) => (
          <div key={label} className="flex min-w-0 items-center gap-1.5 md:gap-2">
            <Icon size={14} className="h-3.5 w-3.5 shrink-0 text-primary md:h-4 md:w-4" />
            <span className="truncate">{label}</span>
          </div>
        ))}
      </div>

      <div className="h-px bg-primary/10" aria-hidden="true" />

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-black">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium">
              Your Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className={fieldClasses}
              placeholder="Jane Doe"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className={fieldClasses}
              placeholder="jane@example.com"
            />
          </div>
        </div>

        <div>
          <label htmlFor="service" className="mb-1 block text-sm font-medium">
            Service Interested In
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
            className={`${fieldClasses} appearance-none`}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="message" className="mb-1 block text-sm font-medium">
            Project Details
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className={`${fieldClasses} resize-none`}
            placeholder="Tell me about your project, timeline, and any specific requirements..."
          />
        </div>

        {/* Always in the DOM so screen readers announce the message when it appears
            (the negative margin cancels the form gap while it is empty). */}
        <div role="status" aria-live="polite" className="empty:-mt-4">
          {submitStatus.type && (
            <p
              className={`text-sm ${
                submitStatus.type === 'success' ? 'text-green-700' : 'text-red-700'
              }`}
            >
              {submitStatus.message}
            </p>
          )}
        </div>

        <NavPill
          label={isSubmitting ? 'Sending...' : 'Contact'}
          type="submit"
          variant="inverted"
          disabled={isSubmitting}
          className="w-full"
        />
      </form>
    </div>
  );
}
