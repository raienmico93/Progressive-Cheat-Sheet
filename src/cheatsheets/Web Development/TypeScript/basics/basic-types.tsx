import { type Components } from "../../../../components/Documentation"

export const TSBasicTypes: Components[] = [
    {
        title: 'Overview',
        definitions: [
            `TypeScript is a statically typed superset of JavaScript. `,
            `It adds type annotations that help detect errors during development.`
        ]
    }, {
        title: 'Primitive Types',
        lists: [
            {
                title: 'number', definition: 'Represents both integer and floating-point numbers. TypeScript does not distinguish between them.',
                example: {
                    codeExamples: [
                        {description: 'Integer', code: `let age: number = 21;`},
                        {description: 'Decimal', code: `let price: number = 199.99;`},
                        {description: 'Binary', code: `let binary: number = 0b1010;`},
                        {description: 'Hexadecimal', code: `let hex: number = 0xff;`}
                    ],
                    explanation: 'This helps ensure only numeric values are assigned.'
                }
            }, {
                title: 'string', definition: 'Represents textual data. Supports single quotes, double quotes, and template literals.',
                example: {
                    codeExamples: [
                        {description: 'Single Quotes', code: `let firstName: string = 'John';`},
                        {description: 'Double Quotes', code: `let lastName: string = "Doe";`},
                        {description: 'Template Literals', code: 'let fullName: string = `${firstName} ${lastName}`;'},
                    ],
                    explanation: 'Only text values enclosed in quotes can be assigned to this variable.'
                }
            }, {
                title: 'boolean', definition: 'Represents logical values: true or false. Commonly used in conditions and decision-making.',
                example: {
                    codeExample: {code: `let isStudent: boolean = true;\nlet isLoggedIn: boolean = false;`},
                    explanation: 'Useful for conditional logic and state flags.'
                }
            }, {
                title: 'null and undefined', definition: 'Represent missing or uninitialized values.',
                example: {
                    codeExample: {code: `let empty: null = null;`},
                    explanation: 'null is an intentional absence of value, while undefined means a variable is declared but not assigned.'
                }
            },
        ]
    }, {
        title: 'Non-Primitive Types',
        lists: [
            {
                title: 'Array', definition: 'A collection of values of the same type.',
                example: {
                    codeExamples: [
                        {description: 'number[] → shorthand syntax', code: `let scores: number[] = [90, 85, 95];`},
                        {description: 'Array<string> → generic syntax', code: `let names: Array<string> = ["Ana", "Ben", "Carlo"];`}
                    ],
                    explanation: 'The [] syntax locks the array so it only accepts numbers.'
                }
            }, {
                title: 'Tuple', definition: 'An array with a fixed number of elements whose types are known.',
                example: {
                    codeExample: {code: `let user: [number, string] = [1, "Bob"];`},
                    explanation: 'Position matters. Index 0 must be a number, and index 1 must be a string.'
                }
            }, {
                title: 'Object', definition: 'Defines the shape of an object by specifying its properties and types.',
                example: {
                    codeExample: {code: `const point: { x: number; y: number } = { x: 10, y: 20 };`},
                    explanation: 'The object must match the exact property names and types defined in the shape.'
                }
            }, {
                title: 'enum', definition: 'Defines a set of named constants.',
                example: {
                    codeExample: {code: `enum Direction {\n    Up,\n    Down,\n    Left,\n    Right\n}\n\nlet move: Direction = Direction.Up;`},
                    explanation: 'Enums improve code readability by giving meaningful names to numeric values.'
                }
            }, 
        ]
    }, {
        title: 'Special Types',
        lists: [
            {
                title: 'any', definition: 'Turns off all type checking. It allows any value, property, or method to be assigned or accessed.',
                example: {
                    codeExample: {code: `let dynamicValue: any = "Hello";\ndynamicValue = 42;            // No error\ndynamicValue.toUpperCase();   // No compile error, but will crash at runtime`},
                    explanation: 'It bypasses TypeScript\'s safety features. While useful for migrating legacy JavaScript code, it is generally considered a best practice to avoid using it.'
                }
            }, {
                title: 'unknown', definition: 'A type-safe counterpart to any. You can assign anything to unknown, but you cannot perform operations on an unknown type without first narrowing it down.',
                example: {
                    codeExample: {code: `let flexible: unknown = "TypeScript";

if (typeof flexible === "string") {
    console.log(flexible.toUpperCase()); // Safe to use string methods here
}`},
                    explanation: 'TypeScript requires you to prove what the type is (using typeof, instanceof, or type guards) before allowing you to use it, preventing unexpected runtime crashes.'
                }
            }, {
                title: 'void', definition: 'Represents the absence of a return value. It is most commonly used as the return type for functions that do not return any data.',
                example: {
                    codeExample: {code: `function logMessage(message: string): void {
    console.log(message);
    // No return statement needed
}`},
                    explanation: 'It informs TypeScript that calling this function won\'t yield a value for you to store in a variable.'
                }
            }, {
                title: 'never', definition: 'Represents a state that should logically never happen. It is used for values that never resolve (e.g., a function that always throws an error or an infinite loop).',
                example: {
                    codeExample: {code: `function throwError(errorMsg: string): never {
    throw new Error(errorMsg);
}

function infiniteLoop(): never {
    while (true) {}
}`},
                    explanation: 'You cannot assign any value to never. In advanced scenarios, it is used for exhaustive type-checking in switch statements to ensure all possibilities are covered.'
                }
            }, 
        ]
    }
]


export const TSTypeAnnotations: Components[] = [
    {
        title: 'What is Type Annotation?',
        definition: `Explicitly telling the compiler what data type a variable, function parameter, or return value should hold. You manually write it using a colon : followed by the type.`
    }, {
        title: 'Primitives', definition: '',
        example: {
            syntax: {codeSyntax: ``},
            codeExample: {code: ``},
            explanation: ''
        }
    }
]

export const TSTypeInference: Components[] = [
    {
        title: 'What is Type Inference?',
        definition: `The automatic process where the TypeScript compiler determines the type of a variable or expression based on its initialization or context, without requiring explicit type keywords.`
    }
]