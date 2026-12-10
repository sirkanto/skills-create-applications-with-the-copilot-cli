'use strict';

const { calculate, modulo, power, squareRoot } = require('../calculator');

describe('calculate', () => {
  describe('basic operations', () => {
    test.each([
      [2, '+', 3, 5],
      [10, '-', 4, 6],
      [45, '*', 2, 90],
      [20, '/', 5, 4],
    ])('%s %s %s equals %s', (first, operator, second, result) => {
      expect(calculate(first, operator, second)).toBe(result);
    });

    test('supports decimal numbers', () => {
      expect(calculate(0.1, '+', 0.2)).toBeCloseTo(0.3);
    });

    test('supports negative results and operands', () => {
      expect(calculate(4, '-', 10)).toBe(-6);
      expect(calculate(-3, '*', 2)).toBe(-6);
    });

    test('supports zero operands and fractional division results', () => {
      expect(calculate(0, '+', 5)).toBe(5);
      expect(calculate(7, '*', 0)).toBe(0);
      expect(calculate(1, '/', 4)).toBe(0.25);
    });

    test.each([
      [5, '%', 2, 1],
      [10, '%', 3, 1],
      [2, '**', 3, 8],
    ])('calculates %s %s %s as %s', (first, operator, second, result) => {
      expect(calculate(first, operator, second)).toBe(result);
    });

    test('calculates a square root as a unary operation', () => {
      expect(calculate(9, 'sqrt')).toBe(3);
      expect(calculate(16, 'sqrt')).toBe(4);
    });
  });

  describe('modulo', () => {
    test('returns the remainder of two values', () => {
      expect(modulo(10, 3)).toBe(1);
      expect(modulo(5, 2)).toBe(1);
      expect(modulo(-10, 3)).toBe(-1);
    });

    test('rejects a zero divisor', () => {
      expect(() => modulo(10, 0)).toThrow('Cannot calculate modulo by zero.');
    });
  });

  describe('power', () => {
    test('raises a base to an exponent', () => {
      expect(power(2, 3)).toBe(8);
      expect(power(2, -2)).toBe(0.25);
      expect(power(5, 0)).toBe(1);
    });
  });

  describe('squareRoot', () => {
    test('returns the square root of a non-negative number', () => {
      expect(squareRoot(9)).toBe(3);
      expect(squareRoot(16)).toBe(4);
      expect(squareRoot(0)).toBe(0);
      expect(squareRoot(0.25)).toBe(0.5);
    });

    test('rejects negative values', () => {
      expect(() => squareRoot(-1)).toThrow(
        'Cannot calculate the square root of a negative number.'
      );
    });
  });

  describe('invalid input', () => {
    test.each(['', '   ', 'not a number', 'Infinity'])(
      'rejects an invalid first value: %p',
      (first) => {
        expect(() => calculate(first, '+', 1)).toThrow(
          'The first value must be a finite number.'
        );
      }
    );

    test.each(['', '   ', 'not a number', 'Infinity'])(
      'rejects an invalid second value: %p',
      (second) => {
        expect(() => calculate(1, '+', second)).toThrow(
          'The second value must be a finite number.'
        );
      }
    );

    test.each([0, -0])('rejects division by zero (%p)', (divisor) => {
      expect(() => calculate(1, '/', divisor)).toThrow('Cannot divide by zero.');
    });

    test.each(['//', '@', ''])('rejects unsupported operation %p', (operator) => {
      expect(() => calculate(2, operator, 3)).toThrow(
        'Operation must be one of +, -, *, /, %, **, or sqrt.'
      );
    });
  });
});
