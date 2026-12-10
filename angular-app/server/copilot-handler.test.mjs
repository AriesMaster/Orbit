import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHandler } from './copilot-handler.mjs';

const token = 'test-only-access-token-not-for-production';
const env = { ORBIT_AI_ENABLED: 'true', GEMINI_API_KEY: 'fake-test-key', ORBIT_AI_ACCESS_TOKEN: token };
const metrics = { total: 12, open: 6, completed: 6, blocked: 1, overdue: 1, dueToday: 1, highPriority: 0 };
const request = (body = { focus: 'risks', metrics }, access = token) => new Request('https://example.invalid/.netlify/functions/copilot', {
  method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + access }, body: JSON.stringify(body),
});

test('disabled and unauthorized requests never invoke the model', async () => {
  const generate = async () => { assert.fail('model must not be called'); };
  assert.equal((await createHandler({ env: {}, generate })(request())).status, 503);
  assert.equal((await createHandler({ env, generate })(request(undefined, 'wrong'))).status, 401);
});
test('rejects invalid metrics and methods', async () => {
  const handler = createHandler({ env, generate: async () => assert.fail('unexpected model call') });
  assert.equal((await handler(request({ focus: 'risks', metrics: { ...metrics, open: 99 } }))).status, 400);
  assert.equal((await handler(new Request('https://example.invalid'))).status, 405);
});
test('forwards only allowed aggregates and returns plain output', async () => {
  const handler = createHandler({ env, generate: async input => {
    assert.deepEqual(input, { focus: 'risks', metrics });
    return 'Review blocked work.';
  } });
  const result = await handler(request({ focus: 'risks', metrics, taskDescriptions: 'not forwarded' }));
  assert.equal(result.status, 200);
  assert.deepEqual(await result.json(), { text: 'Review blocked work.' });
  assert.equal(result.headers.get('cache-control'), 'no-store');
});
test('provider errors do not expose secrets', async () => {
  const handler = createHandler({ env, generate: async () => { throw Error('private provider detail'); } });
  const response = await handler(request());
  assert.equal(response.status, 502);
  assert.doesNotMatch(await response.text(), /private provider detail/);
});
