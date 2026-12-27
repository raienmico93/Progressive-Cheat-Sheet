import { type Components } from "../../../../components/Documentation"

// 

export const JSDataTypes: Components[] = [
     {
        title: 'What are Data Types?', definitions: [
            `Data types are classification systems used in programming languages ​​to categorize data. They define a set of values ​​and a set of operations that can be performed on those values.`,
            `In JavaScript, data types determine what information a variable can store, how it is stored, and how it is represented in memory.`,
        ]
    }, {
        title: 'Primitive Data Types',
        definition: '',
        lists: [
            {
                title: 'String',
                definition: `Represents text, enclosed in single quotes ' ', double quotes " ", or backticks \` \``,
                example: {
                    codeExample: {
                        code: `let name = "Alice";\nlet greeting = 'Hello';\nlet template = \`Hi, $\{name}!\`;`
                    },
                    explanations: [
                        `Strings are used to store textual data.`,
                        `Template literals (\`) allow interpolation ($\{expression}) and multi-line strings.`
                    ]
                }
            }, {
                title: 'Number',
                definition: `JavaScript has only one numeric type (number) for both integers and floats.`,
                example: {
                    codeExample: {
                        code: `let age = 25;\nlet price = 19.99;\nlet infinityValue = Infinity;\nlet notANumber = NaN; // Result of invalid math`
                    },explanation: `Special values: Infinity, -Infinity, and NaN (Not-a-Number).`
                }
            },{
                title: 'BigInt',
                definition: `Used for very large integers beyond the safe limit of Number. Created by appending n at the end.`,
                example: {
                    codeExample: {
                        code: `let big = 123456789012345678901234567890n;`
                    }, explanation: `Useful for cryptography, scientific computations, or huge numbers.`
                }
            },{
                title: 'Boolean',
                definition: `Represents logical values: true or false. `,
                example: {
                    codeExample: {
                        code: `let isActive = true;\nlet isComplete = false;`
                    }, explanation: `Often used in conditions and control flow (if, while, etc.).`
                }
            },{
                title: 'Undefined',
                definition: <span>Represents a variable that has been declared but<strong>not assigned a value</strong>.</span> ,
                example: {
                    codeExample: {
                        code: `let x;\nconsole.log(x); // undefined`
                    }
                }
            },{
                title: 'Null',
                definition: `Represents intentional absence of value. •	Explicitly set by developers to show "no value" or "empty".`,
                example: {
                    codeExample: {code: `let user = null;`},
                    explanation: `Unlike undefined, it is intentional.`
                }
            },{
                title: 'Symbol',
                definition: `Unique and immutable value, often used as object keys. `,
                example: {
                    codeExample: {code: `let id = Symbol("id");\nlet user = { [id]: 123 };`}
                }
            },
        ]
    }, {
        title: 'Non-Primitive Data Types',
        definition: '',
        lists: [
            {
                title: 'Object',
                definition: `Collection of key-value pairs. Can store multiple values of different data types. These are the foundation of most JavaScript structures.`,
                example: {
                    codeExample: {
                        code: `let person = {\n  name: "Alice",\n  age: 25,\n  isStudent: true\n};`
                    }, explanation: `Arrays, functions, and dates are all objects.`
                }
            }, {
                title: 'Array',
                definition: `Ordered collection of values (list-like). Often used for lists and collections of items.`,
                example: {
                    codeExample: {code: `let fruits = ["Apple", "Banana", "Cherry"];`},
                    explanation: `Arrays are objects with numeric indexes.`
                }
            }, {
                title: 'Function',
                definition: `Functions are objects that can be executed. they can be stored in variables, passed as arguments, returned from other functions`,
                example: {
                    codeExample: {
                        code: `function greet(name) {\n    return \`Hello, $\{name}\`;\n}`
                    }, explanation: `Functions are "first-class citizens" in JavaScript `
                }
            },
        ]
    }
]
