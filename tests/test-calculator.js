import assert from 'node:assert';
import { Calculator } from '../src/calculator.ts';

const calc = new Calculator();

assert.strictEqual(calc.add(2, 3), 5);
assert.strictEqual(calc.add(-1, 1), 0);

assert.strictEqual(calc.subtract(10, 4), 6);
assert.strictEqual(calc.subtract(0, 5), -5);

assert.strictEqual(calc.multiply(3, 4), 12);
assert.strictEqual(calc.multiply(-2, 5), -10);

assert.strictEqual(calc.divide(10, 2), 5);
assert.strictEqual(calc.divide(7, 2), 3.5);

assert.throws(() => calc.divide(1, 0), /Division by zero/);

console.log('All calculator tests passed');
