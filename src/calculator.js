#!/usr/bin/env node
'use strict';

const readline = require('node:readline/promises');

// Supported operations: addition (+), subtraction (-), multiplication (*), and division (/).
function calculate(first, operator, second) {
  const left = Number(first);
  const right = Number(second);

  if (!String(first).trim() || !Number.isFinite(left)) {
    throw new Error('The first value must be a finite number.');
  }
  if (!String(second).trim() || !Number.isFinite(right)) {
    throw new Error('The second value must be a finite number.');
  }

  switch (operator) {
    case '+':
      return left + right;
    case '-':
      return left - right;
    case '*':
      return left * right;
    case '/':
      if (right === 0) {
        throw new Error('Cannot divide by zero.');
      }
      return left / right;
    default:
      throw new Error('Operation must be one of +, -, *, or /.');
  }
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length > 0) {
    if (args.length !== 3) {
      throw new Error('Usage: node src/calculator.js <number> <operator> <number>');
    }

    console.log(calculate(args[0], args[1], args[2]));
    return;
  }

  const terminal = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    const lines = terminal[Symbol.asyncIterator]();
    const ask = async (prompt) => {
      process.stdout.write(prompt);
      const { value, done } = await lines.next();
      if (done) {
        throw new Error('Expected three lines of input.');
      }
      return value;
    };

    const first = await ask('First number: ');
    const operator = await ask('Operation (+, -, *, /): ');
    const second = await ask('Second number: ');
    console.log(`Result: ${calculate(first, operator, second)}`);
  } finally {
    terminal.close();
  }
}

if (require.main === module) {
  main().catch((error) => {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
  });
}

module.exports = { calculate };
