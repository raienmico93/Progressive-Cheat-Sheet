import { type Components } from "../../../../components/Documentation"

export const TSGenerics: Components[] = [
    {
        title: "TypeScript Generics",
        definitions: [
            "Core Definition: TypeScript generics are a type-system mechanism for defining reusable functions, classes, interfaces, and type aliases that operate over a parameterized type rather than being restricted to one concrete type.",
            "Technical Definition: A generic declaration introduces one or more type parameters that participate in type checking, inference, constraints, and type relationships. Generic parameters allow a single declaration to preserve relationships between input, output, properties, parameters, and other types while remaining statically type-safe.",
            "Beginner-Friendly Explanation: Generics let you write one piece of TypeScript code that can safely work with many different types without giving up information about which type is being used."
        ]
    },

    {
        title: "1. Generic Type Parameters and Type Arguments",
        definitions: [
            "Core Definition: A generic type parameter is a placeholder for a type that is supplied or inferred when a generic declaration is used.",
            "Technical Definition: A type parameter is declared in a generic parameter list and introduces a type variable within the declaration's scope. A type argument is the concrete type substituted for that parameter at a particular use site.",
            "Beginner-Friendly Explanation: T is a temporary name for a type; when you use the generic, T becomes the actual type such as string, number, or User."
        ],
        lists: [
            {
                title: "Basic Type Parameter",
                definitions: [
                    "Core Definition: A basic type parameter represents an unspecified type within a generic declaration.",
                    "Technical Definition: A type parameter such as T is scoped to its containing generic declaration and can be referenced in parameter types, return types, properties, and other type expressions allowed by the declaration.",
                    "Beginner-Friendly Explanation: T is a label that stands for whatever type the caller chooses."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic generic function syntax.",
                            code: `function identity<T>(value: T): T {
    return value;
}`,
                            explanations: [
                                "`<T>` declares a type parameter named T.",
                                "`value: T` states that the argument has type T.",
                                "`: T` states that the function returns the same type T.",
                                "The function therefore preserves the relationship between its input and output types."
                            ]
                        },
                        {
                            description: "Explicit type argument syntax.",
                            code: `const result = identity<string>("TypeScript");`,
                            explanations: [
                                "`string` is supplied as the type argument for T.",
                                "T becomes string for this invocation.",
                                "The resulting expression is typed as string."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Identity function preserving the input type.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `function identity<T>(value: T): T {
    return value;
}

const text = identity("Hello");
const number = identity(42);
const flag = identity(true);

console.log(text);
console.log(number);
console.log(flag);`,
                                explanations: [
                                    "The compiler infers T as string for the first call.",
                                    "The compiler infers T as number for the second call.",
                                    "The compiler infers T as boolean for the third call.",
                                    "Each returned value retains its corresponding type.",
                                    "The function implementation is written only once."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Hello
42
true`,
                            explanations: [
                                "The first call returns the original string.",
                                "The second call returns the original number.",
                                "The third call returns the original boolean."
                            ]
                        },
                        explanations: [
                            "Setup: save the code as main.ts.",
                            "Compile with a TypeScript compiler such as tsc.",
                            "Run the generated JavaScript with a JavaScript runtime.",
                            "The generic parameter affects compile-time checking and inferred types, while normal JavaScript values are produced at runtime."
                        ]
                    },
                    {
                        description: "Multiple generic type parameters.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `function pair<T, U>(first: T, second: U): [T, U] {
    return [first, second];
}

const result = pair("Age", 21);

console.log(result[0]);
console.log(result[1]);`,
                                explanations: [
                                    "T represents the first value's type.",
                                    "U represents the second value's type.",
                                    "The tuple return type preserves both relationships.",
                                    "For this call, T is string and U is number."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Age
21`,
                            explanations: [
                                "The first tuple element is the string Age.",
                                "The second tuple element is the number 21."
                            ]
                        },
                        explanations: [
                            "Multiple type parameters are useful when two or more types participate in a meaningful relationship."
                        ]
                    }
                ],
                commonCases: [
                    "Identity and transformation functions.",
                    "Reusable collection APIs.",
                    "Key-value abstractions.",
                    "Repository and service abstractions.",
                    "Generic algorithms."
                ]
            },

            {
                title: "Type Arguments",
                definitions: [
                    "Core Definition: A type argument is the concrete type supplied for a generic type parameter.",
                    "Technical Definition: A generic invocation or generic type reference can specify type arguments explicitly, subject to arity, constraints, and inference/default rules.",
                    "Beginner-Friendly Explanation: The type argument is the actual type that replaces T when you use a generic."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Explicit type argument.",
                            code: `const value = identity<number>(100);`,
                            explanations: [
                                "`number` is the type argument.",
                                "The generic parameter T becomes number.",
                                "The result is therefore typed as number."
                            ]
                        },
                        {
                            description: "Multiple type arguments.",
                            code: `const item = pair<string, number>("Score", 95);`,
                            explanations: [
                                "The first type argument maps to T.",
                                "The second type argument maps to U.",
                                "The resulting tuple is [string, number]."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Explicitly specifying a generic type.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `function first<T>(items: T[]): T {
    return items[0];
}

const value = first<string>(["A", "B"]);

console.log(value);`,
                                explanations: [
                                    "T is explicitly set to string.",
                                    "The parameter therefore has type string[].",
                                    "The return value is string.",
                                    "The first element is A."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `A`,
                            explanations: [
                                "The function returns items[0], which is the first element of the array."
                            ]
                        },
                        explanations: [
                            "Explicit type arguments are useful when the intended type should be made obvious or when inference cannot determine the desired type."
                        ]
                    }
                ],
                commonCases: [
                    "Calling generic utility functions.",
                    "Creating generic class instances.",
                    "Constraining API calls explicitly.",
                    "Disambiguating complex generic expressions."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using a generic type parameter without declaring it.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `function identity(value: T): T {
    return value;
}`,
                                explanations: [
                                    "T has not been declared as a type parameter.",
                                    "TypeScript therefore cannot resolve T as a valid type."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `function identity<T>(value: T): T {
    return value;
}`,
                                explanations: [
                                    "The `<T>` parameter list declares T.",
                                    "T can now be used inside the function signature."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: whenever TypeScript reports that a type name cannot be found, verify whether it is a declared type, imported type, or generic parameter."
                        ]
                    },
                    {
                        description: "Supplying an incompatible type argument.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `function getLength<T extends { length: number }>(value: T): number {
    return value.length;
}

getLength<number>(10);`,
                                explanations: [
                                    "number does not satisfy the constraint { length: number }.",
                                    "A number has no required length property under the declared type model."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `function getLength<T extends { length: number }>(value: T): number {
    return value.length;
}

console.log(getLength("TypeScript"));`,
                                explanations: [
                                    "string has a length property.",
                                    "The constraint is therefore satisfied."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: read a generic constraint as a contract. The supplied type must provide every property or structural requirement specified by the constraint."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "TypeScript Handbook: Generics - https://www.typescriptlang.org/docs/handbook/2/generics.html",
                    "TypeScript Handbook: Type Compatibility - https://www.typescriptlang.org/docs/handbook/type-compatibility.html",
                    "TypeScript Handbook - https://www.typescriptlang.org/docs/handbook/"
                ]
            }
        ]
    },

    {
        title: "2. Generic Functions",
        definitions: [
            "Core Definition: A generic function is a function whose signature contains one or more type parameters.",
            "Technical Definition: A generic function abstracts over types while retaining static relationships among parameters, return values, and type-level operations.",
            "Beginner-Friendly Explanation: A generic function is one function that can safely work with many different types."
        ],
        lists: [
            {
                title: "Generic Function Syntax",
                definitions: [
                    "Core Definition: Generic function syntax places a type-parameter list between the function name and the parameter list.",
                    "Technical Definition: The generic call signature introduces type parameters that may be referenced throughout the function's signature and implementation.",
                    "Beginner-Friendly Explanation: You put `<T>` after the function name and then use T in the function's types."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Generic function declaration.",
                            code: `function mapValue<T, U>(
    value: T,
    transform: (value: T) => U
): U {
    return transform(value);
}`,
                            explanations: [
                                "T represents the input type.",
                                "U represents the transformed output type.",
                                "The callback accepts T.",
                                "The callback returns U.",
                                "The main function therefore returns U."
                            ]
                        },
                        {
                            description: "Generic arrow function.",
                            code: `const identity = <T>(value: T): T => value;`,
                            explanations: [
                                "The arrow function declares T.",
                                "The parameter and return type both use T.",
                                "The same generic relationship is expressed using arrow-function syntax."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Generic identity function.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `function identity<T>(value: T): T {
    return value;
}

const username = identity("Maria");
const score = identity(98);

console.log(username);
console.log(score);`,
                                explanations: [
                                    "The first invocation infers T as string.",
                                    "The second invocation infers T as number.",
                                    "The return type follows the input type."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Maria
98`,
                            explanations: [
                                "The original input values are returned unchanged."
                            ]
                        },
                        explanations: [
                            "This is the canonical introductory generic pattern because it demonstrates preservation of a type relationship without requiring complex syntax."
                        ]
                    },
                    {
                        description: "Generic array function.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `function last<T>(items: T[]): T {
    return items[items.length - 1];
}

const words = last(["TypeScript", "Generics"]);
const numbers = last([10, 20, 30]);

console.log(words);
console.log(numbers);`,
                                explanations: [
                                    "The array parameter is T[].",
                                    "For the words call, T is string.",
                                    "For the numbers call, T is number.",
                                    "The returned element preserves the corresponding element type."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Generics
30`,
                            explanations: [
                                "The last string is Generics.",
                                "The last number is 30."
                            ]
                        },
                        explanations: [
                            "Array generics are common in reusable collection helpers because the function can preserve an array's element type."
                        ]
                    }
                ],
                commonCases: [
                    "Array and collection utilities.",
                    "Transform functions.",
                    "Repository methods.",
                    "Parsing and serialization helpers.",
                    "Reusable algorithms."
                ]
            },

            {
                title: "Generic Arrow Functions",
                definitions: [
                    "Core Definition: A generic arrow function is an arrow function expression with one or more type parameters.",
                    "Technical Definition: Generic arrow functions parameterize the function's type signature while retaining arrow-function semantics and closure behavior.",
                    "Beginner-Friendly Explanation: The same idea as a generic function declaration can be written with => syntax."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Generic arrow function.",
                            code: `const reverse = <T>(items: T[]): T[] => {
    return [...items].reverse();
};`,
                            explanations: [
                                "`<T>` declares the generic parameter.",
                                "`items` is an array of T.",
                                "The return value is T[].",
                                "A copied array is reversed so the original is not mutated."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Generic arrow function in a .ts file.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `const first = <T>(items: T[]): T => {
    return items[0];
};

const value = first(["A", "B"]);

console.log(value);`,
                                explanations: [
                                    "T is inferred as string.",
                                    "The input is string[].",
                                    "The return type is string.",
                                    "The first value is printed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `A`,
                            explanations: [
                                "The function returns the first item of the array."
                            ]
                        },
                        explanations: [
                            "In .tsx, choose a syntax that TypeScript can distinguish from JSX, for example `<T,>` where appropriate."
                        ]
                    }
                ],
                commonCases: [
                    "React and functional programming utilities.",
                    "Callbacks stored in constants.",
                    "Higher-order functions."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Generic implementation uses an unsupported member.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `function getLength<T>(value: T): number {
    return value.length;
}`,
                                explanations: [
                                    "T is unconstrained.",
                                    "TypeScript cannot assume every possible T has a length property."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `function getLength<T extends { length: number }>(value: T): number {
    return value.length;
}`,
                                explanations: [
                                    "The constraint guarantees that T has a numeric length property.",
                                    "The implementation can therefore safely read value.length."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: when a member cannot be accessed on T, determine whether the member should be guaranteed by a generic constraint."
                        ]
                    },
                    {
                        description: "Confusing a generic type parameter with a runtime value.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `function create<T>(): T {
    return new T();
}`,
                                explanations: [
                                    "T is only a compile-time type.",
                                    "There is no runtime constructor value named T."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `function create<T>(constructor: new () => T): T {
    return new constructor();
}

class User {}

const user = create(User);

console.log(user instanceof User);`,
                                explanations: [
                                    "The constructor value is supplied separately.",
                                    "The generic T describes the resulting instance type.",
                                    "new constructor() is valid JavaScript because constructor is an actual runtime value."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: distinguish type-space entities such as T from value-space entities such as constructors, functions, and objects."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "TypeScript Handbook: Generics - https://www.typescriptlang.org/docs/handbook/2/generics.html",
                    "TypeScript Handbook: More on Functions - https://www.typescriptlang.org/docs/handbook/2/functions.html",
                    "TypeScript Handbook: Type Compatibility - https://www.typescriptlang.org/docs/handbook/type-compatibility.html"
                ]
            }
        ]
    },

    {
        title: "3. Generic Interfaces and Type Aliases",
        definitions: [
            "Core Definition: Generic interfaces and type aliases parameterize structural type descriptions over one or more types.",
            "Technical Definition: A generic interface or type alias introduces type parameters into a reusable type expression, enabling callers to instantiate the abstraction with concrete type arguments.",
            "Beginner-Friendly Explanation: You can make a reusable data shape where one or more parts of the shape depend on a chosen type."
        ],
        lists: [
            {
                title: "Generic Interface",
                definitions: [
                    "Core Definition: A generic interface describes a family of related object types parameterized by one or more type parameters.",
                    "Technical Definition: Type parameters declared on an interface are available throughout its members and participate in assignability and type relationships.",
                    "Beginner-Friendly Explanation: A generic interface is a reusable object blueprint that can work with different data types."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Generic interface syntax.",
                            code: `interface Box<T> {
    value: T;
}`,
                            explanations: [
                                "`Box` has one type parameter T.",
                                "The value property is of type T.",
                                "Box<string> and Box<number> are different specializations of the same generic declaration."
                            ]
                        },
                        {
                            description: "Generic interface with a method.",
                            code: `interface Repository<T> {
    findById(id: string): T;
}`,
                            explanations: [
                                "T represents the entity type returned by the repository.",
                                "The same repository abstraction can be specialized for User, Product, Order, or another type."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Generic API response.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `interface ApiResponse<T> {
    data: T;
    success: boolean;
}

function displayResponse(response: ApiResponse<string>): void {
    console.log(response.data);
    console.log(response.success);
}

const response: ApiResponse<string> = {
    data: "Created successfully",
    success: true
};

displayResponse(response);`,
                                explanations: [
                                    "ApiResponse<T> abstracts the type of data returned by an API.",
                                    "The concrete response uses string for T.",
                                    "displayResponse requires ApiResponse<string>.",
                                    "The object satisfies both data and success properties."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Created successfully
true`,
                            explanations: [
                                "response.data contains the text.",
                                "response.success is the boolean true."
                            ]
                        },
                        explanations: [
                            "This is a common real-world generic pattern for API clients, service layers, repositories, and state containers."
                        ]
                    }
                ],
                commonCases: [
                    "API response models.",
                    "Repository abstractions.",
                    "Event handlers.",
                    "Result and container types.",
                    "Reusable library contracts."
                ]
            },

            {
                title: "Generic Type Alias",
                definitions: [
                    "Core Definition: A generic type alias names a parameterized type expression.",
                    "Technical Definition: A type alias can declare type parameters and use them to generate tuples, unions, intersections, function types, object types, and more complex type-level expressions.",
                    "Beginner-Friendly Explanation: A generic type alias gives a reusable name to a type pattern that changes depending on the supplied type."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Generic object type alias.",
                            code: `type Result<T> =
    | { success: true; data: T }
    | { success: false; error: string };`,
                            explanations: [
                                "Result has one type parameter T.",
                                "The successful branch contains data of type T.",
                                "The failure branch contains an error string.",
                                "The alias creates a reusable discriminated union."
                            ]
                        },
                        {
                            description: "Generic function type alias.",
                            code: `type Transformer<T, U> = (value: T) => U;`,
                            explanations: [
                                "T is the input type.",
                                "U is the output type.",
                                "The alias represents a reusable function signature."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Generic success/failure result.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `type Result<T> =
    | { success: true; data: T }
    | { success: false; error: string };

function getUserName(): Result<string> {
    return {
        success: true,
        data: "Daniel"
    };
}

const result = getUserName();

if (result.success) {
    console.log(result.data);
} else {
    console.log(result.error);
}`,
                                explanations: [
                                    "Result<string> specifies that successful data is a string.",
                                    "The returned object selects the success branch.",
                                    "The discriminant success narrows the union.",
                                    "result.data becomes available as string inside the true branch."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Daniel`,
                            explanations: [
                                "The function returns the success variant containing Daniel."
                            ]
                        },
                        explanations: [
                            "Generic aliases are particularly useful when a type pattern needs to be reused with many domain-specific data types."
                        ]
                    }
                ],
                commonCases: [
                    "Result and Option patterns.",
                    "Function types.",
                    "State containers.",
                    "Generic tuples.",
                    "Generic unions."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using a generic type without supplying or inferring its required argument.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `interface Box<T> {
    value: T;
}

const box: Box = {
    value: 10
};`,
                                explanations: [
                                    "Box requires a type argument for T.",
                                    "The declaration has not provided Box<number> or another suitable specialization."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `interface Box<T> {
    value: T;
}

const box: Box<number> = {
    value: 10
};`,
                                explanations: [
                                    "T is explicitly specialized as number.",
                                    "The value property must therefore be a number."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: inspect whether a generic declaration has required type parameters and whether type arguments are available through explicit specialization or inference."
                        ]
                    },
                    {
                        description: "Mismatching the generic type parameter with the value.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `interface Box<T> {
    value: T;
}

const box: Box<string> = {
    value: 100
};`,
                                explanations: [
                                    "Box<string> requires value to be string.",
                                    "100 is a number."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `interface Box<T> {
    value: T;
}

const box: Box<number> = {
    value: 100
};`,
                                explanations: [
                                    "The type argument number matches the value 100."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: substitute the type argument mentally for T and check whether every generic member remains valid."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "TypeScript Handbook: Generics - https://www.typescriptlang.org/docs/handbook/2/generics.html",
                    "TypeScript Handbook: Object Types - https://www.typescriptlang.org/docs/handbook/2/objects.html",
                    "TypeScript Handbook: Creating Types from Types - https://www.typescriptlang.org/docs/handbook/2/types-from-types.html"
                ]
            }
        ]
    },

    {
        title: "4. Generic Classes",
        definitions: [
            "Core Definition: A generic class is a class parameterized by one or more type parameters.",
            "Technical Definition: A generic class declaration introduces type parameters that are available to instance members and methods within the class; each instantiation carries a static type specialization.",
            "Beginner-Friendly Explanation: A generic class is a reusable class whose stored data or operations can work with different types."
        ],
        lists: [
            {
                title: "Basic Generic Class",
                definitions: [
                    "Core Definition: A basic generic class uses a type parameter to determine the types represented by its fields, methods, or constructor.",
                    "Technical Definition: Type parameters declared by the class are available throughout the instance side of the class declaration and influence the instantiated object's static type.",
                    "Beginner-Friendly Explanation: You can make a Box<T> class that becomes Box<string>, Box<number>, or another type when created."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Generic class syntax.",
                            code: `class Box<T> {
    constructor(public value: T) {}

    getValue(): T {
        return this.value;
    }
}`,
                            explanations: [
                                "`Box<T>` declares the type parameter.",
                                "The constructor parameter is T.",
                                "The value property therefore has type T.",
                                "getValue returns T."
                            ]
                        },
                        {
                            description: "Creating specialized instances.",
                            code: `const textBox = new Box<string>("Hello");
const numberBox = new Box<number>(123);`,
                            explanations: [
                                "textBox is Box<string>.",
                                "numberBox is Box<number>.",
                                "Each object preserves the type of the value it stores."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Generic Box class.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `class Box<T> {
    constructor(public value: T) {}

    getValue(): T {
        return this.value;
    }
}

const textBox = new Box("TypeScript");
const numberBox = new Box(2026);

console.log(textBox.getValue());
console.log(numberBox.getValue());`,
                                explanations: [
                                    "TypeScript infers T as string for textBox.",
                                    "TypeScript infers T as number for numberBox.",
                                    "getValue returns the corresponding specialized type.",
                                    "The same class declaration supports both objects."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `TypeScript
2026`,
                            explanations: [
                                "The first Box stores and returns the string TypeScript.",
                                "The second Box stores and returns the number 2026."
                            ]
                        },
                        explanations: [
                            "The example demonstrates generic class reuse without duplicating class implementations."
                        ]
                    },
                    {
                        description: "Generic stack data structure.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `class Stack<T> {
    private items: T[] = [];

    push(item: T): void {
        this.items.push(item);
    }

    pop(): T | undefined {
        return this.items.pop();
    }
}

const stack = new Stack<string>();

stack.push("A");
stack.push("B");

console.log(stack.pop());
console.log(stack.pop());`,
                                explanations: [
                                    "Stack<T> stores values of T.",
                                    "push accepts only T.",
                                    "pop returns T or undefined.",
                                    "Stack<string> therefore accepts only strings."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `B
A`,
                            explanations: [
                                "Stacks use last-in-first-out behavior.",
                                "B was pushed last, so B is popped first.",
                                "A remains and is returned second."
                            ]
                        },
                        explanations: [
                            "Generic stacks illustrate why the type parameter is important: it enforces the element type across every operation."
                        ]
                    }
                ],
                commonCases: [
                    "Stacks and queues.",
                    "Repositories.",
                    "Caches.",
                    "Collections.",
                    "Framework base classes."
                ]
            },

            {
                title: "Generic Class Methods",
                definitions: [
                    "Core Definition: Generic classes may contain methods that use the class's type parameter or introduce their own independent type parameters.",
                    "Technical Definition: A method can reference class-level type parameters or declare additional method-level generic parameters, creating nested generic abstraction scopes.",
                    "Beginner-Friendly Explanation: A generic class can use its class type everywhere, and individual methods can also introduce their own separate generic types."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Method-level generic parameter.",
                            code: `class Converter<T> {
    constructor(private value: T) {}

    map<U>(transform: (value: T) => U): U {
        return transform(this.value);
    }
}`,
                            explanations: [
                                "T belongs to the class.",
                                "U belongs only to the map method.",
                                "The method transforms T into U.",
                                "This is a two-level generic abstraction."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Mapping a class value to another type.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `class Converter<T> {
    constructor(private value: T) {}

    map<U>(transform: (value: T) => U): U {
        return transform(this.value);
    }
}

const converter = new Converter(25);

const text = converter.map(value => \`Value: \${value}\`);

console.log(text);`,
                                explanations: [
                                    "T is inferred as number for the Converter instance.",
                                    "U is inferred as string from the callback result.",
                                    "map therefore returns a string.",
                                    "The original number is transformed into formatted text."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Value: 25`,
                            explanations: [
                                "The callback receives 25 and returns the string Value: 25."
                            ]
                        },
                        explanations: [
                            "This pattern is foundational for map-like APIs and generic functional abstractions."
                        ]
                    }
                ],
                commonCases: [
                    "Mapping operations.",
                    "Data transformations.",
                    "Generic framework components."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Attempting to use the instance type parameter in a static member.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `class Box<T> {
    static defaultValue: T;
}`,
                                explanations: [
                                    "Static members belong to the class constructor rather than a particular Box<T> instance.",
                                    "There is no single T for the static side of Box."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `class Box<T> {
    value: T;

    constructor(value: T) {
        this.value = value;
    }

    static create<U>(value: U): Box<U> {
        return new Box(value);
    }
}`,
                                explanations: [
                                    "The static method introduces its own U.",
                                    "U can therefore be used safely on the static side.",
                                    "The method returns Box<U>."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: distinguish instance-side generic parameters from the static side of a class. Static members need their own generic parameter if they operate generically."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "TypeScript Handbook: Generics - https://www.typescriptlang.org/docs/handbook/2/generics.html",
                    "TypeScript Handbook: Classes - https://www.typescriptlang.org/docs/handbook/2/classes.html"
                ]
            }
        ]
    },

    {
        title: "5. Generic Constraints",
        definitions: [
            "Core Definition: A generic constraint restricts a type parameter so that only types satisfying a specified requirement can be used.",
            "Technical Definition: An extends constraint establishes an upper structural requirement for a type parameter and allows the generic implementation to safely use members guaranteed by that constraint.",
            "Beginner-Friendly Explanation: A constraint tells TypeScript what a generic type must be capable of doing."
        ],
        lists: [
            {
                title: "extends Constraints",
                definitions: [
                    "Core Definition: An extends constraint limits T to types assignable to a specified type.",
                    "Technical Definition: The syntax T extends Constraint establishes the constraint type against which inferred or explicit type arguments are checked.",
                    "Beginner-Friendly Explanation: T extends SomeType means T must have at least the structure required by SomeType."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Object-structure constraint.",
                            code: `function getLength<T extends { length: number }>(value: T): number {
    return value.length;
}`,
                            explanations: [
                                "T must contain a numeric length property.",
                                "The implementation can safely access value.length.",
                                "Arrays and strings satisfy this structural requirement."
                            ]
                        },
                        {
                            description: "Primitive constraint.",
                            code: `function add<T extends number | bigint>(a: T, b: T): T {
    return (a + b) as T;
}`,
                            explanations: [
                                "T is restricted to number or bigint-like members of the union.",
                                "The example requires care because arithmetic across number and bigint has different runtime semantics.",
                                "Constraints should represent actual operations the implementation can safely perform."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Length-constrained generic function.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `function getLength<T extends { length: number }>(value: T): number {
    return value.length;
}

console.log(getLength("TypeScript"));
console.log(getLength([1, 2, 3, 4]));`,
                                explanations: [
                                    "string satisfies the constraint because it has a numeric length property.",
                                    "number[] also satisfies the constraint.",
                                    "The function returns the common length property.",
                                    "The same function works for two structurally different types."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `10
4`,
                            explanations: [
                                "TypeScript has 10 characters.",
                                "The array contains four elements."
                            ]
                        },
                        explanations: [
                            "This demonstrates structural constraints: the types do not need to have the same nominal identity; they only need to satisfy the required structure."
                        ]
                    },
                    {
                        description: "Constraint involving keyof.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `function getProperty<T, K extends keyof T>(
    object: T,
    key: K
): T[K] {
    return object[key];
}

const user = {
    name: "Alice",
    age: 30
};

console.log(getProperty(user, "name"));
console.log(getProperty(user, "age"));`,
                                explanations: [
                                    "T represents the object type.",
                                    "K is restricted to keys that actually exist on T.",
                                    "T[K] represents the type of the selected property.",
                                    "The name call returns string.",
                                    "The age call returns number."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Alice
30`,
                            explanations: [
                                "The first invocation selects the name property.",
                                "The second invocation selects the age property."
                            ]
                        },
                        explanations: [
                            "This is one of the most important advanced generic patterns because it ties a property key to the corresponding property value type."
                        ]
                    }
                ],
                commonCases: [
                    "Property access helpers.",
                    "Collection functions requiring specific capabilities.",
                    "Repository APIs.",
                    "Generic algorithms requiring a structural contract."
                ]
            },

            {
                title: "Type Parameter Used in a Constraint",
                definitions: [
                    "Core Definition: A generic parameter can itself appear inside the constraint of another generic parameter.",
                    "Technical Definition: Dependent generic constraints express relationships such as K extends keyof T, where the allowable values of one parameter are computed from another parameter.",
                    "Beginner-Friendly Explanation: One generic type can depend on another, such as saying 'K must be a valid key of T.'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Dependent type constraint.",
                            code: `function setProperty<T, K extends keyof T>(
    object: T,
    key: K,
    value: T[K]
): void {
    object[key] = value;
}`,
                            explanations: [
                                "T is the complete object type.",
                                "K is restricted to keys of T.",
                                "T[K] is the corresponding property type.",
                                "The value must match the selected property."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Type-safe property setter.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `function setProperty<T, K extends keyof T>(
    object: T,
    key: K,
    value: T[K]
): void {
    object[key] = value;
}

const user = {
    name: "Alice",
    age: 30
};

setProperty(user, "name", "Bob");
setProperty(user, "age", 31);

console.log(user.name);
console.log(user.age);`,
                                explanations: [
                                    "The first call selects key name, so the value must be string.",
                                    "The second call selects key age, so the value must be number.",
                                    "The generic relationship prevents assigning a number to name or a string to age.",
                                    "The object is mutated by the function."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Bob
31`,
                            explanations: [
                                "The user's name changes from Alice to Bob.",
                                "The user's age changes from 30 to 31."
                            ]
                        },
                        explanations: [
                            "This pattern demonstrates generics as a relational type mechanism rather than simply a way to accept arbitrary types."
                        ]
                    }
                ],
                commonCases: [
                    "Object property helpers.",
                    "Form state utilities.",
                    "Configuration accessors.",
                    "Generic repositories and selectors."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Accessing a property that is not guaranteed by T.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `function getId<T>(value: T): string {
    return value.id;
}`,
                                explanations: [
                                    "T does not guarantee an id property.",
                                    "The compiler cannot safely permit value.id."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `function getId<T extends { id: string }>(value: T): string {
    return value.id;
}`,
                                explanations: [
                                    "The constraint guarantees an id property of type string.",
                                    "The implementation is now type-safe."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: write down the minimum structural requirement needed by the implementation, then use that requirement as the constraint."
                        ]
                    },
                    {
                        description: "Using an unconstrained key parameter.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `function getProperty<T, K>(
    object: T,
    key: K
) {
    return object[key];
}`,
                                explanations: [
                                    "K can be any type.",
                                    "There is no guarantee that K is a valid key of T."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `function getProperty<T, K extends keyof T>(
    object: T,
    key: K
): T[K] {
    return object[key];
}`,
                                explanations: [
                                    "K is restricted to valid keys of T.",
                                    "T[K] derives the corresponding property value type."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: when indexing a generic object, look for the K extends keyof T relationship."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "TypeScript Handbook: Generic Constraints - https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-constraints",
                    "TypeScript Handbook: Keyof Type Operator - https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
                    "TypeScript Handbook: Indexed Access Types - https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html"
                ]
            }
        ]
    },

    {
        title: "6. Generic Type Inference",
        definitions: [
            "Core Definition: Generic type inference is TypeScript's process of determining type arguments from available values and contextual information.",
            "Technical Definition: When generic type arguments are omitted, the compiler analyzes call-site expressions and contextual relationships to infer candidate types for generic parameters, subject to constraints and other typing rules.",
            "Beginner-Friendly Explanation: TypeScript often figures out what T should be for you, so you do not always need to write the type explicitly."
        ],
        lists: [
            {
                title: "Inference from Function Arguments",
                definitions: [
                    "Core Definition: TypeScript can infer generic parameters from the types of arguments passed to a generic function.",
                    "Technical Definition: Inference collects candidate types from relevant parameter positions and resolves type arguments compatible with the generic signature and constraints.",
                    "Beginner-Friendly Explanation: Passing a string often causes T to become string automatically."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Inference from an argument.",
                            code: `function identity<T>(value: T): T {
    return value;
}

const value = identity("Hello");`,
                            explanations: [
                                "No explicit <string> is supplied.",
                                "The argument is a string.",
                                "TypeScript infers T as string.",
                                "value is therefore typed as string."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Inference without explicit type arguments.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `function pair<T, U>(first: T, second: U): [T, U] {
    return [first, second];
}

const result = pair("Score", 100);

console.log(result[0]);
console.log(result[1]);`,
                                explanations: [
                                    "T is inferred as string.",
                                    "U is inferred as number.",
                                    "The resulting tuple is [string, number]."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Score
100`,
                            explanations: [
                                "The tuple contains the original values in their original order."
                            ]
                        },
                        explanations: [
                            "Good generic APIs expose enough information in their signatures for useful inference to occur automatically."
                        ]
                    }
                ],
                commonCases: [
                    "Generic utility functions.",
                    "Array transformations.",
                    "Factory functions.",
                    "Generic constructors.",
                    "Callback-based APIs."
                ]
            },

            {
                title: "Explicit Type Arguments versus Inference",
                definitions: [
                    "Core Definition: Generic calls can either rely on inference or provide explicit type arguments.",
                    "Technical Definition: Explicit generic arguments directly instantiate the generic declaration, whereas inference derives type arguments from the surrounding expression and call arguments.",
                    "Beginner-Friendly Explanation: You can let TypeScript guess the type or tell it exactly which type to use."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Inference.",
                            code: `const inferred = identity("TypeScript");`,
                            explanations: [
                                "The argument supplies enough information for T to become string."
                            ]
                        },
                        {
                            description: "Explicit specialization.",
                            code: `const explicit = identity<string>("TypeScript");`,
                            explanations: [
                                "string is explicitly selected for T.",
                                "The resulting value is still string."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Comparing inferred and explicit calls.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `function identity<T>(value: T): T {
    return value;
}

const inferred = identity("Hello");
const explicit = identity<string>("World");

console.log(inferred);
console.log(explicit);`,
                                explanations: [
                                    "The first call infers string.",
                                    "The second call explicitly specifies string.",
                                    "Both results are strings."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Hello
World`,
                            explanations: [
                                "Both invocations return their original string arguments."
                            ]
                        },
                        explanations: [
                            "Inference is generally preferred when it produces the intended type; explicit arguments are useful when they communicate or enforce a specific specialization."
                        ]
                    }
                ],
                commonCases: [
                    "Generic helper functions.",
                    "Complex APIs.",
                    "Factory functions.",
                    "Situations requiring deliberate narrowing or specialization."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Inference produces a less useful type than intended.",
                        codeExamples: [
                            {
                                description: "Problem",
                                code: `function choose<T>(a: T, b: T): T {
    return Math.random() > 0.5 ? a : b;
}

const value = choose("A", "B");`,
                                explanations: [
                                    "The compiler may infer a common type based on the call-site values and contextual type rules.",
                                    "Inference behavior should be inspected rather than assumed."
                                ]
                            },
                            {
                                description: "Corrected with explicit intent when necessary",
                                code: `function choose<T>(a: T, b: T): T {
    return Math.random() > 0.5 ? a : b;
}

const value: string = choose("A", "B");`,
                                explanations: [
                                    "The expected type can provide contextual information.",
                                    "The variable is explicitly documented as string."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: hover over the expression in an IDE or use deliberate annotations to inspect what TypeScript actually inferred."
                        ]
                    },
                    {
                        description: "Assuming type inference performs runtime conversion.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `function identity<T>(value: T): T {
    return value;
}

const value = identity("42");

const number: number = value;`,
                                explanations: [
                                    "Inference determines T as string.",
                                    "It does not convert the string 42 into the number 42.",
                                    "The final assignment is therefore invalid."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `function identity<T>(value: T): T {
    return value;
}

const value = identity("42");
const number = Number(value);

console.log(number);`,
                                explanations: [
                                    "The generic preserves string.",
                                    "Number(value) performs an actual runtime conversion."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: remember that generic inference is a compile-time type operation; runtime conversion requires JavaScript behavior."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "TypeScript Handbook: Generics - https://www.typescriptlang.org/docs/handbook/2/generics.html",
                    "TypeScript Handbook: Type Inference - https://www.typescriptlang.org/docs/handbook/type-inference.html",
                    "TypeScript Handbook: Everyday Types - https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
                ]
            }
        ]
    },

    {
        title: "7. keyof and Indexed Access with Generics",
        definitions: [
            "Core Definition: keyof and indexed access types let generics establish precise relationships between object keys and their corresponding value types.",
            "Technical Definition: keyof produces a union of known property keys of a type, while T[K] performs indexed access into a type using a key type K, enabling dependent generic relationships.",
            "Beginner-Friendly Explanation: keyof finds the valid property names, and T[K] finds the type of the property you selected."
        ],
        lists: [
            {
                title: "keyof with Generics",
                definitions: [
                    "Core Definition: keyof converts an object type into a union representing its property keys.",
                    "Technical Definition: Given an object type T, keyof T is a type whose members correspond to the property keys of T, subject to TypeScript's key semantics.",
                    "Beginner-Friendly Explanation: keyof User might produce something like name | age."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Generic keyof constraint.",
                            code: `function getProperty<T, K extends keyof T>(
    object: T,
    key: K
): T[K] {
    return object[key];
}`,
                            explanations: [
                                "T is the object type.",
                                "K must be one of the keys of T.",
                                "T[K] is the value type corresponding to K.",
                                "The function therefore preserves the property relationship."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Generic property getter.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `function getProperty<T, K extends keyof T>(
    object: T,
    key: K
): T[K] {
    return object[key];
}

const product = {
    id: 101,
    name: "Keyboard",
    price: 49.99
};

const name = getProperty(product, "name");
const price = getProperty(product, "price");

console.log(name);
console.log(price);`,
                                explanations: [
                                    "The object type contains id, name, and price.",
                                    "name is a valid key and therefore K can be name.",
                                    "T[K] becomes string for name.",
                                    "price selects number."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Keyboard
49.99`,
                            explanations: [
                                "The selected properties are returned from the product object."
                            ]
                        },
                        explanations: [
                            "This pattern is heavily used in typed state libraries, object utilities, ORM abstractions, and API frameworks."
                        ]
                    }
                ],
                commonCases: [
                    "Property getters and setters.",
                    "Selectors.",
                    "Form controls.",
                    "Configuration utilities.",
                    "Generic data-access layers."
                ]
            },

            {
                title: "Indexed Access Type T[K]",
                definitions: [
                    "Core Definition: T[K] obtains the type of the property or indexed element represented by K within T.",
                    "Technical Definition: An indexed access type selects a subset of a type using another type as an index, and generic K can preserve the association between a selected key and its corresponding value type.",
                    "Beginner-Friendly Explanation: T[K] means 'give me the type of the property named by K.'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic indexed access.",
                            code: `type User = {
    name: string;
    age: number;
};

type UserName = User["name"];
type UserAge = User["age"];`,
                            explanations: [
                                "User[\"name\"] produces string.",
                                "User[\"age\"] produces number.",
                                "The syntax selects types from another type."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Generic property value type.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `type Person = {
    name: string;
    age: number;
};

function read<T, K extends keyof T>(
    object: T,
    key: K
): T[K] {
    return object[key];
}

const person: Person = {
    name: "John",
    age: 35
};

const age = read(person, "age");

console.log(age);`,
                                explanations: [
                                    "K is constrained to name | age.",
                                    "For key age, T[K] becomes number.",
                                    "The returned variable age is therefore number."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `35`,
                            explanations: [
                                "The property selected by the key age contains 35."
                            ]
                        },
                        explanations: [
                            "Indexed access makes generic object utilities substantially more precise than functions returning a broad union or any."
                        ]
                    }
                ],
                commonCases: [
                    "Property selection.",
                    "Configuration access.",
                    "Generic mapping utilities.",
                    "Type-safe serializers."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using an arbitrary string as a generic object key.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `function getValue<T>(
    object: T,
    key: string
) {
    return object[key];
}`,
                                explanations: [
                                    "string is not necessarily a valid key of T.",
                                    "The relationship between the key and the object is lost."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `function getValue<T, K extends keyof T>(
    object: T,
    key: K
): T[K] {
    return object[key];
}`,
                                explanations: [
                                    "K is restricted to actual keys of T.",
                                    "T[K] preserves the corresponding property type."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: replace unrestricted string key parameters with K extends keyof T whenever the function is intended to operate only on known properties."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "TypeScript Handbook: Keyof Type Operator - https://www.typescriptlang.org/docs/handbook/2/keyof-types.html",
                    "TypeScript Handbook: Indexed Access Types - https://www.typescriptlang.org/docs/handbook/2/indexed-access-types.html",
                    "TypeScript Handbook: Creating Types from Types - https://www.typescriptlang.org/docs/handbook/2/types-from-types.html"
                ]
            }
        ]
    },

    {
        title: "8. Generic Parameter Defaults",
        definitions: [
            "Core Definition: A generic parameter default specifies a fallback type used when a type argument is not supplied and cannot otherwise be inferred.",
            "Technical Definition: A generic parameter default makes the corresponding type parameter optional, subject to ordering and constraint rules defined by TypeScript.",
            "Beginner-Friendly Explanation: A default type is the type TypeScript uses automatically when you do not provide that generic argument."
        ],
        lists: [
            {
                title: "Default Generic Type",
                definitions: [
                    "Core Definition: A generic parameter default assigns a default type using the = syntax.",
                    "Technical Definition: A declaration such as T = DefaultType gives T a default type argument, making the parameter optional under the generic-parameter-default rules.",
                    "Beginner-Friendly Explanation: T has a normal value to fall back to when no other type is provided."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic default.",
                            code: `interface Response<T = string> {
    data: T;
}`,
                            explanations: [
                                "T defaults to string.",
                                "Response without an explicit type argument becomes Response<string> where applicable.",
                                "An explicit type such as Response<number> can still override the default."
                            ]
                        },
                        {
                            description: "Default with constraint.",
                            code: `interface Container<T extends object = Record<string, unknown>> {
    value: T;
}`,
                            explanations: [
                                "T is constrained to object-like values.",
                                "The default type itself must satisfy the constraint.",
                                "The declaration provides a valid fallback type."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Defaulted response type.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `interface Response<T = string> {
    data: T;
}

const message: Response = {
    data: "Success"
};

const count: Response<number> = {
    data: 42
};

console.log(message.data);
console.log(count.data);`,
                                explanations: [
                                    "Response without an explicit argument uses string as the default.",
                                    "Response<number> overrides the default.",
                                    "The two variables therefore contain different data types."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Success
42`,
                            explanations: [
                                "The first response uses the default string type.",
                                "The second response explicitly uses number."
                            ]
                        },
                        explanations: [
                            "Defaults are especially useful for public generic APIs where the common case should require less syntax while advanced cases remain configurable."
                        ]
                    }
                ],
                commonCases: [
                    "Framework configuration types.",
                    "Generic result wrappers.",
                    "Reusable library types.",
                    "Backward-compatible API evolution."
                ]
            },

            {
                title: "Multiple Generic Defaults",
                definitions: [
                    "Core Definition: Multiple type parameters may have defaults when their ordering and constraints are valid.",
                    "Technical Definition: Once a generic parameter becomes optional through a default, later parameters must also be optional unless the language's applicable declaration rules provide another supported arrangement.",
                    "Beginner-Friendly Explanation: You can have several default types, but you cannot put a required type after an optional generic type."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Multiple defaults.",
                            code: `interface Config<TData = string, TMeta = Record<string, unknown>> {
    data: TData;
    meta: TMeta;
}`,
                            explanations: [
                                "TData defaults to string.",
                                "TMeta defaults to Record<string, unknown>.",
                                "Callers can override either or both when the declaration context permits."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Defaulted data and metadata types.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `interface Config<
    TData = string,
    TMeta = Record<string, unknown>
> {
    data: TData;
    meta: TMeta;
}

const config: Config = {
    data: "Hello",
    meta: {}
};

console.log(config.data);`,
                                explanations: [
                                    "Both generic arguments use defaults.",
                                    "data is string.",
                                    "meta is Record<string, unknown>.",
                                    "The object satisfies both fields."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Hello`,
                            explanations: [
                                "The default TData type is string and the object's data property contains Hello."
                            ]
                        },
                        explanations: [
                            "Default parameters should simplify the common use case rather than obscure the generic abstraction."
                        ]
                    }
                ],
                commonCases: [
                    "Framework option objects.",
                    "Library configuration types.",
                    "Backward-compatible generic APIs."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Putting a required parameter after a defaulted parameter.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `interface Example<T = string, U> {
    first: T;
    second: U;
}`,
                                explanations: [
                                    "T is optional because it has a default.",
                                    "U is required but follows the optional parameter.",
                                    "This violates TypeScript's generic parameter ordering rule."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `interface Example<T, U = string> {
    first: T;
    second: U;
}`,
                                explanations: [
                                    "T is required.",
                                    "U is optional because it has a default.",
                                    "The ordering is valid."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: inspect the generic parameter list from left to right and identify where the first default appears."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "TypeScript Handbook: Generic Parameter Defaults - https://www.typescriptlang.org/docs/handbook/2/generics.html#generic-parameter-defaults"
                ]
            }
        ]
    },

    {
        title: "9. Advanced Generic Type Programming",
        definitions: [
            "Core Definition: Advanced generic type programming combines generic parameters with type operators to compute, transform, and conditionally select types.",
            "Technical Definition: TypeScript supports generic abstractions through conditional types, mapped types, indexed access, keyof, template literal types, and utility-type patterns that can transform one type into another at compile time.",
            "Beginner-Friendly Explanation: Advanced generics let TypeScript automatically build new types from existing types instead of requiring every type to be written manually."
        ],
        lists: [
            {
                title: "Conditional Types",
                definitions: [
                    "Core Definition: A conditional type selects one type or another depending on whether a type relationship satisfies a condition.",
                    "Technical Definition: A conditional type uses the form T extends U ? X : Y to perform compile-time type selection.",
                    "Beginner-Friendly Explanation: It works like an if/else statement, but for types."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic conditional generic type.",
                            code: `type IsString<T> =
    T extends string ? true : false;`,
                            explanations: [
                                "T is tested against string.",
                                "The true branch is selected when T extends string.",
                                "Otherwise the false branch is selected."
                            ]
                        },
                        {
                            description: "Generic conditional return type.",
                            code: `type ToArray<T> =
    T extends unknown ? T[] : never;`,
                            explanations: [
                                "T is transformed into an array type.",
                                "Conditional types can participate in more sophisticated distributive transformations."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Extracting the element type from an array.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `type ElementType<T> =
    T extends Array<infer U> ? U : T;

type A = ElementType<string[]>;
type B = ElementType<number>;

const valueA: A = "JavaScript";
const valueB: B = 100;

console.log(valueA);
console.log(valueB);`,
                                explanations: [
                                    "For string[], T matches Array<U> with U inferred as string.",
                                    "A therefore becomes string.",
                                    "For number, the false branch returns T itself.",
                                    "B therefore becomes number."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `JavaScript
100`,
                            explanations: [
                                "The variables are runtime values whose compile-time types were produced by the generic conditional type."
                            ]
                        },
                        explanations: [
                            "The infer keyword introduces a type variable inside a conditional type and is a common advanced generic technique."
                        ]
                    }
                ],
                commonCases: [
                    "Utility-type implementation.",
                    "Array and tuple transformations.",
                    "API result modeling.",
                    "Type-level pattern matching."
                ]
            },

            {
                title: "Mapped Types",
                definitions: [
                    "Core Definition: A mapped type creates a new type by transforming each property in a key set.",
                    "Technical Definition: Mapped types iterate over a property-key union, often keyof T, and construct a new property set with transformed modifiers or value types.",
                    "Beginner-Friendly Explanation: A mapped type takes an existing type and systematically changes its properties."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Generic mapped type.",
                            code: `type ReadonlyVersion<T> = {
    readonly [K in keyof T]: T[K];
};`,
                            explanations: [
                                "keyof T produces the source property keys.",
                                "K iterates over those keys.",
                                "T[K] preserves each property's value type.",
                                "readonly is applied to every resulting property."
                            ]
                        },
                        {
                            description: "Optional mapped type.",
                            code: `type OptionalVersion<T> = {
    [K in keyof T]?: T[K];
};`,
                            explanations: [
                                "Every property in T is retained.",
                                "The ? modifier makes each property optional.",
                                "The original property value types are preserved."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Creating a partially optional version of a type.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `type Optional<T> = {
    [K in keyof T]?: T[K];
};

interface User {
    id: number;
    name: string;
    email: string;
}

const update: Optional<User> = {
    name: "Maria"
};

console.log(update.name);`,
                                explanations: [
                                    "Optional<User> iterates over id, name, and email.",
                                    "Each property becomes optional.",
                                    "Only name is supplied in the object.",
                                    "name retains its string value type."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Maria`,
                            explanations: [
                                "The optional mapped type permits a partial object while preserving the original property types."
                            ]
                        },
                        explanations: [
                            "Mapped generic types are the foundation of many standard TypeScript utility types."
                        ]
                    }
                ],
                commonCases: [
                    "Partial updates.",
                    "Readonly views.",
                    "Form-state models.",
                    "API DTO transformations.",
                    "Utility type design."
                ]
            },

            {
                title: "infer",
                definitions: [
                    "Core Definition: infer declares a type variable inside a conditional type based on a matched structure.",
                    "Technical Definition: infer introduces a type variable at a specific position in a conditional type's extends pattern so that the compiler can infer the corresponding constituent type.",
                    "Beginner-Friendly Explanation: infer lets TypeScript pull a type out of a larger type pattern."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Extracting a function return type.",
                            code: `type ReturnTypeOf<T> =
    T extends (...args: never[]) => infer R ? R : never;`,
                            explanations: [
                                "T is tested to determine whether it matches a function structure.",
                                "infer R captures the return type.",
                                "The resulting type is R.",
                                "The fallback is never when the condition fails."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Extracting a function return type.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `type ReturnTypeOf<T> =
    T extends (...args: never[]) => infer R ? R : never;

function getMessage(): string {
    return "Hello";
}

type MessageType = ReturnTypeOf<typeof getMessage>;

const message: MessageType = getMessage();

console.log(message);`,
                                explanations: [
                                    "typeof getMessage obtains the function's type.",
                                    "The conditional type matches the function structure.",
                                    "infer R captures string.",
                                    "MessageType therefore becomes string."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Hello`,
                            explanations: [
                                "The runtime function returns Hello, while the generic conditional type computes its return type at compile time."
                            ]
                        },
                        explanations: [
                            "infer is central to advanced utility types because it lets a generic type expression deconstruct another type."
                        ]
                    }
                ],
                commonCases: [
                    "Utility type implementation.",
                    "Function return-type extraction.",
                    "Tuple and array analysis.",
                    "Library-level type transformations."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Assuming a mapped type changes a runtime object.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `type ReadonlyUser<T> = {
    readonly [K in keyof T]: T[K];
};

const user: ReadonlyUser<{ name: string }> = {
    name: "Alice"
};

// Expecting the mapped type to freeze the object at runtime.
Object.isFrozen(user);`,
                                explanations: [
                                    "The mapped type changes compile-time assignment rules.",
                                    "It does not call Object.freeze.",
                                    "Object.isFrozen therefore does not become true merely because the type is readonly."
                                ]
                            },
                            {
                                description: "Correct runtime enforcement",
                                code: `const user = Object.freeze({
    name: "Alice"
});

console.log(Object.isFrozen(user));`,
                                explanations: [
                                    "Object.freeze performs an actual runtime operation.",
                                    "The mapped type and Object.freeze solve different problems."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: separate type-level transformations from runtime operations. Generic types do not automatically generate JavaScript behavior."
                        ]
                    },
                    {
                        description: "Expecting conditional types to validate runtime data.",
                        codeExamples: [
                            {
                                description: "Incorrect assumption",
                                code: `type IsString<T> =
    T extends string ? true : false;

// This does not inspect runtime values.
`,
                                explanations: [
                                    "IsString<T> evaluates a compile-time type relationship.",
                                    "It does not perform runtime type checking."
                                ]
                            },
                            {
                                description: "Correct runtime check",
                                code: `function isString(value: unknown): value is string {
    return typeof value === "string";
}

console.log(isString("Hello"));`,
                                explanations: [
                                    "typeof performs the runtime check.",
                                    "The type predicate communicates the result back to the TypeScript type system."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: use type-level generics for static relationships and runtime type guards for runtime validation."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "TypeScript Handbook: Creating Types from Types - https://www.typescriptlang.org/docs/handbook/2/types-from-types.html",
                    "TypeScript Handbook: Conditional Types - https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
                    "TypeScript Handbook: Mapped Types - https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
                    "TypeScript Handbook: Template Literal Types - https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html"
                ]
            }
        ]
    },

    {
        title: "10. Generic Compatibility and Variance",
        definitions: [
            "Core Definition: Generic compatibility determines whether specialized generic types can be assigned to one another under TypeScript's structural type system.",
            "Technical Definition: Generic compatibility is influenced by how type parameters occur within structures, while variance describes whether a generic relationship preserves, reverses, or does not permit subtype relationships.",
            "Beginner-Friendly Explanation: Two generic types are compatible based on their actual structure and how their type parameters are used."
        ],
        lists: [
            {
                title: "Structural Generic Compatibility",
                definitions: [
                    "Core Definition: TypeScript compares compatible generic types primarily by their structure rather than nominal class identity.",
                    "Technical Definition: Type parameters influence compatibility when they are used in members of the generic type; unused type parameters can have less effect on structural compatibility.",
                    "Beginner-Friendly Explanation: TypeScript usually asks whether the shapes work together rather than whether the generic types have the exact same name."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Generic structural compatibility.",
                            code: `interface Box<T> {
    value: T;
}

const numberBox: Box<number> = {
    value: 10
};

const anotherNumberBox: Box<number> = numberBox;`,
                            explanations: [
                                "Both objects have the same structural shape.",
                                "The type argument is number in both cases.",
                                "Assignment is valid."
                            ]
                        },
                        {
                            description: "Generic types with meaningful type parameters.",
                            code: `interface Box<T> {
    value: T;
}

const numberBox: Box<number> = {
    value: 10
};

// const textBox: Box<string> = numberBox;`,
                            explanations: [
                                "The value member uses T.",
                                "Box<number> and Box<string> therefore have different value types.",
                                "Direct assignment is not compatible."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Generic interfaces with different type arguments.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `interface Box<T> {
    value: T;
}

const numeric: Box<number> = {
    value: 10
};

const textual: Box<string> = {
    value: "ten"
};

console.log(numeric.value);
console.log(textual.value);`,
                                explanations: [
                                    "numeric specializes Box with number.",
                                    "textual specializes Box with string.",
                                    "Both satisfy the same generic structure but represent different specialized types."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `10
ten`,
                            explanations: [
                                "Each object preserves its specialized value type at compile time and its normal JavaScript value at runtime."
                            ]
                        },
                        explanations: [
                            "The important point is that the generic parameter becomes part of the structural contract when it is used in members."
                        ]
                    }
                ],
                commonCases: [
                    "Library API compatibility.",
                    "Collection abstractions.",
                    "Function callbacks.",
                    "Type-safe dependency injection."
                ]
            },

            {
                title: "Variance Annotations",
                definitions: [
                    "Core Definition: Variance annotations explicitly communicate a generic type parameter's variance relationship.",
                    "Technical Definition: TypeScript supports in and out variance annotations for type parameters in appropriate type declarations, primarily as an advanced mechanism for controlling and documenting variance relationships.",
                    "Beginner-Friendly Explanation: Variance describes how the compatibility of a generic type changes when the underlying type changes."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Covariant producer annotation.",
                            code: `interface Producer<out T> {
    make(): T;
}`,
                            explanations: [
                                "T appears as an output of the abstraction.",
                                "out communicates covariance intent.",
                                "The annotation is intended for advanced scenarios rather than routine generic programming."
                            ]
                        },
                        {
                            description: "Contravariant consumer annotation.",
                            code: `interface Consumer<in T> {
    consume(value: T): void;
}`,
                            explanations: [
                                "T appears as an input to the abstraction.",
                                "in communicates contravariance intent.",
                                "The annotation describes the intended variance relationship."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Producer covariance concept.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `interface Animal {
    name: string;
}

interface Cat extends Animal {
    meow(): void;
}

interface Producer<out T> {
    make(): T;
}

const catProducer: Producer<Cat> = {
    make() {
        return {
            name: "Milo",
            meow() {}
        };
    }
};

const animalProducer: Producer<Animal> = catProducer;

console.log(animalProducer.make().name);`,
                                explanations: [
                                    "Cat is more specific than Animal.",
                                    "Producer produces T, so the relationship is covariant.",
                                    "A Producer<Cat> can therefore be used where Producer<Animal> is expected under the modeled relationship.",
                                    "The produced object exposes the common Animal property name."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Milo`,
                            explanations: [
                                "The producer returns a Cat object whose inherited Animal-compatible name property is Milo."
                            ]
                        },
                        explanations: [
                            "Variance is primarily relevant to advanced generic library design; ordinary application-level generics rarely require explicit variance annotations."
                        ]
                    }
                ],
                commonCases: [
                    "Type-system libraries.",
                    "Highly generic frameworks.",
                    "Recursive or deeply instantiated type relationships.",
                    "Advanced callback and producer/consumer abstractions."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Treating different generic specializations as universally interchangeable.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `interface Box<T> {
    value: T;
}

const numbers: Box<number> = {
    value: 10
};

// const strings: Box<string> = numbers;`,
                                explanations: [
                                    "number and string are unrelated value types in this context.",
                                    "Because T is used as the value member, the specializations are not interchangeable."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `const strings: Box<string> = {
    value: "ten"
};

console.log(strings.value);`,
                                explanations: [
                                    "The Box<string> value is correctly initialized with a string."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: identify exactly where the generic parameter appears in the structure before reasoning about compatibility."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "TypeScript Handbook: Type Compatibility - https://www.typescriptlang.org/docs/handbook/type-compatibility.html",
                    "TypeScript Handbook: Generics - https://www.typescriptlang.org/docs/handbook/2/generics.html#variance-annotations",
                    "TypeScript Handbook: Strict Function Types - https://www.typescriptlang.org/docs/handbook/release-notes/typescript-2-6.html"
                ]
            }
        ]
    },

    {
        title: "11. Generic Utility Types and Practical Patterns",
        definitions: [
            "Core Definition: Generic utility types are reusable type transformations, many of which are provided by TypeScript's standard type library.",
            "Technical Definition: Utility types are generic type aliases or compiler-supported transformations such as Partial<T>, Required<T>, Readonly<T>, Pick<T, K>, Omit<T, K>, Record<K, T>, ReturnType<T>, Parameters<T>, and related constructs.",
            "Beginner-Friendly Explanation: Utility types are ready-made generic tools that modify or extract information from other types."
        ],
        lists: [
            {
                title: "Common Utility Types",
                definitions: [
                    "Core Definition: Common utility types transform existing types into related types.",
                    "Technical Definition: Utility types use generic parameters and type operators to generate derived compile-time types.",
                    "Beginner-Friendly Explanation: Instead of manually writing a modified version of a type, you can often use a built-in generic utility."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Partial<T>.",
                            code: `interface User {
    id: number;
    name: string;
    email: string;
}

const update: Partial<User> = {
    name: "Alex"
};`,
                            explanations: [
                                "Partial<User> makes all properties optional.",
                                "Only name is supplied.",
                                "The original property types are preserved."
                            ]
                        },
                        {
                            description: "Pick<T, K>.",
                            code: `type UserSummary = Pick<User, "id" | "name">;`,
                            explanations: [
                                "Pick selects a subset of properties.",
                                "The resulting type contains only id and name."
                            ]
                        },
                        {
                            description: "Record<K, T>.",
                            code: `type Scores = Record<string, number>;

const scores: Scores = {
    Alice: 90,
    Bob: 85
};`,
                            explanations: [
                                "Record creates an object type whose keys are strings.",
                                "Each value is a number."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Partial and Pick in an update workflow.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `interface User {
    id: number;
    name: string;
    email: string;
}

function updateUser(id: number, update: Partial<Pick<User, "name" | "email">>): void {
    console.log(id);
    console.log(update);
}

updateUser(1, {
    name: "Maria"
});`,
                                explanations: [
                                    "Pick selects only name and email.",
                                    "Partial makes those selected properties optional.",
                                    "The function can therefore receive a partial update.",
                                    "id remains a separate required function argument."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `1
{ name: 'Maria' }`,
                            explanations: [
                                "The function prints the user ID.",
                                "The update object contains only the provided name property.",
                                "Exact console formatting may differ by runtime."
                            ]
                        },
                        explanations: [
                            "This pattern is common in REST PATCH-style APIs and state-update functions."
                        ]
                    },
                    {
                        description: "ReturnType and Parameters.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `function add(a: number, b: number): number {
    return a + b;
}

type AddParameters = Parameters<typeof add>;
type AddResult = ReturnType<typeof add>;

const args: AddParameters = [10, 20];
const result: AddResult = add(...args);

console.log(result);`,
                                explanations: [
                                    "typeof add obtains the function type.",
                                    "Parameters extracts its parameter tuple.",
                                    "ReturnType extracts its return type.",
                                    "The tuple [number, number] can be expanded into add.",
                                    "The result is number."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `30`,
                            explanations: [
                                "add receives 10 and 20 and returns their sum."
                            ]
                        },
                        explanations: [
                            "These utilities demonstrate how generic type transformations can keep derived types synchronized with their source declarations."
                        ]
                    }
                ],
                commonCases: [
                    "API DTOs.",
                    "State updates.",
                    "Configuration types.",
                    "Function wrappers.",
                    "Library declarations."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Expecting Partial<T> to make runtime properties optional.",
                        codeExamples: [
                            {
                                description: "Incorrect assumption",
                                code: `interface User {
    name: string;
}

const user: Partial<User> = {};

console.log(user.name);`,
                                explanations: [
                                    "Partial changes compile-time assignment requirements.",
                                    "It does not create a property at runtime.",
                                    "The runtime value is undefined because the property was never assigned."
                                ]
                            },
                            {
                                description: "Correct runtime handling",
                                code: `interface User {
    name: string;
}

const user: Partial<User> = {};

if (user.name !== undefined) {
    console.log(user.name);
} else {
    console.log("Name was not provided");
}`,
                                explanations: [
                                    "The code checks the runtime value.",
                                    "The type and runtime behavior are handled separately."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: treat utility types as static contracts and perform explicit runtime checks when optional properties can actually be absent."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "TypeScript Handbook: Utility Types - https://www.typescriptlang.org/docs/handbook/utility-types.html",
                    "TypeScript Handbook: Creating Types from Types - https://www.typescriptlang.org/docs/handbook/2/types-from-types.html",
                    "TypeScript Handbook: Generics - https://www.typescriptlang.org/docs/handbook/2/generics.html"
                ]
            }
        ]
    },

    {
        title: "12. Generics with Functions, Classes, Interfaces, and APIs: Integrated Workflow",
        definitions: [
            "Core Definition: Integrated generic design combines generic functions, types, constraints, inference, and utility transformations into a coherent type-safe API.",
            "Technical Definition: A generic API uses parameterized abstractions across multiple declarations while maintaining relationships among domain entities, input parameters, output values, keys, and transformations.",
            "Beginner-Friendly Explanation: The real power of generics appears when several generic techniques work together to keep a complete application API strongly typed."
        ],
        lists: [
            {
                title: "Step-by-Step Generic API Design",
                definitions: [
                    "Core Definition: Generic API design is the deliberate process of identifying type relationships and expressing them with type parameters and constraints.",
                    "Technical Definition: Generic design begins with identifying variation points, defining type parameters for meaningful relationships, adding structural constraints when operations require them, and using inference to minimize unnecessary annotations.",
                    "Beginner-Friendly Explanation: First identify what changes type-to-type, then turn that changing part into T, constrain it when necessary, and let TypeScript infer it when possible."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Integrated repository pattern.",
                            code: `interface Entity {
    id: string;
}

interface Repository<T extends Entity> {
    findById(id: string): T | undefined;
    save(entity: T): void;
}

class InMemoryRepository<T extends Entity>
    implements Repository<T> {

    private items = new Map<string, T>();

    findById(id: string): T | undefined {
        return this.items.get(id);
    }

    save(entity: T): void {
        this.items.set(entity.id, entity);
    }
}`,
                            explanations: [
                                "Entity establishes the required id structure.",
                                "Repository<T> requires T to extend Entity.",
                                "findById returns T or undefined.",
                                "save accepts only T.",
                                "The implementation stores T values in a Map."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Complete executable generic repository example.",
                        codeExamples: [
                            {
                                description: "Complete TypeScript program.",
                                code: `interface Entity {
    id: string;
}

interface User extends Entity {
    name: string;
}

class InMemoryRepository<T extends Entity> {
    private items = new Map<string, T>();

    save(entity: T): void {
        this.items.set(entity.id, entity);
    }

    findById(id: string): T | undefined {
        return this.items.get(id);
    }
}

const repository = new InMemoryRepository<User>();

repository.save({
    id: "u1",
    name: "Alice"
});

const user = repository.findById("u1");

if (user) {
    console.log(user.id);
    console.log(user.name);
}`,
                                explanations: [
                                    "Entity defines the minimum required structure.",
                                    "User extends Entity and adds a name field.",
                                    "InMemoryRepository<T extends Entity> accepts only entity types with id.",
                                    "repository is specialized as InMemoryRepository<User>.",
                                    "save therefore accepts User objects.",
                                    "findById returns User | undefined.",
                                    "The if statement narrows away undefined before accessing the user fields."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `u1
Alice`,
                            explanations: [
                                "The repository stores the User under key u1.",
                                "findById returns the stored User.",
                                "The program prints the id and name."
                            ]
                        },
                        explanations: [
                            "Setup: create a TypeScript project or compile the file directly with tsc.",
                            "Use an appropriate ECMAScript target and library configuration for Map support.",
                            "Compile the TypeScript source to JavaScript.",
                            "Run the resulting JavaScript.",
                            "The generic types disappear from runtime output, but they protect the source program during compilation."
                        ]
                    },
                    {
                        description: "Integrated key/value transformation.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `function mapRecord<
    T extends Record<string, unknown>,
    U
>(
    input: T,
    transform: <K extends keyof T>(key: K, value: T[K]) => U
): Record<keyof T, U> {
    const result = {} as Record<keyof T, U>;

    for (const key of Object.keys(input) as Array<keyof T>) {
        result[key] = transform(key, input[key]);
    }

    return result;
}

const product = {
    name: "Keyboard",
    price: 50
};

const result = mapRecord(
    product,
    (key, value) => \`\${String(key)}=\${String(value)}\`
);

console.log(result.name);
console.log(result.price);`,
                                explanations: [
                                    "T represents the original object.",
                                    "T is constrained to a string-keyed record.",
                                    "U represents the transformed value type.",
                                    "K is restricted to keys of T.",
                                    "T[K] represents the value associated with K.",
                                    "The resulting object maps each property to U.",
                                    "The callback receives a key together with its corresponding value."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `name=Keyboard
price=50`,
                            explanations: [
                                "The name property becomes name=Keyboard.",
                                "The price property becomes price=50."
                            ]
                        },
                        explanations: [
                            "This example combines generic constraints, keyof, indexed access, nested generics, and a mapped-style result pattern.",
                            "In production code, simpler abstractions are generally preferable when they provide the same safety with less type-system complexity."
                        ]
                    }
                ],
                commonCases: [
                    "Repository and data-access layers.",
                    "API clients.",
                    "State management libraries.",
                    "Serialization frameworks.",
                    "Reusable SDKs.",
                    "Generic collections and algorithms."
                ]
            },

            {
                title: "Program Execution Flow",
                definitions: [
                    "Core Definition: Generic execution flow describes the separation between compile-time type analysis and runtime JavaScript execution.",
                    "Technical Definition: TypeScript checks generic declarations, infers type arguments, validates constraints, and resolves type-level expressions during compilation; emitted JavaScript does not retain ordinary generic type parameters as runtime constructs.",
                    "Beginner-Friendly Explanation: TypeScript uses generics to check your code before running it, but the browser or Node.js ultimately runs JavaScript."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Compile-time generic relationship with runtime output.",
                            code: `function identity<T>(value: T): T {
    return value;
}

const result = identity("Hello");

console.log(result);`,
                            explanations: [
                                "The compiler infers T as string.",
                                "The static type relationship is checked before execution.",
                                "The emitted JavaScript contains ordinary function behavior.",
                                "The runtime prints Hello."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Static checking versus runtime behavior.",
                        codeExamples: [
                            {
                                description: "Complete executable example.",
                                code: `function first<T>(items: T[]): T | undefined {
    return items[0];
}

const numbers = [10, 20, 30];
const firstNumber = first(numbers);

console.log(firstNumber);`,
                                explanations: [
                                    "T is inferred as number.",
                                    "The parameter type is number[].",
                                    "The return type is number | undefined because the array may be empty.",
                                    "The runtime value of the first element is 10."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `10`,
                            explanations: [
                                "The array is non-empty at runtime, so items[0] produces 10."
                            ]
                        },
                        explanations: [
                            "The generic system protects the relationship between the array element type and the returned element type, while undefined reflects the possible runtime absence of an element."
                        ]
                    }
                ],
                commonCases: [
                    "Compile-time API validation.",
                    "Runtime-versus-static debugging.",
                    "Typed libraries consumed by JavaScript runtimes."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Expecting generics to validate unknown runtime JSON.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `interface User {
    id: number;
    name: string;
}

function parseUser<T>(json: string): T {
    return JSON.parse(json);
}

const user = parseUser<User>('{"id":1,"name":"Alice"}');

console.log(user.name);`,
                                explanations: [
                                    "The type argument User tells TypeScript what the caller expects.",
                                    "It does not verify that the JSON actually matches User at runtime.",
                                    "JSON.parse can return malformed or unexpected data."
                                ]
                            },
                            {
                                description: "Correct runtime validation pattern",
                                code: `interface User {
    id: number;
    name: string;
}

function isUser(value: unknown): value is User {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const candidate = value as Record<string, unknown>;

    return typeof candidate.id === "number"
        && typeof candidate.name === "string";
}

function parseUser(json: string): User {
    const value: unknown = JSON.parse(json);

    if (!isUser(value)) {
        throw new Error("Invalid user data");
    }

    return value;
}

const user = parseUser('{"id":1,"name":"Alice"}');

console.log(user.name);`,
                                explanations: [
                                    "JSON.parse initially produces unknown data.",
                                    "isUser performs real runtime checks.",
                                    "The type predicate narrows the validated value to User.",
                                    "The function throws if the runtime object does not satisfy the expected structure."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: whenever data crosses a runtime boundary such as JSON, HTTP, local storage, or user input, use runtime validation rather than relying on generic type arguments alone."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "TypeScript Handbook: Generics - https://www.typescriptlang.org/docs/handbook/2/generics.html",
                    "TypeScript Handbook: Narrowing - https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
                    "TypeScript Handbook: Type Compatibility - https://www.typescriptlang.org/docs/handbook/type-compatibility.html",
                    "TypeScript Handbook: Utility Types - https://www.typescriptlang.org/docs/handbook/utility-types.html",
                    "TypeScript Handbook: Creating Types from Types - https://www.typescriptlang.org/docs/handbook/2/types-from-types.html"
                ]
            }
        ]
    },

    {
        title: "13. Common Generic Errors and Master Debugging Checklist",
        definitions: [
            "Core Definition: Generic debugging is the systematic analysis of type-parameter declarations, inferred arguments, constraints, indexed access relationships, and assignability.",
            "Technical Definition: Generic errors arise when a type parameter is undeclared, unconstrained, incorrectly instantiated, improperly inferred, incompatible with another generic specialization, or used in a type expression that does not satisfy the compiler's structural rules.",
            "Beginner-Friendly Explanation: Most generic errors become easier to solve when you determine exactly what T became, what T is allowed to be, and what relationship the code expects."
        ],
        lists: [
            {
                title: "Generic Debugging Procedure",
                definitions: [
                    "Core Definition: Generic debugging is a repeatable process for determining the actual and expected types involved in a generic expression.",
                    "Technical Definition: Effective diagnosis examines declarations, inferred type arguments, constraints, contextual types, indexed relationships, assignability, and runtime boundaries in sequence.",
                    "Beginner-Friendly Explanation: Find T, find what T actually became, check its rules, and compare that with what the code is trying to do."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Debugging with deliberate type aliases.",
                            code: `function getProperty<T, K extends keyof T>(
    object: T,
    key: K
): T[K] {
    return object[key];
}

const user = {
    name: "Alice",
    age: 30
};

const value = getProperty(user, "name");

type ValueType = typeof value;`,
                            explanations: [
                                "typeof value captures the inferred static type of the expression.",
                                "The IDE can display ValueType as string.",
                                "This technique helps inspect inference without changing runtime behavior."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Debugging an incorrect generic API.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `function getProperty<T>(
    object: T,
    key: string
) {
    return object[key];
}`,
                                explanations: [
                                    "The key has been typed as arbitrary string.",
                                    "The relationship between key and T is missing.",
                                    "The compiler cannot safely establish that the key exists."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `function getProperty<T, K extends keyof T>(
    object: T,
    key: K
): T[K] {
    return object[key];
}

const user = {
    name: "Alice",
    age: 30
};

const name = getProperty(user, "name");

console.log(name);`,
                                explanations: [
                                    "T captures the object type.",
                                    "K is constrained to valid keys.",
                                    "T[K] captures the selected property type.",
                                    "The call is therefore strongly typed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Alice`,
                            explanations: [
                                "The selected property is name, whose runtime value is Alice."
                            ]
                        },
                        explanations: [
                            "The correction is not merely syntactic. It restores the missing type relationship between the object, key, and returned value."
                        ]
                    }
                ],
                commonCases: [
                    "Generic compiler diagnostics.",
                    "Unexpected inferred types.",
                    "Invalid property access.",
                    "Generic class incompatibility.",
                    "API type mismatch."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using any instead of fixing an unconstrained generic.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `function getName<T>(value: T): string {
    return (value as any).name;
}`,
                                explanations: [
                                    "any disables the useful static guarantee.",
                                    "The compiler no longer verifies that name exists.",
                                    "The code can therefore fail at runtime."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `function getName<T extends { name: string }>(value: T): string {
    return value.name;
}`,
                                explanations: [
                                    "The constraint guarantees name exists.",
                                    "The implementation remains generic while preserving type safety."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: before reaching for any, identify the actual invariant that the generic implementation needs and encode that invariant as a constraint."
                        ]
                    },
                    {
                        description: "Ignoring possibly undefined generic results.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `function first<T>(items: T[]): T {
    return items[0];
}`,
                                explanations: [
                                    "An empty array has no first element.",
                                    "Depending on compiler options and the indexing context, the implementation may violate the intended runtime guarantee."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `function first<T>(items: T[]): T | undefined {
    return items[0];
}

const result = first<number>([]);

console.log(result);`,
                                explanations: [
                                    "The return type explicitly includes undefined.",
                                    "The type now represents the empty-array case."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: account for runtime edge cases even when the generic relationship itself is correct."
                        ]
                    },
                    {
                        description: "Confusing type assertions with generic constraints.",
                        codeExamples: [
                            {
                                description: "Unsafe",
                                code: `function getId<T>(value: T): string {\n    return (value as { id: string }).id;\n}`,
                                explanations: [
                                    "The assertion tells the compiler to trust the programmer.",
                                    "It does not prove that value really has an id property at runtime."
                                ]
                            },
                            {
                                description: "Safer",
                                code: `function getId<T extends { id: string }>(value: T): string {\n    return value.id;\n}`,
                                explanations: [
                                    "The generic constraint establishes the requirement in the function's contract.",
                                    "Callers must provide values satisfying the constraint."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: use a constraint when the requirement is part of the API contract; reserve assertions for situations where the programmer has separately established the fact."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "TypeScript Handbook: Generics - https://www.typescriptlang.org/docs/handbook/2/generics.html",
                    "TypeScript Handbook: Type Compatibility - https://www.typescriptlang.org/docs/handbook/type-compatibility.html",
                    "TypeScript Handbook: Narrowing - https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
                    "TypeScript Handbook: Everyday Types - https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
                    "TypeScript Handbook: The TypeScript Handbook - https://www.typescriptlang.org/docs/handbook/intro.html"
                ]
            }
        ]
    }
]/*[
    {
        title: 'What is Generics?',
        definitions: [
            `TypeScript Generics act as type variables or placeholders that let you write reusable, flexible code across different data types while preserving exact type safety. `,
            `Instead of discarding type tracking by using any, generics lock down types dynamically based on your inputs.`
        ]
    }, {
        title: 'Generic Functions', definitions: [
            `A function that accepts type parameters inside angle brackets (<T>) before its arguments.`,
            `It binds the input type directly to the output type.`
        ],
        example: {
            codeExample: {code: `function identity<T>(arg: T): T {
    return arg;
}

console.log(identity<number>(100)); 
console.log(identity("Hello"));      // TypeScript infers <string> automatically`},
            outputExample: {outputCode: `100\nHello`},
            explanation: `The placeholder <T> captures the type passed by the user (or inferred by TypeScript). When you pass 100, T becomes number, ensuring that the function parameter and the return value are strictly locked to number.`
        }
    }, {
        title: 'Generic Interfaces', definition: 'An interface that takes one or more type variables, allowing the object structures it defines to adapt to different internal payload structures.',
        example: {
            codeExample: {code: `interface ApiResponse<T> {
    status: number;
    data: T;
}

const userResponse: ApiResponse<{ name: string }> = {
    status: 200,
    data: { name: "Alice" }
};`},
            explanation: `The interface ApiResponse<T> sets a standard shape for API communications, but leaves the layout of the data property customizable. Passing { name: string } safely binds the data block to exactly that structure.`
        }
    }, {
        title: 'Generic Classes', definition: 'A class structure that uses type parameters for instance properties, constructor arguments, and method signatures.',
        example: {
            codeExample: {code: `class Box<T> {
    private content: T;
  
    constructor(value: T) {
        this.content = value;
    }
  
    getContent(): T {
        return this.content;
    }
}

const stringBox = new Box<string>("Secret Message");
console.log(stringBox.getContent());`},
            outputExample: {outputCode: `Secret Message`},
            explanation: `The Box class can safely store any content type. By instantiating it with <string>, the constructor argument and the getContent() return method are permanently locked to strings for that specific instance.`
        }
    }, {
        title: 'Generic Constraints (extends)', definition: 'A technique to limit the types that a generic parameter can accept by forcing it to fulfill a specific baseline structure using the extends keyword.',
        example: {
            codeExample: {code: `interface HasLength {\n    length: number;\n}\n
function logLength<T extends HasLength>(item: T): void {\n    console.log(item.length);\n}

logLength("Hello");     // Works (strings have .length)
logLength([1, 2, 3]);   // Works (arrays have .length)
// logLength(42);       // Error: number does not have .length`},
            outputExample: {outputCode: `5\n3`},
            explanation: `Without extends HasLength, the compiler will throw an error inside the function because it cannot guarantee that an arbitrary type T possesses a .length property. The constraint ensures safety.`
        }
    }, {
        title: 'Using Multiple Type Parameters', definition: 'Passing multiple, comma-separated type arguments into a single generic structure to relate different input and output types together.',
        example: {
            codeExample: {code: `function mergePairs<K, V>(key: K, value: V): [K, V] {
    return [key, value];
}

const pair = mergePairs<string, number>("Age", 30);\nconsole.log(pair);`},
            outputExample: {outputCode: `['Age', 30]`},
            explanations: [
                `Here, K and V stand for separate distinct types.`,
                `The function processes them individually and constructs a strictly-typed tuple [string, number] as the return type.`
            ]
        }
    }, {
        title: 'Default Generic Values', definition: 'Setting a fallback type for a generic parameter using the = assignment syntax, making the type argument optional.',
        example: {
            codeExample: {code: `interface Action<T = string> {
    type: T;
    payload?: any;
}

const defaultAction: Action = { type: "LOGOUT" }; // T defaults to string
const customAction: Action<number> = { type: 404 };`},
            explanations: [
                `If you do not explicitly provide a type when declaring defaultAction, TypeScript automatically assigns string to T.`,
                `It prevents your code from breaking when configuration parameters are omitted.`
            ]
        }
    }, 
]
*/