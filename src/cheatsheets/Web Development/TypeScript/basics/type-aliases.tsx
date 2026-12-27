import { type Components } from "../../../../components/Documentation"

export const TSTypeAliases: Components[] = [
    {
        title: 'What is Type Alias?',
        definitions: [
            `A TypeScript Type Alias allows you to assign a custom, reusable name to any existing type or structure using the type keyword.`,
            `It acts as a descriptive synonym without creating a brand new runtime type, making complex code vastly more readable and easier to maintain.`
        ]
    }, {
        title: 'Primitive Type Alias', definition: 'Assigns a semantic name to basic, single data types like string, number, or boolean.',
        example: {
            codeExample: {code: `type UUID = string;\n\nconst userId: UUID = "f81d4fae-7dec-11d0-a765-00a0c91e6bf6";`},
            explanations: [
                `Instead of typing variables as generic strings, UUID explicitly communicates the expected text format.`,
                `This makes the code self-documenting and easier to update if the underlying representation shifts.`
            ]
        }
    }, {
        title: 'Object Type Alias', definition: 'Specifies the complete structure, properties, and expected values of a JavaScript object.',
        example: {
            codeExample: {code: `type User = {
    id: number;
    username: string;
    isAdmin?: boolean; // Optional property
};\n\nconst profile: User = { id: 1, username: "Alice" };`},
            explanations: [
                `This defines a rigid shape that variables must fulfill.`,
                `Adding ? makes the isAdmin key optional, preventing errors if it is missing at runtime.`
            ]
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
