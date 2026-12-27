import { type Components } from "../../../../components/Documentation"

export const JavaStrings: Components[] = [
    {
        title: 'What are Strings in Java?',
        definitions: [
            `A String is a sequence of characters enclosed in double quotes (" ").`,
            `They are objects of the String class (not primitive).`,
            `They are immutable. its value cannot be changed.`,
            `Any operation that appears to modify a String actually creates a new String object.`
        ],
        example: {
            codeExample: {code: `String greeting = "Hello World";`},
            explanations: [`"Hello World" is a string literal.`, `Behind the scenes, it’s an object of the String class.`]
        }
    }, {
        title: 'Creating Strings',
        definition: `Two ways to create strings:`,
        example: {
            isTwoCols: true,
            codeExamples: [
                {description: `String literal (stored in String Pool)`, code: `String s1 = "Hello";`,}, 
                {description: `Creates new object in heap`, code: `String s2 = new String("Hello");`,}
            ],
        }
    }, {
        title: 'String Immutability',
        definitions: [
            `Strings in Java are immutable. once created, they cannot be changed.`,
            `Any modification creates a new object.`
        ],
        example: {
            codeExample: {code: `String s = "Hello";\ns.concat(" World");     // Doesn't change original\nSystem.out.println(s);  // Hello`,},
            explanation: `concat() creates a new string "Hello World" but doesn’t modify s.`
        }
    }, 
]

export const JavaStringFormatting: Components[] = [
    {
        title: 'What is String Formatting in Java?',
        definitions: [
            `It is used to creating a formatted string using specified format string and arguments.`,
            `Java's printf method (from System.out.printf()) is used for formatted output, similar to C's printf(). Below is a quick reference guide.`
        ],
        example: {
            codeExample: {
                code: `System.out.printf(formatString, arguments);`,
                explanations: [
                    <span><strong>formatString</strong> contains text and format specifiers.</span>,
                    <span><strong>arguments</strong> are values inserted into the format specifiers. Values to be formatted.</span>
                ]
            }
        }
    }, {
        title: 'Format Specifiers',
        lists: [
            {
                title: 'Number Format',
                example: {
                    isTwoCols: true,
                    codeExample: {
                        code: `System.out.printf("%d\\n", 42);
System.out.printf("%f\\n", 3.14);
System.out.printf("%.2f\\n", 3.14159);
System.out.printf("%e\\n", 12345.67); 
System.out.printf("%x\\n", 255);
System.out.printf("%X\\n", 255);
System.out.printf("%o\\n", 8);`
                    },outputExample: {outputCode: `42\n3.140000\n3.14\n1.234567e+04\nff\nFF\n10`}
                },
                table: {
                    equalWidth: true,
                    th: ['Specifier', 'Output Type'],
                    td: [
                        ['%d', 'Integer'],
                        ['%f', 'Floating point (default 6 decimal places)'],
                        ['%.nf', 'Floating point (n decimal places)'],
                        ['%e', 'Scientific notation'],
                        ['%x', 'Hexadecimal (lowercase)'],
                        ['%X', 'Hexadecimal (uppercase)'],
                        ['%o', 'Octal'],
                    ]
                }
            }, {
                title: 'Others Format',
                example: {
                    isTwoCols: true,
                    codeExample: {
                        code: `System.out.printf("%s\\n", "Hello");
System.out.printf("%c\\n", 'A');
System.out.printf("%b\\n", true);
System.out.printf("Hello%World");\n\n`
                    },outputExample: {outputCode: `Hello\nA\ntrue\nHello\nWorld`}
                },
                table: {
                    equalWidth: true,
                    th: ['Specifier', 'Output Type'],
                    td: [
                        ['%s', 'String'],
                        ['%c', 'Character'],
                        ['%b', 'Boolean'],
                        ['%n', 'New Line'],
                    ]
                }
            }
        ]
    }, {
        title: 'Width and Alignment',
        example: {
            isTwoCols: true,
            codeExample: {
                code: `System.out.printf("%5d\\n", 42);
System.out.printf("%-5d\\n", 42); 
System.out.printf("%05d\\n", 42);
System.out.printf("%10s\\n", "Java");
System.out.printf("%-10s\\n", "Java"); `
            },outputExample: {outputCode: `   42\n42   \n00042\n      Java\nJava      `}
        },
        table: {
            equalWidth: true,
            th: ['Specifier', 'Output Type'],
            td: [
                ['%nd', 'Right-align in n spaces'],
                ['%-nd', 'Left-align in n spaces'],
                ['%0nd', 'Pad with leading zeros'],
                ['%ns', 'Right-align string in n spaces'],
                ['%-ns', 'left-align string in n spaces']
            ]
        }
    }, {
        title: 'Flags',
        example: {
            isTwoCols: true,
            codeExample: {
                code: `System.out.printf("%+d", 42);\nSystem.out.printf("%,d", 1000000);\nSystem.out.printf("%(d", -42);`
            },outputExample: {outputCode: `+42\n1,000,000\n(42)`}
        },
        table: {
            equalWidth: true,
            th: ['Specifier', 'Output Type'],
            td: [
                ['+', 'Forces sign for numbers'],
                [',', 'Groups thousands with commas'],
                ['()', 'Encloses negative numbers in parentheses'],
            ]
        }
    }
]