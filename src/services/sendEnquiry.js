// Submits a contact enquiry to the serverless relay (api/contact.js). If the
// endpoint is unavailable or unconfigured, it falls back to opening the
// visitor's mail client so an enquiry is never silently dropped.
export const CONTACT_EMAIL = 'ray@summitbwt.com';

function enquiryBody({ name, email, company, message }) {
  return [
    message,
    '',
    '—',
    name && `Name: ${name}`,
    email && `Email: ${email}`,
    company && `Company: ${company}`,
  ]
    .filter(Boolean)
    .join('\n');
}

function mailtoFallback(form) {
  const subject = `Website enquiry from ${form.name || 'the Summit website'}`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(enquiryBody(form))}`;
}

/**
 * @returns {Promise<'sent' | 'mailto'>} 'sent' if the relay accepted it,
 * 'mailto' if it fell back to opening the mail client.
 */
export async function sendEnquiry(form) {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) return 'sent';
  } catch {
    // network error / no endpoint in dev — fall through
  }
  mailtoFallback(form);
  return 'mailto';
}
