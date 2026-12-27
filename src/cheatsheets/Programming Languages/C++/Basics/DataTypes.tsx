import { type Components } from "../../../../components/Documentation"

export const CPPDataTypes: Components[] = [
    {
        title: 'What are Data Types?',
        definition: 'C++ data types define what kind of data a variable can store. They are mainly divided into:',
        definitions: [
            `Fundamental (built-in) types`,
            `Derived types`,
            `User-defined types`,
            `Type modifiers`
        ]
    }, {
        title: 'Primitive Types',
        lists: [
            {
                title: 'int (Integer)',
                definitions: [`Stores whole numbers (no decimals).`, `Used for counting, indexing, loops, etc. Typically 4 bytes.`],
                example: {codeExample: {code: `int age = 25;`}},
            }, {
                title: 'float',
                definitions: [`Stores decimal numbers (single precision).`,`Used when you need decimals but not high precision.`],
                example: {codeExample: {code: `float pi = 3.14f;`}},
            }, {
                title: 'double',
                definitions: [`Stores decimal numbers (double precision).`,`More precise than float. Default for decimal values.`],
                example: {codeExample: {code: `double price = 99.99;`}},
            }, {
                title: 'char',
                definitions: [`Stores a single character.Uses single quotes. `,`Stores ASCII values internally.`],
                example: {codeExample: {code: `char grade = 'A';`}},
            }, {
                title: 'bool',
                definitions: [`Stores true or false values.`,`Used in conditions and decision-making.`],
                example: {codeExample: {code: `bool isLoggedIn = true;`}},
            }, {
                title: 'void',
                definitions: [`Represents "no value".`,`Used in functions that do not return anything.`],
                example: {codeExample: {code: `void showMessage() {\n    // no return value\n}`}},
            }, {
                title: 'wchar_t',
                definitions: [`Wide character type for Unicode.`,`Used for international characters.`],
                example: {codeExample: {code: `wchar_t symbol = L'Ω';`}},
            },
        ]
    }, {
        title: 'Derived Data Types',
        lists: [
            {
                title: 'Array',
                definitions: [`Collection of same data type elements. `,`Stores multiple values in contiguous memory.`],
                example: {codeExample: {code: `int arr[3] = {1, 2, 3};`}},
            }, {
                title: 'Pointer',
                definitions: [`Stores memory address of another variable.`,`Used for dynamic memory and efficient data handling.`],
                example: {codeExample: {code: `int x = 10;\nint* ptr = &x;`}},
            },{
                title: 'Reference',
                definitions: [`Alias for another variable. `,`Both ref and x refer to the same memory.`],
                example: {codeExample: {code: `int x = 10;\nint& ref = x;`}},
            }, {
                title: 'Function',
                definitions: [`A block of reusable code.`,`Function type depends on return type and parameters.`],
                example: {codeExample: {code: `int add(int a, int b) {\n    return a + b;\n}`}},
            },
        ]
    }, {
        title: 'User-Defined Data Types', definition: 'Created by the programmer.',
        lists: [
            {
                title: 'struct',
                definitions: [`Groups different data types together.`,`Used to store related data in one unit.`],
                example: {codeExample: {code: `struct Student {
    int id;
    string name;
};`}},
            }, {
                title: 'class',
                definitions: [`Blueprint for objects (OOP concept).`,`Supports encapsulation, inheritance, polymorphism.`],
                example: {codeExample: {code: `class Car {
    public:
        string brand;
        int year;
};`}},
            },{
                title: 'enum',
                definitions: [`Named set of integer constants.`,`Improves code readability.`],
                example: {codeExample: {code: `enum Day { Mon, Tue, Wed };`}},
            }, {
                title: 'union',
                definitions: [`All members share same memory.`,`Only one value is stored at a time.`],
                example: {codeExample: {code: `union Data {
    int i;
    float f;
};`}},
            },{
                title: 'typedef / using',
                definitions: [`Creates alias for data type.`,`Makes code cleaner and easier to read.`],
                example: {codeExample: {code: `typedef unsigned int uint;\nusing ll = long long;`}},
            },
        ]
    }, {
        title: 'Type Modifiers', definition: 'Modify size/range of basic types.',
        lists: [
            {
                title: 'signed', definition: 'Can store both positive and negative numbers.',
                example: {codeExample: {code: `signed int a = -10;`}},
            }, {
                title: 'unsigned', definition: 'Only stores non-negative values (0 and positive).',
                example: {codeExample: {code: `unsigned int b = 10;`}},
            },{
                title: 'short', definition: 'Smaller range than int.',
                example: {codeExample: {code: `short int x = 100;`}},
            }, {
                title: 'long', definition: 'Larger range than int.',
                example: {codeExample: {code: `long int y = 100000L;`}},
            }, {
                title: 'long long', definition: 'Used for very large integers.',
                example: {codeExample: {code: `long long z = 10000000000LL;`}},
            },
        ]
    }
]
