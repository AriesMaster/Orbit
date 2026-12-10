import { createHash, timingSafeEqual } from 'node:crypto';

const FOCUSES = ['all', 'risks', 'priorities', 'progress'];
const KEYS = ['total', 'open', 'completed', 'blocked', 'overdue', 'dueToday', 'highPriority'];
const digest = value => createHash('sha256').update(value).digest();
const json = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });

export function validInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input) || !FOCUSES.includes(input.focus)) return false;
  const m = input.metrics;
  if (!m || typeof m !== 'object' || Array.isArray(m) || Object.keys(m).length !== KEYS.length ||
      !KEYS.every(key => Number.isInteger(m[key]) && m[key] >= 0 && m[key] <= 10000)) return false;
  return m.open + m.completed === m.total && ['blocked', 'overdue', 'dueToday', 'highPriority'].every(key => m[key] <= m.open) &&
    m.overdue + m.dueToday <= m.open;
}

export function createHandler({ env, generate }) {
  return async request => {
    if (request.method !== 'POST') return json(405, { error: 'Method not allowed.' });
    const token = env.ORBIT_AI_ACCESS_TOKEN;
    if (env.ORBIT_AI_ENABLED !== 'true' || !env.GEMINI_API_KEY || !token || token.length < 32) {
      return json(503, { error: 'Generative AI is not enabled. Local insights remain available.' });
    }
    const authorization = request.headers.get('authorization') ?? '';
    if (authorization.length > 1024 || !timingSafeEqual(digest(authorization), digest('Bearer ' + token))) {
      return json(401, { error: 'Valid demo access token required.' });
    }
    if (!(request.headers.get('content-type') ?? '').startsWith('application/json')) return json(415, { error: 'JSON required.' });
    let input;
    try {
      const raw = await request.text();
      if (raw.length > 2048) return json(413, { error: 'Request too large.' });
      input = JSON.parse(raw);
    } catch { return json(400, { error: 'Invalid request.' }); }
    if (!validInput(input)) return json(400, { error: 'Invalid workspace metrics.' });
    // Only allowlisted numeric aggregates and a fixed focus reach the model.
    const metrics = Object.fromEntries(KEYS.map(key => [key, input.metrics[key]]));
    try {
      const text = await generate({ focus: input.focus, metrics });
      if (typeof text !== 'string' || !text.trim()) return json(502, { error: 'No AI response. Try local insights.' });
      return json(200, { text: text.slice(0, 4000) });
    } catch {
      return json(502, { error: 'AI service unavailable. Local insights remain available.' });
    }
  };
}
