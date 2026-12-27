import { type Components } from "../../../../components/Documentation"

export const TSIntersectionTypes: Components[] = [
    {
        title: 'What is Intersection Type?',
        definition: `An intersection type combines multiple types into one, allowing you to merge existing types to get a single type with all the features you need.`
    }, {
        title: 'Object Intersection', definition: 'Combines two or more object types so that the resulting type contains all properties from all joined types.',
        example: {
            codeExample: {code: `type Person = {\n    name: string;\n};\n\ntype Employee = {\n    id: number;\n};\n
type StaffMember = Person & Employee;\n
const teamMember: StaffMember = {
    name: "Alice",
    id: 101
};`},
            explanations: [
                `The StaffMember type is created by intersecting Person and Employee.`,
                `Any object assigned to StaffMember must satisfy both shapes completely.`,
                `If you omit either name or id, TypeScript will throw a compilation error.`
            ]
        }
    }, {
        title: 'Extending Interfaces', definition: 'An alternative to using the extends keyword. It merges an existing interface with new properties or another interface using the & operator.',
        example: {
            codeExample: {code: `interface User {
    username: string;
}

type AdminUser = User & {
    privileges: string[];
};

const admin: AdminUser = {
    username: "super_user",
    privileges: ["delete_user", "restart_server"]
};`},
            explanations: [
                `While interfaces typically use extends for inheritance, you can use an intersection type to mix an interface with an anonymous object type.`,
                `AdminUser inherits username from the User interface and adds the privileges array.`
            ]
        }
    }, {
        title: 'Conflicting Primitive Properties', definition: 'When intersecting types have a property with the same name but different, incompatible primitive types, that property becomes the never type.',
        example: {
            codeExample: {code: `type StringLegacyId = {
    id: string;
};

type NumberNumericId = {
    id: number;
};

type SystemId = StringLegacyId & NumberNumericId;

// This will cause an error:
// const record: SystemId = { id: "123" }; `},
            explanations: [
                `TypeScript attempts to merge the id property.`,
                `Because a value cannot be both a string AND a number simultaneously, TypeScript resolves the type of id to never.`,
                `You cannot assign any valid value to id in this scenario.`
            ]
        }
    }, {
        title: 'Intersection of Primitive Types (The Edge Case)', definition: 'Intersecting two primitive types (like string & number) results in the never type because a value cannot be both at the same time.',
        example: {
            codeExample: {code: `type Impossible = string & number;\n\nlet value: Impossible;\n// Error: Type 'string & number' is not assignable to type 'never'`},
            explanations: [
                `A primitive value in JavaScript can only be one type. It cannot be a string AND a number simultaneously.`,
                `TypeScript handles this by inferring the type as never, meaning "this type can never exist." This is useful for detecting impossible type combinations at compile time.`,
            ]
        }
    }, {
        title: 'Property Overriding (Function Signatures)', definition: 'When intersecting types share a method name with different function signatures, the intersection creates an overloaded function.',
        example: {
            codeExample: {code: `type LoggerA = {
    log: (message: string) => void;
};

type LoggerB = {
    log: (code: number) => void;
};

type MasterLogger = LoggerA & LoggerB;

const myLogger: MasterLogger = {
    log: (input: string | number) => {
        console.log(input);
    }
};

myLogger.log("Error found"); // Valid
myLogger.log(404);           // Valid`},
            outputExample: {outputCode: `Error found\n404`},
            explanations: [
                `Unlike primitive conflicts, conflicting function signatures do not result in never.`,
                `Instead, TypeScript treats them as a single function with multiple overloads.`,
                `The implementing object must handle all possible signature types.`
            ]
        }
    }, {
        title: 'Mixin Patterns', definition: 'Combining partial behaviors or dynamic feature sets from multiple distinct sources into a single composite object.',
        example: {
            codeExample: {code: `type Serializable = { serialize: () => string };
type Loggable = { logStatus: () => void };

function activatePlugin<T>(instance: T & Serializable & Loggable) {
    const data = instance.serialize();
    instance.logStatus();
}`},
            explanations: [
                `Intersection types are highly effective for generics that require an object to satisfy multiple independent behaviors at once.`,
                `The activatePlugin function guarantees that the passed instance safely contains both the serialize and logStatus methods.`
            ]
        }
    }, 
]
 