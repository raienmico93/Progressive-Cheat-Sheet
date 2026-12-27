import { type Components } from "../../../../components/Documentation"

let x: number = 21;

export const JavaOperators: Components[] = [
    {
        title: "What is Java Operators?", definition: 'Java operators are symbols that perform operations on variables and values from math to comparisons, logic, and more.',
    }, {
        title: "Artihmetic Operators", definition: 'Arithmetic operators are used to perform mathematical operations on numeric values (either Number or BigInt types).', lists: [
            {title: 'Addition Operator', definition: 'Adds two numbers (or concatenates strings/lists). Use to combine or increment values', example: {codeExample: {code: `int num1 = 5;\nint num2 = 3;\n\nSystem.out.println(num1 + num2);`},outputExample: {outputCode: `8`}}},
            {title: 'Subtraction Operator',definition: 'Subtracts the right operand from the left. Use to deduct one value from another',example: {codeExample: {code: `int num1 = 5;\nint num2 = 3;\n\nSystem.out.println(num1 - num2);`},outputExample: {outputCode: `2`}}},
            {title: 'Multiplication Operator', definition: 'Multiplies numbers or repeats sequences. Use for scale numbers',example: {codeExample: {code: `int num1 = 5;\nint num2 = 3;\n\nSystem.out.println(num1 * num2);`},outputExample: {outputCode: `15`}}},
            {title: 'Division Operator', definition: 'Divides the left-operand by right-operand.', examples: [
                {description: 'If both operands are integers, the result is an integer (the decimal part is truncated.',codeExample: {code: `int num1 = 6;\nint num2 = 3;\n\nSystem.out.println(num1 / num2);`},outputExample: {outputCode: `2`},}, 
                {description: 'To get a floating-point result, at least one operand must be a floating-point type (e.g., double or float).',codeExample: {code: `double num1 = 6.0;\nint num2 = 3;\n\nSystem.out.println(num1 / num2);`},outputExample: {outputCode: `2.0`},}, 
                {description: 'Integer by zero.',codeExample: {code: `int num 5 / 0;        // Runtime Error\n\ndouble num 5.0 / 0;   // Infinity\n`},}]}, 
            {title: 'Modulus Operator', definition: 'Returns the remainder of a division. ', example: {codeExample: {code: `int num1 = 10 % 3;\nint num2 = -10 % 3;\n\nSystem.out.println(num1);\nSystem.out.println(num2);`},outputExample: {outputCode: `1\n2`},explanation: `Ensures result has same sign as divisor`}},
        ]
    }, {
        title: "Comparison Operator", definition: 'Comparison operators are used to compare two values, returning a boolean (true or false) based on the evaluation.', lists: [
            {title: 'Equal To (==)',definition: 'Checks if two values are equal. Check for equality',example: {codeExample: {code: `System.out.println(5 == 5);\nSystem.out.println(5 == 3);`}, outputExample: {outputCode: `true\nfalse`}},},
            {title: 'Not Equal To (!==)',definition: 'Checks if two values are different. Check if values differ',example: {codeExample: {code: `System.out.println(5 != 5);\nSystem.out.println(5 != 3);`},outputExample: {outputCode: `true\nfalse`}}},
            {title: 'Greater Than (>)',definition: 'Checks if the left value is larger than the right. Works with numbers and comparable objects.',example: {codeExample: {code: `System.out.println(7 > 3);\nSystem.out.println(2 > 5);`},outputExample: {outputCode: `true\nfalse`}}},
            {title: 'Less Than (<)',definition: 'Checks if the left value is smaller than the right. Standard comparison.',example: {codeExample: {code: `System.out.println(2 < 5);\nSystem.out.println(9 < 4);`},outputExample: {outputCode: `true\nfalse`}}},
            {title: 'Greater Than or Equal To (>=)',definition: 'Checks if left value is larger or equal. Check thresholds',example: {codeExample: {code: `System.out.println(5 >= 5);\nSystem.out.println(7 >= 2);\nSystem.out.println(3 >= 8);`},outputExample: {outputCode: `true\ntrue\nfalse`}}},
            {title: 'Less Than or Equal To (<=)',definition: 'Checks if left value is smaller or equal. Check thresholds',example: {codeExample: {code: `System.out.println(5 <= 5);\nSystem.out.println(3 <= 9);\nSystem.out.println(10 <= 4);`},outputExample: {outputCode: `true\ntrue\nfalse`}}},
            {title: 'Comparing Strings',definition: 'Strings are compared **lexicographically** (dictionary order). Based on Unicode values of characters.',example: {codeExample: {code: `System.out.println('apple' == 'apple');\nSystem.out.println('apple' == 'Apple');`},outputExample: {outputCode: `true\nfalse`}}},
            {title: 'Comparing Different Types',definition: 'Python allows comparing different types only in certain cases. Different data types may result in False.',example: {codeExample: {code: `print(5 == 5.0)\nprint(5 == '5')`},outputExample: {outputCode: `true\nfalse`}}},
        ]
    }, {
        title: "What is Logical Operators in Java?", definition: 'Logical operators are used to combine or invert boolean values or expressions. They return a boolean (true or false) or a non-boolean value based on evaluation.',lists: [
            {title: 'and Operator (&&)',definition: 'Returns True if **both conditions are true**. Any False makes the whole expression False.',
                example: {codeExample: {code: `int x = 5;\nSystem.out.println(x > 0 && x < 10);\nSystem.out.println(x > 0 && x > 10);`},outputExample: {outputCode: `true\nfalse`},explanations: ['5 > 0 && 5 < 10 = True && True = True','5 > 0 && 5 > 10 = True && False = False']}
            },{title: 'or Operator (||)', definition: 'Returns True if **at least one condition is true**.',
                example: {codeExample: {code: `int x = 5;\nSystem.out.println(x < 0 || x < 10);\nSystem.out.println(x < 0 || x > 10);`},outputExample: {outputCode: `true\ntrue\nfalse`},explanations: ['5 < 0 || 5 < 10 = True || True = True','5 < 0 || 5 > 10 = False || False = False']}
            },{title: 'not Operator (!)',definition: 'Reverses the boolean value (negation).',
                example: {codeExample: {code: `int x = 5;\nSystem.out.println(!(x > 10));\nSystem.out.println(!(x < 10));`},outputExample: {outputCode: `true\nfalse`},explanations: ['!(5 > 10) = !False = True','!(5 < 10) = !True = False']}
            },{title: 'Truthy and Falsy in Java',definition: 'Logical operators work not only with True/False, but also with truthy/falsy values.',
                example: {codeExample: {description: 'Falsy Values',code: `0\n0.0\n''\n""\n{}`}, explanation: 'True values are everything else.'}
            }, {title: 'Using Logical Operators in Conditions',definition: 'Combine comparisons for readability.',
                example: {codeExample: {code: `int age = 20\nSystem.out.println(age > 18 && age < 30);\nSystem.out.println(age < 18 || age > 65);`},outputExample: {outputCode: `true\nfalse`},explanation: 'Can combine multiple conditions easily',}
            },
        ]
    }, {
        title: "What is Bitwise Operator in Java?",definition: 'Bitwise operators work on the binary (bit-level) representation of integers. Often used in low-level programming, cryptography, image processing, etc.',lists: [
            {title: 'AND (&)', definition: 'Performs bitwise AND (1 if both bits are 1).',
                example: {codeExample: {code: `int x = 6;\nint y = 3;\nSystem.out.println(x & y);`},outputExample: {outputCode: `2`},nestedExplanation: {name: (<span>6<sub>2</sub> = 110 <br/> 3<sub>2</sub> = 011 <br/>110 & 011 = 010 (2<sub>2</sub>)</span>)}},
            },{title: 'OR (|)',definition: 'Performs bitwise OR (1 if at least one bit is 1).',
                example: {codeExample: {code: `int x = 6;\nint y = 3;\nSystem.out.println(x | y);`},outputExample: {outputCode: `7`},nestedExplanation: {name: (<span>6<sub>2</sub> = 110 <br/> 3<sub>2</sub> = 011 <br/>110 | 011 = 111 (7<sub>2</sub>)</span>)}},
            },{title: 'XOR (^)',definition: 'Performs bitwise XOR (1 if bits are different).',
                example: {codeExample: {code: `int x = 6;\nint y = 3;\nSystem.out.println(x ^ y);`},outputExample: {outputCode: `5`},nestedExplanation: {name: (<span>6<sub>2</sub> = 110 <br/> 3<sub>2</sub> = 011 <br/>110 ^ 011 = 101 (5<sub>2</sub>)</span>)}},
            },{title: 'NOT (~)',definition: 'Inverts all bits (1 → 0, 0 → 1).',
                example: {codeExample: {code: `int x = 6;\nSystem.out.println(~x);`},outputExample: {outputCode: `-7`},explanation: `~n = -(n+1) in Python (because of two’s complement representation).`},
            },{title: 'Left Shift (<<)',definition: 'Shifts bits to the left (adds zeros on the right).',
                example: {codeExample: {code: `int x = 3;\nSystem.out.println(x << 2);`},outputExample: {outputCode: `12`},explanations: ['Equivalent to multiplying by 2^n.',`3 << 2 = 3 * 2² = 12.`],},
            }, {title: 'Right Shift (>>)',definition: 'Shifts bits to the right (drops rightmost bits).',
                example: {codeExample: {code: `int x = 12;\nSystem.out.println(x >> 2);`},outputExample: {outputCode: `3`},explanations: [`Equivalent to integer division by 2^n.`,`12 >> 2 = 12 // 2² = 3.`]},
            }, {title: 'Unsigned Right Shift (>>>)',definition: 'Shifts bits to the right but always fills the leftmost positions with 0, regardless of the number\'s sign.',
                example: {codeExample: {code: `int x = 12;\nSystem.out.println(x >>> 2);`},outputExample: {outputCode: `3`},},
            }
        ]
    }, {
        title: "What is Assignment Operator in Java?",
        definitions: [
            <span>Assignment operators are used to <strong>assign values to variables</strong>. Some also combine an operation with assignment.</span>,
            `Why: Clean, efficient syntax for in-place updates (loops, counters, etc.)`
        ],
        tables: [
            {
                caption: 'Arithmetic Operators',
                th: ['Operator', 'Description', 'Example', 'Equivalent', 'Output'],
                td: [
                    ['=', 'Assign value', `x = ${x}`, '', x],
                    ['+=', 'Add and Assign', 'x += 3', 'x = x + 3', x += 3],
                    ['-=', 'Subtract and Assign', 'x -= 3', 'x = x - 3', x -= 3],
                    ['*=', 'Multiply and  Assign', 'x *= 3', 'x = x * 3', x *= 3],
                    ['/=', 'Divide and Assign', 'x /= 5', 'x = x / 3', x /= 3],
                    ['%=', 'Modulus and Assign', 'x %= 3', 'x = x % 3', x %= 2],
                ]
            },{
                caption: 'Bitwise Operators',
                th: ['Operator', 'Description', 'Example', 'Equivalent', 'Output'],
                td: [
                    ['&=', 'Bitwise AND and assign', 'x &= 10', 'x = x & 3', x &= 3],
                    ['|=', 'Bitwise OR and assign', 'x |= 3', 'x = x | 3', x |= 3],
                    ['^=', 'Bitwise XOR and assign', 'x ^= 3', 'x = x ^ 2', x ^= 2],
                    ['<<=', 'Left Shift and assign', 'x <<= 3', 'x = x * 3', x <<= 3],
                    ['>>=', 'Right Shift and assign', 'x >>= 3', 'x = x / 3', x >>= 3],
                ]
            } 
        ]
    }, {
        definition: `Performs operations in single operand.`,
        title: "What is Unary Operators in Java?",
        lists: [
            {
                title: 'Unary Plus (+)',
                definition: 'Indicates a positive value. It is mostly used for code clarity as numbers are positive by default',
                example: {
                    isTwoCols: true,
                    codeExample: {code: `int num = 15;\nSystem.out.println(+num);`},
                    outputExample: {outputCode: '15'},
                    explanation: `Doesn't change at all when initialized in positive integer.`
                }
            }, {
                title: 'Unary Minus (-)',
                definition: 'Indicates a negative value. It is mostly used for code clarity as numbers are positive by default',
                examples: [
                    {
                        isTwoCols: true,
                        codeExample: {code: `int num = 15;\nSystem.out.println(-num);`},
                        outputExample: {outputCode: '-15'},
                        explanation: `Does change into negative integer.`
                    }, {
                        isTwoCols: true,
                        codeExample: {code: `int num = -15;\nSystem.out.println(-num);`},
                        outputExample: {outputCode: '15'},
                        explanation: `Negative Integer converts into Positive Integer.`
                    }
                ]
            }, {
                title: 'Increment (++)',
                nestedDefinition: {
                    name: 'Increases the value of a variable by one.',
                    list: [
                        {name: <span><strong>Pre-increment</strong>: Increases the value before it is used in expression.</span>},
                        {name: <span><strong>Post-increment</strong>: Used in Expression after increases the value.</span>}
                    ]
                },
                examples: [
                    {
                        description: 'Pre-Increment',
                        isTwoCols: true,
                        codeExample: {code: `int num = 15;\n\nSystem.out.println(++num);\nSystem.out.println(num);`},
                        outputExample: {outputCode: '16\n16'},
                    }, {
                        description: 'Post-Increment',
                        isTwoCols: true,
                        codeExample: {code: `int num = 15;\n\nSystem.out.println(num++);\nSystem.out.println(num);`},
                        outputExample: {outputCode: '15\n16'},
                    }
                ]
            }, {
                title: 'Decrement (--)',
                nestedDefinition: {
                    name: 'Decreases the value of a variable by one.',
                    list: [
                        {name: <span><strong>Pre-Decrement</strong>: Decreases the value before it is used in expression.</span>},
                        {name: <span><strong>Post-Decrement</strong>: Used in Expression after decreases the value.</span>}
                    ]
                },
                examples: [
                    {
                        description: 'Pre-Decrement',
                        isTwoCols: true,
                        codeExample: {code: `int num = 15;\n\nSystem.out.println(--num);\nSystem.out.println(num);`},
                        outputExample: {outputCode: '14\n14'},
                    }, {
                        description: 'Post-Decrement',
                        isTwoCols: true,
                        codeExample: {code: `int num = 15;\n\nSystem.out.println(num--);\nSystem.out.println(num);`},
                        outputExample: {outputCode: '15\n14'},
                    }
                ]
            }
        ]
    }, 
]

export const JavaOtherOperators: Components[] = [
    {
        title: "What is Ternary Operator?",
        definition: `Shorthand Version of If-else. Great for returning a value, but avoid complex nesting.`,
        example: {
            codeExample: {code: `int a = 10;\nint b = 5;\n\nint result = (a > b) ? a : b;\n\nSystem.out.println()`}, 
            outputExample: {outputCode: '10'}
        }
    }
]