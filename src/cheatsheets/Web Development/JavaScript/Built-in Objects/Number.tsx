import { type Components } from "../../../../components/Documentation"

export const JSNumber: Components[] = [
    {
        title: 'What is JavaScript Number?', definitions: [
            'In JavaScript, **Number** is a built-in object and a primitive data type used to represent and perform operations on numerical values.',
            <ul>It allows developers to work with:
                <li>Integers (whole numbers)</li>
                <li>Floating-point numbers (decimal numbers)</li>
                <li>Positive and negative numbers</li>
                <li>Zero</li>
                <li>Special numerical values such as `Infinity`, `-Infinity`, and `NaN`</li>
            </ul>
        ], example: {
            codeExample: {code: `let age = 20;          // 20 is an integer.
let price = 99.50;     // 99.50 is a floating-point number.
let temperature = -5;  // -5 is a negative number.
let score = 0;         // 0 represents zero.`}, 
            explanation: 'JavaScript uses the IEEE 754 double-precision 64-bit floating-point format for its ordinary `Number` type. It does not have separate everyday `int` and `float` primitive types.'
        }
    }, {
        title: 'JavaScript Number Syntax', lists: [
            {
                title: 'A. Declaring a Number Variable', definition: 'A number variable stores a numerical value that can be used in calculations and other operations.', example: {
                    syntax: {codeSyntax: `let variableName = number;`}, 
                    codeExample: {code: `let age = 18;\n\nconsole.log(age);`},
                    outputExample: {outputCode: `18`},
                    explanation: 'The variable `age` stores the number `18`. The `console.log()` statement displays its value in the console.'
                }
            }, {
                title: 'B. Using the Number() Function', definition: 'The `Number()` function converts a value into a JavaScript number.', examples: [{
                    syntax: {codeSyntax: `Number(value);`}, 
                    codeExample: {code: `let number = Number("100");

console.log(number);
console.log(typeof number);`},
                    outputExample: {outputCode: `100\nnumber`, explanations: [
                        '`"100"` is initially a string.',
                        '`Number("100")` converts it into the numeric value `100`.',
                        '`typeof` identifies the resulting data type as `number`.'
                    ]}
                }, {
                    description: 'If the value cannot be converted into a valid number, `Number()` returns `NaN`',
                    codeExample: {code: `console.log(Number("Hello"));`},
                    outputExample: {outputCode: `NaN`},
                }]
            }, {
                title: 'C. Using Number.parseInt()', definition: '`Number.parseInt()` converts a string into an integer by reading its initial numeric portion.', examples: [{
                    syntax: {codeSyntax: `Number.parseInt(string, radix);`, explanations: [
                        '**`string`** - Value to be parsed.',
                        '**`radix`** - Optional number base, usually `10` for decimal.'
                    ]}, codeExample: {code: `let result = Number.parseInt("25.75", 10);\n\nconsole.log(result);`},
                    outputExample: {outputCode: `25`},
                    explanation: 'The `parseInt()` method reads the integer portion and stops at the decimal point. Therefore, the result is `25`, not `25.75`.'
                }, {
                    codeExample: {code: `console.log(Number.parseInt("150px", 10));`},
                    outputExample: {outputCode: `150`}
                }]
            }, {
                title: 'D. Using Number.parseFloat()', definition: '`Number.parseFloat()` converts a string into a floating-point number.', examples: [{
                    syntax: {codeSyntax: `Number.parseFloat(string);`}, 
                    codeExample: {code: `let price = Number.parseFloat("99.95");\n\nconsole.log(price);`},
                    outputExample: {outputCode: `99.95`},
                    explanation: 'The method reads the numeric portion of the string, including its decimal portion, and returns a number.'
                }, {
                    codeExample: {code: `console.log(Number.parseFloat("12.50 pesos"));`},
                    outputExample: {outputCode: `12.5`},
                    explanation: 'The trailing text is ignored once parsing can no longer continue.'
                }]
            }
        ]
    }, {
        title: 'JavaScript Number Static Methods', definition: 'Static methods are called directly using the `Number` object instead of a numerical variable.', lists: [
            {
                title: 'A. `Number.isInteger()`', definition: 'Checks whether a given value is an integer.', example: {
                    syntax: {codeSyntax: `Number.isInteger(value);`}, 
                    codeExample: {code: `console.log(Number.isInteger(25));\nconsole.log(Number.isInteger(25.5));`},
                    outputExample: {outputCode: `true\nfalse`}, explanations: [
                        '`25` is an integer, so the result is `true`.',
                        '`25.5` contains a fractional part, so the result is `false`.'
                    ]
                }
            }, {
                title: 'B. `Number.isNaN()`', definition: 'Checks whether a value is specifically the special numerical value `NaN` (Not-a-Number).', example: {
                    syntax: {codeSyntax: `Number.isNaN(value);`}, 
                    codeExample: {code: `console.log(Number.isNaN(NaN));
console.log(Number.isNaN(100));
console.log(Number.isNaN("Hello"));`},
                    outputExample: {outputCode: `true\nfalse\nfalse`},
                    explanations: [
                        '`NaN` returns `true`.',
                        '`100` returns `false`.',
                        '`"Hello"` returns `false` because it is a string, not the actual numerical `NaN` value.'
                    ]
                }
            }, {
                title: 'C. `Number.isFinite()`', definition: 'Checks whether a value is a finite number, meaning it is neither `Infinity`, `-Infinity`, nor `NaN`.', example: {
                    syntax: {codeSyntax: `Number.isFinite(value);`}, 
                    codeExample: {code: `console.log(Number.isFinite(100));
console.log(Number.isFinite(Infinity));
console.log(Number.isFinite(NaN));`},
                    outputExample: {outputCode: `true\nfalse\nfalse`},
                    explanation: 'The method returns `true` only when the supplied value is a finite number.'
                }
            }, {
                title: 'D. `Number.isSafeInteger()`', definition: 'Checks whether a value is an integer that can be represented safely and precisely by JavaScript.', example: {
                    syntax: {codeSyntax: `Number.isSafeInteger(value);`}, 
                    codeExample: {code: `console.log(Number.isSafeInteger(100));
console.log(Number.isSafeInteger(1.5));
console.log(Number.isSafeInteger(9007199254740992));`},
                    outputExample: {outputCode: `true\nfalse\nfalse`},
                    explanations: [
                        '`100` is a safe integer.',
                        '`1.5` is not an integer.',
                        '`9007199254740992` exceeds JavaScript\'s maximum safe integer.',
                        'The safe integer range is: `-9007199254740991` to `9007199254740991`'
                    ]
                }
            }
        ]
    }, {
        title: 'JavaScript Number Instance Methods', definition: 'Instance methods are methods called on a numerical value or variable.', lists: [
            {
                title: 'A. `toFixed()`', definition: 'Converts a number into a string with a specified number of digits after the decimal point.', examples: [{
                    syntax: {codeSyntax: `number.toFixed(digits);`}, 
                    codeExample: {code: `let price = 99.5678;\n\nconsole.log(price.toFixed(2));`},
                    outputExample: {outputCode: `99.57`},
                    explanation: 'The `toFixed(2)` method formats the number to two decimal places. It rounds the value and returns a string.'
                }, {
                    codeExample: {code: `let amount = 150;\n\nconsole.log(amount.toFixed(3));`},
                    outputExample: {outputCode: `150.000`},
                }]
            }, {
                title: 'B. `toString()`', definition: 'Converts a number into its string representation.', examples: [{
                    syntaxes: [{codeSyntax: `number.toString(radix);`}, {codeSyntax: `number.toString();`}], 
                    codeExample: {code: `let number = 100;

console.log(number.toString());
console.log(typeof number.toString());`},
                    outputExample: {outputCode: `100\nstring`},
                    explanation: 'The number `100` is converted into the string `"100"`. Its data type changes from `number` to `string`.'
                }, {
                    codeExample: {code: `let number = 10;\n\nconsole.log(number.toString(2));`},
                    outputExample: {outputCode: `1010`},
                    explanation: 'The argument `2` converts the number into binary (base 2).'
                }]
            }, {
                title: 'C. `toPrecision()`', definition: 'Formats a number to a specified total number of significant digits.', example: {
                    syntax: {codeSyntax: `number.toPrecision(precision);`}, 
                    codeExample: {code: `let number = 123.456;\n\nconsole.log(number.toPrecision(4));`},
                    outputExample: {outputCode: `123.5`},
                    explanation: 'The method formats the number to four significant digits. Unlike `toFixed()`, it counts significant digits rather than decimal places.'
                }
            }, {
                title: 'D. `toExponential()`', definition: 'Converts a number into exponential notation (scientific notation).', example: {
                    syntax: {codeSyntax: `number.toExponential(fractionDigits);`}, 
                    codeExample: {code: `let number = 1500;\n\nconsole.log(number.toExponential(2));`},
                    outputExample: {outputCode: `1.50e+3`},
                    explanations: [
                        'The output means: `1.50 * 10^3 = 1500`.',
                        'The `e+3` represents multiplication by **10^3**.'
                    ]
                }
            }, {
                title: 'E. `toLocaleString()`', definition: 'Converts a number into a string formatted according to a specified locale or regional formatting convention.', examples: [{
                    syntax: {codeSyntax: `number.toLocaleString(locales, options);`, explanations: [
                        '**`locales`** - Optional language or regional identifier.',
                        '**`options`** - Optional formatting configuration.'
                    ]}, codeExample: {code: `let amount = 1234567.89;\n\nconsole.log(amount.toLocaleString("en-US"));`},
                    outputExample: {outputCode: `1,234,567.89`},
                    explanation: 'The method formats the number using United States English conventions, including comma separators for thousands.'
                }, {
                    codeExample: {code: `let price = 1500;

console.log(
    price.toLocaleString("en-US", {
        style: "currency",
        currency: "USD"
    })
);`},
                    outputExample: {outputCode: `$1,500.00`}
                }]
            }, {
                title: 'F. `valueOf()`', definition: 'Returns the primitive numerical value of a Number object.', example: {
                    syntax: {codeSyntax: `numberObject.valueOf();`}, 
                    codeExample: {code: `let number = new Number(100);

console.log(number.valueOf());
console.log(typeof number.valueOf());`},
                    outputExample: {outputCode: `100\nnumber`},
                    explanations: [
                        '`new Number(100)` creates a Number object. The `valueOf()` method retrieves its underlying primitive value, which is the number `100`.',
                        'Note: Prefer primitive numbers such as `let number = 100` instead of creating Number wrapper objects with `new Number()`.'
                    ]
                }
            }
        ]
    }, {
        title: 'JavaScript Number Properties and Constants', definitions: [
            'Number properties are built-in constants that provide information about numerical limits and special numerical values.',
            'Unlike methods, properties do not require parentheses.'
        ], table: {
            th: ['Property', 'Definition'], td: [
                ['`Number.MAX_VALUE`', 'Largest positive representable number.'],
                ['`Number.MIN_VALUE`', 'Smallest positive representable number greater than zero.'],
                ['`Number.MAX_SAFE_INTEGER`', 'Largest safe integer.'],
                ['`Number.MIN_SAFE_INTEGER`', 'Smallest safe integer.'],
                ['`Number.POSITIVE_INFINITY`', 'Represents positive infinity.'],
                ['`Number.NEGATIVE_INFINITY`', 'Represents negative infinity.'],
                ['`Number.NaN`', 'Represents Not-a-Number.'],
                ['`Number.EPSILON`', 'Difference between 1 and the next representable number greater than 1.']
            ]
        }, lists: [{examples: [{
            codeExample: {code: `console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MIN_SAFE_INTEGER);
console.log(Number.POSITIVE_INFINITY);
console.log(Number.NEGATIVE_INFINITY);
console.log(Number.NaN);`},
            outputExample: {outputCode: `9007199254740991
-9007199254740991
Infinity
-Infinity
NaN`}, explanations: [
                '`MAX_SAFE_INTEGER` identifies the upper safe integer limit.',
                '`MIN_SAFE_INTEGER` identifies the lower safe integer limit.',
                '`POSITIVE_INFINITY` represents positive infinity.',
                '`NEGATIVE_INFINITY` represents negative infinity.',
                '`NaN` represents an invalid numerical result.'
            ]
        }, {
            description: 'Example using `Number.EPSILON`',
            codeExample: {code: `console.log(Number.EPSILON);`},
            outputExample: {outputCode: `2.220446049250313e-16`},
            explanation: '`Number.EPSILON` represents the smallest difference between `1` and the next larger representable JavaScript Number.'
        }]}]
    }, {
        title: 'JavaScript Number Arithmetic Operators', definition: 'JavaScript Number values can be used with arithmetic operators to perform mathematical calculations.', table: {
            th: ['Operator', 'Name', 'Purpose'], td: [
                ['`+`', 'Addition', 'Adds two numbers.'],
                ['`-`', 'Subtraction', 'Subtracts numbers.'],
                ['`*`', 'Multiplication', 'Multiplies numbers.'],
                ['`/`', 'Division', 'Divides numbers.'],
                ['`%`', 'Modulus', 'Returns the remainder.'],
                ['`**`', 'Exponentiation', 'Raises a number to a power.'],
                ['`++`', 'Increment', 'Increases a variable by 1.'],
                ['`--`', 'Decrement', 'Decreases a variable by 1.']
            ]
        }, lists: [{examples: [
            {
                codeExample: {code: `let a = 10;
let b = 3;

console.log(a + b);   // - 10 + 3 produces 13.
console.log(a - b);   // - 10 - 3 produces 7.
console.log(a * b);   // - 10 * 3 produces 30.
console.log(a / b);   // - 10 / 3 produces approximately 3.3333.
console.log(a % b);   // - 10 % 3 produces 1, the remainder.
console.log(a ** b);  // - 10 ** 3 produces 1000.`},
                outputExample: {outputCode: `13
7
30
3.3333333333333335
1
1000`}
            }, {
                description: 'Increment and Decrement', codeExample: {code: `let number = 5;

number++;             // increases the value from 5 to 6.

console.log(number);  // 6

number--;             //  decreases the value from 6 to 5.

console.log(number);  // 5`},
                outputExample: {outputCode: `6\n5`}
            }, 
        ]}]
    }, {
        title: 'Difference Between Common JavaScript Number Methods', definition: 'Some Number methods have similar purposes but perform different operations.', table: {
            th: ['Methods', 'Difference'], td: [
                ['`Number()` vs. `parseInt()`', '`Number()` converts the entire value; `parseInt()` reads the integer portion.'],
                ['`Number()` vs. `parseFloat()`', '`Number()` converts the entire value; `parseFloat()` reads a floating-point number from the beginning.'],
                ['`parseInt()` vs. `parseFloat()`', '`parseInt()` returns an integer; `parseFloat()` can return a decimal.'],
                ['`toFixed()` vs. `toPrecision()`', '`toFixed()` specifies decimal places; `toPrecision()` specifies significant digits.'],
                ['`toString()` vs. `valueOf()`', '`toString()` returns a string; `valueOf()` returns the primitive numerical value.'],
                ['`Number.isInteger()` vs. `Number.isFinite()`', '`isInteger()` checks whole-number values; `isFinite()` checks finite numerical values.'],
                ['`Number.isNaN()` vs. `Number.isFinite()`', '`isNaN()` checks for `NaN`; `isFinite()` checks whether a number is finite.']
            ]
        }
    }, {
        title: 'JavaScript Number Cheat Sheet', definition: 'This is a quick reference for commonly used Number functions, methods, and properties.', tables: [
            {
                caption: 'A. Number conversion functions', th: ['Function', 'Syntax', 'Purpose'], td: [
                    ['`Number()`', '`Number(value)`', 'Converts a value into a number.'],
                    ['`parseInt()`', '`Number.parseInt(value, radix)`', 'Parses an integer.'],
                    ['`parseFloat()`', '`Number.parseFloat(value)`', 'Parses a decimal number.']
                ]
            }, {
                caption: 'B. Number checking methods', th: ['Method', 'Syntax', 'Purpose'], td: [
                    ['`isInteger()`', '`Number.isInteger(value)`', 'Checks if a value is an integer.'],
                    ['`isNaN()`', '`Number.isNaN(value)`', 'Checks if a value is NaN.'],
                    ['`isFinite()`', '`Number.isFinite(value)`', 'Checks if a value is finite.'],
                    ['`isSafeInteger()`', '`Number.isSafeInteger(value)`', 'Checks if a value is a safe integer.']
                ]
            }, {
                caption: 'C. Number formatting methods', th: ['Method', 'Syntax', 'Purpose'], td: [
                    ['`toFixed()`', '`number.toFixed(digits)`', 'Formats decimal places.'],
                    ['`toString()`', '`number.toString()`', 'Converts a number into a string.'],
                    ['`toPrecision()`', '`number.toPrecision(digits)`', 'Formats significant digits.'],
                    ['`toExponential()`', '`number.toExponential(digits)`', 'Converts into exponential notation.'],
                    ['`toLocaleString()`', '`number.toLocaleString()`', 'Formats according to locale.'],
                    ['`valueOf()`', '`number.valueOf()`', 'Retrieves the primitive value.']
                ]
            }, {
                caption: 'D. Number properties', th: ['Property', 'Syntax', 'Purpose'], td: [
                    ['Maximum value', '`Number.MAX_VALUE`', 'Largest representable positive number.'],
                    ['Minimum value', '`Number.MIN_VALUE`', 'Smallest positive representable number.'],
                    ['Maximum safe integer', '`Number.MAX_SAFE_INTEGER`', 'Maximum safe integer.'],
                    ['Minimum safe integer', '`Number.MIN_SAFE_INTEGER`', 'Minimum safe integer.'],
                    ['Positive infinity', '`Number.POSITIVE_INFINITY`', 'Positive infinity.'],
                    ['Negative infinity', '`Number.NEGATIVE_INFINITY`', 'Negative infinity.'],
                    ['Not-a-number', '`Number.NaN`', 'Special invalid numerical value.'],
                    ['Epsilon', '`Number.EPSILON`', 'Smallest difference above 1.']
                ]
            }
        ]
    }, {
        title: 'Important Things to Remember About JavaScript Number', examples: [
            {
                description: 'JavaScript Number and String Are Different', 
                codeExample: {code: `let a = 100;
let b = "100";

console.log(typeof a);
console.log(typeof b);`},
                outputExample: {outputCode: `number\nstring`},
                explanation: 'Although both values look like 100, their data types are different.'
            }, {
                description: 'JavaScript Can Automatically Convert Strings During Arithmetic', 
                codeExample: {code: `let a = "10";
let b = 5;

console.log(a + b);
console.log(a * b);`},
                outputExample: {outputCode: `105\n50`},
                explanations: [
                    'The `+` operator performs string concatenation when one operand is a string.',
                    'The `*` operator converts numeric strings into numbers when possible.'
                ]
            }, {
                description: 'Floating-Point Precision', 
                codeExample: {code: `console.log(0.1 + 0.2);`},
                outputExample: {outputCode: `0.30000000000000004`},
                explanation: 'JavaScript uses binary floating-point representation, so some decimal fractions cannot be represented exactly. This can produce small precision differences in calculations.'
            }, {
                description: 'NaN Means Not-a-Number', 
                codeExample: {code: `let result = 10 / "Hello";

console.log(result);
console.log(Number.isNaN(result));`},
                outputExample: {outputCode: `NaN\ntrue`},
                explanation: 'JavaScript cannot perform a meaningful numerical division using `"Hello"`, so the result becomes `NaN`.'
            }
        ]
    }, {
        title: 'Complete JavaScript Number Example', definition: '**Scenario:** A student has examination scores in three subjects. The program calculates the total, average, and formatted average.', example: {
            codeExample: {code: `let math = 90;
let science = 85;
let english = 95;

// Calculate total
let total = math + science + english;

// Calculate average
let average = total / 3;

// Convert average to two decimal places
let formattedAverage = average.toFixed(2);

// Display results
console.log("Math:", math);
console.log("Science:", science);
console.log("English:", english);

console.log("Total:", total);
console.log("Average:", average);
console.log("Formatted Average:", formattedAverage);

console.log("Is average a number?", Number.isFinite(average));

console.log("Is total an integer?", Number.isInteger(total));`},
            outputExample: {outputCode: `Math: 90
Science: 85
English: 95
Total: 270
Average: 90
Formatted Average: 90.00
Is average a number? true
Is total an integer? true`, explanations: [
                'Three variables store the examination scores.',
                'The addition operator calculates the total.',
                'The division operator calculates the average.',
                '`toFixed(2)` formats the average to two decimal places.',
                '`Number.isFinite()` checks whether the average is a finite number.',
                '`Number.isInteger()` checks whether the total is an integer.'
            ]}, explanation: 'This example demonstrates how JavaScript Number variables, arithmetic operators, formatting methods, and checking methods work together in a practical program.'
        }, 
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            '`Number` is a JavaScript primitive data type used for numerical values.',
            '`Number()` converts values into numbers.',
            '`Number.parseInt()` extracts integer values.',
            '`Number.parseFloat()` extracts floating-point values.',
            '`Number.isInteger()` checks whether a value is an integer.',
            '`Number.isNaN()` checks whether a value is NaN.',
            '`Number.isFinite()` checks whether a value is finite.',
            '`toFixed()` formats decimal places.',
            '`toString()` converts numbers into strings.',
            '`toPrecision()` formats significant digits.',
            '`toExponential()` formats numbers using scientific notation.',
            'Number properties provide information about numerical limits and special values.',
            'Arithmetic operators allow mathematical calculations using Number values.'
        ]
    }, {
        title: 'References', definitionsOrderly: [
            '1. **MDN Web Docs – Number:** [JavaScript Number Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number?utm_source=chatgpt.com)',
            '2. **MDN Web Docs – Numbers and Strings:** [JavaScript Numbers and Strings Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Numbers_and_strings?utm_source=chatgpt.com)',
            '3. **MDN Web Docs – Number.isInteger():** [Number.isInteger() Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isInteger?utm_source=chatgpt.com)',
            '4. **MDN Web Docs – Number.prototype.toString():** [toString() Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toString?utm_source=chatgpt.com)',
            '5. **MDN Web Docs – isNaN():** [isNaN() Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/isNaN?utm_source=chatgpt.com)'
        ]
    }
]