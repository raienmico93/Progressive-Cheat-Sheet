import { type Components } from "../../../../components/Documentation"

export const PHPArrays: Components[] = [
    {
        title: "What is Array in PHP?",
        definition: 'It is a data structure that stores multiple values in a single variable.',
        example: {
            codeExamples: [
                {
                    description: 'Instead of this',
                    code: `$a = 'apple';\n$b = 'banana';\n$c = 'cherry';`
                }, {
                    description: 'Do this',
                    code: `$arr = ['apple', 'banana', 'cherry'];`
                }
            ]
        }
    }, {
        title: 'Types of Arrays in PHP',
        definitions: ['Indexed Array', 'Associative Array', 'Multidimensional Array']
    }, {
        title: 'Indexed Array',
        definition: 'Arrays with numeric indexes (0, 1, 2 …) assigned automatically. Starting from 0.',
        example: {
            codeExample: {
                code: `<?php
$fruits = ["Apple", "Banana", "Cherry"];

echo $fruits[0]; // Apple
echo $fruits[2]; // Cherry
?>`
            }
        },
        lists: [
                    {
                        title: 'Adding Values',
                        example: {
                            codeExample: {
                                code: `$fruits[] = "Orange"`
                            }, explanation: 'Adds "Orange" at the end of the array.'
                        }
                    }, {
                        title: 'Looping using foreach loop',
                        example: {
                            codeExample: {
                                code: `foreach ($fruits as $fruit) {
    echo $fruit . "<br>";
}`
                            }, explanation: 'Loops through each element automatically.'
                        }
                    }
                ]
    }, {
                    title: 'Associative Array',
                    definition: <span>Arrays that use <strong>named keys</strong> instead of numeric indexes.</span>,
                    example: {
                        isTwoCols: true,
                        codeExample: {
                            code: `<?php
$person = [
    "name" => "John",
    "age" => 25,
    "city" => "Manila"
];

echo $person["name"];
?>`
                        }, outputExample: {outputHTML: 'John'},
                        explanations: [
                            `"name" is the key`,
                            `"John" is the value`
                        ]
                    }, 
                    lists: [
                    {
                        title: 'Looping using foreach loop',
                        example: {
                            codeExample: {
                                code: `foreach ($person as $key => $value) {
    echo $key . ": " . $value . "<br>";
}`
                            }, explanation: 'Loops through each key and element automatically.'
                        }
                    }
                ]
    }, {
                    title: 'Multidimensional Arrays',
                    definition: <span>Arrays containing <strong>other arrays (nested)</strong>.</span>,
                    examples: [
                        {
                            isTwoCols: true,
                            description: 'Example an Indexed Array inside Indexed Array',
                            codeExample: {
                                code: `$students = [
    ["John", 20],
    ["Jane", 22],
    ["Mike", 19]
];

echo $students[1][0];`
                            }, outputExample: {outputHTML: 'Jane'},
                            explanations: [
                                `$students[1] = ["Jane", 22]`,
                                `$students[1][0] = "Jane"`
                            ]
                        },{
                            isTwoCols: true,
                            description: 'Example an Associative Array inside Indexed Array',
                            codeExample: {
                                code: `<?php
$users = [
    ["name" => "Alice", "age" => 20],
    ["name" => "Bob", "age" => 25],
    ["name" => "Charlie", "age" => 30]
];

echo $users[0]["name"]; // Alice
?>`
                            }, outputExample: {outputHTML: 'Alice'},
                            explanations: [
                                `$users[0] = ["name" => "Alice", "age" => 20]`,
                                `$users[0]["name"] = "Alice"`
                            ]
                        }, 
                    ]
                }
]