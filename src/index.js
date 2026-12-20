'use strict';

// Command-line entry point: node src/index.js <operation> <a> [b]
// Example: node src/index.js add 2 3  ->  5

const calculator = require('./calculator');

function main(argv) {
  const [operation, ...rawArgs] = argv;
  const fn = calculator[operation];
  if (typeof fn !== 'function') {
    console.log(`Usage: node src/index.js <operation> <a> [b]`);
    console.log(`Operations: ${Object.keys(calculator).join(', ')}`);
    return 1;
  }
  try {
    console.log(fn(...rawArgs.map(Number)));
    return 0;
  } catch (err) {
    console.error(`Error: ${err.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { main };
