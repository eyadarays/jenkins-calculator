'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { main } = require('../src/index');

describe('command-line interface', () => {
  it('returns 0 for a valid operation', () => assert.equal(main(['add', '2', '3']), 0));
  it('returns 1 for an unknown operation', () => assert.equal(main(['modulo', '2', '3']), 1));
  it('returns 1 when the operation throws', () => assert.equal(main(['divide', '1', '0']), 1));
});
