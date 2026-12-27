import { type Components } from "../../../../components/Documentation";

export const PHPLoopings: Components[] = [
    {
        title: "What is Looping Statement?",
        definition: `A looping statement is used to execute a block of code repeatedly as long as a condition is true otherwise halts execution when condition is false.`,
    }, {
        title: 'Looping Statement Prerequisites',
        definitions: ['PHP Comparison Operators','PHP Increment/Decrement Operators']
    },
    {
        title: 'Looping Statements Lists',
        table: {
            equalWidth: true,
            th: ['Statement', 'Description'],
            td: [
                ['while loop', 'Repitition a code block.'],
                ['do-while loop', 'Guarantees at least one execution.'],
                ['for loop', 'Compact version of while loop.'],
                ['foreach loop', 'Iterating over arrays (or objects).'],
                ['break', 'Stops when executes.'],
                ['continue', 'Skips when executes'],
            ]
        }
    },
]

export const PHPWhile: Components[] = [
    {
        title: "What is while loop?",
        definition: <span>Repeats a block of code as long as the condition is true.<br/></span>,
        example: {
            codeExample: {
                description: 'Syntax',
                code: `while (condition) {\n    // code to execute\n}`
            }, explanations: [
                `condition - for evaluation`,
                `if true, runs the code block`,
                `Repeat until the condition becomes false.`
            ]
        }
    }, {
        title: 'Basic Example',
        example: {
            codeExample: {
                code: `$i = 1;

while ($i <= 5) {
    echo $i . "<br>";
    $i++;
}`
            }, 
            outputExample: {outputCode: `1\n2\n3\n4\n5`},
            explanations: [
                `Starts: $i = 1`,
                `Condition: $i <= 5`,
                `$i++ ensures the loop eventually halts`
            ]
        }
    }, {
        title: 'Warning: Infinite Loop',
        definition: 'The variable never changes, the condition always true',
        example: {
            isTwoCols: true,
            codeExamples: [
                {description: 'Problem', code: `$i = 1;\n\nwhile ($i <= 5) {\n    echo $i;\n}`}, 
                {description: 'Fix',     code: `$i = 1;\n\nwhile ($i <= 5) {\n    echo $i;\n    $i++;\n}`}
            ], explanation: 'Always use increment/decrement to prevent infinite loop.'
        }
    }
]

export const PHPDoWhile: Components[] = [
    {
        title: "What is do while loop?",
        definition: <span>Like while, but guarantees at least one execution, even if the condition is false.<br/></span>,
        example: {
            codeExample: {
                description: 'Basic Syntax',
                code: `do {\n    // code to execute\n} while (condition)`
            }, explanations: [
                `condition - for evaluation`,
                `if true, runs the code block`,
                `Repeat until the condition becomes false.`
            ]
        }
    }, {
        title: 'Basic Example',
        example: {
            codeExample: {
                code: `$i = 1;\n
do {
    echo $i . "<br>";
    $i++;
} while ($i < 5)`
            }, 
            outputExample: {outputCode: `1\n2\n3\n4\n5`},
            explanations: [
                `Runs first without checking condition.`,
                `$i++ ensures the loop eventually halts.`
            ]
        }
    }, {
        title:'while vs do while',
        table: {
            equalWidth: true,
            th: ['Features', 'While', 'Do While'],
            td: [
                ['Condition check', 'After', 'Before'],
                ['Runs at least once', 'No', 'Yes'],
                ['Use case', 'General loops', 'Validation, menus'],
            ]
        }
    }
]


export const PHPFor: Components[] = [
    {
        title: "What is for loop",
        definition: <span>It is used to execute a code block a how many times to loop.<br/></span>,
        example: {
            codeExample: {code: `for (initialization; condition; increment/decrement) {\n    // code to execute\n}`}, 
            explanations: [
                `Initialization - runs at once`,
                `Condition - checked before the execution each loop`,
                `Code executes - if condition is true`,
                `Increment/Decrement - runs after the execution each loop`
            ]
        }
    }, {
        title: 'Basic Examples',
        example: {
            isTwoCols: true,
            codeExample: {code: `for ($i = 1; $i < 5; $i++) {\n    echo $i . "<br>";\n}`}, 
            outputExample: {outputHTML: <>1<br/>2<br/>3<br/>4<br/></>},
            explanations: [`Start: $i = 1`, `Condition - $i < 5`, `Increment/Decrement - $i++`]
        }
    }, {
        title: 'Multiple Variables in for',
        definition: `You can control multiple counters`,
        example: {
            isTwoCols: true,
            codeExample: {
                code: `for ($i = 0, $j = 10; $i <= 5; $i++, $j--) {
    echo "$i - $j<br>";
}\n\n\n\n`
            }, outputExample: {outputHTML: <>0 - 10<br/>1 - 9<br/>2 - 8<br/>3 - 7<br/>4 - 6<br/>5 - 5</>},
        }
    }, {
        title: 'Warning Infinite Loop',
        definition: 'Without condition, runs forever',
        example: {
            codeExample: {code: `for (;;) {
    echo "Infinite loop";
}`}
        }
    }, {
        title: 'Nested Loops',
        definition: 'Best for iterating over grids, matrices, and patterns.',
        example: {
            isTwoCols: true,
            codeExample: {
                code: `for ($i = 1; $i < 3; $i++) {
    for ($j = 1; $j <= 3; $j++) {
        echo "$i,$j ";
    }
    echo "<br>";
}\n\n`
            }, outputExample: {outputHTML: <>1,1<br/>1,1<br/>1,2<br/>1,3<br/>2,1<br/>2,2<br/>2,3<br/></>}
        }
    }
]

export const PHPForEach: Components[] = [
    {
        title: "What is foreach loop?",
        definition: <span>It is used to loop through arrays (and objects) easily. 
            It automatically loops through each element without needing an index.<br/></span>,
        example: {
            description: 'Syntax',
            isTwoCols: true,
            codeExamples: [
                { description: 'Value only', code: `foreach ($array as $value) {\n    // code\n}`}, 
                { description: 'Key and Value', code: `foreach ($array as $key => $value) {\n    // code\n}` }
            ]
        }
    }, {
        title: 'Example in Indexed Array',
        definition: `Loops through values.`,
        example: {
            isTwoCols: true,
            codeExample: {
                code: `$colors = ["red", "green", "blue"];

foreach ($colors as $color) {
    echo $color . "<br>";
}`
            }, outputExample: {outputHTML: <>red<br/>green<br/>blue</>}
        }
    }, {
        title: 'Example in Associative Arrays',
        definition: `Loops through both keys and values.`,
        example: {
            isTwoCols: true,
            codeExample: {
                code: `$ages = [
    "John" => 25,
    "Jane" => 30,
    "Bob" => 22
];

foreach ($ages as $name => $age) {
    echo "$name is $age years old<br>";
}`
            },
        }
    }, {
        title: 'Example: Modify Array Values',
        example: {
            isTwoCols: true,
            codeExample: {
                code: `$numbers = [1, 2, 3];

foreach ($numbers as &$num) {
    $num *= 2;
}
unset($num); // important!`
            }, outputExample: {outputHTML: `[2, 4, 6]`},
            explanations: [
                `& = reference (modifies original array)`,
                `Always use unset($num) after loop to avoid bugs`
            ]
        }, 
    },
]


export const PHPJumpStatements: Components[] = [
    {
        title: "What is break keyword?",
        definition: 'It is used to exits the loop completely.',
        example: {
            isTwoCols: true,
            codeExample: {
                code: `for ($i = 1; $i <= 5; $i++) {
    if ($i == 5) break;    // Stop loop when 5 is reached
    echo "Number: $i <br>";
}`
            }, outputExample: {outputHTML: <>Number: 1<br/>Number: 2<br/>Number: 3<br/>Number: 4</>}
        }
    }, {
        title: "What is continue keyword?",
        definition: 'It is used to skips current iteration, moves to next.',
        example: {
            isTwoCols: true,
            codeExample: {
                code: `for ($i = 1; $i <= 5; $i++) {
    if ($i == 3) continue; // Skip 3 is reached
    echo "Number: $i <br>";
}`
            }, outputExample: {outputHTML: <>Number: 1<br/>Number: 2<br/>Number: 4<br/>Number: 5</>}
        }
    }
]
