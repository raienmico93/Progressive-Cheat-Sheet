import { type Components } from "../../../../components/Documentation"

export const JavaDataTypes: Components[] = [
    {
        title: 'What is Data Types in Java?',
        definitions: [
            <span>Data types define the <strong>type of data</strong> a variable can store.</span>,
            <span>In Java, they are divided into <strong>primitive and non-primitive types</strong>.</span>,
            <span>Java is a <strong>strongly typed</strong> language, meaning every variable must have a declared it.</span>
        ],
    }, {
        title: 'Primitive Data Types',
        definition: 'These are the most basic data types in Java. They store simple values directly in memory.',
        lists: [
            {
                title: 'byte',
                definition: `Stores small memory-efficient numbers from -128 to 127.`,
                example: {
                    isTwoCols: true,
                    codeExample: {
                        code: `byte b = 100;\nSystem.out.println(b);`
                    },
                    outputExample: {outputCode: `100`}
                }
            },
            {
                title: 'short',
                definition: `Stores small integers from -32,768 to 32,767.`,
                example: {
                    isTwoCols: true,
                    codeExample: {
                        code: `short s = 10000;\nSystem.out.println(s);`
                    },
                    outputExample: {outputCode: `10000`}
                }
            },
            {
                title: 'int',
                definition: `Stores whole numbers from -2,147,483,648 to 2,147,483,647.`,
                example: {
                    isTwoCols: true,
                    codeExample: {
                        code: `int i = 1000000;\nSystem.out.println(i);`
                    },
                    outputExample: {outputCode: `1000000`}
                }
            },
            {
                title: 'long',
                definition: `Sotes large integers from -9,223,372,036,854,775,808 to 9,223,372,036,854,775,807.`,
                example: {
                    isTwoCols: true,
                    codeExample: {
                        code: `long l = 10000000000L;\nSystem.out.println(l);`
                    },
                    outputExample: {outputCode: `10000000000`}
                }
            },
            {
                title: 'float',
                definition: `Stores floating-point within less precision from 6 to 7 digits.`,
                example: {
                    isTwoCols: true,
                    codeExample: {
                        code: `float f = 3.14159f;\nSystem.out.println(f);`
                    },
                    outputExample: {outputCode: `3.14159`}
                }
            },
            {
                title: 'double',
                definition: `Stores floating-point within more precision from 15 to 16 digits.`,
                example: {
                    isTwoCols: true,
                    codeExample: {
                        code: `double d = 3.14159265359;\nSystem.out.println(d);`
                    },
                    outputExample: {outputCode: `3.14159265359`}
                }
            },
            {
                title: 'char',
                definition: `Stores only single characters (Unicode)`,
                example: {
                    isTwoCols: true,
                    codeExample: {
                        code: `char c = 'A';\nSystem.out.println(c);`
                    },
                    outputExample: {outputCode: `A`}
                }
            },
            {
                title: 'boolean',
                definition: 'Stores only two values such as true and false',
                example: {
                    isTwoCols: true,
                    codeExample: {
                        code: `boolean isJavaFun = true;\nSystem.out.println(isJavaFun);`
                    },
                    outputExample: {outputCode: `true`}
                }
            },
            {
                title: 'Why Use Primitive Types?',
                definitions: [
                    'Fast and efficient (low-level memory control)',
                    `Used for simple operations`,
                    `Reduces overhead compared to objects`
                ]
            }
        ]
    }, {
        title: 'Non-Primitive Data Types',
        definitions: [
            'These types are derived from primitive types and can store multiple values or complex data.',
            'These are user-defined and more complex than primitives.',
            'Non-primitive types are created using new (except String literals).',
            'Can have methods and additional properties.'
        ], 
        lists: [
            {
                title: 'String',
                definition: 'A sequence of characters',
                example: {codeExample: {code: `String name = "John";`},}
            },
            {
                title: 'Array',
                definition: 'A collection of fixed-size elements',
                example: {codeExample: {code: `int[] nums = {1, 2, 3};`},}
            },
            {
                title: 'Class',
                definition: 'User-defined data structures',
                example: {codeExample: {code: `class Car { ... }`},}
            },
            {
                title: 'Object',
                definition: 'Instance of a class',
                example: {codeExample: {code: `Car c = new Car();`},}
            },
            {
                title: 'Interface',
                definition: 'Abstract type for behavior',
                example: {codeExample: {code: `interface Drawable {}`},}
            },
            {
                title: 'Enum',
                definition: 'Fixed set of constants',
                example: {codeExample: {code: `enum Days { MON, TUE }`},}
            },
            {
                title: 'Why Use Non-Primitive Types?',
                definitions: [
                    'More functionality (methods, inheritance, etc.)',
                    'Useful for complex operations and structures',
                    'Enable object-oriented programming (OOP)'
                ],
            },
        ]
    }
]
