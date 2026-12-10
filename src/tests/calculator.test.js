'use strict';

const { calculate } = require('../calculator');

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

    test.each(['%', '**', ''])('rejects unsupported operation %p', (operator) => {
      expect(() => calculate(2, operator, 3)).toThrow(
        'Operation must be one of +, -, *, or /.'
      );
    });
  });
});
