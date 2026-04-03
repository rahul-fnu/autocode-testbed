import assert from 'node:assert';

// capitalize
function capitalize(s) {
  if (s.length === 0) return s;
  return s[0].toUpperCase() + s.slice(1);
}

assert.strictEqual(capitalize('hello'), 'Hello');
assert.strictEqual(capitalize(''), '');
assert.strictEqual(capitalize('A'), 'A');
assert.strictEqual(capitalize('hello world'), 'Hello world');

// slugify
function slugify(s) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

assert.strictEqual(slugify('Hello World'), 'hello-world');
assert.strictEqual(slugify('  Some  Spaces  '), 'some-spaces');
assert.strictEqual(slugify('foo@bar!baz'), 'foobarbaz');
assert.strictEqual(slugify('already-slugged'), 'already-slugged');
assert.strictEqual(slugify('under_score case'), 'under-score-case');

// truncate
function truncate(s, maxLen) {
  if (s.length <= maxLen) return s;
  return s.slice(0, maxLen - 3) + '...';
}

assert.strictEqual(truncate('hello', 10), 'hello');
assert.strictEqual(truncate('hello world', 5), 'he...');
assert.strictEqual(truncate('abcdef', 6), 'abcdef');
assert.strictEqual(truncate('abcdefg', 6), 'abc...');

console.log('All string tests passed');
