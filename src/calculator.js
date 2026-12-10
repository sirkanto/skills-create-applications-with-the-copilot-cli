#!/usr/bin/env node
'use strict';

const readline = require('node:readline/promises');

function toFiniteNumber(value, name) {
  const number = Number(value);
  if (!String(value).trim() || !Number.isFinite(number)) {
    throw new Error(`${name} must be a finite number.`);
  }
  return number;
}

function modulo(a, b) {
  const dividend = toFiniteNumber(a, 'The first value');
  const divisor = toFiniteNumber(b, 'The second value');
  if (divisor === 0) {
    throw new Error('Cannot calculate modulo by zero.');
  }
  return dividend % divisor;
}

function power(base, exponent) {
  const value = toFiniteNumber(base, 'The base');
  const powerOf = toFiniteNumber(exponent, 'The exponent');
  return value ** powerOf;
}

function squareRoot(n) {
  const value = toFiniteNumber(n, 'The value');
  if (value < 0) {
    throw new Error('Cannot calculate the square root of a negative number.');
  }
  return Math.sqrt(value);
}

// Supported operations: addition (+), subtraction (-), multiplication (*), division (/),
// modulo (%), exponentiation (**), and square root (sqrt).
function calculate(first, operator, second) {
  if (operator === 'sqrt') {
    return squareRoot(first);
  }

  const left = toFiniteNumber(first, 'The first value');
  const right = toFiniteNumber(second, 'The second value');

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
    case '%':
      return modulo(left, right);
    case '**':
      return power(left, right);
    default:
      throw new Error('Operation must be one of +, -, *, /, %, **, or sqrt.');
  }
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length > 0) {
    if (args.length === 2 && args[1] === 'sqrt') {
      console.log(calculate(args[0], args[1]));
      return;
    }
    if (args.length !== 3) {
      throw new Error(
        'Usage: node src/calculator.js <number> sqrt | <number> <operator> <number>'
      );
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
        throw new Error('Expected more input.');
      }
      return value;
    };

    const first = await ask('First number: ');
    const operator = await ask('Operation (+, -, *, /, %, **, sqrt): ');
    if (operator === 'sqrt') {
      console.log(`Result: ${calculate(first, operator)}`);
    } else {
      const second = await ask('Second number: ');
      console.log(`Result: ${calculate(first, operator, second)}`);
    }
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

module.exports = { calculate, modulo, power, squareRoot };
