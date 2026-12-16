module.exports = async function handler(req, res) {
  const origin = String(req.headers.origin || '');
  const allowed = origin === 'https://monotrans.vercel.app' || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin);
  res.setHeader('Access-Control-Allow-Origin', allowed ? origin : 'https://monotrans.vercel.app');
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(204).end();

  const poId = String(req.query.poId || '').replace(/\D/g, '');
  const storeCode = String(req.query.storeCode || '').replace(/[^A-Za-z0-9_-]/g, '');
  if (!poId) return res.status(400).json({ error: 'Missing poId' });

  try {
    const qs = storeCode ? `poId=${poId}&storeCode=${encodeURIComponent(storeCode)}` : `poId=${poId}`;
    const upstream = await fetch(`https://webservices.al-dawaa.com/drs/pdf.return.php?${qs}`);
    if (!upstream.ok) return res.status(upstream.status).json({ error: `Upstream ${upstream.status}` });
    const html = await upstream.text();
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300');
    return res.status(200).send(html);
  } catch (e) {
    return res.status(502).json({ error: e.message || 'Fetch failed' });
  }
};
