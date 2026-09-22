// Contact form relay.
//
// Sends the enquiry by email via Resend (https://resend.com) using
// RESEND_API_KEY; delivery address comes from CONTACT_TO_EMAIL. When the key
// is not configured the endpoint returns 501 and the site falls back to a
// mailto: link, so the form never silently drops an enquiry.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    res.status(501).json({ error: 'Contact endpoint not configured' });
    return;
  }

  const { name = '', email = '', company = '', message = '' } = req.body || {};
  if (!message.trim() && !email.trim()) {
    res.status(400).json({ error: 'Empty enquiry' });
    return;
  }

  const text = [
    message,
    '',
    '—',
    name && `Name: ${name}`,
    email && `Email: ${email}`,
    company && `Company: ${company}`,
  ]
    .filter(Boolean)
    .join('\n');

  try {
    const upstream = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || 'website@summitbwt.com',
        to: [process.env.CONTACT_TO_EMAIL || 'ray@summitbwt.com'],
        reply_to: email || undefined,
        subject: `Website enquiry from ${name || 'the Summit website'}`,
        text,
      }),
    });
    if (!upstream.ok) {
      res.status(502).json({ error: 'Send failed' });
      return;
    }
    res.status(200).json({ success: true });
  } catch {
    res.status(502).json({ error: 'Send failed' });
  }
}
