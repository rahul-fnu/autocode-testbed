import assert from 'node:assert';
import { retry } from '../src/retry.ts';

// Test: succeeds on first try
{
  let calls = 0;
  const result = await retry(async () => { calls++; return 'ok'; }, 3, 1);
  assert.strictEqual(result, 'ok');
  assert.strictEqual(calls, 1);
}

// Test: succeeds after retries
{
  let calls = 0;
  const result = await retry(async () => {
    calls++;
    if (calls < 3) throw new Error('fail');
    return 'recovered';
  }, 3, 1);
  assert.strictEqual(result, 'recovered');
  assert.strictEqual(calls, 3);
}

// Test: throws last error after max attempts
{
  let calls = 0;
  try {
    await retry(async () => { calls++; throw new Error(`fail ${calls}`); }, 3, 1);
    assert.fail('should have thrown');
  } catch (err) {
    assert.strictEqual(err.message, 'fail 3');
    assert.strictEqual(calls, 3);
  }
}

// Test: exponential backoff timing
{
  const timestamps = [];
  let calls = 0;
  try {
    await retry(async () => {
      timestamps.push(Date.now());
      calls++;
      throw new Error('fail');
    }, 3, 50);
  } catch {}
  assert.strictEqual(calls, 3);
  const delay1 = timestamps[1] - timestamps[0];
  const delay2 = timestamps[2] - timestamps[1];
  assert.ok(delay1 >= 40, `first delay ${delay1}ms should be ~50ms`);
  assert.ok(delay2 >= 80, `second delay ${delay2}ms should be ~100ms`);
}

console.log('All retry tests passed');
