// Portal sign-in.
//
// Accounts live in the PORTAL_USERS environment variable — a JSON object
// mapping email -> { password, name }, e.g.
//   PORTAL_USERS={"data@jt-group.co.nz":{"password":"<strong-password>","name":"JT Group"}}
// Credentials are validated here, server-side, and never ship in the bundle.

function portalUsers() {
  try {
    return JSON.parse(process.env.PORTAL_USERS || '{}');
  } catch {
    return {};
  }
}

export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { email, password } = req.body || {};
  const user = portalUsers()[String(email || '').trim().toLowerCase()];

  if (!user || !password || user.password !== password) {
    res.status(401).json({ success: false, error: 'Invalid email or password.' });
    return;
  }

  res.status(200).json({ success: true, clientName: user.name || null });
}
