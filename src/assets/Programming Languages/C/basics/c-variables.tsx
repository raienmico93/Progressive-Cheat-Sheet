import { type Components } from "../../../../components/Documentation"

export const CVariables: Components[] = [
    {
        title: 'What is Variables?',
        definitions: [
            `A variable is a named storage location in memory that holds a value. `,
            `Every variable must be declared with a specific data type before use, determining its size and layout in memory.`,
        ]
    }, {
        title: 'Variable Declaration',
        definitions: [
            `Declaration informs the compiler about the variable's name and data type.`,
            `It tells the compiler to reserve memory space of a specific size based on the type (e.g., 4 bytes for an int).`
        ],
        example: {
            syntax: {codeSyntax: `data_type variable_name;`},
            codeExample: {code: `int age;`},
            explanations: [
                `This statement declares a variable named age of type int.`,
                `At this stage, the variable exists in memory but contains an unpredictable "garbage value" because it hasn't been assigned a specific value yet.`
            ]
        }
    }, {
        title: 'Variable Initialization',
        definitions: [
            `Initialization is the process of assigning an initial value to a variable.`,
            `This is typically done using the assignment operator (=).`
        ],
        example: {
            syntax: {codeSyntax: `variable_name = value;`},
            codeExample: {code: `code: age = 25;`},
            explanations: [
                `The value 25 is stored in the memory location reserved for age. `,
                `It is best practice to initialize variables immediately to avoid bugs caused by using indeterminate garbage values.`
            ]
        }
    }, {
        title: 'Declaration with Initialization',
        definition: `This combines both steps into a single statement, creating the variable and giving it a value at the same time.`,
        example: {
            syntax: {codeSyntax: `data_type variable_name = value;`},
            codeExample: {code: `float salary = 5000.50;`},
            explanation: `The compiler reserves space for a floating-point number and immediately stores 5000.50 in that space.`
        }
    }, {
        title: 'Multiple Variable Handling',
        definition: `You can declare or initialize multiple variables of the same type in a single line by separating them with commas.`,
        example: {
            codeExamples: [{description: 'Declaration Only', code: `int x, y, z;`}, {description: 'Combined', code: `int a = 1, b = 2, c = 3;`}],
            explanations: [
                `This creates three separate integer variables.`,
                `Note that you cannot declare different types (like an int and a char) in the same comma-separated statement.`
            ]
        }
    }
]

export const CIdentifiers: Components[] = [
    {
        title: 'What is Identifiers?',
        definition: `An identifier in C is a user-defined name used to uniquely identify program elements such as variables, functions, structures, and arrays during program execution.`,
    }, {
        title: 'Rules of Naming Identifiers',
        lists: [
            {
                title: 'Character Set',
                definition: 'Must only contain letters (a-z, A-Z), digits (0-9), and underscores (_).',
                example: {
                    codeExample: {code: `int user_age1;`, explanation: 'This is valid because it uses only letters, an underscore, and a number.'},
                }
            }, {
                title: 'First Character',
                definition: 'Must start with a letter or an underscore. It cannot start with a digit.',
                example: {
                    codeExample: {code: `int 1count;     // Invalid`, explanation: 'Starting with 1 causes a compiler error. Use count1 or _count instead.'},                }
            }, {
                title: 'No Keywords',
                definition: 'Reserved words (like int, return, float) cannot be used as names.',
                example: {
                    codeExample: {code: `float double;     // Invalid`, explanation: 'double is a reserved keyword for a data type and cannot be a variable name.'},
                }
            }, {
                title: 'Case Sensitivity',
                definition: 'Uppercase and lowercase letters are treated as distinct identifiers.',
                example: {
                    codeExample: {code: `int age;\nint Age;`, explanation: 'These are two different variables in the same scope.'},
                }
            }, {
                title: 'No Whitespace',
                definition: 'Blanks or spaces are strictly prohibited within a name.',
                example: {
                    codeExample: {code: `int total amount;     // Invalid`, explanation: 'Use total_amount or totalAmount to keep the name contiguous.'},
                }
            }, {
                title: 'Special Symbols',
                definition: 'No special characters (like !, @, #, $, %) except for the underscore are allowed.',
                example: {
                    codeExample: {code: `int my$var;     // Invalid`, explanation: 'The $ symbol is not part of the allowed C character set for identifiers.'},
                }
            }, {
                title: 'Length Limit',
                definition: 'Most compilers only recognize the first 31 characters as significant for uniqueness.',
                example: {
                    codeExample: {code: `int veryLongVariableNameThatExceedsLimit;`, explanation: 'If two variables share the same first 31 characters, the compiler may see them as the same.'},
                }
            }, 
        ]
    }, {
        title: 'Naming Conventions',
        lists: [
            {
                title: 'Snake Case',
                definition: 'Words are written in lowercase and separated by underscores.',
                example: {
                    codeExample: {
                        code: `int user_age = 25;`,
                        explanation: 'This is the most common style in standard C libraries and Linux kernel development for local variables.'
                    },
                    
                }
            }, {
                title: 'Camel Case',
                definition: 'The first word is lowercase, and each subsequent word starts with a capital letter.',
                example: {
                    codeExample: {
                        code: `float itemPrice = 19.99;`,
                        explanation: 'Popular for local variables in application-level code, similar to Java or C# styles.'
                    },
                }
            }, {
                title: 'Screaming Snake Case',
                definition: 'All letters are uppercase with underscores between words.',
                example: {
                    codeExample: {
                        code: `#define MAX_BUFFER_SIZE 1024`,
                        explanation: 'Reserved for Constants and Macros. The all-caps style warns developers that the value is immutable.'
                    },
                }
            }, {
                title: 'Pascal Case',
                definition: 'Every word, including the first, starts with a capital letter.',
                example: {
                    codeExample: {
                        code: `struct UserProfile { ... };`,
                        explanation: 'Often used for custom types like struct, union, or typedef to distinguish them from standard variables.'
                    },
                }
            }, {
                title: 'Global Prefix',
                definition: 'Global variables are prefixed with g_ to indicate they have global scope.',
                example: {
                    codeExample: {
                        code: `int g_is_running = 1;`,
                        explanation: 'Helps prevent accidental modification of global data from within local functions by making the scope obvious.'
                    },
                }
            }, {
                title: 'Hungarian Notation',
                definition: 'Prefixing the name with a short code indicating its data type.',
                example: {
                    codeExample: {
                        code: `char *szName = "C";`,
                        explanation: 'sz stands for "string, zero-terminated." This is less common today but still seen in legacy Win32 API code.'
                    },
                }
            }, 
        ]
    }
]
