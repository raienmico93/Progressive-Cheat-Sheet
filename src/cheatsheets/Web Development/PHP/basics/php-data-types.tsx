import { type Components } from "../../../../components/Documentation"

export const PHPDataTypes: Components[] = [
    {
        title: "What are the Data Types?",
        definition: <span>It is a kind of value that can hold and you don't need to declare the data type of a variable, because it is a loosely.</span>,
        lists: [
            {
                title: 'Scalar Data Types',
                table: {
                    equalWidth: true,
                    th: ['Type', 'Description', 'Example'],
                    td: [
                        ['Integer', 'Whole number', '100, -100'],
                        ['Float', 'Decimal number', '3.14, 19.99'],
                        ['String', 'Text', `'Single', "Double"`],
                        ['Boolean', 'True/False', 'True, False']
                    ]
                }
            }, {
                title: 'Compound Data Types',
                table: {
                    equalWidth: true,
                    th: ['Type', 'Description', 'Example'],
                    td: [
                        ['Arrays', 'Ordered Map', `["Apple", "Orange", "Banana"]`],
                        ['Functions', 'Instance of a class', 'function greet() {}'],
                    ]
                }
            }, {
                title: 'Special Data Types',
                table: {
                    equalWidth: true,
                    th: ['Type', 'Description', 'Example'],
                    td: [
                        ['Null', 'Unassigned Value', `NULL`],
                        ['Resources', 'Reference to external source', 'fopen("test.txt", "r");'],
                    ]
                }
            }
        ]
    }
]

export const PHPScalarTypes: Components[] = [
    {
                    title: "What are the Scalar Data Types?",
                    nestedDefinition: {
                        name: `Scalar types are single-value data types in PHP. There are 4 main scalar types:`,
                        list: [
                            {name: 'Integer'}, {name: 'Float'}, {name: 'String'}, {name: 'Boolean'}
                        ]
                    },
                }, {
                    title: 'Integer',
                    definition: `A non-decimal and whole number it can be either positive or negative. `,
                    examples: [
                        {
                            description: 'Example 1: Positive Number',
                            isTwoCols: true,
                            codeExample: {code: `<?php\n$number = 20;\necho $number;\n?>`}, 
                            outputExample: {outputCode: '20'}
                        }, {
                            description: 'Example 2: Negative Number',
                            isTwoCols: true,
                            codeExample: {code: `<?php\n$number = -15;\necho $number;\n?>`}, 
                            outputExample: {outputCode: '-15'}
                        }, {
                            description: 'Example 3: Number Formats',
                            codeExample: {code: `<?php
$decimal = 42;        // base 10
$binary  = 0b101010;  // base 2
$octal   = 052;       // base 8
$hex     = 0x2A;      // base 16
?>`}, 
                        }
                    ]
                }, {
                    title: 'Float',
                    definition: 'A number with a decimal point or in exponential form.',
                    examples: [
                        {
                            description: 'Example 1: Decimals',
                            isTwoCols: true,
                            codeExample: {code: `<?php\n$price = 19.99;\necho $price;\n?>`}, 
                            outputExample: {outputCode: '19.99'}
                        }, {
                            description: 'Example 2: Exponential Form',
                            isTwoCols: true,
                            codeExample: {code: `<?php\n$scientific = 1.2e3;\necho $scientific;\n?>`}, 
                            outputExample: {outputCode: '1200'}
                        },
                    ]
                }, {
                    title: 'String',
                    definition: 'A sequence of characters enclosed in single or double quotes.',
                    examples: [
                        {
                            isTwoCols: true,
                            codeExample: {
                                code: `<?php
echo 'This is Single';\necho "\\nThis is Double";
?>`
                            }, 
                            outputExample: {outputCode: 'This is Single\nThis is Double'}
                        }, {
                            description: <span><strong>Note: </strong>Double-quoted strings allow variable parsing; single-quoted strings don’t. </span>,
                            isTwoCols: true,
                            codeExample: {code: `<?php
$greeting = "Hello";
echo "Message: $greeting \\n";
echo 'Message: $greeting';
?>`}, 
                            outputExample: {outputCode: 'Message: Hello\nMessage: $greeting'}
                        },
                    ]
                }, {
                    title: 'Boolean',
                    definition: 'Represents only two possible states such as true and false.',
                    example: {
                        isTwoCols: true,
                        codeExample: {
                            code: `<?php\nvar_dump(true);\nvar_dump(false);\n?>`
                        }, outputExample: {outputCode: 'bool(true)\nbool(false)'}
                    }
                }
]


export const PHPCompoundTypes: Components[] = [
    {
        title: "What are the Compound Data Types?",
        definition: `Compound Types can hold multiple values.`,
    }, {
        title: 'Arrays',
        definition: 'It is a type that can hold multiple values or used to structure data more meaningfully. It has different types of arrays:',
        lists: [
                    {
                        title: 'Indexed Array',
                        example: {
                            isTwoCols: true,
                            codeExample: {
                                code: `$colors = ["red", "green", "blue"];
echo $colors[0]; // red`
                            }, outputExample: {outputCode: 'red'}
                        }
                    }, {
                        title: 'Associative Array',
                        example: {
                            isTwoCols: true,
                            codeExample: {
                                code: `$user = [
    "name" => "John",
    "age" => 25
];
echo $user["name"]; // John`
                            }, outputExample: {outputCode: 'John'}
                        }
                    }, {
                        title: 'Multidimensional Array',
                        example: {
                            isTwoCols: true,
                            codeExample: {
                                code: `$users = [
    ["name" => "John"],
    ["name" => "Jane"]
];
echo $users[1]["name"]; // Jane`
                            }, outputExample: {outputCode: 'Jane'}
                        }
                    }, 
                ]
    }, {
                    title: 'Objects',
                    definition: 'An instance of a programmer-defined class, which can contain both data (properties) and functions (methods).',
                    example: {
                        isTwoCols: true,
                        codeExample: {
                            code: `class User {
    public $name;
    public function greet() {
        return "Hello " . $this->name;
    }
}

$user = new User();
$user->name = "John";

echo $user->greet(); // Hello John`
                        }, outputExample: {outputCode: 'Hello John'},
                        explanations: [
                            `Supports OOP concepts (inheritance, polymorphism, etc.)`,
                            `Objects are passed by reference (by handle)`
                        ]
                    },
                }
]


export const PHPSpecialTypes: Components[] = [
    {
                    title: "What are the Special Data Types?",
                    definition: `They handle unique cases in the language, such as representing an empty state or referencing external components.`,
                }, {
                    title: 'NULL',
                    definition: 'A variable is NULL if it has been assigned the value NULL or has not been assigned a value yet.',
                    example: {
                        isTwoCols: true,
                        codeExample: {code: `$var = null;\necho $var`},
                        outputExample: {outputCode: 'NULL'}
                    }
                }, {
                    title: 'Resources',
                    definition: 'A special variable that holds a reference to an external resource (e.g., a database connection or an open file) managed by PHP functions.',
                    example: {
                        codeExamples: [
                            {description: 'File Handling', code: `$file = fopen("test.txt", "r");`},
                            {description: 'Database Connections', code: `$mysqli = mysqli_connect();`},
                        ]
                    }
                }
]
