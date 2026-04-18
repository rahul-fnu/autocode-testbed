import assert from 'node:assert';
import { capitalize, slugify, truncate } from '../src/strings.ts';

// capitalize
assert.strictEqual(capitalize('hello'), 'Hello');
assert.strictEqual(capitalize(''), '');
assert.strictEqual(capitalize('A'), 'A');
assert.strictEqual(capitalize('hello world'), 'Hello world');

// slugify
assert.strictEqual(slugify('Hello World'), 'hello-world');
assert.strictEqual(slugify('  Some  Spaces  '), 'some-spaces');
assert.strictEqual(slugify('foo@bar!baz'), 'foobarbaz');
assert.strictEqual(slugify('already-slugged'), 'already-slugged');
assert.strictEqual(slugify('under_score case'), 'under-score-case');

// truncate
assert.strictEqual(truncate('hello', 10), 'hello');
assert.strictEqual(truncate('hello world', 5), 'he...');
assert.strictEqual(truncate('abcdef', 6), 'abcdef');
assert.strictEqual(truncate('abcdefg', 6), 'abc...');

console.log('All string tests passed');
