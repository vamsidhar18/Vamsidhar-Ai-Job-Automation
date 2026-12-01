const test = require('node:test');
const assert = require('node:assert/strict');
const { analyze, matches } = require('./skill-gap-analyzer');

test('matches complete phrases, not substrings', () => {
  assert.equal(matches('Python and Spring Boot', 'Python'), true);
  assert.equal(matches('JavaScript', 'Java'), false);
  assert.equal(matches('spring   boot', 'Spring Boot'), true);
});
test('identifies matching and missing skills', () => {
  const result = analyze('Built Python APIs on AWS', 'Python, AWS and Kubernetes required');
  assert.equal(result.total, 3);
  assert.equal(result.matched, 2);
  assert.deepEqual(result.missing.map(x => x.skill), ['Kubernetes']);
});
test('no recognized job skills produces null coverage', () => {
  const result = analyze('Python', 'Strong communicator');
  assert.equal(result.coverage, null);
  assert.equal(result.total, 0);
});
