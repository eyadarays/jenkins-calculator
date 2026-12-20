'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const calc = require('../src/calculator');

describe('add', () => {
  it('adds two positive numbers', () => assert.equal(calc.add(2, 3), 5));
  it('adds negative numbers', () => assert.equal(calc.add(-4, -6), -10));
  it('adds decimals', () => assert.ok(Math.abs(calc.add(0.1, 0.2) - 0.3) < 1e-9));
});

describe('subtract', () => {
  it('subtracts two numbers', () => assert.equal(calc.subtract(10, 4), 6));
  it('returns a negative result', () => assert.equal(calc.subtract(3, 8), -5));
});

describe('multiply', () => {
  it('multiplies two numbers', () => assert.equal(calc.multiply(6, 7), 42));
  it('multiplies by zero', () => assert.equal(calc.multiply(99, 0), 0));
});

describe('divide', () => {
  it('divides two numbers', () => assert.equal(calc.divide(20, 4), 5));
  it('returns a fraction', () => assert.equal(calc.divide(1, 4), 0.25));
  it('throws when dividing by zero', () => {
    assert.throws(() => calc.divide(5, 0), { name: 'RangeError', message: 'Cannot divide by zero' });
  });
});

describe('power', () => {
  it('raises to a power', () => assert.equal(calc.power(2, 10), 1024));
  it('handles exponent zero', () => assert.equal(calc.power(7, 0), 1));
});

describe('squareRoot', () => {
  it('returns the square root', () => assert.equal(calc.squareRoot(81), 9));
  it('throws for negative numbers', () => assert.throws(() => calc.squareRoot(-1), RangeError));
});

describe('factorial', () => {
  it('computes 5!', () => assert.equal(calc.factorial(5), 120));
  it('computes 0! as 1', () => assert.equal(calc.factorial(0), 1));
  it('rejects non-integers', () => assert.throws(() => calc.factorial(2.5), RangeError));
});

describe('input validation', () => {
  it('rejects non-number input', () => assert.throws(() => calc.add('2', 3), TypeError));
  it('rejects NaN', () => assert.throws(() => calc.multiply(NaN, 3), TypeError));
});
