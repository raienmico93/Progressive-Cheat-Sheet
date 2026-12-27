import { type Components } from "../../../../components/Documentation";

export const PHPOperators: Components[] = [
    {
        title: "Arithmetic Operators",
        definition: "Arithmetic operators are used to perform mathematical operations on numeric values (either Number or BigInt types).",
        table: {
            equalWidth: true,
            th: ['Operator', 'Description'],
            td: [
                [`a + b`, "Addition"], [`a - b`, "Subtraction"], [`a * b`, "Multiplication"], 
                [`a / b`, "Division"], [`a % b`, "Modulus"],     [`a ** b`, "Exponention"],
                [`+a`, "Unary Plus"],  [`-a`, "Unary Negotion"],
            ],
        }
    }, {
        title: "Assignment Operators",
        definition: "Assignment operators are used to assign values to variables. They can also perform arithmetic or bitwise operations and then assign the result to the variable.",
        table: {
            equalWidth: true,
            th: ['Operator', 'Description'],
            td: [
                [`$a += $b`, "Add and assign"], [`$a -= $b`, "Subtract and assign"], [`$a *= $b`, "Multiply and assign"],
                [`$a /= $b`, "Divide and assign"],[`$a %= $b`, "Modulus and assign"],[`$a **= $b`, "Exponent and assign"],
            ],
        }
    }, {
        title: "Increment/Decrement Operators",
        definition: "Use to Increase or decrease a variable by one.",
        table: {
            equalWidth: true,
            th: ['Operator', 'Description'],
            td: [
                [`$a++`, "Post Increment"], [`++$a`, "Pre Increment"],
                [`$a--`, "Post Decrement"], [`--$a`, "Pre Decrement"],
            ],
        }
    }, {
        title: "Comparison Operators",
        definition: "Comparison operators are used to compare two values, returning a boolean (true or false) based on the evaluation.",
        table: {
            equalWidth: true,
            th: ['Operator', 'Description'],
            td: [
                [`$a == $b`, "Equality"], [`$a === $b`, "Identical"],
                [`$a != $b`, "Not Equality"], [`$a <> $b`, "Not Equality"], [`$a !== $b`, "Not Identical"],
                [`$a > $b`, "Greater than"], [`$a < $b`, "Less than"],
                [`$a >= $b`, "Greater than or equal"], [`$a <= $b`, "Less than or equal"],
                ['$a <=> $b', 'Spaceship']
            ],
        }
    }, {
        title: "Logical Operators",
        definition: "Logical operators are used to combine or invert boolean values or expressions. They return a boolean (true or false) or a non-boolean value based on evaluation.",
        table: {
            equalWidth: true,
            th: ['Operator', 'Description'],
            td: [
                [`$a && $b`, "AND Operator"], [`$a || $b`, "OR Operator"],
                [`!$a`, "NOT Operator"], ['$a ?? $b', "Nullish Coalescing"]
            ],
        }
    }, {
        title: "String Operators",
        definition: "It is a type of operator that used to concatenate strings.",
        table: {
            equalWidth: true,
            th: ['Operator', 'Description'],
            td: [[`$a . $b`, "Dot Operator"], [`$a .= $b`, "Dot Assignment Operator"],],
        }
    }, {
        title: "Array Operators",
        definition: "It is a type of operator that used to compare arrays.",
        table: {
            equalWidth: true,
            th: ['Operator', 'Description'],
            td: [
                [`$a + $b`, "Union Operator"],
                [`$a == $b`, "Equality Operator"], [`$a === $b`, "Identical Operator"],
                [`$a !== $b`, "Not Equality Operator"], [`$a !=== $b`, "Not Identical Operator"],
            ],
        }
    }
]

export const PHPArithmetic: Components[] = [
    {
        title: "What is Artihmetic Operators in PHP?",
        definition: <span>Perform basic mathematical operations. These are essential for math, finance, and game logic.<br/></span>,
        lists: [
            {
                title: 'Addition Operator',
                definition: <span>Adds two numbers (or concatenates strings/lists). Use to combine or increment values</span>,
                example: {
                    isTwoCols: true,
                    codeExample: {code: `$x = 10 + 5;\necho $x;`},
                    outputExample: {outputCode: `15`}
                }
            },
            {
                title: 'Subtraction Operator',
                definition: <span>Subtracts the right operand from the left. Use to deduct one value from another</span>,
                example: {
                    isTwoCols: true,
                    codeExample: {code: `$x = 10 - 3;\n\necho $x;`},
                    outputExample: {outputCode: `7`}
                }
            },
            {
                title: 'Multiplication Operator',
                definition: <span>Multiplies numbers or repeats sequences. Use for scale numbers</span>,
                example: {
                    isTwoCols: true,
                    codeExample: {code: `$x = 4 * 3;\n\necho $x;`},
                    outputExample: {outputCode: `12`}
                }
            },
            {
                title: 'Division Operator',
                definition: <span>Divides and returns a <strong>float</strong> quotient. </span>,
                example: {
                    isTwoCols: true,
                    codeExample: {code: `$x = 10 / 4;\n\necho $x`},
                    outputExample: {outputCode: `2.5`},
                    nestedExplanation: {name: `Always float, even if divisible.`}
                }
            },
            {
                title: 'Modulus Operator',
                definition: <span>Returns the remainder of a division. </span>,
                example: {
                    isTwoCols: true,
                    codeExample: {code: `$x = 10 % 3;\n\necho $x;`},
                    outputExample: {outputCode: `1`},
                    nestedExplanation: {name: `Ensures result has same sign as divisor`}
                }
            },
            {
                title: 'Exponention Operator',
                definition: <span>Raises a number to the power of another. </span>,
                example: {
                    isTwoCols: true,
                    codeExample: {code: `$x = 2 ** 3;\n\necho $x;`},
                    outputExample: {outputCode: `8`}
                }
            },
        ]
    }
]

let x = 42
export const PHPAssignment: Components[] = [
    {
        title: "What is Assignment Operator in PHP?",
        definitions: [
            <span>Assignment operators are used to <strong>assign values to variables</strong>. Some also combine an operation with assignment.</span>,
            `Why: Clean, efficient syntax for in-place updates (loops, counters, etc.)`
        ],
        tables: [
            {
                caption: 'Arithmetic',
                equalWidth: true,
                th: ['Operator', 'Description', 'Example', 'Equivalent', 'Output'],
                td: [
                    ['=', 'Assign value', `$x = ${x}`, '', x],
                    ['+=', 'Add and Assign', '$x += 3', '$x = $x + 3', x += 3],
                    ['-=', 'Subtract and Assign', '$x -= 3', '$x = $x - 3', x -= 3],
                    ['*=', 'Multiply and  Assign', '$x *= 3', '$x = $x * 3', x *= 3],
                    ['/=', 'Divide and Assign', '$x /= 5', '$x = $x / 5', x /= 5],
                    ['//=', 'Floor Divide and Assign', '$x /= 3', '$x = $x / 3', x /= 3],
                    ['%=', 'Modulus and Assign', '$x %= 3', '$x = $x % 3', x %= 3],
                    ['**=', 'Exponent and Assign', '$x **= 3', '$x = $x ** 3', x **= 3],
                ]
            }
        ]
    }
]

export const PHPComparison: Components[] = [
    {
        title: "What is Comparison Operator in PHP?",
        definition: <span>Use to comparing two values. Use for fundamental in conditionals, loops, and decision-making.<br/></span>,
        lists: [
            {
                title: 'Equal To (==)',
                definition: <span>Checks if two values are equal. Check for equality</span>,
                example: {codeExample: {code: `echo 5 == 5;  // 1\necho 5 == 3;  // 0`},},
            },{
                title: 'Indentical (===)',
                definition: <span>Checks if two values are same values and data type.</span>,
                example: {codeExample: {code: `echo 5 === 5;    // 1\necho 5 === '5';  // 0`},}
            }, {
                title: 'Not Equal To (!=) or (<>)',
                definition: <span>Checks if two values are different. Check if values differ</span>,
                example: {codeExample: {code: `echo 5 != 5;   // 1\necho 5 <> 3;   // 0`},}
            },{
                title: 'Not Indentical (!==)',
                definition: <span>Checks if two values are different values and data type.</span>,
                example: {codeExample: {code: `echo 5 !== '5';  // 1\necho 5 !== 5;    // 0`},}
            },{
                title: 'Greater Than (>)',
                definition: <span>Checks if the left value is larger than the right. Works with numbers and comparable objects.</span>,
                example: {codeExample: {code: `echo 7 > 3;   // 1\necho 2 > 5;   // 0`},}
            },{
                title: 'Less Than (<)',
                definition: <span>Checks if the left value is smaller than the right. Standard comparison.</span>,
                example: {codeExample: {code: `echo 2 < 5;   // 1\necho 9 < 4;   // 0`},}
            },{
                title: 'Greater Than or Equal To (>=)',
                definition: <span>Checks if left value is larger or equal. Check thresholds</span>,
                example: {codeExample: {code: `echo 5 >= 5;  // 1\necho 7 >= 2;  // 1\necho 3 >= 8;  // 0`},}
            },{
                title: 'Less Than or Equal To (<=)',
                definition: <span>Checks if left value is smaller or equal. Check thresholds</span>,
                example: {codeExample: {code: `echo 5 <= 5;   // 1\necho 3 <= 9;   // 1\necho 10 <= 4;  // 0`},}
            },{
                title: 'Spaceship Operator (<=>)',
                definition: `Checks an integer less than, equal to, or greater than zero, depending on if $x is less than, equal to, or greater than $y. Introduced in PHP 7.`,
                example: {codeExample: {code: `echo (5 <=> 10);  // returns -1 because $x is less than $y
echo "<br>";

echo (10 <=> 10); // returns 0 because values are equal
echo "<br>";

echo (15 <=> 20); // returns +1 because $x is greater than $y`},}
            }
        ]
    }
]


export const PHPIncrementDecrement: Components[] = [
    {
        title: "What is Increment/Decrement Operators in PHP?",
        definition: <span>Use to Increase or decrease a variable by one.<br/></span>,
        lists: [
            {
                title: 'Pre-Increment (++$x)',
                definition: 'Increments the variable $x by one, then returns the updated value.',
                example: {
                    codeExample: {code: `$x = 10;\n\necho ++$x . "<br>";  // 11\necho $x;             // 11`},
                    isTwoCols: true,
                    outputExample: {outputHTML: <>11<br/>11</>}
                }
            }, {
                title: 'Post-Increment ($x++)',
                definition: 'Returns the original value of $x, then increments $x by one.',
                example: {
                    codeExample: {code: `$x = 10;\n\necho $x++ . "<br>";  // 10\necho $x;             // 11`},
                    isTwoCols: true,
                    outputExample: {outputHTML: <>10<br/>11</>}
                }
            }, {
                title: 'Pre-Decrement (--$x)',
                definition: 'Decrements the variable $x by one, and then returns the updated value.',
                example: {
                    codeExample: {code: `$x = 10;\n\necho --$x . "<br>";  // 9\necho $x;             // 9`},
                    isTwoCols: true,
                    outputExample: {outputHTML: <>9<br/>9</>}
                }
            }, {
                title: 'Post-Decrement ($x--)',
                definition: 'Returns the original value of $x, then decrements $x by one.',
                example: {
                    codeExample: {code: `$x = 10;\n\necho $x-- . "<br>";  // 10\necho $x;             // 9`},
                    isTwoCols: true,
                    outputExample: {outputHTML: <>10<br/>11</>}
                }
            }
        ]
    }
]


export const PHPLogical: Components[] = [
    {
        title: "What is Logical Operators in PHP?",
        definition: <span>Combine conditional statements. Combine multiple conditions in if/while/loop statements.<br/></span>,
        lists: [
            {
                title: 'and Operator (&&)',
                definition: <span>Returns True if <strong>both conditions are true</strong>. Any False makes the whole expression False.</span>,
                example: {
                    codeExample: {code: `$x = 5;\necho $x > 0 && $x < 10;   // 1\necho $x > 0 and $x > 10;  // 0`},
                    nestedExplanations: [
                        {name: '5 > 0 and 5 < 10 = True and True = True'},
                        {name: '5 > 0 and 5 > 10 = True and False = False'}
                    ]
                }
            },{
                title: 'or Operator (||)',
                definition: <span>Returns True if <strong>at least one condition is true</strong>.</span>,
                example: {
                    codeExample: {code: `$x = 5; \necho $x < 0 || $x < 10;  // 1\necho $x < 0 or $x > 10;  // 1`},
                    nestedExplanations: [
                        {name: '5 < 0 or 5 < 10 = True or True = True'},
                        {name: '5 < 0 or 5 > 10 = False or False = False'}
                    ]
                }
            },{
                title: 'not Operator (!)',
                definition: <span>Reverses the boolean value (negation).</span>,
                example: {
                    codeExample: {code: `$x = 5 \necho !($x > 10);     // 1\necho not ($x < 10);  // 0`},
                    nestedExplanations: [
                        {name: 'not 5 > 10 = not False = True'},
                        {name: 'not 5 < 10 = not True = False'}
                    ]
                }
            },
        ]
    }
]


export const PHPStringOperators: Components[] = [
    {
        title: "What is String Operators in PHP?",
        definition: <span>It is a type of operator that used to concatenate strings.<br/></span>,
        lists: [
            {
                title: 'Dot Operator (.)',
                definition: `It is an operator that joins two strings operands and returns a new string.`,
                example: {
                    isTwoCols: true,
                    codeExample: {code: `$x = "This is";\n$y = "PHP";\n\n$str = $x . " " . $y;\n\necho $str;`}, 
                    outputExample: {outputHTML: 'This is PHP'}
                }
            }, {
                title: 'Dot Assignment Operator (.)',
                definition: `It is an operator that updates the left string by appending the right string.`,
                examples: [
                    {codeExample: {description: 'Syntax', code: '$leftString .= $rightString;'}},
                    {
                        isTwoCols: true,
                        codeExample: {code: `$x = "This is";\n$x .= " PHP";\n\necho $x;`}, 
                        outputExample: {outputHTML: 'This is PHP'}
                    }
                ]
            }
        ]
    }
]

export const PHPArrayOperators: Components[] = [
    {
        title: "What is Array Operators in PHP?",
        definition: <span>It is a type of operator that used to compare arrays.<br/></span>,
        lists: [
            {
                title: 'Union Operator (+)',
                definition: 'It is used to concatenates two arrays.',
                example: {
                    isTwoCols: true,
                    codeExample: {
                        code: `$a = ["a" => 1, "b" => 2];
$b = ["b" => 3, "c" => 4];

$result = $a + $b;
print_r($result);`
                    },
                    outputExample: {outputHTML: `Array( [a] => 1 [b] => 2 [c] => 4 )`}, 
                    explanations: [
                        `Key "b" exists in both arrays.`,`$a["b"] = 2 is kept, $b["b"] = 3 is ignored.`,`"c" is added from $b.`
                    ]
                }
            }, {
                title: 'Equality Operator (==)',
                definition: 'It is used to check if the two arrays have same key-pairs only.',
                example: {
                    isTwoCols: true,
                    codeExample: {code: `$a = ["x" => 1, "y" => 2];\n$b = ["y" => 2, "x" => 1];\n\nvar_dump($a == $b);`},
                    outputExample: {outputHTML: `bool(true)`}, 
                }
            }, {
                title: 'Identity Operator (===)',
                definition: 'It is used to check if the two arrays have same key-pairs, order, and types.',
                example: {
                    isTwoCols: true,
                    codeExample: {code: `$a = ["x" => 1, "y" => 2];\n$b = ["y" => 2, "x" => 1];\n\nvar_dump($a === $b);`},
                    outputExample: {outputHTML: `bool(false)`}, 
                }
            }, {
                title: 'Inequality Operator (!=)',
                definition: 'It is ised to check if the two arrays are different key-pairs.',
                example: {
                    isTwoCols: true,
                    codeExample: {code: `$a = ["x" => 1];\n$b = ["x" => 2];\n\nvar_dump($a != $b);`},
                    outputExample: {outputHTML: `bool(true)`}, 
                }
            }, {
                title: 'Non Identity Operator (!==)',
                definition: 'It is ised to check if the two arrays are different key-pairs, order, and types.',
                example: {
                    isTwoCols: true,
                    codeExample: {code: `$a = ["x" => 1, "y" => 2];\n$b = ["y" => 2, "x" => 1];\n\nvar_dump($a !== $b);`},
                    outputExample: {outputHTML: `bool(true)`}, 
                }
            }
        ]
    }
]

export const PHPOperatorPrecedence: Components[] = [
    {
        title: "What is Operator Precedence in PHP?",
        definitions: [
            'It determines the order in which operators are evaluated in an expression.',
            'It decides which operation happens first when multiple operators are used.'
        ],
        examples: [
            {
                codeExample: {
                    code: `echo 2 + 3 * 4;

// 3 * 4  = 12
// 2 + 12 = 14`
                },
                outputExample: {outputHTML: '14'},
                explanation: `* (multiplication) has higher precedence than +`,
            }, {
                description: 'Without understanding precedence, you may get unexpected results.',
                codeExample: {
                    code: `echo (2 + 3) * 4;

// 2 + 3 = 5
// 5 + 4 = 20`
                }, 
                outputExample: {outputHTML: 20},
                explanation: `Parentheses override precedence`
            }
        ]
    }, {
        title: 'PHP Operator Precedence Table',
        table: {
            equalWidth: true,
            th: ['Precedence', 'Operators', 'Description'],
            td: [
                [1, '()', 'Parentheses'],
                [2, '**', 'Exponentiation'],
                [3, '+ - ++ --', 'Increment/Decrement'],
                [4, '!', 'Logical NOT'],
                [5, '*, /, %', <ul><li>Multiplication</li><li>Division</li><li>Modulus</li></ul>],
                [6, '+, -, .', <ul><li>Addition/Union</li><li>Subtraction</li><li>Dot</li></ul>],
                [7, '<, <=, >, >=', 'Comparison'],
                [8, '==, ===, !=, <>,  !==, <=>', 'Comparison'],
                [9, '&&', 'Logical AND'],
                [10, '||', 'Logical OR'],
                [11, '?:', 'Ternary'],
                [12, '+=, -=, *=, /=, ', 'Assignment']
            ]
        }
    }, {
        title: 'Associativity (Order When Same Precedence)',
        definition: `When operators have the same precedence, associativity decides direction`,
        example: {
            codeExample: {code: `$a = $b = 5;`}, 
            explanation: `Right-to-left: $b = 5, $a - 5`
        },
        table: {
            equalWidth: true,
            th: ['Associativity', 'Direction', 'Example'],
            td: [
                ['Left' , 'Left to Right', '10 - 5 - 2 = 3'],
                ['Right', 'Right to Left', '$a = $b = 5']
            ]
        }
    }
]
