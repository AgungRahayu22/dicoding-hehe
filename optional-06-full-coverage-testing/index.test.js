import test from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

test('Menjumlahkan dua angka positif', () => {
  assert.strictEqual(sum(2, 3), 5);
});

test('Mengembalikan 0 jika salah satu parameter bukan number', () => {
  assert.strictEqual(sum('2', 3), 0);
  assert.strictEqual(sum(2, '3'), 0);
});

test('Mengembalikan 0 jika kedua parameter bukan number', () => {
  assert.strictEqual(sum('a', 'b'), 0);
});

test('Mengembalikan 0 jika salah satu angka negatif', () => {
  assert.strictEqual(sum(-1, 5), 0);
  assert.strictEqual(sum(5, -1), 0);
});

test('Mengembalikan 0 jika kedua angka negatif', () => {
  assert.strictEqual(sum(-2, -3), 0);
});
