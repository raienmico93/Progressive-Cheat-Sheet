import { type Components } from "../../../../components/Documentation"

export const TSTuples: Components[] = [
    {
        title: 'What is Tuple?',
        definitions: [
            `A TypeScript Tuple is a specialized array type with a fixed length and predefined types for each index position.`,
            `While standard JavaScript arrays are dynamic and usually hold uniform data, tuples let you model strict, ordered data shapes with diverse types.`
        ]
    }, {
        title: 'Basic Tuple Declaration', definitions: [
            'A tuple is a fixed-length array where each position has a specific type.',
            'Unlike regular arrays, tuples enforce a precise structure with known types at each index.'
        ],
        example: {
            codeExamples: [
                {description: 'Define a tuple with exactly 2 elements: a string followed by a number', code: `let user: [string, number] = ["Alice", 30];`},
                {description: 'First element must be string, second must be number', code: `console.log(user[0]); // "Alice"\nconsole.log(user[1]); // 30`}
            ],
            outputExample: {outputCode: `Alice\n30`},
            explanation: 'The type [string, number] creates a strict contract: the first value must always be a string, and the second must always be a number.'
        }
    }, {
        title: 'Tuple with Multiple Types', definition: 'Tuples can hold different data types at each position, unlike arrays which typically hold one type.',
        example: {
            codeExamples: [
                {
                    description: 'A tuple representing a database record: [id, username, email, isActive]', 
                    code: `let record: [number, string, string, boolean] = [1, "john_doe", "john@example.com", true];`
                },
                {
                    description: 'Accessing by index', 
                    code: `console.log(record[0]);    // 1\nconsole.log(record[2]);    // "john@example.com"`,
                }
            ],
            outputExample: {outputCode: `1\njohn@example.com`},
            explanation: 'This is useful for structured data like CSV rows or API responses where the column order is fixed.'
        }
    }, {
        title: 'Optional Tuple Elements', definition: 'You can mark tuple elements as optional using the ? symbol, allowing for variable-length tuples.',
        example: {
            description: 'Third element is optional',
            codeExample: {
                code: `let contact1: [string, number, string?] = ["Alice", 1234];
let contact2: [string, number, string?] = ["Alice", 1234, "Preferred contact"];

// Valid options
console.log(contact1);     // ["Alice", 1234]
console.log(contact2);     // ["Alice", 1234, "Preferred contact"]`
            }, outputExample: {outputCode: `["Alice", 1234]\n["Alice", 1234, "Preferred contact"]`},
            explanation: 'The ? makes that position optional. TypeScript allows 2 or 3 elements in this tuple.'
        }
    }, {
        title: 'Rest Elements in Tuples', definition: 'Using the rest operator (...), you can capture remaining elements into a sub-array.',
        example: {
            description: 'First two are fixed, rest are optional strings',
            codeExample: {code: `let categories: [number, ...string[]] = [
    1, "Electronics", "Mobile", "Laptop", "Tablet"
];\n\nconsole.log(categories);`},
            outputExample: {outputCode: `[1, "Electronics", "Mobile", "Laptop", "Tablet"]`},
            explanation: '...string[] means "zero or more strings after the first two elements." This gives you flexibility in length while maintaining type safety.'
        }
    }, {
        title: 'Named Tuples', definition: 'You can add labels to tuple positions for better readability and self-documenting code.',
        example: {
            codeExamples: [
                {description: 'Named tuple with labels', code: `let point: [x: number, y: number] = [10, 20];`},
                {description: 'Labeled student record', code: `let student: [id: number, name: string, grade: string] = [101, "Alice", "A"];`},
                {description: 'Useful for destructuring', code: `const [id, name, grade] = student;`}
            ],
            explanation: 'Labels do not change runtime behavior but provide semantic meaning during development. They are purely for developer clarity.'
        }
    }, {
        title: 'Tuple Destructuring', definition: 'Extracting tuple values into individual variables using destructuring syntax.',
        example: {
            codeExample: {code: `let rgb: number[] = [255, 128, 64];

// Destructure into named variables
const [red, green, blue] = rgb;

console.log(red);        // 255
console.log(green);      // 128
console.log(blue);       // 64`},outputExample: {outputCode: `255\n128\n64`},
            explanation: 'Destructuring makes code more readable by assigning meaningful names to each position. TypeScript knows each variable\'s type automatically.'
        }
    }, {
        title: 'Spread Operator in Tuples', definition: 'Using the spread operator (...) to expand tuples into function arguments or other tuples.',
        example: {
            codeExample: {code: `let base: [number, number] = [10, 20];
let extended: [string, ...number[]] = ["Point", ...base];

// Use in function calls
function logCoords(x: number, y: number) {
  console.log(\`X: $\{x}, Y: $\{y}\`);
}

logCoords(...base);     // X: 10, Y: 20`}, outputExample: {outputCode: `X: 10, Y: 20`},
            explanation: 'Spread pulls out all elements. This is useful when combining tuples or passing arguments dynamically.'
        }
    }, {
        title: '', definition: '',
        example: {
            codeExample: {code: ``},
            explanation: ''
        }
    }
]

/*

*/