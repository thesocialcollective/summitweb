// Shared pieces of the enquiry form, which appears twice — as the compact
// block at the bottom of the homepage and as the full form on /contact.
import { useState } from 'react';
import { sendEnquiry, CONTACT_EMAIL } from '../../services/sendEnquiry';

export { CONTACT_EMAIL };

export const socials = [
  { href: 'http://www.facebook.com/summitbwt', label: 'Facebook', path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
  { href: 'https://www.linkedin.com/company/summitbwt', label: 'LinkedIn', path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' },
  { href: `mailto:${CONTACT_EMAIL}`, label: 'Email', path: 'M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-.904.732-1.636 1.636-1.636h.832L12 11.367l9.532-7.546h.832c.904 0 1.636.732 1.636 1.636z' },
];

export const inputClass =
  'w-full bg-transparent border-b border-white/15 py-2 text-white text-[15px] font-light placeholder-white/25 focus:border-white/60 outline-none transition-colors';
export const labelClass =
  'block text-white/35 text-[11px] font-light uppercase tracking-[0.2em] mb-1.5';

export const socialLinkProps = (href) =>
  href.startsWith('mailto')
    ? {}
    : { target: '_blank', rel: 'noopener noreferrer' };

/**
 * Form state and submission for both enquiry forms.
 *
 * `status` is one of:
 *   idle    — nothing submitted yet
 *   sending — request in flight
 *   sent    — the relay accepted the enquiry
 *   mailto  — the relay was unreachable, so the visitor's mail client was
 *             opened instead. Previously this case reset the button back to
 *             "Send enquiry" with no explanation, which read as a silent
 *             failure even though an enquiry had been drafted.
 */
export function useEnquiryForm(initial) {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState('idle');

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    const result = await sendEnquiry(form);
    setStatus(result);
    if (result === 'sent') setForm(initial);
  };

  return { form, status, update, handleSubmit };
}

export function statusMessage(status) {
  if (status === 'sent') return "Thanks — we'll be in touch.";
  if (status === 'mailto') {
    return `We couldn't reach the server, so we've opened your email app. If nothing happened, email us at ${CONTACT_EMAIL}.`;
  }
  return '';
}

export function buttonLabel(status) {
  if (status === 'sending') return 'Sending…';
  if (status === 'sent') return 'Sent';
  return 'Send enquiry';
}
