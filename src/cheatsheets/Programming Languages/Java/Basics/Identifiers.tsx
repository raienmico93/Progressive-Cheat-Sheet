import { type Components } from "../../../../components/Documentation"

export const JavaIdentifiers: Components[] = [
    {
        title: 'What is Identifiers in Java?',
        definitions: [
            'An identifier in Java is the name used to identify a variable, method, class, package, or interface.',
            'It is essentially the label you use to reference something in your code.'
        ],
        example: {
            isTwoCols: true,
            codeExamples: [
                {
                    description: 'Valid',
                    code: `myVariable
_studentAge
$price
totalAmount2025`
                }, {
                    description: 'Invalid',
                    code: `2count       // starts with a number
my-salary;   // hyphens not allowed
my variable  // contains a space
class        // keyword`
                }
            ]
        }
    }, {
        title: 'Rules for Naming Identifiers',
        lists: [
            {
                title: '1. Must Start with:',
                definitions: [
                    `A letter (A-Z or a-z)`,
                    `An underscore (_) is reserved: Cannot be used as a variable name.`,
                    `A dollar sign ($) is valid but discouraged: Often used in generated class names.`
                ],
                example: {codeExample: {description: 'Valid', code: `colors\n_color_name\n$color`},}
            }, {
                title: '2. Cannot start with a number:',
                example: {codeExample: {description: 'Invalid',code: `2count`}}
            }, {
                title: '3. Can contain:',
                definitions: ['Letters', 'Digits (0-9)', 'Underscores (_)', 'Dollar Signs ($)'],
                example: {codeExample: {description: 'Valid', code: `number\nnumber1\nnumber_one\n$number`}}
            }, {
                title: '4. Cannot use Java keywords:',
                example: {codeExample: {description: 'Invalid', code: `class\nint\nif\nreturn\npublic`}}
            }, {
                title: '5. Case-sensitive:',
                definition: 'Same name but different naming conventions.',
                example: {
                    isTwoCols: true,
                    codeExample: {code: `int num = 0;\nint Num = 1;\nSystem.out.println(num);\nSystem.out.println(Num);`}, 
                    outputExample: {outputCode: '0\n1'}
                }
            }, {
                title: '6. Spaces or special characters are prohibited like (@, #, !, %, -, etc):',
                example: {codeExample: {description: 'Invalid', code: `color name\n@gmail\n!important`}}
            }
        ]
    }, {
        title: 'Naming Conventions (Best Practices)',
        definition: 'These are not enforced by Java but are strongly recommended:',
        table: {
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