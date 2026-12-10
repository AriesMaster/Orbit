const SYSTEM = 'You are Orbit, a project management assistant. Use only supplied aggregate demo metrics. Explain limitations, never invent tasks, people, causes, dates or history. Give a concise briefing and up to three practical recommendations. Do not claim to have changed anything. Output plain text only.';

export function createGeminiGenerator({ env, fetchImpl = fetch }) {
  return async ({ focus, metrics }) => {
    const model = env.ORBIT_GEMINI_MODEL || 'gemini-flash-lite-latest';
    if (!/^gemini-[a-z0-9.-]+$/.test(model)) throw new Error('Invalid model configuration');
    const response = await fetchImpl('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent', {
      method: 'POST',
      redirect: 'error',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM }] },
        contents: [{ role: 'user', parts: [{ text: JSON.stringify({ focus, metrics, reference: 'Fixed demo snapshot; deadline counts are relative to 10 Dec 2026.' }) }] }],
        generationConfig: { maxOutputTokens: 800, temperature: 0.2 },
      }),
      signal: AbortSignal.timeout(18000),
    });
    if (!response.ok) throw new Error('Gemini provider request failed');
    const data = await response.json();
    const candidate = data?.candidates?.[0];
    if (!candidate || !Array.isArray(candidate.content?.parts)) throw new Error('No Gemini content returned');
    const text = candidate.content.parts.filter(part => typeof part?.text === 'string' && part.thought !== true).map(part => part.text).join('\n').trim();
    if (!text) throw new Error('No Gemini text returned');
    return text.slice(0, 4000);
  };
}
