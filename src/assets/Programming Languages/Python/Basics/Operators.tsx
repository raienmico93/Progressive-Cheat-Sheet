import { type Components } from "../../../../components/Documentation";

export const PythonOperators: Components[] = [
    {
        title: "What is Operators in Python?",
        definitions: [
            'Operators are symbols or keywords that perform operations on variables and values.',
            'They are essential in writing expressions and conditions.'
        ]
    }
]

export const PythonArithmetic: Components[] = [
    {
        title: "What are artihmetic operators?", definitions: [
            `The Arithmetic operators are symbols used to perform mathematical calculations on variables and values.`,`They are foundational for manipulating numeric data in your programs.`
        ],
        lists: [
            {
                title: 'Addition Operator', definition: "It is a versatile built-in operator used to add numbers, concatenate sequences, or merge collections depending on the data type of its operands.",
                examples: [
                    {
                        description: "Numeric Addition", codeExample: {code: `result = 10 + 5\nprint(result)`}, outputExample: {outputCode: `15`},
                        explanation: "The operator sums the integer `10` and `5`, the result is `15`."
                    }, {
                        description: "Floating Point Addition", codeExample: {code: `result = 11.2 + 4.5\nprint(result)`}, outputExample: {outputCode: `15.7`},
                        explanation: "The operator sums the integer `10` and the float `4.5`, automatically implicitly casting the result to a float (15.7)."
                    }, {
                        description: "String Concatenation", codeExample: {code: `greeting = "Hello, " + "World!"\nprint(greeting)`}, outputExample: {outputCode: `Hello, World!`},
                        explanations: ["The operator links the right string to the end of the left string to output a single combined text value.",
                            "Rule: Both operands must be strings. You cannot directly add a string and a number without throwing a TypeError."]
                    }, {
                        description: "List Combination",codeExample: {code: `combined_list = [1, 2] + [3, 4]\nprint(combined_list)`},outputExample: {outputCode: `[1, 2, 3, 4]`},
                        explanation: "It creates a completely new list containing all items from both sequences in their original order."
                    }, {
                        description: "Tuple Combination",codeExample: {code: `combine_tuple = ("apple", "banana") + ("cherry",)\nprint(combined_tuple)`},
                        outputExample: {outputCode: `("apple", "banana", "cherry")`},
                        explanation: "Note the trailing comma in (\"cherry\",) this is required for Python to recognize a single-item tuple."
                    }, {
                        description: "Boolean Addition",codeExample: {code: `result_one = True + True\nprint(result_one)\n\nresult_two = True + False\nprint(result_two)`}, outputExample: {outputCode: `2\n1`},
                        explanations: [`True + True is evaluated as 1 + 1, resulting in the integer 2.`,`True + False is evaluated as 1 + 0, resulting in the integer 1.`]
                    }
                ]
            }, {
                title: 'Subtraction Operator', definition: "It is a built-in arithmetic operator used to subtract one number from another, negate a numeric value, or perform set differences.",
                examples: [
                    {
                        description: "Integer Subtraction", codeExample: {code: `result = 10 - 4\nprint(result)`},outputExample: {outputCode: `6`},
                        explanation: "The operator takes the integer 10 and subtracts the integer 4 from it, yielding a final integer value of 6."
                    }, {
                        description: "Floating-Point Subtraction", codeExample: {code: `result = 10.5 - 4.2\nprint(result)`},outputExample: {outputCode: `6.3`},
                        explanation: "Python handles decimal arithmetic by aligning the precision. Subtracting 4.2 from 10.5 returns a floating-point number 6.3."
                    }, {
                        description: "Mixed-Type Subtraction (Implicit Type Conversion)", codeExample: {code: `result = 5 - 2.0\nprint(result)`},outputExample: {outputCode: `3.0`},
                        explanation: "To prevent data loss, Python automatically converts the integer 5 to a float (5.0) before performing the subtraction, making the output a float (3.0)."
                    }
                ]
            }, {
                title: 'Multiplication Operator', definition: "It is represented by the asterisk symbol (*). It performs mathematical multiplication on numbers and repetition on sequences like strings and lists.",
                examples: [
                    {
                        description: "Numeric Multiplication (Integers and Floats)", codeExample: {code: `x = 4\ny = 2.5\nresult = x * y\n\nprint(result)`}, outputExample: {outputCode: `10.0`},
                        explanation: "x = 4 assigns the integer 4 to variable x.y = 2.5 assigns the float 2.5 to variable y.x * y multiplies 4 and 2.5 together. Because one value is a float, Python returns the product 10.0 as a floating-point number,"
                    }, {
                        description: "2. Sequence Repetition (Strings and Lists)", codeExample: {code: `word = "Hi "\nrepeated_word = word * 3\nprint(repeated_word)\n\nmy_list = [0] * 4\nprint(my_list)`},
                        outputExample: {outputCode: `Hi Hi Hi\n[0, 0, 0, 0]`},
                        explanation: `word * 3 takes the string "Hi " and duplicates it 3 times to create "Hi Hi Hi ".[0] * 4 takes a list containing a single integer 0 and repeats its elements 4 times to construct a new list [0, 0, 0, 0].`
                    }
                ]
            }, {
                title: 'Division Operator', definition: "Performs standard mathematical division and **always returns a floating-point number (decimal)**, even if the operands are integers and divide evenly.",
                example: {
                    codeExample: {code: `result_1 = 10 / 2\nresult_2 = 7 / 4\n\nprint(result_1)  # Output: 5.0\nprint(result_2)  # Output: 1.75`}, outputExample: {outputCode: `5.0\n1.75`},
                    explanations: [`10 / 2 yields 5.0 (not 5) because Python automatically converts the result to a float type to preserve precision.`,`7 / 4 divides completely to output the exact fractional decimal 1.75.`]
                }
            }, {
                title: 'Floor Division Operator', definition: "Divides two numbers and rounds down to the nearest whole integer (the floor). If either operand is a float, the result is returned as a .0 float.",
                examples: [
                    {codeExample: {code: `floor_1 = 7 // 4\nprint(floor_1)`},   outputExample: {outputCode: `1`},   explanation: `7 // 4 mathematically equals 1.75. The fractional part is truncated, rounding down to 1.`}, 
                    {codeExample: {code: `floor_2 = -7 // 4\nprint(floor_2)`},  outputExample: {outputCode: `-2`},  explanation: "-7 // 4 mathematically equals -1.75. Rounding down towards negative infinity yields -2."}, 
                    {codeExample: {code: `floor_3 = 7.0 // 4\nprint(floor_3)`}, outputExample: {outputCode: `1.0`}, explanation: "7.0 // 4 involves a float, forcing the final output to retain a float format as 1.0."}
                ]
            }, {
                title: 'Modulus Operator', definition: "Complements division by returning only the **remainder** left over after floor division is performed.",
                examples: [
                    {description: "Integer", codeExample: {code: `x = 7 % 4 \nprint(x)`}, outputExample: {outputCode: `3`}, explanation: `4 goes into 7 exactly one time, leaving a leftover remainder of 3.`}, 
                    {description: "Floating", codeExample: {code: `x = 7.5 % 4 \nprint(x)`}, outputExample: {outputCode: `3.5`}, explanation: `4 goes into 7.5 three times (4 × 1 = 4). Subtracting 4 from 7.5 yields 3.5.`}, 
                    {description: "Negative", codeExample: {code: `x = -7 % 4 \nprint(x)`}, outputExample: {outputCode: `1`}, explanation: `-7 // 4 equals -2. Then, -7 - (4 × -2) = -7 - (-8) = 2.`}
                ]
            }, {
                title: 'Exponention Operator', definition: "It raises the number on its left (the base) to the power of the number on its right (the exponent).",
                examples: [
                    {
                        description: "Integer", codeExample: {code: `result = 2 ** 3\nprint(result)`}, outputExample: {outputCode: `8`},
                        explanation: "Multiplies the base 2 by itself 3 times (2 × 2 × 2)."
                    }, {
                        description: "Float Base or Exponent", codeExample: {code: `result = 4 ** 0.5\nprint(result)`}, outputExample: {outputCode: `2.0`},
                        explanation: "Raising a number to the power of 0.5 calculates its square root. Because it uses a float, the result returns as a float (2.0)."
                    }, {
                        description: "Negative Base", codeExample: {code: `result = (-3) ** 2\nprint(result)`}, outputExample: {outputCode: `9`},
                        explanation: "Multiplies -3 by -3. Parentheses are mandatory here because the exponential operator has higher precedence than the negative sign (-3 ** 2 without parentheses evaluates to -9)."
                    }, {
                        description: "Negative Exponent", codeExample: {code: `result = 2 ** -2\nprint(result)`}, outputExample: {outputCode: `0.25`},
                        explanation: "Calculates the reciprocal of the base raised to the positive power (1 / 2²), which equals 1/4 or 0.25."
                    }, {
                        description: "", codeExample: {code: ``}, outputExample: {outputCode: ``},
                        explanation: ""
                    }
                ]
            }, {
                title: 'Order of Operations (PEMDAS)',
                definition: <span>Python follows <strong>PEMDAS</strong> (Parentheses, Exponents, Multiplication/Division, Addition, Subtraction). </span>,
                example: {
                    isTwoCols: true,
                    codeExample: {code: `x = 2 + 3 * 4       # 14 (multiplication first).\ny = (2 + 3) * 4     # 20 (parentheses first).\n\nprint(x)\nprint(y)`},
                    outputExample: {outputCode: `14\n20`}
                }, 
            },
        ]
    }
]


export const PythonComparison: Components[] = [
    {
        title: "What is Comparison Operator in Python?",
        definition: 'Use to comparing two values. Use for fundamental in conditionals, loops, and decision-making.',
        lists: [
            {
                title: 'Equal To (==)', definition: "Evaluates to True if the values on both sides of the operator are exactly the same. Otherwise, it returns False.",
                examples: [
                    {
                        codeExample: {code: `x = 5\ny = 5\nprint(x == y)`}, outputExample: {outputCode: `True`}, explanation: "This expression evaluates **True**, because both values are identical."
                    }, {
                        codeExample: {code: `x = 5\ny = 3\nprint(x == y)`}, outputExample: {outputCode: `False`}, explanation: "This expression evaluates **False**, because both values are different."
                    }, {
                        codeExample: {code: `x = 5\ny = "5"\nprint(x == y)`}, outputExample: {outputCode: `False`},
                        explanation: "This expression evaluates **False**, because both values are same values but different data types."
                    }
                ],
            },{
                title: 'Not Equal To (!==)', definition: "Evaluates to True if the values on both sides are different from one another. It is the **opposite version of equal to (==)**.",
                examples: [
                    {
                        codeExample: {code: `x = 5\ny = 3\nprint(x != y)`}, outputExample: {outputCode: `True`}, explanation: "This expression evaluates **True**, because both values are different."
                    }, {
                        codeExample: {code: `x = 5\ny = 5\nprint(x != y)`}, outputExample: {outputCode: `False`}, explanation: "This expression evaluates **False**, because both values are identical."
                    }, {
                        codeExample: {code: `password = "admin"\nuser_input = "password123"\n\nprint(password != user_input)`}, outputExample: {outputCode: `True`},
                        explanation: `password != user_input evaluates to True because the string "admin" is not the same as the string "password123". This is commonly used in validation logic.`
                    }
                ],
            },{
                title: 'Greater Than (>)', definition: "Evaluates to True if the value on the left side is strictly larger than the value on the right side.",
                example: {
                    codeExample: {code: `score = 85\npassing_grade = 60\n\nprint(score > passing_grade)`}, outputExample: {outputCode: `True`},
                    explanation: "score > passing_grade evaluates to True because 85 is a larger number than 60."
                }
            },{
                title: 'Less Than (<)', definition: "Evaluates to True if the value on the left side is strictly smaller than the value on the right side.",
                example: {
                    codeExample: {code: `current_speed = 45\nspeed_limit = 65\n\nprint(current_speed < speed_limit)`}, outputExample: {outputCode: `True`},
                    explanation: "current_speed < speed_limit evaluates to True because 45 is a smaller number than 65."
                }
            },{
                title: 'Greater Than or Equal To (>=)', definition: "Evaluates to True if the value on the left is larger than or exactly equal to the value on the right.",
                example: {
                    codeExample: {code: `age = 18\nvoting_age = 18\n\nprint(age >= voting_age)`}, outputExample: {outputCode: `True`},
                    explanation: `age >= voting_age evaluates to True. Even though 18 is not greater than 18, it is equal to 18, satisfying the "or equal to" part of the condition.`
                }
            },{
                title: 'Less Than or Equal To (<=)', definition: "Evaluates to True if the value on the left is smaller than or exactly equal to the value on the right.",
                example: {
                    codeExample: {code: `items_in_cart = 5\nmax_items_allowed = 10\n\nprint(items_in_cart <= max_items_allowed)`}, outputExample: {outputCode: `True`},
                    explanation: "items_in_cart <= max_items_allowed evaluates to True because 5 is smaller than 10."
                }
            },
        ]
    }, {
        title: 'Comparing Strings', definition: <span>Strings are compared <strong>lexicographically</strong> (dictionary order). Based on Unicode values of characters.</span>,
        example: {
            codeExample: {code: `print('apple' == 'apple')\nprint('dog' > 'cat')`}, outputExample: {outputCode: `True\nTrue`}
        }
    },{
        title: 'Comparing Different Types', definition: <span>Python allows comparing different types only in certain cases. Different data types may result in False.</span>,
        example: {
            codeExample: {code: `print(5 == 5.0)\nprint(5 == '5')`}, outputExample: {outputCode: `True\nFalse`}
        }
    },{
        title: 'Chained Comparisons', definition: "Python allows you to chain comparison operators together to check multiple conditions cleanly, which mimics standard mathematical notation.",
        example: {
            codeExample: {code: `x = 15\nprint(10 < 15 < 20)`}, outputExample: {outputCode: `True`},
            explanation: 'This is equivalent to (10 < x) and (x < 20) but shorter and cleaner.',
        }
    },
]

export const PythonLogical: Components[] = [
    {
        title: "What is Logical Operators in Python?",
        definition: <span>Combine conditional statements. Combine multiple conditions in if/while/loop statements.</span>,
        lists: [
            {
                title: 'and Operator', definition: <span>Returns True if <strong>both conditions are true</strong>. Any False makes the whole expression False.</span>,
                example: {
                    isTwoCols: true,
                    codeExample: {code: `x = 5\nprint(x > 0 and x < 10)\nprint(x > 0 and x > 10)`}, outputExample: {outputCode: `True\nFalse`},
                    explanations: ['5 > 0 and 5 < 10 = True and True = True', '5 > 0 and 5 > 10 = True and False = False']
                }
            },{
                title: 'or Operator', definition: <span>Returns True if <strong>at least one condition is true</strong>.</span>,
                example: {
                    isTwoCols: true,
                    codeExample: {code: `x = 5 \nprint(x < 0 or x < 10)\nprint(x < 0 or x > 10)`}, outputExample: {outputCode: `True\nTrue\nFalse`},
                    explanations: ['5 < 0 or 5 < 10 = True or True = True', '5 < 0 or 5 > 10 = False or False = False']
                }
            },{
                title: 'not Operator', definition: <span>Reverses the boolean value (negation).</span>,
                example: {
                    isTwoCols: true,
                    codeExample: {code: `x = 5 \nprint(not (x > 10))\nprint(not (x < 10))`}, outputExample: {outputCode: `True\nFalse`},
                    explanations: ['not 5 > 10 = not False = True', 'not 5 < 10 = not True = False']
                }
            },
        ]
    }, {
        title: 'Truthy and Falsy in Python', definition: <span>Logical operators work not only with True/False, but also with truthy/falsy values.</span>,
        example: {
            isTwoCols: true,
            codeExample: {code: `print(bool(0))\nprint(bool(""))\nprint(bool([]))\nprint(bool(10))\nprint(bool('Hi!'))`},
            outputExample: {outputCode: `False\nFalse\nFalse\nTrue\nTrue`},
            explanations: ['Falsy Values are 0, "", [], ()', 'Truthy Values are everything else']
        }
    }, {
        title: 'Using Logical Operators in Conditions', definition: <span>Combine comparisons for readability.</span>,
        example: {
            isTwoCols: true,
            codeExample: {code: `age = 20\nprint(age > 18 and age < 30)\nprint(age < 18 or age > 65)`},
            outputExample: {outputCode: `True\nFalse`},
            explanation: 'Can combine multiple conditions easily',
        }
    },
]


export const PythonBitwise: Components[] = [
    {
        title: "What is Bitwise Operator in Python?",
        definition: <span>Bitwise operators work on the binary (bit-level) representation of integers. Often used in low-level programming, cryptography, image processing, etc.</span>,
        lists: [
            {
                title: 'AND (&)', definition: <span>Performs bitwise AND (1 if both bits are 1).</span>,
                example: {
                    isTwoCols: true,
                    codeExample: {code: `x = 6\ny = 3\nprint(x & y)`},
                    outputExample: {outputCode: `2`},
                    explanation: <span>6<sub>2</sub> = 110 <br/> 3<sub>2</sub> = 011 <br/>110 & 011 = 010 (2<sub>2</sub>)</span>
                },
                table: {equalWidth: true, th: ['6', '3', '6 & 3'], td: [['1', '0', '0'],['1', '1', '1'],['0', '1', '0']]}
            },{
                title: 'OR (|)', definition: <span>Performs bitwise OR (1 if at least one bit is 1).</span>,
                example: {
                    isTwoCols: true,
                    codeExample: {code: `x = 6\ny = 3\nprint(x | y)`},
                    outputExample: {outputCode: `7`},
                    explanation: <span>6<sub>2</sub> = 110 <br/> 3<sub>2</sub> = 011 <br/>110 | 011 = 111 (7<sub>2</sub>)</span>
                },
                table: {equalWidth: true, th: ['6', '3', '6 | 3'], td: [['1', '0', '1'],['1', '1', '1'],['0', '1', '1']]}
            },{
                title: 'XOR (^)', definition: <span>Performs bitwise XOR (1 if bits are different).</span>,
                example: {
                    isTwoCols: true,
                    codeExample: {code: `x = 6\ny = 3\nprint(x ^ y)`},
                    outputExample: {outputCode: `5`},
                    explanation: <span>6<sub>2</sub> = 110 <br/> 3<sub>2</sub> = 011 <br/>110 ^ 011 = 101 (5<sub>2</sub>)</span>
                },
                table: {equalWidth: true, th: ['6', '3', '6 ^ 3'], td: [['1', '0', '1'],['1', '1', '0'],['0', '1', '1']]}
            },{
                title: 'NOT (~)', definition: <span>Inverts all bits (1 → 0, 0 → 1).</span>,
                example: {
                    isTwoCols: true,
                    codeExample: {code: `x = 6\nprint(~x)`},
                    outputExample: {outputCode: `-7`},
                    nestedExplanation: {name: `~n = -(n+1) in Python (because of two’s complement representation).`}},
                table: {equalWidth: true, th: ['6', '~6'], td: [['0', '1'],['1', '0'],['1', '0'],['0', '1']]}
            },{
                title: 'Left Shift (<<)', definition: <span>Shifts bits to the left (adds zeros on the right).</span>,
                example: {
                    isTwoCols: true,
                    codeExample: {code: `x = 3\nprint(x << 2)`},
                    outputExample: {outputCode: `12`},
                    explanations: ['Equivalent to multiplying by 2^n.', `3 << 2 = 3 * 2² = 12.`],
                },
            }, {
                title: 'Right Shift (>>)',
                definition: <span>Shifts bits to the right (drops rightmost bits).</span>,
                example: {
                    isTwoCols: true,
                    codeExample: {code: `x = 12\nprint(x >> 2)`},
                    outputExample: {outputCode: `3`},
                    explanations: [`Equivalent to integer division by 2^n.`, `12 >> 2 = 12 // 2² = 3.`]
                },
            }
        ]
    }
]

let x: number = 40;
export const PythonAssignment: Components[] = [
    {
        title: "What is Assignment Operator in Python?",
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
                    ['/=', 'Divide and Assign', 'x /= 5', 'x = x / 5', x /= 5],
                    ['//=', 'Floor Divide and Assign', 'x /= 3', 'x = x / 3', x /= 3],
                    ['%=', 'Modulus and Assign', 'x %= 3', 'x = x % 3', x %= 3],
                    ['**=', 'Exponent and Assign', 'x **= 3', 'x = x ** 3', x **= 3],
                ]
            },{
                caption: 'Bitwise Operators',
                th: ['Operator', 'Description', 'Example', 'Equivalent', 'Output'],
                td: [
                    ['&=', 'Bitwise AND and assign', 'x &= 10', 'x = x & 10', x &= 10],
                    ['|=', 'Bitwise OR and assign', 'x |= 3', 'x = x | 3', x |= 3],
                    ['^=', 'Bitwise XOR and assign', 'x ^= 3', 'x = x ^ 3', x ^= 3],
                    ['<<=', 'Left Shift and assign', 'x <<= 3', 'x = x * 3', x <<= 3],
                    ['>>=', 'Right Shift and assign', 'x >>= 3', 'x = x / 3', x >>= 3],
                ]
            } 
        ]
    }
]

export const PythonIdentity: Components[] = [
    {
        title: "What is Identity Operators in Python?", definitions: [
            "Identity operators are used to compare the memory locations of two objects, not just values.",
            "They do not compare the values of the objects, but rather whether two variables point to the exact same object in the computer's memory.", 
            "Python provides two identity operators: is and is not."
        ],
        lists: [
            {
                title: `is Operator`, definition: "Returns True if both variables reference the exact same object in memory. Otherwise, it returns False.",
                example: {
                    codeExample: {
                        code: `list_a = [1, 2, 3]\nlist_b = [1, 2, 3]\n\nlist_c = list_a\n
print(list_a == list_b)  # Output: True (Values are equal)
print(list_a is list_b)  # Output: False (Different objects in memory)
print(list_a is list_c)  # Output: True (Same object in memory)`
                    },
                    outputExample: {outputCode: `True\nFalse\nTrue`}, explanations: [
                        `list_a == list_b is True because the equality operator (==) only cares about the contents. Both lists contain [1, 2, 3].`,
                        `list_a is list_b is False because lists are mutable (changeable). Python creates two entirely separate list objects in memory, even though their contents are identical.`,
                        `list_a is list_c is True because list_c = list_a does not create a new list. It simply creates a new variable name (list_c) that points to the exact same memory location as list_a. 
                        If you modify list_c, list_a will also change.`
                    ]
                }
            },{
                title: `is not Operator`, definition: "Returns True if both variables point to different objects in memory. If they point to the same object, it returns False.",
                example: {
                    codeExample: {
                        code: `user_input = "yes"\ndefault_status = "yes"\n\n# A newly constructed string that evaluates to "yes"\ndynamic_status = "".join(["y", "e", "s"])\n
print(user_input is not default_status)  # Output: False\nprint(user_input is not dynamic_status)  # Output: True`
                    },
                    outputExample: {outputCode: `False\nTrue`}, explanations: [
                        `user_input is not default_status is False because both variables point to the exact same string object in memory. (Python optimizes memory by reusing short, simple string literals).`,
                        `user_input is not dynamic_status is True because dynamic_status was built dynamically at runtime using .join(). 
                        Python created a brand new string object in memory for it, so it does not share a memory address with user_input—even though user_input == dynamic_status would be True.`
                    ],
                }
            }, 
        ]
    }, {
        title: `Difference Between == and is`, definitions: ["== checks value equality.","'is' checks identity (same memory address).","Used with None or when checking if two variables point to the same object (not just equal)."],
        examples: [
            {
                codeExample: {code: `a = [10, 20]\nb = [10, 20]\n\nprint(a == b)   # True  (same values)\nprint(a is b)   # False (different objects)`},
                outputExample: {outputCode: `True\nFalse`},
            }, {
                description: "Small integers are cached (-5 to 256)", codeExample: {code: `a = 100\nb = 100\nprint(a is b)   # True (interned small int)`}, outputExample: {outputCode: `True`},
                explanation: "Python reuses the memory address for small numbers. If you create two variables with the value 100, they will point to the same object."
            }, {
                description: "Large integers are NOT cached (in the standard REPL)", codeExample: {code: `c = 300\nd = 300\nprint(c is d)   # False (not always interned)`}, outputExample: {outputCode: `False`},
                explanation: "Python created two separate objects. If you create two with higher 257, they might point to different objects."
            }
        ]
    }
]


export const PythonMembership: Components[] = [
    {
        title: "What is Membership Operators in Python?", definitions: [
            `Membership operators are used to check if a value exists inside a sequence (like string, list, tuple, set, or dictionary). `,
            `They return True or False based on the presence of the value.`, `Python provides two membership operators: in and not in.`
        ],
        lists: [
            {
                title: `in Operator`, definitions: [
                    `The in operator checks if a specified element exists inside a collection or sequence. `,
                    `It returns True if the element is found and False if it is absent.`
                ], examples: [
                    { 
                        description: 'List',
                        codeExample: {code: `fruits = ["apple", "banana", "cherry"]\n\nprint("apple" in fruits)   # True\nprint("mango" in fruits)   # False`}, outputExample: {outputCode: `True\nFalse`},
                        explanations: [
                            `"apple" in fruits → True because "apple" exists in the list.`,
                            `"mango" in fruits → False because "mango" is not in the list.`
                        ]
                    }, { 
                        description: 'String',
                        codeExample: {code: `text = "Python is fun"\n\nprint("Python" in text)   # True\nprint("Java" in text)     # False`}, outputExample: {outputCode: `True\nFalse`}
                    }
                ]
            }, {
                title: `not in Operator`, definitions: [
                    `The not in operator checks if a specified element does not exist inside a collection or sequence.`,
                    `It returns True if the element is absent and False if it is present. It is the logical inverse of in.`,
                ], examples: [
                    { 
                        description: 'List', codeExample: {code: `numbers = [1, 2, 3, 4, 5]\n\nprint(3 not in numbers)   # False\nprint(10 not in numbers)  # True`}, 
                        outputExample: {outputCode: `True\nFalse`},
                        explanations: [
                            `3 not in numbers → False because 3 is in the list.`,
                            `10 not in numbers → True because 10 is missing.`
                        ]
                    }, { 
                        description: 'Dictionary', codeExample: {code: `person = {"name": "Alice", "age": 25}\n
print("name" in person)       # True  (checks keys by default)\nprint("Alice" in person)      # False (values not checked)\nprint("salary" not in person) # True`},
                        outputExample: {outputCode: `True\nFalse\nTrue`}
                    }
                ]
            },
        ]
    }, {
        title: `Difference Between in for Strings, Lists, and Dicts`, definitions: [
            <span><strong>List / Tuple / Set</strong> → Checks if element exists.</span>,
            <span><strong>String</strong> → Checks for substring.</span>,
            <span><strong>Dicitonary</strong> → Checks for keys only (not values).</span>,
            `Why: Ideal for searching values in lists, strings, sets, etc.`
        ]
    }
]

export const PythonWarlus: Components[] = [
    {
        title: "What is Warlus Operator?", definitions: [
            'The walrus operator := is an assignment expression introduced in Python 3.8. It allows you to assign a value to a variable as part of a larger expression, typically within conditions or loops.',
            'Key Point: It combines assignment with evaluation - the variable gets assigned AND the value is returned for use in the expression.'
        ], example: {
            codeExamples: [
                {description: "Traditional way", code: `data = input("Enter something: ")\n\nif len(data) > 0:\n    print(f"You entered: {data}")`},
                {description: "Walrus way", code: `if (data := input("Enter something: ")):\n    print(f"You entered: {data}")`}
            ], outputExample: {outputCode: `Enter something: Python Programming Warlus Operator\nYou entered: Python Programming Warlus Operator`},
            explanations: [
                `(data := input("Enter something: ")) assigns user input to data`,
                `The value is evaluated in boolean context (truthy if non-empty)`,
                `Only prints if input is not empty`,`Result: Saves one line of code`
            ]
        }
    }
]

export const PythonOperatorPrecedence: Components[] = [
    {
        title: "What is Operator Precedence?", definitions: [
            'Operator precedence determines the order in which operations are evaluated in an expression.',
            'When multiple operators appear in a single expression, Python evaluates operators with higher precedence before operators with lower precedence.',
            'When operators share the same precedence level, Python evaluates them based on their associativity (typically Left-to-Right, with exceptions like ** and assignment operators).'
        ]
    }, {
        title: "Precedence Overview", table: {
            caption: "Python Operator Precedence and Associativity",
            th: ["Precedence", "Operator", "Description", "Associativity"],
            td: [
                [1, "()", "Parentheses", "Left to right"],
                [2, "x[index], x[index:index]", "Subscription, slicing", "Left to right"],
                [3, "await x", "Await expression", "None"],
                [4, "**", "Exponentiation", "Right to left"],
                [5, "+x, -x, ~x", "Unary plus, unary minus, bitwise NOT", "Right to left"],
                [6, "*, @, /, //, %", "Multiplication, matrix multiplication, division, floor division, remainder", "Left to right"],
                [7, "+, -", "Addition and subtraction", "Left to right"],
                [8, "<<, >>", "Bitwise shifts", "Left to right"],
                [9, "&", "Bitwise AND", "Left to right"],
                [10, "^", "Bitwise XOR", "Left to right"],
                [11, "|", "Bitwise OR", "Left to right"],
                [12, "in, not in, is, is not, <, <=, >, >=, !=, ==", "Comparisons, membership, identity tests", "Left to right"],
                [13, "not x", "Boolean NOT", "Right to left"],
                [14, "and", "Boolean AND", "Left to right"],
                [15, "or", "Boolean OR", "Left to right"],
                [16, "if-else", "Conditional expression", "Right to left"],
                [17, "lambda", "Lambda expression", "None"],
                [18, ":=", "Assignment expression (Walrus operator)", "Right to left"]
            ]
        }
    }
]

/*
Detailed Breakdown & Examples1. Parentheses ()Definition: Overrides standard precedence rules. Expressions inside parentheses are always evaluated first.Code Example:Pythonresult = (2 + 3) * 4
print(result)  # Output: 20
Explanation: Standard math precedence would execute 3 * 4 first (12 + 2 = 14). Parentheses force Python to evaluate 2 + 3 = 5 first, then multiply by 4 to produce 20.2. Slicing, Subscripting, and Attribute AccessDefinition: Used to access object members, index elements, slice sequences, or invoke functions.Code Example:Pythondata = [10, 20, 30]
res = data[1] + 5
print(res)  # Output: 25
Explanation: Python evaluates list indexing data[1] to get 20 before adding 5.3. Exponentiation **Definition: Raises the left operand to the power of the right operand.Associativity: Right-to-Left (crucial difference from standard arithmetic).Code Example:Pythonres1 = 2 ** 3 ** 2
res2 = (2 ** 3) ** 2
print(res1)  # Output: 512
print(res2)  # Output: 64
Explanation: 2 ** 3 ** 2 is evaluated right-to-left as 2 ** (3 ** 2). First, 3 ** 2 = 9, then 2 ** 9 = 512. Using explicit grouping (2 ** 3) yields 8 ** 2 = 64.4. Unary Positive, Negative, and Bitwise NOT (+x, -x, ~x)Definition: Unary operators act on a single operand. + keeps the sign, - negates the value, and ~ flips bitwise bits ($~x = -(x + 1)$).Code Example:Pythonres = -3 ** 2
print(res)  # Output: -9
Explanation: Exponentiation (**) has higher precedence than unary -. Therefore, 3 ** 2 = 9 runs first, and the negative sign is applied to the result, producing -9 (i.e., -(3 ** 2)). To square -3, write (-3) ** 2 (which yields 9).5. Multiplicative Operators (*, /, //, %, @)Definition: Performs multiplication (*), exact float division (/), integer floor division (//), modulo remainder (%), and matrix multiplication (@).Associativity: Left-to-Right.Code Example:Pythonres = 10 / 2 * 3
print(res)  # Output: 15.0
Explanation: / and * share the exact same precedence level. Because they associate left-to-right, 10 / 2 = 5.0 executes first, followed by 5.0 * 3 = 15.0.6. Additive Operators (+, -)Definition: Performs basic addition and subtraction.Code Example:Pythonres = 10 - 4 + 2
print(res)  # Output: 8
Explanation: Subtraction and addition have equal precedence and run left-to-right: 10 - 4 = 6, then 6 + 2 = 8.7. Bitwise Shift Operators (<<, >>)Definition: Shifts binary bits of an integer to the left or right.Code Example:Pythonres = 1 + 2 << 2
print(res)  # Output: 12
Explanation: Addition + has higher precedence than bitwise shifts <<. 1 + 2 = 3 evaluates first. Then 3 << 2 shifts binary 0011 left by 2 positions to produce binary 1100 (integer 12).8, 9, 10. Bitwise AND (&), XOR (^), and OR (|)Definition: Bitwise logical operations performed on binary representations of integers. Precedence order among them is & > ^ > |.Code Example:Python# Binary values: 5 -> 0101, 3 -> 0011, 2 -> 0010
res = 5 | 3 & 2
print(res)  # Output: 7
Explanation: & runs before |. First, 3 & 2 evaluates to 2 (0011 & 0010 = 0010). Next, 5 | 2 evaluates to 7 (0101 | 0010 = 0111).11. Comparison, Identity, and Membership OperatorsDefinition: Used to compare values (==, !=, <, >, <=, >=), check identity (is, is not), or test sequence membership (in, not in). All comparison operators have equal precedence.Chaining Behavior: Comparisons can be chained (e.g., a < b < c translates to (a < b) and (b < c)).Code Example:Pythonres = 5 + 2 > 6 in [True, False]
print(res)  # Output: True
Explanation:Arithmetic + executes first: 5 + 2 = 7.Comparisons chain together: 7 > 6 in [True, False] is evaluated as (7 > 6) and ((7 > 6) in [True, False]).7 > 6 becomes True.True in [True, False] evaluates to True.True and True returns True.12, 13, 14. Logical Operators (not, and, or)Definition: Boolean logic operations. Precedence order is not > and > or.Code Example:Pythonres = True or False and not True
print(res)  # Output: True
Explanation:not True evaluates first -> False.False and False evaluates next -> False.True or False evaluates last -> True.15. Conditional Expressions (X if C else Y)Definition: Python's ternary operator. Evaluates condition C first; if truthy, returns X, otherwise returns Y.Code Example:Pythonx = 10
res = "High" if x > 5 else "Low"
print(res)  # Output: High
Explanation: Lower precedence than logical/comparison operators. x > 5 evaluates first (True), selecting "High".16. Assignment Operators (=, +=, -=, etc.)Definition: Assigns values to variables or performs in-place arithmetic assignment.Associativity: Right-to-Left.Code Example:Pythona = b = 5 + 2
print(a, b)  # Output: 7 7
Explanation: Addition 5 + 2 = 7 executes first. The result is assigned right-to-left: b = 7, and then a = b.
*/