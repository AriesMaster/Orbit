import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGeminiGenerator } from './gemini-generator.mjs';

const env = { GEMINI_API_KEY: 'test-key-only', ORBIT_GEMINI_MODEL: 'gemini-flash-lite-latest' };
const input = { focus: 'risks', metrics: { total: 12, open: 6 } };

test('sends authenticated server-side REST request and returns only answer text', async () => {
  const generate = createGeminiGenerator({ env, fetchImpl: async (url, options) => {
    assert.equal(url, 'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent');
    assert.equal(options.headers['x-goog-api-key'], env.GEMINI_API_KEY);
    assert.equal(options.redirect, 'error');
    assert.equal(options.method, 'POST');
    const body = JSON.parse(options.body);
    assert.equal(body.generationConfig.maxOutputTokens, 800);
    assert.deepEqual(JSON.parse(body.contents[0].parts[0].text).metrics, input.metrics);
    assert.ok(body.systemInstruction.parts[0].text.includes('never invent'));
    return Response.json({ candidates: [{ content: { parts: [{ thought: true, text: 'private thought' }, { text: 'Review blocked work.' }] } }] });
  } });
  assert.equal(await generate(input), 'Review blocked work.');
});
test('rejects provider errors and missing content', async () => {
  for (const response of [new Response('provider error', { status: 429 }), Response.json({ candidates: [] })]) {
    const generate = createGeminiGenerator({ env, fetchImpl: async () => response });
    await assert.rejects(generate(input));
  }
});
test('rejects invalid model names before network access', async () => {
  const generate = createGeminiGenerator({ env: { ...env, ORBIT_GEMINI_MODEL: '../../bad' }, fetchImpl: async () => assert.fail('unexpected network call') });
  await assert.rejects(generate(input));
});
