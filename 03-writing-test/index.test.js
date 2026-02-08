import test from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('sum should return correct result when adding two positive numbers', () => {
  assert.strictEqual(sum(2, 3), 5);
});

test('sum should return correct result when adding negative numbers', () => {
  assert.strictEqual(sum(-2, -3), -5);
});

test('sum should return correct result when adding positive and negative numbers', () => {
  assert.strictEqual(sum(5, -3), 2);
});

test('sum should return correct result when adding zero', () => {
  assert.strictEqual(sum(5, 0), 5);
});
