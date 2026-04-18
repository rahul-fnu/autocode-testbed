import assert from 'node:assert';
import { add, subtract, multiply, divide } from '../src/math.ts';

// Test add
assert.strictEqual(add(1, 1), 2, 'add: 1 + 1 = 2');

// Test subtract
assert.strictEqual(subtract(5, 3), 2, 'subtract: 5 - 3 = 2');

// Test multiply
assert.strictEqual(multiply(3, 4), 12, 'multiply: 3 * 4 = 12');
assert.strictEqual(multiply(0, 5), 0, 'multiply: 0 * 5 = 0');
assert.strictEqual(multiply(-2, 3), -6, 'multiply: -2 * 3 = -6');

// Test divide
assert.strictEqual(divide(10, 2), 5, 'divide: 10 / 2 = 5');
assert.strictEqual(divide(7, 2), 3.5, 'divide: 7 / 2 = 3.5');

// Test divide by zero throws
assert.throws(
  () => divide(1, 0),
  { message: 'Cannot divide by zero' },
  'divide: should throw on division by zero'
);

console.log('All tests passed');
