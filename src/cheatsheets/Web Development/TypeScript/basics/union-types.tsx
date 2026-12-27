import { type Components } from "../../../../components/Documentation"

export const TSUnionTypes: Components[] = [
    {
        title: 'What is Union Type?',
        definitions: [
            `A Union Type in TypeScript allows a variable, parameter, or return value to hold one of several different types. `,
            `It is denoted by the pipe | symbol (e.g., TypeA | TypeB).`,
            `It guarantees type-safety while giving your code flexibility over what data can be assigned`
        ]
    }, {
        title: 'Primitive Unions', definition: 'Combines basic JavaScript data types (such as string, number, or boolean) into a single type constraint.',
        example: {
            codeExample: {code: `let id: string | number;

id = 101;        // Valid: number
id = "A101";     // Valid: string
// id = true;    // Error: boolean is not assignable to string | number`},
            explanations: [
                `The variable id can only ever be a string or a number. `,
                `Assigning excluded data types triggers an immediate TypeScript compilation error.`
            ]
        }
    }, {
        title: 'Literal Unions (String/Number Literals)', definitions: [
            `Constrains a variable to one specific, exact value (e.g., "success") rather than a general type (like string).`,
            `This is highly useful in place of enums.`
        ],
        example: {
            codeExample: {code: `type RequestStatus = "idle" | "loading" | "success" | "error";

function updateStatus(status: RequestStatus) {
    console.log(\`Current status: $\{status}\`);
}

updateStatus("loading");      // Valid
// updateStatus("pending");   // Error: "pending" is not a valid literal in this union`},
            outputExample: {outputCode: `Current status: loading`},
            explanations: [
                `RequestStatus restricts values to exactly one of the four allowed string literals. `,
                `This prevents typos and invalid state transitions.`
            ]
        }
    }, {
        title: 'Union in Function Parameters', definition: 'Allows a function to accept different types of arguments and handle them accordingly, often using Type Narrowing (like typeof).',
        example: {
            codeExample: {code: `function formatInput(input: string | number): string {
    if (typeof input === "string") {
        return input.toUpperCase();
    }
    return input.toFixed(2); // Safely treats as a number here
}\n\nconsole.log(formatInput("TypeScript"));\nconsole.log(formatInput(15));`},
            outputExample: {outputCode: `TYPESCRIPT\n15.00`},
            explanation: `TypeScript restricts you to methods that exist on both types (like .toString()) unless you use type guards (e.g., typeof input === "string") to narrow down the specific type at runtime`
        }
    }, {
        title: 'Discriminated (Tagged) Unions', definition: 'A union of objects (types) that all share a single common literal property (the discriminant or tag).',
        example: {
            codeExample: {code: `type Circle = { kind: "circle"; radius: number };
type Square = { kind: "square"; sideLength: number };

type Shape = Circle | Square;

function getArea(shape: Shape) {
    if (shape.kind === "circle") {
        return Math.PI * shape.radius ** 2;
    } else {
        return shape.sideLength ** 2;
    }
}

console.log(getArea({\n    kind: "circle",\n    radius: 2\n}));\n
console.log(getArea({\n    kind: "square", \n    sideLength: 2\n}));`},
            outputExample: {outputCode: `12.566370614359172\n4`},
            explanations: [
                `The kind property allows TypeScript to accurately deduce the rest of the object's properties.`,
                `When you check shape.kind === "circle", TypeScript knows exactly which properties are available on that specific object.`
            ]
        }
    }, {
        title: 'Array of Unions', definition: 'An array that contains elements of multiple defined types.',
        example: {
            description: 'An array that can contain a mix of strings and numbers',
            codeExample: {code: `type MixedArray = (string | number)[];\n
const data: MixedArray = ["apple", 2, "banana", 42];\n\nconsole.log(data);`},
            outputExample: {outputCode: `["apple", 2, "banana", 42]`},
            explanation: `The array elements are not limited to a single type but can be any combination of the types declared in the union.`
        }
    }
]
