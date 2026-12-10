import { createHandler } from '../../server/copilot-handler.mjs';

export const config = {
  rateLimit: { action: 'rate_limit', aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 5 },
};

export default createHandler({
  env: process.env,
  generate: async ({ focus, metrics }) => {
    const [{ genkit }, { googleAI }] = await Promise.all([import('genkit'), import('@genkit-ai/google-genai')]);
    const ai = genkit({ plugins: [googleAI({ apiKey: process.env.GEMINI_API_KEY })] });
    const response = await ai.generate({
      model: googleAI.model(process.env.ORBIT_GEMINI_MODEL || 'gemini-flash-lite-latest'),
      system: 'You are Orbit, a project management assistant. Use only the supplied aggregate demo metrics. Explain limitations, never invent tasks, people, causes, dates or history. Give a concise briefing and up to three practical recommendations. Do not claim to have changed anything. Output plain text only.',
      prompt: JSON.stringify({ focus, metrics, reference: 'Fixed demo snapshot; deadline counts are relative to 10 Dec 2026.' }),
      config: { maxOutputTokens: 800, temperature: 0.2 },
    });
    return response.text;
  },
});
