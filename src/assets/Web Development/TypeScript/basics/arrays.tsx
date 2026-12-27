import { type Components } from "../../../../components/Documentation"

export const TSArrays: Components[] = [
    {
        title: 'What is TypeScript Array?',
        definitions: [
            `A TypeScript array is an ordered, dynamically sized collection of elements where you explicitly define or infer the data type it can hold.`,
            `This ensures type safety throughout your application by preventing the wrong data types from being inserted.`
        ]
    }, {
        title: 'Basic Declaration & Typing',
        lists: [
            {
                title: 'Explicit Type Annotation', definition: 'Explicitly telling TypeScript what type of data the array will contain (e.g., strings, numbers, objects).',
                example: {
                    codeExamples: [
                        {description: `Strings`, code: `let names: string[] = ["Alice", "Bob", "Charlie"];`},
                        {description: `Integers`, code: `let scores: number[] = [10, 20, 30];`}
                    ],
                    explanation: `This is the most common and readable way to type an array. The string[] syntax reads as "an array of strings."`
                }
            }, {
                title: 'Generic Array Type', definition: 'An alternative syntax using the generic Array<T> type.',
                example: {
                    codeExamples: [
                        {description: `Strings`, code: `let names: Array<string> = ["Alice", "Bob"];`},
                        {description: `2d Array Integers`, code: `let matrix: Array<Array<number>> = [[1, 2], [3, 4]];`}
                    ],
                    explanation: `This is functionally identical to string[] but is often used in utility types, interfaces, or when working with complex type definitions.`
                }
            }, {
                title: 'Empty Array Initialization', definition: 'Creating an array that starts empty but will be filled later. You must annotate the type immediately.',
                example: {
                    codeExample: {
                        code: `let dynamicArray: string[] = [];\ndynamicArray.push("Hello"); // Works\n\n// dynamicArray.push(123);  // Error: Argument of type 'number' is not assignable to parameter of type 'string'.`
                    },
                    explanation: `If you initialize a variable as let arr = [], TypeScript infers it as never[] (empty array) and you won't be able to push items into it.`
                }
            }
        ]
    }
]

