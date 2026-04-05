import assert from 'node:assert';
import { Calculator } from '../src/calculator.ts';

const calc = new Calculator();

// History starts empty
assert.deepStrictEqual(calc.getHistory(), []);

// Operations push to history
calc.add(2, 3);
calc.subtract(10, 4);
calc.multiply(3, 4);
calc.divide(10, 2);

const history = calc.getHistory();
assert.strictEqual(history.length, 4);

assert.deepStrictEqual(history[0], { operation: 'add', a: 2, b: 3, result: 5 });
assert.deepStrictEqual(history[1], { operation: 'subtract', a: 10, b: 4, result: 6 });
assert.deepStrictEqual(history[2], { operation: 'multiply', a: 3, b: 4, result: 12 });
assert.deepStrictEqual(history[3], { operation: 'divide', a: 10, b: 2, result: 5 });

// clearHistory resets
calc.clearHistory();
assert.deepStrictEqual(calc.getHistory(), []);

// Failed divide does not push to history
try { calc.divide(1, 0); } catch (_) {}
assert.deepStrictEqual(calc.getHistory(), []);

console.log('All history tests passed');
