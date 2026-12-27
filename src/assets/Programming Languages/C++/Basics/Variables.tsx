import {type Components} from "../../../../components/Documentation"

export const CPPVariables: Components[] = [
    {
        title: 'What is a Variable?',
        definition: 'A variable is a named storage location in memory used to hold data that can change during program execution.',
        example: {
            syntax: {codeSyntax: 'data_type variable_name = value;'},
            codeExample: {code: `int age = 20;`, explanations: [`int → data type`, `age → variable name`, `20 → stored value`]},
            explanation: 'The computer reserves memory for age and stores the number 20.'
        }
    }, {
        title: 'Variable Declaration and Initialization',
        lists: [
            {
                title: 'Declaration',
                definition: 'Informing the compiler about the variable\'s name and type without assigning a value.',
                example: {codeExample: {code: `int age;`}}
            },{
                title: 'Initialization',
                definition: 'Assigning an initial value to a variable.',
                example: {codeExample: {code: `age = 20;`}}
            },{
                title: 'Combined Declaration & Initialization',
                examples: [
                    {description: 'Classic', codeExample: {code: 'int age = 25;'}},
                    {description: 'Constructor Syntax', codeExample: {code: 'int age(25);'}},
                    {description: 'Modern C++11 Uniform Initialization', codeExample: {code: 'int age{25};'}},
                ]
            }, {
                title: 'Multiple Declaration',
                example: {codeExample: {code: `int a = 1, b = 5, c = 10;`}}
            }
        ]
    }
]

export const CPPIdentifiers: Components[] = [
    {
        title: 'What is Identifiers?',
        definition: 'identifiers are names given by the programmer to various program elements like variables, functions, classes, and namespaces.',

    }, {
        title: 'Rules for Naming Identifiers',
        lists: [
            {
                title: '1. Must Start with:',
                definitions: [
                    `A letter (A-Z or a-z)`,
                    `An underscore (_) is reserved: Cannot be used as a variable name.`,
                ],
                example: {codeExample: {description: 'Valid', code: `colors\n_color_name\n$color`},}
            }, {
                title: '2. Cannot start with a number:',
                example: {codeExample: {description: 'Invalid',code: `2count`}}
            }, {
                title: '3. Can contain:',
                definitions: ['Letters', 'Digits (0-9)', 'Underscores (_)'],
                example: {codeExample: {description: 'Valid', code: `number\nnumber1\nnumber_one\n$number`}}
            }, {
                title: '4. Cannot use C++ keywords:',
                example: {codeExample: {description: 'Invalid', code: `class\nint\nif\nreturn\npublic`}}
            }, {
                title: '5. Case-sensitive:',
                definition: 'Same name but different naming conventions.',
                example: {
                    isTwoCols: true,
                    codeExample: {code: `int num = 0;\nint Num = 1;\ncout << num << endl;\ncout << Num << endl;`}, 
                    outputExample: {outputCode: '0\n1'}
                }
            }, {
                title: '6. Spaces or special characters are prohibited like (@, #, !, %, -, etc):',
                example: {codeExample: {description: 'Invalid', code: `color name\n@gmail\n!important`}}
            }
        ]
    }, {
        title: 'Naming Conventions (Best Practices)',
        definition: 'These are not enforced by C++ but are strongly recommended:',
        table: {
            equalWidth: true,
            th: ['Element', 'Convention Example', 'Use'],
            td: [
                ['Variable', 'int studentName;', 'camelCase'],
                ['Method', 'void calculateTotal() {}', 'camelCase'],
                ['Class', 'class Car { }', 'PascalCase (UpperCamel)'],
                ['Interface', 'interface Drivable { }', 'PascalCase (UpperCamel)'],
                ['Package', 'package com.example.utils;', 'lowercase (avoid underscores)'],
                ['Constant', 'final int MAX_SPEED = 120;', 'UPPER_CASE with underscores'],
            ]
        }
    }, {
        title: 'Why Identifiers Matter',
        definitions: [
            'Make your code readable and maintainable.',
            'Help others (and future you!) understand the purpose of each variable or method.',
            'Incorrect identifiers cause compilation errors or unexpected behavior.'
        ]
    }, {
        title: 'Quick Tips',
        definitions: [
            'Use descriptive names, not single letters (x, y, etc.) except in loops.',
            'Stick to standard conventions for readability and team collaboration.',
            'Don\'t mix cases (FirstName vs firstname vs firstName) — be consistent.',
            'Use meaningful names for better readability (e.g., totalPrice instead of tp).'
        ]
    }
]

