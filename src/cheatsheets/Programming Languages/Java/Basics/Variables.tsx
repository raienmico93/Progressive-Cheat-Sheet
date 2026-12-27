import { type Components } from "../../../../components/Documentation"

export const JavaVariables: Components[] = [
    {
        title: "What is Variables in Java?",
        nestedDefinitions: [
            {name: "A variable in Java is a named storage location in memory that holds a value which can change during program execution. "},
            { 
                name: "Variables have:",list: [
                    {name: 'Data type (defines kind of data)'},
                    {name: 'Name (identifier)'},
                    {name: 'Value (stored data)'},
                    {name: 'Scope (where it can be accessed)'}
                ]
            }
        ]
    }, {
        title: 'Variable Declaration and Initialization',
        lists: [
            {
                title: 'Declaration',
                definition: 'Tell Java what type of data it will hold.',
                example: {
                    codeExamples: [
                        {
                            description: 'Syntax',
                            code: 'dataType variableName;'
                        },
                        {
                            description: "Usage",
                            code: `int age;   // Declaring a variable`
                        }
                    ],
                }
            },{
                title: 'Initialization',
                definition: 'Assign an initial value.',
                example: {
                    codeExamples: [
                        {description: 'Syntax', code: `datatype variableName;\nvariableName = value;`},
                        {description: "Usage",  code: `int age;\nage = 30;   // Declaring a variable`}
                    ],
                }
            },{
                title: 'Declaration and Initialization',
                definition: 'It can be combine declare and initialize',
                example: {
                    codeExamples: [
                        {description: 'Syntax', code: `datatype variableName = value;`},
                        {description: "Usage",  code: `int age = 30;   // Declaring and Initializing a variable\nSystem.out.print(age);`}
                    ],
                    outputExample: {outputCode: `30`}
                }
            }
        ]
    }, {
        title: "Redeclaring a Variable",
        definition: "Can modify a value without creating a new variable.",
        example: {
            codeExample: {
                code: `int x = 2;
System.out.println(x);

x = 3;     // The value has been changed into 3.
System.out.println(x);`
            },
            outputExample: {outputCode: `2\n3`}
        }
    }, {
        title: "Multiple Variables",
        definition: 'Declaring multiple variables',
        examples: [
            {
                description: 'Declared in the same type',
                codeExample: {
                    code: `int a, b, c;

a = 10;
b = 15;
c = 20;

System.out.println(a);
System.out.println(b);
System.out.println(c);`
                },
                outputExample: {outputCode: `10\n15\n20`    }
            },{
                description: 'Initialized in one line	',
                codeExample: {
                    code: `int x = 5, y = 10, z = 15;

System.out.println(x);
System.out.println(y);
System.out.println(z);`
            },
                outputExample: {
                    outputCode: `5\n10\n15`    
                }
            },{
                description: 'Assigning the same value',
                codeExample: {
                    code: `int p, q, r;

p = q = r = 100;  // ✅ All three have the 100

System.out.println(p);
System.out.println(q);
System.out.println(r);`
                    },
                outputExample: {outputCode: `100\n100\n100`    }
            }
        ]
    }, {
        title: 'Final Variables (Constants)',
        definitions: [
            'A variable declared with final cannot be reassigned once initialized. ',
            'Conventionally written in UPPER_CASE'
        ],
        example: {
            codeExample: {
                code: `final double PI = 3.14159;
// PI = 3.14;        // ❌ Error: Cannot change final variable

System.out.println(PI);`
            },
            outputExample: {
                outputCode: `3.14159`
            }
        }
    }, {
        title: 'Best Practices',
        definition: [
            <span>Use <strong>meaningful names</strong> (e.g., totalPrice, not tp)</span>,
            <span>Use <strong>constants</strong> (final) for fixed values</span>,
            <span>Keep variables <strong>as local as possible</strong> to reduce errors</span>,
            <span>Initialize variables before use to avoid NullPointerException or uninitialized variable errors.</span>,
        ]
    }
]