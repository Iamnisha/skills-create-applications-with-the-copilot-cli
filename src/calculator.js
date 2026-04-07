#!/usr/bin/env node

/**
 * Node.js CLI Calculator
 * 
 * Supported Operations:
 * - Addition: add(a, b)
 * - Subtraction: subtract(a, b)
 * - Multiplication: multiply(a, b)
 * - Division: divide(a, b)
 */

class Calculator {
  /**
   * Addition operation
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Sum of a and b
   */
  add(a, b) {
    return a + b;
  }

  /**
   * Subtraction operation
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Difference of a and b
   */
  subtract(a, b) {
    return a - b;
  }

  /**
   * Multiplication operation
   * @param {number} a - First number
   * @param {number} b - Second number
   * @returns {number} Product of a and b
   */
  multiply(a, b) {
    return a * b;
  }

  /**
   * Division operation
   * @param {number} a - First number (dividend)
   * @param {number} b - Second number (divisor)
   * @returns {number} Quotient of a divided by b
   * @throws {Error} If attempting to divide by zero
   */
  divide(a, b) {
    if (b === 0) {
      throw new Error('Cannot divide by zero');
    }
    return a / b;
  }
}

module.exports = Calculator;

// CLI interface
if (require.main === module) {
  const args = process.argv.slice(2);

  if (args.length < 3) {
    console.log('Usage: calculator.js <operation> <number1> <number2>');
    console.log('');
    console.log('Supported operations:');
    console.log('  add        - Addition');
    console.log('  subtract   - Subtraction');
    console.log('  multiply   - Multiplication');
    console.log('  divide     - Division');
    console.log('');
    console.log('Example: calculator.js add 5 3');
    process.exit(1);
  }

  const [operation, num1, num2] = args;
  const a = parseFloat(num1);
  const b = parseFloat(num2);

  if (isNaN(a) || isNaN(b)) {
    console.error('Error: Both arguments must be valid numbers');
    process.exit(1);
  }

  const calc = new Calculator();
  let result;

  try {
    switch (operation.toLowerCase()) {
      case 'add':
        result = calc.add(a, b);
        console.log(`${a} + ${b} = ${result}`);
        break;
      case 'subtract':
        result = calc.subtract(a, b);
        console.log(`${a} - ${b} = ${result}`);
        break;
      case 'multiply':
        result = calc.multiply(a, b);
        console.log(`${a} × ${b} = ${result}`);
        break;
      case 'divide':
        result = calc.divide(a, b);
        console.log(`${a} ÷ ${b} = ${result}`);
        break;
      default:
        console.error(`Error: Unknown operation '${operation}'`);
        console.log('Supported operations: add, subtract, multiply, divide');
        process.exit(1);
    }
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}
