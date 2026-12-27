import { type Components } from "../../../../components/Documentation"

export const TSEnums: Components[] = [
    {
        title: 'What is Enums?',
        definitions: [
            `Enums in TypeScript allow you to define a set of named constants, making your code much more readable, maintainable, and type-safe.`,
            `They group related values together so you can avoid using hardcoded "magic strings" or numbers.`
        ]
    }, {
        title: 'Numeric Enum', definition: 'The default type of enum in TypeScript. If you do not assign a value, the members are auto-assigned numbers starting from 0.',
        example: {
            codeExamples: [
                {description: '', code: `enum Direction {
    Up,    // 0
    Down,  // 1
    Left,  // 2
    Right  // 3
}`},
                {description: 'Manual assignment', code: `enum Status {
    Error = 1,
    Pending = 2,
    Success = 3
}`}
            ],
            outputExample: {outputCode: ``},
            explanations: [
                `TypeScript creates a bi-directional mapping for numeric enums.`,
                `This means you can access the value using the name (Direction.Up) or find the name using the value (e.g., Direction[0] returns "Up").`
            ]
        }
    }, {
        title: 'String Enums', definition: 'Every member is initialized with a string value. Unlike numeric enums, they do not auto-increment, but they provide highly readable, meaningful debugging values.',
        example: {
            codeExample: {code: `enum OrderStatus {
    Pending = "PENDING",
    Shipped = "SHIPPED",
    Delivered = "DELIVERED"
}

let currentStatus: OrderStatus = OrderStatus.Shipped;\nconsole.log(currentStatus);`},
            outputExample: {outputCode: `SHIPPED`},
            explanation: `String enums are one-way mappings. They guarantee that the exact, meaningful string (e.g., "SHIPPED") is passed around in your codebase, which eliminates confusion when logging or debugging your application state.`
        }
    }, {
        title: 'Heterogeneous Enums', definition: 'An enum that mixes both string and numeric values in the same definition.',
        example: {
            codeExample: {code: `enum Status {\n    Active = "ACTIVE",\n    Inactive = 0,\n    Pending = 1\n}\n
let userStatus: Status = Status.Active;\nconsole.log(userStatus);`},
            outputExample: {outputCode: `ACTIVE`},
            explanation: `While allowed in TypeScript, this is generally considered a bad practice because it removes consistency and makes the code harder to read and maintain. Use with caution or avoid entirely.`
        }
    }, {
        title: 'Computed Enums', definition: 'Contains members whose values are calculated at runtime using mathematical calculations or other expressions, rather than being hardcoded.',
        example: {
            codeExample: {code: `function getBaseBonus() {\n    return 100;\n}\n
enum EmployeeBonus {
    Basic = getBaseBonus(),
    Advanced = Basic * 2,
    Premium = 300 // Constant member
}`},
            outputExample: {outputCode: ``},
            explanation: `Computed members can be evaluated dynamically, but they must always come after any uninitialized enum members or constants in the list.`
        }
    }, {
        title: 'const Enums', definition: 'An enum prefixed with the const keyword. It is a compile-time feature used to optimize your final JavaScript output.',
        example: {
            codeExample: {code: `const enum HttpCode {\n    OK = 200,\n    BadRequest = 400\n}\n\nlet response: HttpCode = HttpCode.OK;`},
            outputExample: {outputCode: ``},
            explanation: `Instead of generating a JavaScript object at runtime, TypeScript replaces all references to the const enum member with its literal value during the compilation phase. This heavily minimizes bundle size in your built application.`
        }
    },
]