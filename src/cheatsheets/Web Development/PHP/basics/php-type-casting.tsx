import { type Components } from "../../../../components/Documentation";

export const PHPTypeCasting: Components[] = [
    {
        title: "What is Type Casting in PHP?",
        definition: <span>Type casting in PHP means converting a variable from one data type to another. It can be explicit (manual) or implicit (automatic).</span>,
        lists: [
            {
                title: 'String Casting (string)',
                definition: 'Converts values into strings.',
                example: {
                    isTwoCols: true,
                    codeExample: {
                        code: `$str = (string) 100;\nvar_dump($str); // string(3) "100"`
                    }, outputExample: {
                        outputHTML: 'string(3) "100"'
                    },
                    explanations: [
                        `Numbers - converted to their text representation.`,
                        `true - "1".`,
                        `false - "" (empty string)`
                    ]
                }
            }, {
                title: 'Integer Casting (int) or (integer)',
                definition: 'Converts values into integers.',
                example: {
                    isTwoCols: true,
                    codeExample: {
                        code: `$val1 = (int) 3.99;\n$val2 = (int) "42"; \n$val3 = (int) true;\n\n
var_dump($val1, $val2, $val3);`
                    }, outputExample: {
                        outputHTML: <>int(3)<br/>int(42)<br/>int(1)</>
                    },
                    explanations: [
                        `Floats - truncated (not rounded).`,
                        `Strings - converted if numeric, otherwise 0`,
                        `true - 1`,
                        `false - 0`
                    ]
                }
            }, {
                title: 'Float or Double Casting (float), (double), (real)',
                definition: 'Converts values into floating-point numbers.',
                example: {
                    isTwoCols: true,
                    codeExample: {
                        code: `$val1 = (float) "3.14";\n$val2 = (float) 5;\n$val3 = (float) "hello"; 
                                
var_dump($val1, $val2, $val3);`
                    }, outputExample: {
                        outputHTML: <>float(3.14)<br/>float(5)<br/>float(0)</>
                    },
                    explanations: [
                        `Strings with numbers → converted correctly.`,
                        `Non-numeric strings → 0.`,
                    ]
                }
            }, {
                title: 'Boolean Casting (bool) or (boolean)',
                definition: 'Converts values into true or false.',
                example: {
                    isTwoCols: true,
                    codeExample: {
                        code: `var_dump((bool) 0);       // false
var_dump((bool) 123);     // true
var_dump((bool) "");      // false
var_dump((bool) "PHP");   // true`
                    }, outputExample: {
                        outputHTML: <>bool(false)<br/>bool(true)<br/>bool(false)<br/>bool(true)</>
                    },
                    explanations: [
                        `False values - 0, 0.0, "", "0", [], null.`,
                        `True values - Everything`,
                    ]
                }
            }, {
                title: 'Array Casting (array)',
                definition: 'Converts values into arrays.',
                example: {
                    codeExample: {
                        code: `$str = "Hello";
$num = 42;
$nullVal = null;

var_dump((array) $str);      // ["Hello"]
var_dump((array) $num);      // [42]
var_dump((array) $nullVal);  // []`
                    },
                    explanations: [
                        `Scalars - array with one element`,
                        `NULL - empty array`,
                    ]
                }
            }, {
                title: 'Object Casting (object)',
                definition: 'Converts values into object.',
                example: {
                    codeExample: {
                        code: `$arr = ["name" => "Lasagna", "age" => 25];
$obj = (object) $arr;

echo $obj->name; // Lasagna`
                    },
                    explanations: [
                        `Arrays → objects with properties.`,
                        `Scalars → object with property scalar.`,
                        `NULL → empty object.`,
                    ]
                }
            }, {
                title: 'Unset Casting (unset)',
                definition: `Rarely used. Always converts the variable to NULL.`,
                example: {
                    codeExample: {code: `$val = (unset) 100;\nvar_dump($val); // NULL`},
                    explanation: 'Deprecated and not commonly used in real-world code.'
                }
            }
        ]
    }
]

export const PHPTypeJuggling: Components[] = [
    {
        title: "What is Type Juggling?",
        definition: <span>It is PHP’s <strong>automatic type conversion</strong> when performing operations between different data types.<br/></span>,
        lists: [
            {
                title: 'When Does Type Juggling Happen?',
                nestedDefinition: {
                    name: `It automatically converts types in: `,
                    list: [
                        {name: `Arithmetic operations`},
                        {name: `Comparisons`},
                        {name: `Logical operations`},
                        {name: `Function arguments`},
                        {name: `String operations`}
                    ]
                }
            }, {
                title : `Arithmetic Type Juggling`,
                definition: `If one operand is a number, PHP converts the other to a number.`,
                examples: [
                    {
                        isTwoCols: true,
                        codeExample: {code: `$a = "10";\n$b = 5;\n\necho $a + $b;`}, 
                        outputExample: {outputHTML: 15},
                        explanation: '"10" (string) - converted to integer 10',
                    }, {
                        isTwoCols: true,
                        codeExample: {code: `$a = "10abc";\n$b = 5;\n\necho $a + $b;`}, 
                        outputExample: {outputHTML: 15},
                        explanation: 'PHP reads numeric part from start',
                    }, {
                        isTwoCols: true,
                        codeExample: {code: `$a = "abc10";\n$b = 5;\n\necho $a + $b;`}, 
                        outputExample: {outputHTML: 5},
                        explanation: '"abc" (string) - converted to 0',
                    }
                ]
            }, {
                title : `Comparison Type Juggling`,
                definition: `When using ==, PHP converts values to a common type.`,
                examples: [ 
                    {
                        isTwoCols: true,
                        codeExample: {code: `var_dump(10 == "10");\n// 10 == 10`}, 
                        outputExample: {outputHTML: 'bool(true)'},
                        explanation: '"10" (string) - converted to integer 10',
                    }, {
                        isTwoCols: true,
                        codeExample: {code: `var_dump(0 == "abc");\n// 0 == 0`}, 
                        outputExample: {outputHTML: 'bool(true)'},
                        explanation: '"abc"- converted to integer 0',
                    }, {
                        isTwoCols: true,
                        codeExample: {code: `var_dump("0" == false);\n// 0 == 0`}, 
                        outputExample: {outputHTML: 'bool(true)'},
                        explanation: '"abc"- converted to integer 0',
                    }
                ]
            }, {
                title: 'Strict Comparison (===) – No Juggling',
                definition: `No conversion happens. Different types means not equal`,
                example: {
                    isTwoCols: true,
                    codeExample: {code: `var_dump(10 === "10");\n\n`},
                    outputExample: {outputHTML: 'bool(false)'}
                }
            }, {
                title: 'Boolean Context Juggling',
                definition: `Values are converted to boolean in conditions.`,
                example: {
                    codeExample: {code: `if ("0") {
    echo "TRUE";
} else {
    echo "FALSE";
}`}, outputExample: {outputHTML: 'FALSE'}
                },
                tables: [
                    {
                        equalWidth: true,
                        caption: 'FALSE VALUES',
                        th: ['Value', 'Type'],
                        td: [
                            [`""`, "Empty String"],
                            [`"0"`, "Zero String"],
                            [`0`, "Zero Integer"],
                            [`0.0`, "Zero Float"],
                            [`[]`, "Empty Array"],
                            [`null`, "Null"],
                        ]
                    }, {
                        equalWidth: true,
                        caption: 'TRUE VALUES',
                        th: ['Value', 'Type'],
                        td: [
                            [`"hello"`, "\"hello\" String"],
                            [`1`, "Positive Integer"],
                            [`-1`, "Negative Integer"],
                            [`[1, 2]`, "Array with values"],
                        ]
                    }
                ]
            }, {
                title:'String Conversion in Concatenation',
                definition: `When using ., values are converted to strings.`,
                example: {
                    codeExample: {code: `$a = 10;
$b = " apples";

echo $a . $b;`}, outputExample: {outputHTML: '"10 apples"'}
                },
            }, {
                title: 'Numeric String Detection (Important!)',
                definition: 'It decides if a string is numeric.',
                example: {codeExample: {code: `echo "10abc" + 5; // 15\necho "abc10" + 5; // 5`}},
                table: {
                    equalWidth: true,
                    th: ['Numeric Strings', 'Non-numeric Strings'],
                    td: [
                        [<ul><li>"10"</li><li>"10.5"</li><li>"  10"</li><li>"10e2"</li></ul>, 
                         <ul><li>"abc"</li><li>"10abc"</li><li>"abc10"</li></ul>]
                    ]
                }
            },
        ]
    }
]