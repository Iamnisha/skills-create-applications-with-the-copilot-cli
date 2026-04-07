const Calculator = require('../calculator');

describe('Calculator', () => {
  let calculator;

  beforeEach(() => {
    calculator = new Calculator();
  });

  describe('Addition', () => {
    test('should add two positive numbers', () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    test('should add two negative numbers', () => {
      expect(calculator.add(-5, -3)).toBe(-8);
    });

    test('should add a positive and a negative number', () => {
      expect(calculator.add(10, -4)).toBe(6);
    });

    test('should add zero', () => {
      expect(calculator.add(0, 5)).toBe(5);
    });

    test('should add two zeros', () => {
      expect(calculator.add(0, 0)).toBe(0);
    });

    test('should add large numbers', () => {
      expect(calculator.add(999999, 1)).toBe(1000000);
    });

    test('should add decimal numbers', () => {
      expect(calculator.add(2.5, 3.5)).toBe(6);
    });
  });

  describe('Subtraction', () => {
    test('should subtract two positive numbers', () => {
      expect(calculator.subtract(10, 4)).toBe(6);
    });

    test('should subtract and get a negative result', () => {
      expect(calculator.subtract(5, 10)).toBe(-5);
    });

    test('should subtract two negative numbers', () => {
      expect(calculator.subtract(-5, -3)).toBe(-2);
    });

    test('should subtract zero', () => {
      expect(calculator.subtract(10, 0)).toBe(10);
    });

    test('should subtract from zero', () => {
      expect(calculator.subtract(0, 5)).toBe(-5);
    });

    test('should subtract identical numbers', () => {
      expect(calculator.subtract(7, 7)).toBe(0);
    });

    test('should subtract decimal numbers', () => {
      expect(calculator.subtract(10.5, 4.2)).toBeCloseTo(6.3);
    });
  });

  describe('Multiplication', () => {
    test('should multiply two positive numbers', () => {
      expect(calculator.multiply(45, 2)).toBe(90);
    });

    test('should multiply by zero', () => {
      expect(calculator.multiply(100, 0)).toBe(0);
    });

    test('should multiply two negative numbers', () => {
      expect(calculator.multiply(-5, -3)).toBe(15);
    });

    test('should multiply a positive and a negative number', () => {
      expect(calculator.multiply(5, -3)).toBe(-15);
    });

    test('should multiply by one', () => {
      expect(calculator.multiply(42, 1)).toBe(42);
    });

    test('should multiply large numbers', () => {
      expect(calculator.multiply(1000, 1000)).toBe(1000000);
    });

    test('should multiply decimal numbers', () => {
      expect(calculator.multiply(2.5, 4)).toBe(10);
    });

    test('should multiply fractional numbers', () => {
      expect(calculator.multiply(0.5, 0.5)).toBeCloseTo(0.25);
    });
  });

  describe('Division', () => {
    test('should divide two positive numbers', () => {
      expect(calculator.divide(20, 5)).toBe(4);
    });

    test('should divide and get a decimal result', () => {
      expect(calculator.divide(10, 3)).toBeCloseTo(3.333, 2);
    });

    test('should divide by one', () => {
      expect(calculator.divide(42, 1)).toBe(42);
    });

    test('should divide negative by negative', () => {
      expect(calculator.divide(-10, -2)).toBe(5);
    });

    test('should divide positive by negative', () => {
      expect(calculator.divide(10, -2)).toBe(-5);
    });

    test('should divide negative by positive', () => {
      expect(calculator.divide(-10, 2)).toBe(-5);
    });

    test('should divide zero by a number', () => {
      expect(calculator.divide(0, 5)).toBe(0);
    });

    test('should throw error when dividing by zero', () => {
      expect(() => {
        calculator.divide(10, 0);
      }).toThrow('Cannot divide by zero');
    });

    test('should throw error when dividing by zero (negative dividend)', () => {
      expect(() => {
        calculator.divide(-10, 0);
      }).toThrow('Cannot divide by zero');
    });

    test('should divide decimal numbers', () => {
      expect(calculator.divide(10.5, 3.5)).toBeCloseTo(3);
    });

    test('should divide large numbers', () => {
      expect(calculator.divide(1000000, 1000)).toBe(1000);
    });
  });

  describe('Image examples verification', () => {
    test('should solve 2 + 3 = 5', () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    test('should solve 10 - 4 = 6', () => {
      expect(calculator.subtract(10, 4)).toBe(6);
    });

    test('should solve 45 * 2 = 90', () => {
      expect(calculator.multiply(45, 2)).toBe(90);
    });

    test('should solve 20 / 5 = 4', () => {
      expect(calculator.divide(20, 5)).toBe(4);
    });
  });
});
