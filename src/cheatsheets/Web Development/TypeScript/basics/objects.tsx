import { type Components } from "../../../../components/Documentation"

export const TSObjects: Components[] = [
    {
        title: 'What is Objects?',
        definitions: [
            `TypeScript objects are structured collections of key-value pairs (properties and methods) defined by explicit data types.`,
            `They provide static type checking, ensuring objects maintain their required shape and reducing runtime bugs.`
        ]
    }, {
        title: 'Object Type Basics', definition: 'An object type describes the properties and their types that an object must have.',
        example: {
            syntax: {codeSyntax: `let user: {\n    name: string;\n    age: number;\n};`},
            codeExample: {code: `let user: {
    name: string;
    age: number;
};\n
user = {
    name: "John",
    age: 25
};\n
console.log(user);`},
            outputExample: {outputCode: `{ name: "John", age: 25 }`},
            explanations: [
                `name must be a string.`,
                `age must be a number.`,
                `Any object assigned to user must contain both properties.`
            ]
        }

    }, {
        title: 'Inline Object Typing', definition: `Directly defining the structure of an object within the variable declaration. It is best for one-off objects.`,
        example: {
            codeExample: {code: `const user: {\n    name: string;\n    age: number;\n    isActive: boolean \n} = {\n    name: "Alice",\n    age: 28,\n    isActive: true\n};`},
            explanation: `The variable user is strictly typed to contain a string name, a number age, and a boolean isActive status. Any missing or wrongly-typed property will throw a compile-time error.`
        }
    }, {
        title: 'Optional Properties', definition: 'Property definitions appended with a ? symbol to signify they can safely be left out during initialization.',
        example: {
            codeExample: {code: `const profile: {
    username: string;
    bio?: string;
} = { 
    username: "coder12" 
};`},
            explanation: `The property bio is implicitly resolved as string | undefined. It allows objects to fulfill the contract even if bio is absent.`
        }
    }, {
        title: '', definition: '',
        example: {
            codeExample: {code: ``},
            outputExample: {outputCode: ``},
            explanation: ``
        }
    }, {
        title: '', definition: '',
        example: {
            codeExample: {code: ``},
            outputExample: {outputCode: ``},
            explanation: ``
        }
    }, {
        title: '', definition: '',
        example: {
            codeExample: {code: ``},
            outputExample: {outputCode: ``},
            explanation: ``
        }
    }
]
