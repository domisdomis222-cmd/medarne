import test from 'node:test';
import assert from 'node:assert/strict';
import { validateSymptomDescription } from './validation.mjs';

test('atmeta tuščią ir trumpesnį nei 10 simbolių aprašymą', () => {
  assert.equal(validateSymptomDescription(''), false);
  assert.equal(validateSymptomDescription('123456789'), false);
  assert.equal(validateSymptomDescription('   123456789   '), false);
});

test('priima 10–500 simbolių aprašymą', () => {
  assert.equal(validateSymptomDescription('1234567890'), true);
  assert.equal(validateSymptomDescription('x'.repeat(500)), true);
});

test('atmeta daugiau nei 500 simbolių', () => {
  assert.equal(validateSymptomDescription('x'.repeat(501)), false);
});
