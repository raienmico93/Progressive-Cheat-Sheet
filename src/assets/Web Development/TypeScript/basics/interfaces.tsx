import { type Components } from "../../../../components/Documentation"

export const TSInterfaces: Components[] = [
    {
        title: 'What is Interfaces?',
        definition: 'A TypeScript Interface is a structural contract that defines the exact shape, properties, and methods an object must follow without dictating its implementation.'
    }, {
        title: 'Basic Interface', definition: 'Enforces a fixed set of property keys and strict data types on an object.',
        example: {
            codeExample: {code: `interface User {
    id: number;
    username: string;
}

const account: User = { \n    id: 101,\n    username: "Alice" \n};`},
            explanation: 'The account variable strictly requires both id (as a number) and username (as a string). Omitting either property or passing an incorrect data type will trigger a compile-time error.'
        }
    }, {
        title: 'Optional Properties', definition: 'Uses the ? modifier to denote fields that may or may not exist on the validated object.',
        example: {
            codeExample: {code: `interface Config {
  theme: string;
  timeout?: number;
}

const basicConfig: Config = { theme: "dark" }; `},
            explanation: 'The property timeout is optional. The variable basicConfig compiles successfully without it, though it can still accept a valid number if specified.'
        }
    }, {
        title: 'Readonly Properties', definition: 'Restricts properties to initialization only, turning them immutable after creation.',
        example: {
            codeExample: {code: `interface Point {
  readonly x: number;
  readonly y: number;
}

const origin: Point = { x: 0, y: 0 };
// origin.x = 5; // Error: Cannot assign to 'x' because it is a read-only property.`},
            explanation: 'Prepending fields with readonly locks their values. Reassigning origin.x later in the codebase triggers a structural mutation error.'
        }
    }, {
        title: 'Method Signatures', definition: 'Declares a required function name, parameter typing, and return type inside the interface.',
        example: {
            codeExample: {code: `interface Calculator {
    add(a: number, b: number): number;
}

const mathTools: Calculator = {
    add: (x, y) => x + y
};`},
            explanation: 'The interface demands an add method accepting two numbers and returning a number. The explicit inner parameter names can vary (x and y) as long as the parameter types map perfectly.'
        }
    }, {
        title: 'Index Signatures (Extensible Objects)', definition: 'Allows objects to dynamically accept unknown keys while validating the structural value types.',
        example: {
            codeExample: {code: `interface StringDictionary {
    [key: string]: string;
}

const translation: StringDictionary = {\n    hello: "bonjour",\n    goodbye: "au revoir"\n};`},
            explanation: '[key: string]: string implies that any dynamic string-based key is completely acceptable, provided its underlying value evaluates directly to a string.'
        }
    }, {
        title: 'Function Types', definition: 'Uses the interface to represent an isolated call signature rather than standard object properties.',
        example: {
            codeExample: {code: `interface SearchFn {\n    (source: string, subString: string): boolean;\n}\n
const findWord: SearchFn = (src, sub) => src.includes(sub);`},
            explanation: 'Instead of describing named key-value pairs, the anonymous syntax (params): type structures a single callable function signature.'
        }
    }, {
        title: 'Extending Interfaces (Inheritance)', definition: 'Copies members from one interface to another using the extends keyword to achieve clean reuse.',
        example: {
            codeExample: {code: `interface Animal {\n    name: string;\n}\n
interface Dog extends Animal {\n    breed: string;\n}\n
const pet: Dog = {\n    name: "Rex",\n    breed: "Labrador" \n};`},
            explanation: 'Dog inherits name implicitly from Animal. Any variable assigned the Dog interface must implement all original and inherited properties.'
        }
    }, {
        title: 'Declaration Merging', definition: 'Automatically combines multiple separate interface blocks sharing the exact same name into a unified contract.',
        example: {
            codeExample: {code: `interface Song {\n    title: string;\n}\n
interface Song {\n    artist: string;\n}\n
const track: Song = {\n    title: "Starboy", \n    artist: "The Weeknd"\n};`},
            explanation: 'Unlike Type Aliases, TypeScript natively stacks duplicate interfaces together. The final Song interface requires both the title and artist fields.'
        }
    },
]