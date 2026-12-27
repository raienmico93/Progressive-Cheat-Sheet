import { type Components } from "../../../../components/Documentation"

export const PHPConditionals: Components[] = [
    {
        title: "What are the Conditional Statements?",
        definition: <span>Conditional statements in PHP allow a program to make decisions based on conditions. They control the flow of execution by running specific code only when certain conditions are true or false.</span>,
        lists: [
                    {
                        title: 'Conditional Statement Prerequisites',
                        definitions: ['PHP Comparison Operators','PHP Logical Operators']
                    },
                    {
                        title: 'Conditional Statements Lists',
                        table: {
                            equalWidth: true,
                            th: ['Statement', 'Description'],
                            td: [
                                ['If Statement', 'Executes the code if true.'],
                                ['If else Statement', 'Executes the if block if true otherwise else block.'],
                                ['If else ladder Statement', 'used when multiple conditions are checked.'],
                                ['Nested If Statement', 'if or else statement placed inside the another itself.'],
                                ['Shorthand If Statement', 'Concise version of if.'],
                                ['Switch Statement', 'Compare one variable to possible value'],
                                ['Match Statement', 'Alternative version of switch']
                            ]
                        }
                    }, {
                        title: 'Conditional Statement Examples',
                        examples: [
                            {
                                isTwoCols: true,
                                description: 'Example 1: Simple Condition',
                                codeExample: {
                                    code: `$age = 18;

if ($age >= 18) {
    echo "You are an adult.";
}`
                            }, 
                                outputExample: {outputCode: 'You are an adult.'},
                                explanations: [
                                    '$age >= 18 is evaluated', 
                                    'Since it is true, the message is displayed', 
                                    'If $age were 17, nothing would happen'
                                ]
                            }, {
                                description: 'Example 2: Using Strings',
                                isTwoCols: true,
                                codeExample: {
                                    code: `$username = "admin";

if ($username == "admin") {
    echo "Welcome, administrator!";
}`
                                }, 
                                outputExample: {outputCode: 'Welcome, administrator!'},
                                explanations: [
                                    'Checks if $username matches "admin"', 
                                    'If true → special message appears',
                                ]
                            }, {
                                description: `Example 3: Boolean Condition`,
                                isTwoCols: true,
                                codeExample: {
                                    code: `$isLoggedIn = true;

if ($isLoggedIn) {
    echo "You are logged in.";
}`
                                }, 
                                outputExample: {outputCode: 'You are logged in.'},
                                explanations: [
                                    'No comparison needed', 
                                    'If the variable is true, the code runs',
                                ]
                            }, {
                                description: 'Example 4: Multiple Conditions using Logical Operators',
                                isTwoCols: true,
                                codeExample: {
                                    code: `$age = 20;
$hasID = true;

if ($age >= 18 && $hasID) {
    echo "You can enter.";
}`
                                }, 
                                outputExample: {outputCode: 'You can enter.'},
                                explanations: [
                                    '$age >= 18 is evaluated', 
                                    'Since it is true, the message is displayed', 
                                    'If $age were 17, nothing would happen'
                                ]
                            }
                        ]
                    }, {
                        title: 'Common Mistakes',
                        examples: [
                            {
                                description: '1. Using = instead of ==',
                                isTwoCols: true,
                                codeExamples: [
                                    {
                                        description: 'Wrong',
                                        code: 'if ($x = 5) // WRONG'
                                    }, {
                                        description: 'Correct',
                                        code: 'if ($x == 5)'
                                    }
                                ],
                                explanation: 'Use == for matching value.'
                            }, {
                                description: '2. Missing Curly Braces',
                                isTwoCols: true,
                                codeExamples: [
                                    {
                                        description: 'Wrong',
                                        code: `if ($x > 5)
    echo "Hi";
    echo "Hello"; // always runs
    `
                                    }, {
                                        description: 'Correct',
                                        code: `if ($x > 5) {
    echo "Hi";
    echo "Hello";
}`
                                    }
                                ],
                                explanation: 'Always use Curly Braces for code block.'
                            }
                        ]
                    }
                ]
    }
]

export const PHPIf: Components[] = [
    {
        title: "What is If statement?",
        definition: <span>It is a conditional structure that allows your program to execute a block of code only when a specified condition evaluates to true.</span>,
        examples: [
            {
                description: 'Basic Syntax',
                codeExample: {code: `if(condition) {\n    // code to execute if the statement is true\n}`},
                explanations: [
                    <span>condition - an expression that returns true or false</span>,
                    <span>If <strong>true</strong> - code runs</span>,
                    <span>If <strong>false</strong> - code skipped</span>
                ]
            }, {
                isTwoCols: true,
                codeExample: {
                    code: `$age = 18;\n\nif ($age >= 18) {\n    echo "You are an adult.";\n}`
                }, 
                outputExample: {outputCode: 'You are an adult.'},
                explanations: [
                    '$age >= 18 is evaluated', 
                    'Since it is true, the message is displayed', 
                    'If $age were 17, nothing would happen'
                ]
            }
        ]
    }
]

export const PHPIfElse: Components[] = [
    {
        title: "What is If else Statement?",
        definition: <span>It is a conditional structure that program choose between two possible actions: If block if the condition is true and else block if the condition is false.</span>,
        examples: [
            {
                description: 'Basic Syntax',
                codeExample: {code: `if(condition) {\n    // code to execute if the statement is true\n} else {\n    // code to execute if the statement is false\n}`},
                explanations: [
                    <span>condition - an expression that returns true or false</span>,
                    <span>If <strong>true</strong> - the if block runs</span>,
                    <span>If <strong>false</strong> - the else block runs</span>
                ]
            }, {
                isTwoCols: true,
                codeExample: {
                    code: `$age = 15;

if ($age >= 18) {\n    echo "You are an adult.";
} else {\n    echo "You are a minor."\n}`
                }, 
                outputExample: {outputCode: 'You are a minor.'},
                explanations: [
                    '$age >= 15 is evaluated', 
                    'If $age were 15, the else block executes'
                ]
            }
        ]
    }
]

export const PHPIfElseLadder: Components[] = [
    {
        title: `What is if else ladder statement?`,
        definition: <span>It is a conditional structure that used when multiple conditions are checked.</span>,
        examples: [
            {
                description: 'Basic Syntax',
                codeExample: {code: `if (condition1) {
    // executed if condition1 is true
} elseif (condition2) {
    // executed if condition1 is false and condition2 is true
} elseif (condition3) {
    // executed if condition1 and condition2 are false and condition3 is true
}
...
else {
    // executed if all conditions are false
}
`},
                            explanations: [
                                <span>Checks conditions top to bottom</span>,
                                <span>Stops when a TRUE condition is found</span>,
                                <span>else block served as a default block</span>
                            ]
            }, {
                            isTwoCols: true,
                            codeExample: {
                                code: `$age = 20;

if ($age >= 18) {\n    echo "You are an adult.";
} elseif ($age < 18) {\n    echo "You are a minor."
} else {\n    echo "Inavlid age"\n}`
                            }, 
                            outputExample: {outputCode: 'You are an adult.'},
                        }
        ]
    }
]

export const PHPNestedIf: Components[] = [
    {
        title: "What is Nested If Statement?",
        definition: <span>It is a conditional structure that if or else statement placed inside the another itself. Useful for dependent conditions.</span>,
        example: {
            codeExample: {
            code: `<?php
$age = 20;
$is_student = true;

if ($age >= 18) {
    echo "You are old enough to vote.";
    // Nested if statement
    if ($is_student) {
        echo " You are also a student.";
    }
} else {
    echo "You are not old enough to vote.";
}
?>`
            }, outputExample: {outputCode: `You are old enough to vote. You are also a student`}
        }
    },{
        title: 'Best Practices and Alternatives',
        lists: [
                    {
                        title: '1. Use Logical Operators',
                        example: {
                            codeExample: {
                                code: `$age = 20;
$is_student = true;

if ($age >= 18 && $is_student) {
    echo "You are old enough to vote. You are also a student.";
} else {
    echo "You are not old enough to vote.";
}`
                            }
                        }
                    }
                ]
   }
]

export const PHPShorthandIf: Components[] = [
    {
        title: "What are Shorthand Conditional Statements?",
        definition: <span>It provides several shorthand techniques to write concise code.</span>,
        lists: [
                    {
                        title: '1. Without Curly Braces',
                        example: {
                            codeExample: {
                                code: `$age = 18;

if ($age >= 18) echo "You are an adult.";`
                            }
                        }
                    }, {
                        title: '2. Ternary Operator',
                        definition: 'A one-line if...else statement that returns a value based on a condition.',
                        example: {
                            codeExamples: [
                                {
                                    code: `$a = 9;\n$b = ($a < 10) ? "Hello" : "Good Bye";\necho $b;`
                                }, {
                                    description: 'Equivalent to',
                                    code: `$a = 9;\n
if ($a < 10) {\n    $b = "Hello";\n} else {\n    $b = "Good Bye";\n}\n
echo $b;`
                                }, 
                            ], outputExample: {outputCode: 'Hello'}
                        }
                    }, {
                        title: '3. Short Ternary',
                        definition: 'Available since PHP 5.3, you can omit the middle part. If the condition (left operand) evaluates to TRUE, it is returned; otherwise, the value after the colon is returned.',
                        example: {
                            codeExample: {
                                code: `$displayName = $name ?: 'Guest';`
                            },
                            explanation: `Returns $name if it is true (not empty, zero, or null), else 'Guest'`
                        }
                    }, {
                        title: '4. Null Coalescing Operator (??)',
                        definition: 'Returns the first value if it exists and is not null; otherwise, returns the second.',
                        example: {
                            codeExample: {
                                code: `$username = $_GET['user'] ?? "Guest";
                                
echo $username;`
                            },
                            explanation: `If $_GET['user'] is set, use it. If not, default to "Guest".`
                        }
                    }
                ]
    }
]

export const PHPSwitch: Components[] = [
    {
        title: "What is switch Statement?",
        definitions: [
            `It is used when you need to compare one variable against multiple possible values.`,
            `It’s a cleaner alternative to multiple if...elseif statements when comparing the same variable.`
        ],
        examples: [
            {
                description: 'Basic Syntax',
                codeExample: {
                                code: `switch (expression) {
    case value1:
        // code block
        break;
    case value2:
        // code block
        break;
    default:
        // default code block
}`
                            }, explanations: [
                                <span>expression - evaluated once</span>,
                                <span>Compared with each case</span>,
                                <span>break - stops execution</span>,
                                <span>default - runs if no match</span>
                            ]
            },  {
                                description: 'Strings',
                                isTwoCols: true,
                                codeExample: {
                                    code: `$day = "Monday";

switch ($day) {
    case "Monday":
        echo "Start of work week";
        break;
    case "Friday":
        echo "Almost weekend";
        break;
    default:
        echo "Regular day";
}`
                                },outputExample: {outputCode: 'Start of work week'}
                            }, {
                                description: 'Numbers',
                                isTwoCols: true,
                                codeExample: {
                                    code: `$num = 2;

switch ($num) {
    case 1:
        echo "One";
        break;
    case 2:
        echo "Two";
        break;
}`
                                }, outputExample: {outputCode: `Two`}
                            }
        ]
    }, {
                        title: 'Without break',
                        definition: `What Happens Without break (Fall-through)`,
                        example: {
                            isTwoCols: true,
                            codeExample: {
                                code: `$color = "red";

switch ($color) {
    case "red":
        echo "Red color";
    case "blue":
        echo " Blue color";
}`
                            },outputExample: {outputCode: 'Red colorBlue color'},
                            explanations: [
                                <span>Without break, execution continues to next case(s)</span>,
                                <span>This is called <strong>fall-through behavior</strong></span>
                            ]
                        }, 
                    }, {
                        title: 'Grouping Cases',
                        definition: `Multiple cases share one block. Efficient for similar outcomes.`,
                        example: {
                            isTwoCols: true,
                            codeExample: {
                                code: `$grade = "B";

switch ($grade) {
    case "A":
    case "B":
    case "C":
        echo "Pass";
        break;
    case "D":
    case "F":
        echo "Fail";
        break;
}`
                            },outputExample: {outputCode: 'Pass'},
                        }, 
                    }, {
                        title: 'Alternative Syntax',
                        example: {
                            codeExample: {
                                code: `<?php switch ($status): ?>
    <?php case 1: ?>
        <p>Active</p>
        <?php break; ?>
    <?php case 0: ?>
        <p>Inactive</p>
        <?php break; ?>
<?php endswitch; ?>`
                            }
                        }
                    }, {
                        title: 'If else vs switch',
                        table: {
                            equalWidth: true,
                            th: ['Features', 'if...else', 'switch'],
                            td: [
                                ['Best for', 'Complex conditions', 'Fixed values'],
                                ['Readability', 'Can get messy', 'High (many options)'],
                                ['Conditions', 'Any expression', 'Equality only'],
                                ['Performance', 'Slightly slower', 'Slightly faster']
                            ]
                        }
                    }, {
                    title: 'Best Practices',
                    definitions: [
                        `Use switch for fixed values only`,
                        `Always use break keyword for stop execution.`,
                        `Use default for handles unexpected values`,
                        `Keep cases simple`,
                        `Use group cases for efficiency`
                    ]
                }
]

export const PHPMatch: Components[] = [
    {
        title: "What is Match Statement?",
        nestedDefinition: {
            name: `The match statement is a modern alternative to switch. Designed for cleaner, safer conditional logic. It is used for several conditions:`,
            list: [
                {name: `Uses strict comparison (===)`},
                {name: `Returns a value`},
                {name: `Does not require break`},
                {name: `Prevents fall-through errors`},
            ],
        },
        examples: [
            {
                description: 'Basic Syntax',
                codeExample: {
                    code: `$result = match (expression) {
    value1 => result1,
    value2 => result2,
    default => default_result,
};`
                }, explanations: [
                    `expression - evaluated once`,
                    `Compared using strict comparison (===)`,
                    `Returns the matched value`,
                    `Must end with ;`
                ]
            }, {
                isTwoCols: true,
                codeExample: {
                    code: `$day = "Monday";

$message = match ($day) {
    "Monday" => "Start of week",
    "Friday" => "Almost weekend",
    default => "Regular day",
};

echo $message;`
                }, outputExample: {outputCode: 'Start of week'}
            }
        ]
    }, {
                        title: 'Multiple Conditions (Grouped Cases)',
                        definition: `Multiple values can map to the same result. Cleaner than switch grouping`,
                        example: {
                            isTwoCols: true,
                            codeExample: {
                                code: `$grade = "B";

$result = match ($grade) {
    "A", "B", "C" => "Pass",
    "D", "F" => "Fail",
};`
                            }, outputExample: {outputCode: 'Pass'}
                        }
                    }, {
                        title: 'Match with Expressions',
                        definition: `Works like if...elseif. match(true) allows complex conditions`,
                        example: {
                            codeExample: {
                                code: `$age = 20;

$status = match (true) {
    $age < 18 => "Minor",
    $age >= 18 && $age < 60 => "Adult",
    default => "Senior",
};`
                            }, outputExample: {outputCode: 'Adult'}
                        }
                    }, {
                    title: 'match vs switch',
                    table: {
                        equalWidth: true,
                        th: ['Feature', 'match', 'switch'],
                        td: [
                            ['Comparison', 'Strict (===)', 'Loose (==)'],
                            ['return value', 'Yes', 'No'],
                            ['break needed', 'No', 'Yes'],
                            ['Fall-through', 'Impossible', 'Possible'],
                            ['Error on no match', 'Yes', 'No'],
                            ['Syntax', 'Cleaner', 'More verbose'],
                        ]
                    }
                }
]
