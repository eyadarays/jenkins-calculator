'use strict';

/**
 * Simple calculator module used for the CI/CD (Jenkins) assignment.
 * Every function validates its inputs and throws on invalid operations.
 */

function assertNumbers(...values) {
  for (const v of values) {
    if (typeof v !== 'number' || Number.isNaN(v)) {
      throw new TypeError(`Expected a number but got: ${v}`);
    }
  }
}

function add(a, b) {
  assertNumbers(a, b);
  return a + b;
}

function subtract(a, b) {
  assertNumbers(a, b);
  return a - b;
}

function multiply(a, b) {
  assertNumbers(a, b);
  return a * b;
}

function divide(a, b) {
  assertNumbers(a, b);
  if (b === 0) {
    throw new RangeError('Cannot divide by zero');
  }
  return a / b;
}

function power(base, exponent) {
  assertNumbers(base, exponent);
  return base ** exponent;
}

function squareRoot(x) {
  assertNumbers(x);
  if (x < 0) {
    throw new RangeError('Cannot take the square root of a negative number');
  }
  return Math.sqrt(x);
}

function factorial(n) {
  assertNumbers(n);
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError('Factorial is only defined for non-negative integers');
  }
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

module.exports = { add, subtract, multiply, divide, power, squareRoot, factorial };
