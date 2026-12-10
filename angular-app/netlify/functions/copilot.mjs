import { createHandler } from '../../server/copilot-handler.mjs';
import { createGeminiGenerator } from '../../server/gemini-generator.mjs';

export const config = {
  rateLimit: { action: 'rate_limit', aggregateBy: ['ip', 'domain'], windowSize: 60, windowLimit: 5 },
};

export default createHandler({ env: process.env, generate: createGeminiGenerator({ env: process.env }) });
