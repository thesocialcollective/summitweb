// Server-side proxy for Blynk device reads.
//
// Device auth tokens live in the BLYNK_TOKENS environment variable — a JSON
// object mapping machine id -> Blynk token, e.g.
//   BLYNK_TOKENS={"jt_machine_01":"<token>","jt_machine_02":"<token>"}
// Tokens never reach the browser bundle; the client only knows machine ids.

const BLYNK_BASE = 'https://blynk.cloud/external/api';
const PIN_RE = /^V\d{1,3}$/;

function machineTokens() {
  try {
    return JSON.parse(process.env.BLYNK_TOKENS || '{}');
  } catch {
    return {};
  }
}

export default async function handler(req, res) {
  const { machine, op = 'get', pin = '', pins = '' } = req.query;
  const token = machineTokens()[machine];
  if (!token) {
    res.status(404).send('Unknown machine');
    return;
  }

  let url;
  if (op === 'connected') {
    url = `${BLYNK_BASE}/isHardwareConnected?token=${token}`;
  } else if (pin) {
    if (!PIN_RE.test(pin)) {
      res.status(400).send('Bad pin');
      return;
    }
    url = `${BLYNK_BASE}/get?token=${token}&pin=${pin}`;
  } else {
    const list = String(pins).split(',').filter((p) => PIN_RE.test(p));
    if (list.length === 0) {
      res.status(400).send('No pins');
      return;
    }
    // Blynk batch syntax: /get?token=X&V11&V13 -> JSON keyed by pin
    url = `${BLYNK_BASE}/get?token=${token}&${list.join('&')}`;
  }

  try {
    const upstream = await fetch(url);
    const body = await upstream.text();
    res.status(upstream.status);
    res.setHeader('content-type', upstream.headers.get('content-type') || 'text/plain');
    res.setHeader('cache-control', 'no-store');
    res.send(body);
  } catch {
    res.status(502).send('Upstream error');
  }
}
