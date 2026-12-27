import { type Components } from "../../../../components/Documentation"

export const JSOperators: Components[] = [
    {
        title: "What are the Operators?", definitions: [
            'An operator is a built-in symbol or keyword that performs a specific operation on one or more operands (values or variables) to produce a result.',
            'An operator is a lexical token that, when evaluated, performs a computational action (arithmetic, logical, relational, bitwise, or assignment) on its arguments (operands) and returns a value.',
            'Operators in JavaScript are parsed according to precedence and associativity rules to determine the order of evaluation.'
        ]
    }, {
        title: "Arithmetic Operators",
        definition: "Arithmetic operators are used to perform mathematical operations on numeric values (either Number or BigInt types).",
        table: { equalWidth: true,
            th: ['Operator', 'Description'], td: [
                [`a + b`, "Addition"], [`a - b`, "Subtraction"], [`a * b`, "Multiplication"], 
                [`a / b`, "Division"], [`a % b`, "Modulus"], [`a ** b`, "Exponention"],
                [`+a`, "Unary Plus"], [`-a`, "Unary Negotion"],
                [`a++`, "Post Increment"], [`++a`, "Pre Increment"],
                [`a--`, "Post Decrement"], [`--a`, "Pre Decrement"],
            ],
        }
    }, {
        title: "Comparison Operators",
        definition: "Comparison operators are used to compare two values, returning a boolean (true or false) based on the evaluation.",
        table: { equalWidth: true,
            th: ['Operator', 'Description'], td: [
                [`a == b`, "Loose Equality"], [`a === b`, "Strict Equality"],
                [`a != b`, "Loose Not Equality"], [`a !== b`, "Strict Not Equality"],
                [`a > b`, "Greater than"], [`a < b`, "Less than"],
                [`a >= b`, "Greater than or equal"], [`a <= b`, "Less than or equal"],
                
            ],
        }
    }, {
        title: "Logical Operators",
        definition: "Logical operators are used to combine or invert boolean values or expressions. They return a boolean (true or false) or a non-boolean value based on evaluation.",
        table: { equalWidth: true,
            th: ['Operator', 'Description'], td: [[`a && b`, "AND Operator"],[`a || b`, "OR Operator"],[`!a`, "NOT Operator"],['a ?? b', "Nullish Coalescing"]],
        }
    }, {
        title: "Bitwise Operators",
        definition: "Bitwise operators operate on the binary (bit-level) representations of integers. JavaScript converts numbers to 32-bit signed integers for these operations.",
        table: { equalWidth: true,
            th: ['Operator', 'Description'], td: [
                [`a & b`, "Bitwise AND"], [`a | b`, "Bitwise OR"], [`a ^ b`, "Bitwise XOR"], [`~a`, "Bitwise NOT"],
                [`a << b`, "Left Shift"], [`a >> b`, "Right Shift"], [`a >>> b`, "Unsigned Right Shift"],
            ],
        }
    }, {
        title: "Assignment Operators",
        definition: "Assignment operators are used to assign values to variables. They can also perform arithmetic or bitwise operations and then assign the result to the variable.",
        table: { equalWidth: true,
            th: ['Operator', 'Description'], td: [
                [`a += b`, "Add and assign"], [`a -= b`, "Subtract and assign"], [`a *= b`, "Multiply and assign"],
                [`a /= b`, "Divide and assign"], [`a %= b`, "Modulus and assign"], [`a **= b`, "Exponent and assign"],
                [`a &= b`, "Bitwise AND and assign"], [`a |= b`, "Bitwise OR and assign"], [`a ^= b`, "Bitwise XOR and assign"],
                [`a <<= b`, "Left Shift and assign"], [`a >>= b`, "Right Shift AND and assign"],[`a >>>= b`, "Unsigned Right Shift AND and assign"],
            ],
        }
    }, 
]

export const JSArithmetic: Components[] =[
    {
        title: 'What are Arithmetic Operators?', 
        definition: `Arithmetic operators are used to perform mathematical operations on numeric values (either Number or BigInt types).`,
    }, {
        title: 'Addition (+)', definition: 'It is used to combines numeric values and also used for string concatenation!',
        examples: [
            {
                isTwoCols: true,
                description: 'Numbers',
                codeExample: {code: `console.log(5 + 10);`},
                outputExample: {outputCode: '15'}
            }, {
                isTwoCols: true,
                description: 'Strings',
                codeExample: {code: `console.log("Hello " + "World");`},
                outputExample: {outputCode: 'Hello World'}
            }
        ]
    }, {
        title: 'Subtraction (-)', definition: 'Subtracts the right operand from the left. Works only as a pure numeric operation.',
        examples: [
            {
                isTwoCols: true,
                description: 'Numbers',
                codeExample: {code: `console.log(10 - 5);`},
                outputExample: {outputCode: '5'}
            }, {
                isTwoCols: true,
                description: 'Strings',
                codeExample: {code: `console.log("10" - "5");`},
                outputExample: {outputCode: '5'}
            }
        ]
    }, {
        title: 'Multiplication (*)', definition: 'It is used to multiply each other. Type coercion if needed',
        examples: [
            {
                isTwoCols: true,
                description: 'Numbers',
                codeExample: {code: `console.log(5 * 10);`},
                outputExample: {outputCode: '50'}
            }, {
                isTwoCols: true,
                description: 'Strings',
                codeExample: {code: `console.log("5" * 10);`},
                outputExample: {outputCode: '50'}
            }, {
                isTwoCols: true,
                description: 'Strings (Non-Numeric)',
                codeExample: {code: `console.log("Hello " * 2);`},
                outputExample: {outputCode: 'NaN'}
            }
        ]
    }, {
        title: 'Division (/)', definition: 'It is divides the left operand by right operand and returns a floating-point result, even for whole numbers.',
        examples: [
            {
                isTwoCols: true,
                description: 'Returns Integer',
                codeExample: {code: `console.log(10 / 2);`},
                outputExample: {outputCode: '5'}
            }, {
                isTwoCols: true,
                description: 'Returns Floating-point',
                codeExample: {code: `console.log(7 / 2);`},
                outputExample: {outputCode: '3.5'}
            }, {
                isTwoCols: true,
                description: 'Returns Infinity',
                codeExample: {code: `console.log(5 / 0);\nconsole.log(-5 / 0);`},
                outputExample: {outputCode: 'Infinity\n-Infinity'},
                explanation: 'Division by 0 is equal to infinity.'
            }, {
                isTwoCols: true,
                description: 'Returns NaN',
                codeExample: {code: `console.log(0 / 0);`},
                outputExample: {outputCode: 'NaN'}
            }
        ]
    }, {
        title: 'Modulus (%)', definition: 'Returns the remainder after division.',
        examples: [
            {
                isTwoCols: true,
                codeExample: {code: `console.log(10 % 4);\nconsole.log(1 % 3);`},
                outputExample: {outputCode: '2\n3'}
            },
        ]
    }, {
        title: 'Exponentiation (**)', definition: 'First number to the power of the second.',
        examples: [
            {
                isTwoCols: true,
                description: 'Numbers',
                codeExample: {code: `console.log(2 * 3);`},
                outputExample: {outputCode: '8'}
            }, {
                isTwoCols: true,
                description: 'Exponent by Zero',
                codeExample: {code: `console.log(10 ** 0);`},
                outputExample: {outputCode: '1'}
            }, {
                isTwoCols: true,
                description: 'Square root',
                codeExample: {code: `console.log(16 ** 0.5);`},
                outputExample: {outputCode: '4'}
            }
        ]
    }, {
        title: 'Increment and Decrement',
        lists: [
            {
                title: 'Increment', definition: 'Increase by one',
                examples: [
                    {
                        isTwoCols: true,
                        description: 'Pre-Increment: Increase one value, then returns',
                        codeExample: {code: `let x = 5;\nconsole.log(++x);\nconsole.log(x);`},
                        outputExample: {outputCode: '6\n6'}
                    }, {
                        isTwoCols: true,
                        description: 'Pre-Increment: Returns, then increase one value',
                        codeExample: {code: `let x = 5;\nconsole.log(x++);\nconsole.log(x);`},
                        outputExample: {outputCode: '5\n6'}
                    }
                ]
            }, {
                title: 'Decrement', definition: 'Decrease by one',
                examples: [
                    {
                        isTwoCols: true,
                        description: 'Pre-Decrement: Decrease one value, then returns',
                        codeExample: {code: `let x = 5;\nconsole.log(--x);\nconsole.log(x);`},
                        outputExample: {outputCode: '4\n4'}
                    }, {
                        isTwoCols: true,
                        description: 'Pre-Decrement: Returns, then decrease one value',
                        codeExample: {code: `let x = 5;\nconsole.log(x--);\nconsole.log(x);`},
                        outputExample: {outputCode: '5\n4'}
                    }
                ]
            }
        ]
    }, {
        title: 'Unary Operators',
        definition: 'These are operators that work with only one operand (a single variable or value) to perform operations like conversion, negation, or incrementing. ',
        lists: [
            {
                title: 'Unary Plus (+)',
                example: {
                    isTwoCols: true,
                    codeExample: {code: `console.log(+"20");\nconsole.log(+true);`},
                    outputExample: {outputCode: '20\n1'}
                }
            }, {
                title: 'Unary Negation (-)',
                example: {
                    isTwoCols: true,
                    codeExample: {code: `console.log(-20);\nconsole.log(-true);`},
                    outputExample: {outputCode: '-20\n-1'}
                }
            }
        ]
    }
]

export const JSComparison: Components[] =[
    {
        title: 'What are Comparison Operators?',
        definition:'Comparison operators are used to compare two values, returning a boolean (true or false) based on the evaluation.',
    }, {
        title: 'Loose vs Strict Comparison',
        lists: [
            {
                title: 'Loose Equality (==)', definition: 'Compares values (allows type coercion)',
                example: {
                    isTwoCols: true,
                    codeExample: {code: `console.log(5 == 5);`}, outputExample: {outputCode: 'true'}
                }
            }, {
                title: 'Strict Equality (===)', definition: 'Compares values & types (no coercion)',
                example: {
                    isTwoCols: true,
                    codeExample: {code: `console.log(5 === 5);`}, outputExample: {outputCode: 'false'}
                }
            }
        ]
    }, {
        title: 'Not Equal Operators',
        lists: [
            {
                title: 'Loose Equality (==)', definition: 'Checks if values are not equal',
                example: {
                    isTwoCols: true,
                    codeExample: {code: `console.log(5 != 5);`}, outputExample: {outputCode: 'false'}
                }
            }, {
                title: 'Strict Equality (==-)', definition: 'Checks if values or types are not equal',
                example: {
                    isTwoCols: true,
                    codeExample: {code: `console.log(5 !== 5);`}, outputExample: {outputCode: 'true'}
                }
            }
        ]
    }, {
        title: 'Relational Operators',
        lists: [
            {
                title: 'Greater Than (>)', definition: 'Checks if left is greater than right',
                example: {
                    isTwoCols: true,
                    codeExample: {code: `console.log(5 > 3);`}, outputExample: {outputCode: 'false'}
                }
            }, {
                title: 'Less Than (<)', definition: 'Checks if left is less than right',
                example: {
                    isTwoCols: true,
                    codeExample: {code: `console.log(2 < 3);`}, outputExample: {outputCode: 'true'}
                }
            }, {
                title: 'Greater than or equal  (>=)', definition: 'Checks if left is ≥ right',
                example: {
                    isTwoCols: true,
                    codeExample: {code: `console.log(5 >= 5);`}, outputExample: {outputCode: 'true'}
                }
            }, {
                title: 'Less than or equal  (<=)', definition: 'Checks if left is ≤ right',
                example: {
                    isTwoCols: true,
                    codeExample: {code: `console.log(4 <= 5);`}, outputExample: {outputCode: 'true'}
                }
            }
        ]
    }
]

export const JSLogical: Components[] =[
    {
        title: 'What are Logical Operators?',
        definition: `Logical operators are used to combine or invert boolean values or expressions. They return a boolean (true or false) or a non-boolean value based on evaluation.`,
    }, {
        title: 'AND Operators (&&)', definition: <span>Returns first falsy or last truthy value if all are truthy.</span>,
        example: {
            isTwoCols: true,
            codeExample: {code: `console.log(true && true);\nconsole.log(true && false);
console.log(false && true);\nconsole.log(false && false);`},
            outputExample: {outputCode: `true\nfalse\nfalse\nfalse`}
        }
    }, {
        title: 'OR Operators (||)', definition: <span>Returns first truthy value or last falsy if all are falsy.</span>,
        example: {
            isTwoCols: true,
            codeExample: {code: `console.log(true || true);\nconsole.log(true || false);
console.log(false || true);\nconsole.log(false || false);`},
            outputExample: {outputCode: `true\ntrue\ntrue\nfalse`}
        }
    }, {
        title: 'NOT Operators (!)', definition: <span>Inverts the truthiness of a value.</span>,
        example: {
            isTwoCols: true,
            codeExample: {code: `console.log(!true);\nconsole.log(!false);`},
            outputExample: {outputCode: `false\ntrue`}
        }
    }
]

export const JSBitwise: Components[] =[
    {
        title: 'What are Bitwise Operators?',
        definition: `Bitwise operators operate on the binary (bit-level) representations of integers. JavaScript converts numbers to 32-bit signed integers for these operations.`,
        lists: [
        {
            title: 'Bitwise AND (&)', definition: `Returns 1 only if both corresponding bits are 1.`,
            example: { isTwoCols: true,
                codeExample: {code: `console.log(5 & 3); 
/*
    5 = 0101\n  & 3 = 0011    \n  ----------\n    1 = 0001
*/`}, outputExample: {outputCode: `1`},
            }
        }, {
            title: 'Bitwise OR (&)', definition: `Returns 1 if at least one corresponding bit is 1.`,
            example: { isTwoCols: true,
                codeExample: {code: `console.log(5 & 3); 
/*
    5 = 0101\n  | 3 = 0011    \n  ----------\n    7 = 0111
*/`}, outputExample: {outputCode: `1`},
            }
        }, {
            title: 'Bitwise XOR (^)', definition: `Returns 1 if the bits are different.`,
            example: { isTwoCols: true,
                codeExample: {code: `console.log(5 ^ 3); 
/*
    5 = 0101\n  ^ 3 = 0011    \n  ----------\n    7 = 0110
*/`}, outputExample: {outputCode: `6`},
            }
        }, {
            title: 'Bitwise NOT (~)', definition: `Inverts each bit (1’s complement). For 32-bit numbers, ~x = -(x + 1).`,
            example: { isTwoCols: true,
                codeExample: {code: `console.log(~5); `}, 
                outputExample: {outputCode: `-6`}, explanation: `- (5 + 1) = -6 (Much Better on using formula)`
            }
        }, {
            title: 'Lefit Shift (<<)', definition: `Shifts bits to the left, filling with zeros. Multiplies the number by 2ⁿ.`,
            example: { isTwoCols: true,
                codeExample: {code: `console.log(5 << 2);`}, 
                outputExample: {outputCode: `20`}, explanation: `5 * 2^(2)`
            }
        }, {
            title: 'Right Shift (>>)', definition: `Shifts bits to the right, preserving the sign. Divides by 2ⁿ (for positive numbers).`,
            example: { isTwoCols: true,
                codeExample: {code: `console.log(5 >> 1);`}, 
                outputExample: {outputCode: `2`}, explanation: `5 / 2^(1)`
            }
        }, {
            title: 'Unsigned Right Shift (>>>)', definition: `Shifts bits to the right, filling left bits with 0. Always returns a positive number.`,
            example: { isTwoCols: true,
                codeExample: {code: `console.log(20 >>> 1);`}, 
                outputExample: {outputCode: `10`}, explanation: `10 = 10100`
            }
        },
        ]
    }
]

let x: number = 21;
export const JSAssignment: Components[] = [
    {
        title: "What is Assignment Operator in JavaScript?",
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
    }
]


export const JSOtherOperators: Components[] = [
    {
        title: 'What are Other Operators?',
        definition: `Other operators in JavaScript include the comma operator, the void operator, and the typeof operator.`,
    }, {
        title: "Optional Chaining Operator (?.)", 
        definition: "Safely accesses nested object properties, array indices, or function calls without throwing a TypeError if an intermediate reference is null or undefined.", example: {
            codeExample: {code: `const user = { profile: { name: "Alex" } };\n\nconst city = user?.profile?.address?.city;\nconsole.log(city);`},
            outputExample: {outputCode: `undefined`}, explanations: [
                "Instead of crashing with TypeError: Cannot read properties of undefined, ?. checks if user.profile.address is null or undefined.",
                "Because address does not exist, evaluation short-circuits and immediately returns undefined.",
            ]
        }
    }, {
        title: "Nullish Coalescing Operator (??)", 
        definition: "Returns its right-hand side operand when its left-hand side operand is null or undefined; otherwise, it returns its left-hand side operand.", example: {
            codeExample: {code: `const score = 0;\n\nconst value1 = score || 100; // Output: 100 (Logical OR)\nconst value2 = score ?? 100; // Output: 0   (Nullish Coalescing)\n\nconsole.log(value2);`},
            outputExample: {outputCode: `100\n0`}, explanations: [
                `The standard || operator treats 0, "", and false as falsy and falls back to 100.`,
                "The ?? operator specifically checks for nullish values (null or undefined), preserving valid falsy values like 0 or false.",
            ]
        }
    }, {
        title: "Logical Assignment Operators (??=, ||=, &&=)", definition: "Combines logical operations with variable assignment. A value is assigned only if the logical condition evaluates accordingly.", example: {
            codeExample: {code: `let config = { timeout: 0, host: null };\n\nconfig.timeout ??= 5000;     // Preserves 0 (not nullish)
config.host ??= "localhost"; // Assigns "localhost" (was null)\nconfig.port ||= 8080;        // Assigns 8080 (undefined is falsy)\n\nconsole.log(config);`},
            outputExample: {outputCode: `{ timeout: 0, host: "localhost", port: 8080 }`}, explanations: [
                "a ??= b: Assigns b to a only if a is null or undefined.","a ||= b: Assigns b to a only if a is falsy.","a &&= b: Assigns b to a only if a is truthy."
            ]
        }
    }, {
        title: "Conditional / Ternary Operator", definition: "The only JavaScript operator that takes three operands. Evaluates a boolean condition and executes one of two expressions.", example: {
            syntax: {codeSyntax: `condition ? exprIfTrue : exprIfFalse`},
            codeExample: {code: `const age = 20;\nconst access = age >= 18 ? "Granted" : "Denied";\n\nconsole.log(access); // Output: "Granted"`},
            outputExample: {outputCode: `Granted`}, explanations: [
                `The expression before ? is evaluated.`,`If truthy, the expression before : is returned ("Granted").`,`If falsy, the expression after : is returned ("Denied").`
            ]
        }
    }, {
        title: "Spread & Rest Operators (...)", definition: "As Spread, expands an iterable (like an array or object) into individual elements. As Rest, collects multiple elements into a single array or object parameter.", 
        examples: [
            {
                description: "Spread: Expanding elements",codeExample: {code: `const arr1 = [1, 2];\nconst arr2 = [...arr1, 3, 4];\n\nconsole.log(arr2);`},
                outputExample: {outputCode: `[1, 2, 3, 4]`}, explanation: "In arr2, ...arr1 spreads [1, 2] into individual elements."
            }, {
                description: "Rest: Collecting remaining parameters",codeExample: {code: `function sum(first, ...rest) {\n    return rest.reduce((acc, val) => acc + val, first);\n}\n\nconsole.log(sum(10, 1, 2, 3));`},
                outputExample: {outputCode: `16`}, explanation: "In sum(), ...rest gathers the remaining parameters (1, 2, 3) into an array named rest."
            }
        ]
    }, {
        title: "in Operator", definition: "Returns true if a specified property key exists in an object or its prototype chain.", example: {
            codeExample: {code: `const car = { make: "Tesla", model: undefined };\n
console.log("model" in car);    // Output: true\nconsole.log("color" in car);    // Output: false\nconsole.log("toString" in car); // Output: true (Inherited from Object prototype)`},
            outputExample: {outputCode: `true\nfalse\ntrue`}, explanations: [
                `Checking car.model !== undefined returns false even though the key "model" exists.`,`"model" in car accurately returns true by checking key existence directly.`,`It also inspects prototype properties like toString.`
            ]
        }
    }, {
        title: "instanceof Operator", definition: "Tests whether an object's prototype chain contains the prototype property of a given constructor function or class.", example: {
            codeExample: {code: `const now = new Date();\n\nconsole.log(now instanceof Date);   // Output: true\nconsole.log(now instanceof Object); // Output: true\nconsole.log(now instanceof Array);  // Output: false`},
            outputExample: {outputCode: `true\ntrue\nfalse`}, explanations: ["Checks if Date.prototype or Object.prototype exists anywhere along now's internal prototype chain.",]
        }
    }, {
        title: "typeof Operator", definition: "Evaluates its operand and returns a string indicating its data type.", example: {
            codeExample: {code: `console.log(typeof "Hello");    // Output: "string"\nconsole.log(typeof 42);         // Output: "number"
// console.log(typeof null);       // Output: "object" (Legacy JS bug)\nconsole.log(typeof (() => {})); // Output: "function"`},
            outputExample: {outputCode: `string\nnumber\nobject\nfunction`}, explanations: [
                "Returns a string representation of primitive or object types.", `Note that typeof null === "object" is a historical bug in JavaScript left uncorrected to maintain backward compatibility.`,
            ]
        }
    }, {
        title: "delete Operator", definition: "Removes a property key and its corresponding value from an object.", example: {
            codeExample: {code: `const user = { id: 101, name: "Jordan" };\n\ndelete user.id;\nconsole.log(user); // Output: { name: "Jordan" }`},
            outputExample: {outputCode: `{ name: "Jordan" }`}, explanations: [
                "Completely removes the id key from user. It returns true if the property was successfully deleted or didn't exist.",
                "It cannot delete standalone variables declared with var, let, or const.",
            ]
        }
    }, {
        title: "void Operator", definition: "Evaluates an expression and returns undefined, disregarding any value returned by the expression.", example: {
            codeExample: {code: `const result = void (console.log("Executing side effect..."));\n\nconsole.log(result); // Output: undefined`}, outputExample: {outputCode: `undefined`}, explanations: [
                "void forces an expression to resolve to undefined.", "It is frequently used in bookmarklets or inline event handlers like javascript:void(0) to execute code without navigating away from the current page.",
            ]
        }
    }, {
        title: "Comma Operator (,)", definition: "Evaluates each of its operands from left to right and returns the result of the final operand.", example: {
            codeExample: {code: `let x = 1;\nlet y = (x++, x + 10);\n\nconsole.log(y); // Output: 11`}, outputExample: {outputCode: `11`}, explanations: [
                "x++ evaluates first, incrementing x to 2. Then x + 10 evaluates to 12 - 1 = 11 (or 2 + 10 = 12).",
                "The parentheses ensure the entire comma sequence evaluates and returns the rightmost expression's result (12).",
            ]
        }
    }, 
]
