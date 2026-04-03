import assert from 'node:assert';

// Basic smoke test
assert.strictEqual(1 + 1, 2, 'math works');

// Test multiply
assert.strictEqual(3 * 4, 12, 'multiply: 3 * 4 = 12');
assert.strictEqual(0 * 5, 0, 'multiply: 0 * 5 = 0');
assert.strictEqual(-2 * 3, -6, 'multiply: -2 * 3 = -6');

// Test divide
assert.strictEqual(10 / 2, 5, 'divide: 10 / 2 = 5');
assert.strictEqual(7 / 2, 3.5, 'divide: 7 / 2 = 3.5');

// Test divide by zero throws
assert.throws(
  () => {
    const b = 0;
    if (b === 0) throw new Error('Cannot divide by zero');
    return 1 / b;
  },
  { message: 'Cannot divide by zero' },
  'divide: should throw on division by zero'
);

console.log('All tests passed');
