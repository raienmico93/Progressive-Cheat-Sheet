import { type Components } from "../../../../components/Documentation"

export const TSFunctions: Components[] = [
    {
        title: 'What is Functions',
        definitions: [
            `TypeScript functions allow you to define the exact data types for parameters and return values.`,
            `This ensures type safety across your codebase, catching errors during compilation rather than at runtime.`
        ]
    }, {
        title: 'Basic Function Typing', definition: 'TypeScript allows you to strictly define the types of the arguments and the return value of a function.',
        lists: [
            {
                title: 'Function Declaration & Expression', definition: 'Explicitly defining the data type of the return value.',
                example: {
                    codeExamples: [
                        {description: 'Named function', code: `function greet(name: string): string {\n    return "Hello, " + name;\n}`},
                        {description: 'Function expression (inferred return type)', code: `const greet = (name: string): string => {\n    return "Hello, " + name;\n};`}
                    ],
                    explanations: [
                        `The syntax (name: string): string defines the input as a string and the output as a string.`, 
                        `TypeScript can infer the return type, but it is best practice to explicitly state it (: string) for readability and larger codebases.`
                    ]
                }
            }, {
                title: 'Arrow Function Shorthand', definition: 'Using ES6 arrow functions with implicit returns inside the body.',
                example: {
                    codeExample: {code: `const add = (a: number, b: number): number => a + b;`},
                    explanation: ` When the function body is a single expression (no curly braces {}), the value is implicitly returned.`
                }
            }
        ]
    }, {
        title: 'Void vs. Undefined', definition: 'This is one of the most common sources of confusion in TypeScript.',
        lists: [
            {
                title: 'The void Type', definition: 'A return type implying the function returns nothing or that the return value should not be used.',
                example: {
                    codeExample: {code: `function logMessage(message: string): void {\n    console.log(message);\n    // return; (void handles this automatically)\n}`},
                    outputExample: {outputCode: ``},
                    explanations: [
                        `void tells the compiler (and the developer) that the return value is intentionally discarded.`,
                        `It is strictly preferred over undefined for functions that perform side effects (like logging or updating the DOM) but don't actually return a value.`
                    ]
                }
            }, {
                title: 'The never Type', definition: 'Used for functions that throw an error or contain an infinite loop—they physically never return.',
                example: {
                    codeExample: {code: `function throwError(message: string): never {\n    throw new Error(message);\n}\n
function infiniteLoop(): never {\n    while (true) {}\n}`},
                    explanation: `If you try to assign the result of a never function to a variable, TypeScript will throw an error, ensuring your code doesn't continue past that point.`
                }
            }
        ]
    }, {
        title: 'Parameter Variations',
        lists: [
            {
                title: 'Optional Parameters', definition: 'Parameters that may or may not be provided by the caller.',
                example: {
                    codeExample: {code: `function greet(name: string, age?: number): string {
    if (age) {\n        return \`Hello $\{name}, you are $\{age}\`;\n    }
    return \`Hello $\{name}\`;
}

console.log(greet("Alice")); // OK
console.log(greet("Bob", 30)); // OK`},
                    outputExample: {outputCode: `Hello Alice\nHello, Bob, you are 30`},
                    explanations: [
                        `Parameters must be strictly ordered. Required parameters (e.g., name) must always come before optional parameters (e.g., age?).`,
                        `Inside the function, the type of age is number | undefined.`
                    ]
                }
            }, {
                title: 'Default Parameters', definition: 'Parameters that have a predefined value if the caller does not provide one.',
                example: {
                    codeExample: {code: `function greet(name: string = "Guest"): string {
    return \`Hello $\{name}\`;
}

console.log(greet());        // Returns "Hello Guest"
console.log(greet("Alice")); // Returns "Hello Alice"`},
                    outputExample: {outputCode: `Hello Guest\nHello Alice`},
                    explanations: [
                        `Unlike optional parameters (?), you can use default parameters in any position.`,
                        `TypeScript infers the type correctly, so you don't need string | undefined.`
                    ]
                }
            }, {
                title: 'Rest Parameters', definition: 'Collecting a variable number of arguments into a single array.',
                example: {
                    codeExample: {code: `function sum(...numbers: number[]): number {
    return numbers.reduce((a, b) => a + b, 0);
}

console.log(sum(1, 2));         // 3
console.log(sum(1, 2, 3, 4));   // 10`},
                    outputExample: {outputCode: `3\n10`},
                    explanation: `The ...numbers syntax packs all passed arguments into an array named numbers.`
                }
            },
        ]
    }, {
        title: 'The this Context', definition: 'Declaring the type of this inside a function to ensure you are accessing the correct object properties.',
        example: {
            codeExample: {code: `interface User {\n    name: string;\n    age: number;\n}\n
function showUser(this: User, isAdult: boolean): void {\n    console.log(\`$\{this.name} is Adult: $\{isAdult}\`);\n}\n
const u: User = { name: "Alice", age: 21 };\n
// Call it using .call()
showUser.call(u, true);`},
            outputExample: {outputCode: ``},
            explanations: [
                `Without 'this' typing, this would fail if 'this' is not bound to the right User context`,
                `TypeScript will normally infer this as any. By explicitly writing this: User as the first argument, you ensure type safety for the object the function is attached to.`,
            ]
        } 
    },
]

