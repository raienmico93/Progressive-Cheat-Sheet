import { type Components } from "../../../../components/Documentation"

export const CPPStrings: Components[] = [
    {
        title: 'What is Strings?',
        definitions: [
            `A C++ string is a sequence of characters.`,
            `It can be handled using the modern std::string class (recommended for safety and ease) or as a legacy C-style null-terminated character array char[].`
        ]
    }, {
        title: 'Modern C++ Strings (std::string)',
        definition: `It Requires the <string> header. The std::string class automatically handles memory management and sizing.`,
        lists: [
            {
                title: 'Default Initialization',
                definition: 'Creates an empty string with a length of zero.',
                example: {
                    codeExample: {code: `std::string s1;`},
                    explanation: 'Allocates a string object with no characters ("").'
                }
            },{
                title: 'String Literal Initialization',
                definition: 'Initializes a string copy from a null-terminated C-string.',
                example: {
                    codeExample: {code: `std::string s2 = "Hello";`},
                    explanation: 'Copies characters from the literal into managed memory.'
                }
            },{
                title: 'Copy Initialization',
                definition: 'Creates a new string as an exact duplicate of an existing string.',
                example: {
                    codeExample: {code: `std::string s3(s2);`},
                    explanation: 'Allocates new memory and copies contents from s2.'
                }
            },{
                title: 'Move Initialization',
                definition: 'Transfers ownership of data from an existing temporary string without copying.',
                example: {
                    codeExample: {code: `std::string s4(std::move(s3));`},
                    explanation: 'Efficiently steals s3\'s resources, leaving s3 empty.'
                }
            },{
                title: 'Substring Initialization',
                definition: 'Initializes a string from a specific position and span of another string.',
                example: {
                    codeExample: {code: `std::string s5(s2, 1, 3);`},
                    explanation: 'Takes s2, starts at index 1, copies 3 characters ("ell").'
                }
            },{
                title: 'Buffer Character Initialization',
                definition: 'Initializes a string using the first n characters of a C-string array.',
                example: {
                    codeExample: {code: `std::string s6("Hello World", 5);`},
                    explanation: 'Reads exactly 5 characters from the array ("Hello").'
                }
            },{
                title: 'Fill Initialization',
                definition: 'Fills the string with a specific character repeated a set number of times.',
                example: {
                    codeExample: {code: `std::string s7(5, 'A');`},
                    explanation: `Creates a string containing five 'A' characters ("AAAAA").`
                }
            },{
                title: 'Iterator Range Initialization',
                definition: 'Initializes a string using a range defined by two input iterators.',
                example: {
                    codeExample: {code: `std::string s8(s2.begin(), s2.begin() + 3);`},
                    explanation: 'Copies characters from the start up to index 3 ("Hel").'
                }
            },{
                title: 'Initializer List',
                definition: 'Initializes a string using a standard brace-enclosed list of characters.',
                example: {
                    codeExample: {code: `std::string s9({'H', 'i'});`},
                    explanation: 'Constructs the string directly from the listed characters ("Hi").'
                }
            },{
                title: 'String View Initialization',
                definition: 'Constructs a heavy std::string from a lightweight, non-owning std::string_view.',
                example: {
                    codeExample: {code: `std::string_view view = "View";\\nstd::string s10(view);`},
                    explanation: 'Explicitly copies character data from the view into a new string.'
                }
            },{
                title: 'Literal Suffix Initialization (C++14)',
                definition: 'Creates a string directly using the s suffix operator.',
                example: {
                    codeExample: {code: `using namespace std::string_literals;\\nauto s11 = "Hello"s; `},
                    explanation: 'Automatically deduces the type as std::string, not const char*.'
                }
            },{
                title: 'Numeric Conversion Initialization (C++11)',
                definition: 'Converts a numeric data type value into a formatted string.',
                example: {
                    codeExample: {code: `std::string s12 = std::to_string(42); `},
                    explanation: 'Converts the integer 42 into its string representation ("42").'
                }
            },
        ]
    }, {
        title: 'C-Style Strings',
        definitions: [
            `A C-style string is a null-terminated array of characters.`,
            `It always ends with the special character \0 (null terminator), which tells the program where the string stops in memory.`
        ],
        lists: [
            {
                title: 'Uninitialized Character Array',
                definition: 'Allocates a fixed block of memory for characters. It contains random garbage data until you fill it.',
                example: {
                    codeExample: {code: `char str[6];`},
                    explanation: 'This allocates space for 6 characters in memory. You must leave room for the null terminator, so this array can only hold a 5-letter word.'
                }
            },{
                title: 'Initialization with String Literal (Automatic Sizing)',
                definition: 'Creates a string from a text block. The compiler calculates the exact size and automatically appends the \\0 at the end.',
                example: {
                    codeExample: {code: `char str[] = "Hello";`},
                    explanation: 'The word "Hello" has 5 letters. The compiler allocates 6 bytes of memory because it automatically adds \\0 at the end.'
                }
            },{
                title: 'Initialization with Explicit Size',
                definition: 'Creates a string with a fixed size and fills it with text.',
                example: {
                    codeExample: {code: `char str[10] = "Hello";`},
                    explanation: 'The array takes up 10 bytes of memory. The first 5 bytes hold "Hello", the 6th byte holds \0, and the remaining 4 bytes are automatically filled with zeros.'
                }
            },{
                title: 'Character-by-Character Initialization (List Initialization)',
                definition: 'Defines the string by listing each character individually inside curly braces.',
                example: {
                    codeExample: {code: `char str[] = {'H', 'e', 'l', 'l', 'o', '\\0'};`},
                    explanation: 'You manually build the array. You must explicitly include the \\0 character at the end, or else functions like std::cout will keep reading past your data, causing memory errors.'
                }
            },{
                title: 'Pointer to a String Literal (Read-Only)',
                definition: 'Creates a pointer that points directly to a text block stored in the read-only section of the program memory.',
                example: {
                    codeExample: {code: `const char* str = "Hello";`},
                    explanation: 'This does not allocate an array. Instead, str holds the memory address of the letter \'H\'. It must be marked const because modifying a string literal directly causes undefined behavior and crashes.'
                }
            },
        ]
    }
]