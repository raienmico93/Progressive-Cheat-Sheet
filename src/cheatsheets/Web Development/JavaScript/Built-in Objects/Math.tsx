import { type Components } from "../../../../components/Documentation"

export const JSMath: Components[] = [
    {
        title: 'What is JavaScript Math?', definitions: [
            'The **JavaScript Math object** is a built-in object that provides mathematical constants and methods for performing mathematical calculations and operations in JavaScript.',
            <ul>It allows programmers to perform different mathematical operations, such as:
                <li>Rounding numbers</li>
                <li>Finding square roots and cube roots</li>
                <li>Calculating powers and exponents</li>
                <li>Finding the highest and lowest values</li>
                <li>Generating random numbers</li>
                <li>Calculating absolute values</li>
                <li>Performing trigonometric calculations</li>
                <li>Working with mathematical constants such as PI (π) and Euler's number (e)</li>
            </ul>,
            '**Purpose:** The Math object simplifies mathematical calculations in JavaScript without requiring programmers to create their own mathematical functions.',
            'According to MDN Web Docs, Math is a static object. This means its properties and methods can be accessed directly using `Math` without creating an instance of the object.'
        ]
    }, {
        title: 'Basic JavaScript Math Syntax', example: {
            syntax: {codeSyntax: `Math.methodName(parameter);`, explanations: [
                '**`Math`** - Built-in JavaScript mathematical object.',
                '**`.`** - Dot operator used to access an object\'s property or method.',
                '**`methodName`** - Name of the mathematical method.',
                '**`( )`** - Parentheses containing the method\'s arguments.',
                '**`parameter`** - Number or value used in the mathematical operation.',
                '**`;`** - Semicolon marking the end of the statement.'
            ]}, codeExample: {code: `Math.sqrt(25);`},
            outputExample: {outputCode: `5`},
            explanations: [
                'The statement `Math.sqrt(25)` accesses the `sqrt()` method of the Math object and calculates the square root of 25, which is 5.',
                '**Important:** JavaScript Math methods are called using `Math.methodName()`. You do not need to write `new Math()` because Math is not a constructor.'
            ]
        }
    }, {
        title: 'JavaScript Math Methods', lists: [
            {
                title: 'A. `Math.round()` – Round a Number', definition: 'Returns a number rounded to the nearest integer.', example: {
                    syntax: {codeSyntax: `Math.round(number);`}, 
                    codeExample: {code: `let result1 = Math.round(4.4);
let result2 = Math.round(4.6);

console.log(result1);
console.log(result2);`},
                    outputExample: {outputCode: `4\n5`, explanations: [
                        '`Math.round(4.4)` returns 4 because the decimal portion is less than 0.5.',
                        '`Math.round(4.6)` returns 5 because the decimal portion is 0.5 or greater.'
                    ]}, explanation: 'The method rounds numbers to the nearest integer.'
                }
            }, {
                title: 'B. `Math.ceil()` – Round Up', definition: 'Returns the smallest integer greater than or equal to the given number.', example: {
                    syntax: {codeSyntax: `Math.ceil(number);`}, 
                    codeExample: {code: `let result1 = Math.ceil(4.2);
let result2 = Math.ceil(4.8);

console.log(result1);
console.log(result2);`},
                    outputExample: {outputCode: `5\n5`},
                    explanation: 'Both numbers are rounded upward to the next integer because they contain decimal values.'
                }
            }, {
                title: 'C. `Math.floor()` – Round Down', definition: 'Returns the largest integer less than or equal to the given number.', example: {
                    syntax: {codeSyntax: `Math.floor(number);`}, 
                    codeExample: {code: `let result1 = Math.floor(4.2);
let result2 = Math.floor(4.8);

console.log(result1);
console.log(result2);`},
                    outputExample: {outputCode: `4\n4`},
                    explanation: 'Both numbers are rounded downward to the nearest integer.'
                }
            }, {
                title: 'D. `Math.trunc()` – Remove Decimal Portion', definition: 'Removes the fractional portion of a number and returns only its integer portion.', example: {
                    syntax: {codeSyntax: `Math.trunc(number);`}, 
                    codeExample: {code: `let result1 = Math.trunc(8.9);
let result2 = Math.trunc(-8.9);

console.log(result1);
console.log(result2);`},
                    outputExample: {outputCode: `8\n-8`},
                    explanations: [
                        'The `trunc()` method removes the decimal portion without rounding the number.',
                        'Unlike `floor()`, it moves toward zero.'
                    ]
                }
            }, {
                title: 'E. `Math.abs()` – Absolute Value', definition: 'Returns the absolute value of a number, meaning its non-negative distance from zero.', example: {
                    syntax: {codeSyntax: `Math.abs(number);`}, 
                    codeExample: {code: `let result1 = Math.abs(-15);
let result2 = Math.abs(15);

console.log(result1);
console.log(result2);`},
                    outputExample: {outputCode: `15\n15`},
                    explanation: 'The method converts a negative number into its positive equivalent. A positive number remains unchanged.'
                }
            }, {
                title: 'F. `Math.pow()` – Power or Exponent', definition: 'Returns a number raised to the power of another number.', example: {
                    syntax: {codeSyntax: `Math.pow(base, exponent);`, explanations: [
                        '`base` – Number being multiplied.',
                        '`exponent` – Number indicating how many times the base is used as a factor.'
                    ]}, codeExample: {code: `let result = Math.pow(2, 3);\n\nconsole.log(result);`},
                    outputExample: {outputCode: `8`},
                    explanations: [
                        'The calculation is: **2^3 = (2 * 2 * 2) = 8**',
                        'The base is 2, and the exponent is 3.'
                    ]
                }
            }, {
                title: 'G. `Math.sqrt()` – Square Root', definition: 'Returns the positive square root of a number.', example: {
                    syntax: {codeSyntax: `Math.sqrt(number);`}, 
                    codeExample: {code: `let result = Math.sqrt(64);\n\nconsole.log(result);`},
                    outputExample: {outputCode: `8`},
                    explanation: 'The square root of 64 is 8 because: **8 x 8 = 64**'
                }
            }, {
                title: 'H. `Math.cbrt()` – Cube Root', definition: 'Returns the cube root of a number.', example: {
                    syntax: {codeSyntax: `Math.cbrt(number);`}, 
                    codeExample: {code: `let result = Math.cbrt(125);\n\nconsole.log(result);`},
                    outputExample: {outputCode: `5`},
                    explanation: 'The cube root of 125 is 5 because: **5 x 5 x 5 = 125**'
                }
            }, {
                title: 'I. `Math.max()` – Find the Highest Number', definition: 'Returns the largest number from a set of given numbers.', example: {
                    syntax: {codeSyntax: `Math.max(number1, number2, number3, ...);`}, 
                    codeExample: {code: `let result = Math.max(10, 25, 5, 40, 15);\n\nconsole.log(result);`},
                    outputExample: {outputCode: `40`},
                    explanation: 'The method compares all the supplied numbers and returns the highest value, which is 40.'
                }
            }, {
                title: 'J. `Math.min()` – Find the Lowest Number', definition: 'Returns the smallest number from a set of given numbers.', example: {
                    syntax: {codeSyntax: `Math.min(number1, number2, number3, ...);`}, 
                    codeExample: {code: `let result = Math.min(10, 25, 5, 40, 15);\n\nconsole.log(result);`},
                    outputExample: {outputCode: `5`},
                    explanation: 'The method compares all the supplied numbers and returns the lowest value, which is 5.'
                }
            }, {
                title: 'K. `Math.random()` – Generate a Random Number', definition: 'Returns a pseudo-random decimal number greater than or equal to 0 but less than 1.', 
                examples: [{
                    syntax: {codeSyntax: `Math.random();`}, 
                    codeExample: {code: `let result = Math.random();\n\nconsole.log(result);`},
                    outputExample: {outputCode: `0.735284`},
                    explanation: 'The `random()` method generates a different pseudo-random decimal value when called. The example output is only illustrative; the actual result varies.'
                }, {
                    description: 'Generate a random integer from 1 to 10',
                    codeExample: {code: `let result = Math.floor(Math.random() * 10) + 1;\n\nconsole.log(result);`}, 
                    outputExample: {outputCode: `7`},
                    explanation: 'The output can be any integer from 1 through 10.'
                }]
            }, {
                title: 'L. `Math.sign()` – Determine the Sign of a Number', definition: 'Returns an indicator of whether a number is positive, negative, or zero.', example: {
                    syntax: {codeSyntax: `Math.sign(number);`}, 
                    codeExample: {code: `console.log(Math.sign(15));
console.log(Math.sign(-15));
console.log(Math.sign(0));`},
                    outputExample: {outputCode: `1\n-1\n0`},
                    explanations: [
                        '`1` means the number is positive.',
                        '`-1` means the number is negative.',
                        '`0` means the number is zero.'
                    ]
                }
            }, {
                title: 'M. `Math.hypot()` – Calculate the Hypotenuse', definition: 'Returns the square root of the sum of the squares of its arguments.', example: {
                    syntax: {codeSyntax: `Math.hypot(number1, number2, ...);`}, 
                    codeExample: {code: `let result = Math.hypot(3, 4);\n\nconsole.log(result);`},
                    outputExample: {outputCode: `5`},
                    explanations: [
                        <ul>The method calculates:
                            <li>Step 1: sqrt(3^2 + 4^2)</li>
                            <li>Step 2: sqrt(9 + 16)</li>
                            <li>Step 3: sqrt(25) = 5</li>
                        </ul>,
                        'This method is useful in geometry and distance calculations.'
                    ]
                }
            }, {
                title: 'N. `Math.sin()` – Sine Function', definition: 'Returns the sine of an angle measured in radians.', example: {
                    syntax: {codeSyntax: `Math.sin(angle);`}, 
                    codeExample: {code: `let result = Math.sin(Math.PI / 2);\n\nconsole.log(result);`},
                    outputExample: {outputCode: `1`},
                    explanation: 'The angle is π/2 radians, equivalent to 90 degrees. Its sine value is 1.'
                }
            }, {
                title: 'O. `Math.cos()` – Cosine Function', definition: 'Returns the cosine of an angle measured in radians.', example: {
                    syntax: {codeSyntax: `Math.cos(angle);`}, 
                    codeExample: {code: `let result = Math.cos(0);\n\nconsole.log(result);`},
                    outputExample: {outputCode: `1`},
                    explanation: 'The cosine of 0 radians is 1.'
                }
            }, {
                title: 'P. `Math.tan()` – Tangent Function', definition: 'Returns the tangent of an angle measured in radians.', examples: [{
                    syntax: {codeSyntax: `Math.tan(angle);`}, 
                    codeExample: {code: `let result = Math.tan(0);\n\nconsole.log(result);`},
                    outputExample: {outputCode: `0`},
                    explanation: 'The tangent of 0 radians is 0.'
                }, {
                    description: '**Important:** JavaScript trigonometric methods use radians rather than degrees. To convert degrees into radians, use',
                    codeExample: {code: `let radians = degrees * (Math.PI / 180);`}
                }]
            }
        ]
    }, {
        title: 'JavaScript Math Properties (Constants)', definitions: [
            'Aside from methods, the Math object also contains built-in mathematical constants.',
            'Math properties are predefined mathematical values that can be accessed directly through the Math object.',
            'Unlike methods, properties do not require parentheses.'
        ], table: {
            caption: 'Common Math Properties', th: ['Property', 'Definition', 'Approximate value'], td: [
                ['`Math.PI`', 'Ratio of a circle\'s circumference to its diameter.', '3.14159'],
                ['`Math.E`', 'Euler\'s number.', '2.71828'],
                ['`Math.SQRT2`', 'Square root of 2.', '1.41421'],
                ['`Math.SQRT1_2`', 'Square root of 1/2.', '0.70711'],
                ['`Math.LN2`', 'Natural logarithm of 2.', '0.69315'],
                ['`Math.LN10`', 'Natural logarithm of 10.', '2.30259'],
                ['`Math.LOG2E`', 'Base-2 logarithm of E.', '1.44270'],
                ['`Math.LOG10E`', 'Base-10 logarithm of E.', '0.43429']
            ]
        }, lists: [{examples: [{
            description: 'Example A: `Math.PI`', 
            syntax: {codeSyntax: `Math.PI;`}, 
            codeExample: {code: `let result = Math.PI;\n\nconsole.log(result);`},
            outputExample: {outputCode: `3.141592653589793`},
            explanation: '`Math.PI` provides the mathematical constant π, which is commonly used in circle calculations.'
        }, {
            description: 'Example B: `Math.E`',
            syntax: {codeSyntax: `Math.E;`}, 
            codeExample: {code: `let result = Math.E;\n\nconsole.log(result);`},
            outputExample: {outputCode: `2.718281828459045`},
            explanation: '`Math.E` represents Euler\'s number, which is used in exponential and logarithmic calculations.'
        }]}]
    }, {
        title: 'JavaScript Math Methods Cheat Sheet', definition: 'This table summarizes the commonly used JavaScript Math methods.', table: {
            th: ['Method', 'Syntax', 'Purpose'], td: [
                ['`round()`', '`Math.round(x)`', 'Rounds to nearest integer.'],
                ['`ceil()`', '`Math.ceil(x)`', 'Rounds upward.'],
                ['`floor()`', '`Math.floor(x)`', 'Rounds downward.'],
                ['`trunc()`', '`Math.trunc(x)`', 'Removes decimal portion.'],
                ['`abs()`', '`Math.abs(x)`', 'Returns absolute value.'],
                ['`pow()`', '`Math.pow(x, y)`', 'Calculates exponent.'],
                ['`sqrt()`', '`Math.sqrt(x)`', 'Calculates square root.'],
                ['`cbrt()`', '`Math.cbrt(x)`', 'Calculates cube root.'],
                ['`max()`', '`Math.max(x, y, ...)`', 'Returns highest value.'],
                ['`min()`', '`Math.min(x, y, ...)`', 'Returns lowest value.'],
                ['`random()`', '`Math.random()`', 'Generates pseudo-random decimal.'],
                ['`sign()`', '`Math.sign(x)`', 'Determines number sign.'],
                ['`hypot()`', '`Math.hypot(x, y, ...)`', 'Calculates square root of sum of squares.'],
                ['`sin()`', '`Math.sin(x)`', 'Calculates sine.'],
                ['`cos()`', '`Math.cos(x)`', 'Calculates cosine.'],
                ['`tan()`', '`Math.tan(x)`', 'Calculates tangent.']
            ]
        }
    }, {
        title: 'Difference Between Important Math Methods', definition: 'Some Math methods have similar purposes but produce different results.', tables: [
            {
                caption: "Consider the number `4.7`:", th: ['Method', 'Example', 'Output'], td: [
                    ['`Math.round()`', '`Math.round(4.7)`', '5'],
                    ['`Math.ceil()`' , '`Math.ceil(4.7)`' , '5'],
                    ['`Math.floor()`', '`Math.floor(4.7)`', '4'],
                    ['`Math.trunc()`', '`Math.trunc(4.7)`', '4']
                ]
            }, {
                caption: 'Important distinction using negative numbers:', th: ['Method', 'Example', 'Output'], td: [
                    ['`Math.round()`', '`Math.round(-4.7)`', '-5'],
                    ['`Math.ceil()`' , '`Math.ceil(-4.7)`' , '-4'],
                    ['`Math.floor()`', '`Math.floor(-4.7)`', '-5'],
                    ['`Math.trunc()`', '`Math.trunc(-4.7)`', '-4']
                ], explanations: [
                    '`round()` rounds to the nearest integer.',
                    '`ceil()` moves toward positive infinity.',
                    '`floor()` moves toward negative infinity.',
                    '`trunc()` removes the decimal portion and moves toward zero.'
                ]
            }
        ]
    }, {
        title: 'Complete JavaScript Math Example', definition: 'The following program demonstrates several Math methods in one JavaScript application.', 
        example: {
            codeExample: {code: `let number = 25;

console.log("Original Number:", number);
console.log("Rounded:", Math.round(25.6));
console.log("Ceiling:", Math.ceil(25.2));
console.log("Floor:", Math.floor(25.8));
console.log("Square Root:", Math.sqrt(number));
console.log("Power:", Math.pow(5, 2));
console.log("Absolute Value:", Math.abs(-25));
console.log("Highest Number:", Math.max(10, 25, 30, 5));
console.log("Lowest Number:", Math.min(10, 25, 30, 5));
console.log("PI:", Math.PI);`},
            outputExample: {outputCode: `Original Number: 25
Rounded: 26
Ceiling: 26
Floor: 25
Square Root: 5
Power: 25
Absolute Value: 25
Highest Number: 30
Lowest Number: 5
PI: 3.141592653589793`},
            explanations: [
                '`number = 25` declares a variable containing the value 25.',
                '`Math.round(25.6)` rounds 25.6 to 26.',
                '`Math.ceil(25.2)` rounds upward to 26.',
                '`Math.floor(25.8)` rounds downward to 25.',
                '`Math.sqrt(number)` calculates the square root of 25.',
                '`Math.pow(5, 2)` calculates 5 raised to the power of 2.',
                '`Math.abs(-25)` returns the absolute value of -25.',
                '`Math.max()` identifies the highest number.',
                '`Math.min()` identifies the lowest number.',
                '`Math.PI` retrieves the value of the mathematical constant π.'
            ]
        }
    }, {
        title: 'Importance and Uses of JavaScript Math', definition: 'The JavaScript Math object is useful in different programming situations.', table: {
            th: ['Application', 'Math methods used', 'Purpose'], td: [
                ['Calculator applications', '`Math.round()`, `Math.pow()`', 'Perform mathematical calculations.'],
                ['Geometry applications', '`Math.PI`, `Math.sqrt()`', 'Calculate circle measurements and square roots.'],
                ['Educational applications', '`Math.max()`, `Math.min()`', 'Compare numerical values.'],
                ['Number processing', '`Math.floor()`, `Math.ceil()`', 'Round numerical values.'],
                ['Computer graphics', '`Math.sin()`, `Math.cos()`', 'Calculate angles and positions.'],
                ['Distance calculations', '`Math.hypot()`', 'Calculate distances using coordinates.'],
                ['Random number generation', '`Math.random()`', 'Generate pseudo-random values.']
            ]
        }
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'JavaScript Math is a built-in object used for mathematical operations.',
            'Math contains predefined methods and properties.',
            'Math methods are accessed using the `Math.methodName()` syntax.',
            'Math properties are accessed using `Math.propertyName`.',
            '`Math.round()` rounds a number to the nearest integer.',
            '`Math.ceil()` rounds a number upward.',
            '`Math.floor()` rounds a number downward.',
            '`Math.trunc()` removes the decimal portion.',
            '`Math.sqrt()` calculates square roots.',
            '`Math.pow()` calculates powers and exponents.',
            '`Math.max()` and `Math.min()` find the highest and lowest values.',
            '`Math.random()` generates pseudo-random decimal values.',
            '`Math.PI` and `Math.E` provide important mathematical constants.',
            'Trigonometric methods use radians rather than degrees.'
        ]
    }, {
        title: 'References', references: [
            '**MDN Web Docs – JavaScript Math:** [Official Math Object Documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math?utm_source=chatgpt.com)',
            '**MDN Web Docs – Math.floor():** [Math.floor() Documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/floor?utm_source=chatgpt.com)',
            '**LaunchCode – JavaScript Math Methods:** [Math Methods Tutorial](https://education.launchcode.org/intro-to-professional-web-dev/chapters/objects-and-math/math-methods.html?utm_source=chatgpt.com)',
            '**JavaScript Math Methods – Educational Reference:** [JavaScript Math Methods Reference](https://cbseacademic.nic.in/web_material/Curriculum26/publication/srsec/803-WebApplication-XII.pdf?utm_source=chatgpt.com#page=62)'
        ]
    }
];