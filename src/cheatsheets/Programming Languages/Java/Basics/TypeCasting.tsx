import { type Components } from "../../../../components/Documentation"

export const JavaTypeCasting: Components[] = [
    {
        title: "What is Type Casting?",
        definition: `Type casting in Java is converting a variable from one data type to another.`,
    }, {
        title: 'Widenting Casting (Implicit)',
        nestedDefinition: {
            name: <span>Java <strong>automatically converts</strong> a smaller type into a larger type (no data loss).</span>,
            list: [
                {name: <span>Order of widening: byte → short → char → int → long → float → double</span>}
            ]
        }, examples: [
            {
                isTwoCols: true,
                codeExample: {
                    code: `int myInt = 10;
double myDouble = myInt;
    
System.out.println(myInt);    // 10
System.out.println(myDouble); // 10.0`
                }, outputExample: {outputCode: `10\n10.0`},
                explanation: `Automatic casting: int → double`
            }, {
                codeExample: {
                    code: `byte g = 120;      // byte
short h = g;       // byte to short
int i = h;         // short to integer
long j = i;        // integer to long
float k = j;       // long to float
double l = k;      // float to double`
                }, explanation: `Safe conversion (no risk of data loss).`
            }
        ]
    }, {
        title: 'Narrowing Casting (Explicit)',
        nestedDefinition: {
            name: <span>Java <strong>Manually converts</strong> a larger type into a smaller type (possible data loss). It must be done manually by placing the type in parentheses () in front of the value</span>,
            list: [
                {name: <span>Order of narrowing: double → float → long → int → char → short → byte</span>}
            ], 
        },
        examples: [
            {
                isTwoCols: true,
                codeExample: {
                    code: `double myDouble = 9.78;
int myInt = (int) myDouble;   // Explicit casting: double → int

System.out.println(myDouble); // 9.78
System.out.println(myInt);    // 9`
                }, outputExample: {outputCode: `9.78\n9`},
                explanations: [
                    `Explicit casting: double → int`, 
                    'Rounding off is prohibited as long as integer was converted'
                ]
            }, {
                codeExample: {
                    code: `double g = 1234.78987654321;   // double
float h = (float) g;           // double to float
long i = (long) h;             // float to long
int j = (int) i;               // long to integer
short k = (short) j;           // integer to short
byte l = (byte) k;             // short to byte`
                            }, explanation: ``
                        }
                    ]
    }, {
        title: 'Other Examples',
        lists: [
            {
                title: '1. Casting Between Primitives',
                definition: 'Casts happen between numeric primitives.',
                example: {
                    codeExample: {
                        code: `long l = 100;\nint i = (int) l; // Narrowing\n\nshort s = 50;\ndouble d = s;    // Widening`
                    }, explanations: [
                        `Smaller → Larger = automatic`,
                        `Larger → Smaller = manual cast required`
                    ]
                }
            }, {
                title: 'Casting Between char and int',
                definition: 'char can be cast to/from numbers because it stores Unicode values.',
                example: {
                    codeExample: {
                        code: `char c = 'A';              // Unicode 65
int ascii = c;             // Implicit widening
System.out.println(ascii); // 65

int num = 66;
char letter = (char) num;   // Explicit narrowing
System.out.println(letter); // 'B'`
                    }, outputExample: {outputCode: '65\nB'},
                    explanation: `Characters are internally stored as numeric Unicode values.`
                }
            }, {
                title: `Type Casting with boolean`,
                definition: `boolean cannot be cast to/from numeric or character types. boolean is not compatible with numeric/char casting.`,
                example: {
                    codeExample: {
                        code: `boolean b = true;\n// int x = (int) b; // ❌ Compile error`
                    }
                }
            }
        ]
    }
]