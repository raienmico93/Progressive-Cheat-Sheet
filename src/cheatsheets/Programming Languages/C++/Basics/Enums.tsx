import { type Components } from "../../../../components/Documentation"

export const CPPEnums: Components[] = [
    {
        "title": "C++ Enumerations (Enums): Comprehensive Programming Cheat Sheet",
        "definitions": [
            "Core Definition: An enumeration in C++ is a distinct type whose value is restricted to a range of values, which may include several explicitly named constants (enumerators). It provides a way to define a set of named integral constants, improving code readability and type safety.",
            "Technical Definition: According to the ISO C++ Standard, an enumeration is a distinct type with an underlying type. An enumeration is defined by an enum-specifier, which appears in the decl-specifier-seq of a declaration. There are two kinds of enumerations: unscoped enumerations (declared with the enum keyword) and scoped enumerations (declared with enum class or enum struct, introduced in C++11). An enumeration comprises a set of named constants called enumerators. Each enumerator becomes a named constant of the enumeration's type. The values of the enumeration are values of the underlying type. The underlying type is implementation-defined for unscoped enumerations without a fixed underlying type, and can be explicitly specified for both scoped and unscoped enumerations.",
            "Beginner-Friendly Explanation: An enum is a way to give names to a set of related integer values. Instead of remembering that 0 means 'red', 1 means 'green', and 2 means 'blue', you can write `Color::Red`, `Color::Green`, and `Color::Blue`. This makes your code much easier to read and less error-prone. Think of an enum as a list of named options, like a menu where each item has a name and a hidden number behind it."
        ]
    },
    {
        "title": "Unscoped Enumerations",
        "definitions": [
            "Core Definition: An unscoped enumeration is an enumeration declared with the `enum` keyword, where enumerators are placed in the enclosing scope and implicitly convert to integers.",
            "Technical Definition: An unscoped enumeration is defined by an enum-specifier with the form: `enum attr(optional) identifier(optional) : type(optional) { enumerator-list }`. The identifier is optional (unnamed enum). The underlying type is implementation-defined unless explicitly specified with `: type`. Enumerators are introduced into the enclosing scope. The values of the enumerators are values of the enumeration type, and implicitly convert to the underlying type (and then to other integral types via integral promotion).",
            "Beginner-Friendly Explanation: An unscoped enum is the classic C-style enum. Its values are just names for numbers that live in the same scope as the enum itself. For example, if you define `enum Color { Red, Green, Blue };`, you can use `Red`, `Green`, and `Blue` directly without any prefix. They also automatically convert to integers, which can be convenient but sometimes dangerous."
        ],
        "lists": [
            {
                "title": "Unscoped Enum Declaration",
                "definitions": [
                    "Core Definition: The syntax for defining an unscoped enumeration.",
                    "Technical Definition: The enum-specifier for an unscoped enum is: `enum attr(optional) identifier(optional) : type(optional) { enumerator-list }`. The identifier names the enum type. The optional `: type` specifies the underlying type (C++11). The enumerator-list is a comma-separated list of enumerators, each optionally with an initializer. If the first enumerator has no initializer, its value is 0; subsequent enumerators without initializers have the value of the previous enumerator plus 1.",
                    "Beginner-Friendly Explanation: This is how you write an unscoped enum. You write `enum`, then a name for the enum, then a list of names inside curly braces. You can optionally say what integer type should be used behind the scenes."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "General syntax for an unscoped enum.",
                            "code": "enum Color {\n    Red,\n    Green,\n    Blue\n};",
                            "explanations": [
                                "`enum` is the keyword.",
                                "`Color` is the name of the enumeration.",
                                "`Red`, `Green`, `Blue` are enumerators.",
                                "`Red` = 0, `Green` = 1, `Blue` = 2 by default."
                            ]
                        },
                        {
                            "description": "Unscoped enum with explicit values and underlying type.",
                            "code": "enum Status : char {\n    Ok = 'O',\n    Error = 'E',\n    Unknown = 'U'\n};",
                            "explanations": [
                                "`: char` specifies the underlying type.",
                                "Each enumerator has an explicit value.",
                                "The enum values are characters."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Basic unscoped enum usage.",
                        "codeExamples": [
                            {
                                "description": "Defining and using an unscoped enum.",
                                "code": "#include <iostream>\n\nenum Color {\n    Red,\n    Green,\n    Blue\n};\n\nint main() {\n    Color c = Green;\n    std::cout << \"Green has value: \" << c << '\\n';\n    \n    // Implicit conversion to int\n    int value = Blue;\n    std::cout << \"Blue has value: \" << value << '\\n';\n    \n    return 0;\n}",
                                "explanations": [
                                    "`Color` is an unscoped enum with three enumerators.",
                                    "`Green` is used directly (no `Color::` prefix).",
                                    "`c` implicitly converts to `int` when printed."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "Green has value: 1\nBlue has value: 2",
                            "explanations": [
                                "`Green` has the value 1 (Red=0, Green=1, Blue=2).",
                                "`Blue` has the value 2.",
                                "The enum values are printed as integers."
                            ]
                        },
                        "explanations": [
                            "Unscoped enums are simple and convenient but lack type safety.",
                            "They are still widely used in C++ code, especially for bitmasks."
                        ]
                    },
                    {
                        "description": "Unscoped enum with explicit values.",
                        "codeExamples": [
                            {
                                "description": "Assigning specific values to enumerators.",
                                "code": "#include <iostream>\n\nenum ErrorCode {\n    Success = 0,\n    FileNotFound = 404,\n    AccessDenied = 403,\n    Unknown = -1\n};\n\nint main() {\n    ErrorCode err = FileNotFound;\n    std::cout << \"Error code: \" << err << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "Each enumerator has an explicit value.",
                                    "`FileNotFound` is 404.",
                                    "The enum value is printed as an integer."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "Error code: 404",
                            "explanations": [
                                "`FileNotFound` is assigned the value 404.",
                                "The program prints 404."
                            ]
                        },
                        "explanations": [
                            "Explicit values are useful when the numeric values have meaning (e.g., HTTP status codes).",
                            "They can also be used to create non-contiguous or negative values."
                        ]
                    },
                    {
                        "description": "Anonymous unscoped enum.",
                        "codeExamples": [
                            {
                                "description": "Unnamed enum used for constants.",
                                "code": "#include <iostream>\n\nenum {\n    MaxSize = 100,\n    MinSize = 1\n};\n\nint main() {\n    std::cout << \"Max size: \" << MaxSize << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "The enum has no name.",
                                    "`MaxSize` and `MinSize` are in the enclosing scope.",
                                    "They can be used as constants."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "Max size: 100",
                            "explanations": [
                                "`MaxSize` is 100.",
                                "The program prints 100."
                            ]
                        },
                        "explanations": [
                            "Anonymous enums are often used to define compile-time constants.",
                            "They are similar to `const int` variables but grouped together."
                        ]
                    }
                ],
                "commonCases": [
                    "Defining a set of related constants (e.g., colors, days of the week).",
                    "Creating bitmask flags using powers of 2 and bitwise operators.",
                    "Replacing magic numbers in code with descriptive names.",
                    "Interfacing with C code that uses enums.",
                    "Defining error codes or status indicators."
                ]
            },
            {
                "title": "Unscoped Enum with Fixed Underlying Type",
                "definitions": [
                    "Core Definition: An unscoped enumeration with an explicitly specified underlying type, allowing forward declaration and control over size.",
                    "Technical Definition: Since C++11, an unscoped enum can specify its underlying type using the syntax `enum identifier : type { enumerator-list }`. This allows the enum to be forward-declared, and guarantees the size and signedness of the enum. The underlying type must be an integral type. The enumerator values must be representable by the underlying type.",
                    "Beginner-Friendly Explanation: Normally, the compiler chooses what integer type to use for an enum. But you can tell it exactly what type to use by writing `: type`. This is useful when you need to know the size of the enum or when you want to forward-declare it."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Unscoped enum with fixed underlying type.",
                            "code": "enum Color : unsigned char {\n    Red = 0,\n    Green = 1,\n    Blue = 2\n};\n\n// Forward declaration\nenum Color : unsigned char;",
                            "explanations": [
                                "`: unsigned char` specifies the underlying type.",
                                "The enum can be forward-declared using the same underlying type.",
                                "The size of `Color` is guaranteed to be `sizeof(unsigned char)`."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Forward-declaring an unscoped enum with a fixed underlying type.",
                        "codeExamples": [
                            {
                                "description": "Forward declaration in a header file.",
                                "code": "// in MyEnum.h\nenum class Status : int; // forward declaration\n\nvoid process(Status s);\n\n// in MyEnum.cpp\nenum class Status : int {\n    Ok = 0,\n    Error = 1,\n    Unknown = 2\n};",
                                "explanations": [
                                    "`enum class Status : int;` is a forward declaration.",
                                    "The underlying type `int` must be specified.",
                                    "The full definition can appear in a .cpp file."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "(No output; compile-time example)",
                            "explanations": [
                                "This allows the enum to be used in function declarations without including the full definition.",
                                "It reduces compile-time dependencies."
                            ]
                        },
                        "explanations": [
                            "Fixed underlying types enable forward declaration, which is useful for reducing header dependencies.",
                            "They also provide control over the enum's size and signedness."
                        ]
                    }
                ],
                "commonCases": [
                    "Reducing header dependencies by forward-declaring enums.",
                    "Ensuring binary compatibility in libraries.",
                    "Interfacing with hardware registers or network protocols that require specific integer sizes.",
                    "Optimizing memory usage by choosing a smaller underlying type."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Enumeration declaration - https://en.cppreference.com/w/cpp/language/enum",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [dcl.enum] section",
                    "Microsoft Learn - Enumerations (C++) - https://learn.microsoft.com/en-us/cpp/cpp/enumerations-cpp",
                    "cplusplus.com - Enumerations - https://cplusplus.com/doc/tutorial/other_data_types/#enumerations"
                ]
            }
        ]
    },
    {
        "title": "Scoped Enumerations (enum class)",
        "definitions": [
            "Core Definition: A scoped enumeration is an enumeration declared with `enum class` or `enum struct`, where enumerators are scoped to the enumeration and do not implicitly convert to integers.",
            "Technical Definition: A scoped enumeration is defined by an enum-specifier with the form: `enum class identifier(optional) : type(optional) { enumerator-list }` or `enum struct identifier(optional) : type(optional) { enumerator-list }`. The enumerators are not introduced into the enclosing scope; they must be accessed using the enumeration name and scope resolution operator (e.g., `Color::Red`). Scoped enumerators do not implicitly convert to integers; explicit conversion is required. The default underlying type is `int`. Introduced in C++11.",
            "Beginner-Friendly Explanation: A scoped enum is like an unscoped enum but with two big improvements: (1) its values are inside the enum's own scope, so you write `Color::Red` instead of just `Red`, and (2) they don't automatically convert to integers, which prevents accidental bugs. It's the recommended way to use enums in modern C++."
        ],
        "lists": [
            {
                "title": "Scoped Enum Declaration",
                "definitions": [
                    "Core Definition: The syntax for defining a scoped enumeration.",
                    "Technical Definition: The enum-specifier for a scoped enum is: `enum class identifier(optional) : type(optional) { enumerator-list }` or `enum struct identifier(optional) : type(optional) { enumerator-list }`. The identifier names the enum type. The optional `: type` specifies the underlying type (C++11). The enumerator-list is a comma-separated list of enumerators, each optionally with an initializer. Scoped enumerators are not implicitly convertible to integers.",
                    "Beginner-Friendly Explanation: You write `enum class` instead of just `enum`. The values are accessed with the enum name, like `Color::Red`. They don't turn into integers automatically."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "General syntax for a scoped enum.",
                            "code": "enum class Color {\n    Red,\n    Green,\n    Blue\n};",
                            "explanations": [
                                "`enum class` declares a scoped enum.",
                                "`Color` is the name of the enumeration.",
                                "`Red`, `Green`, `Blue` are enumerators accessed as `Color::Red`, etc."
                            ]
                        },
                        {
                            "description": "Scoped enum with explicit underlying type.",
                            "code": "enum class Status : char {\n    Ok = 'O',\n    Error = 'E',\n    Unknown = 'U'\n};",
                            "explanations": [
                                "`: char` specifies the underlying type.",
                                "Each enumerator has an explicit value.",
                                "Enumerators must be accessed as `Status::Ok`, etc."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Basic scoped enum usage.",
                        "codeExamples": [
                            {
                                "description": "Defining and using a scoped enum.",
                                "code": "#include <iostream>\n\nenum class Color {\n    Red,\n    Green,\n    Blue\n};\n\nint main() {\n    Color c = Color::Green;\n    \n    // std::cout << c; // Error: no implicit conversion to int\n    \n    // Explicit conversion to int\n    int value = static_cast<int>(c);\n    std::cout << \"Green has value: \" << value << '\\n';\n    \n    return 0;\n}",
                                "explanations": [
                                    "`Color` is a scoped enum with three enumerators.",
                                    "`Color::Green` is used to access the enumerator.",
                                    "`static_cast<int>(c)` explicitly converts to `int`.",
                                    "Without the cast, printing would be a compilation error."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "Green has value: 1",
                            "explanations": [
                                "`Color::Green` has the value 1 (Red=0, Green=1, Blue=2).",
                                "The explicit cast allows printing the integer value."
                            ]
                        },
                        "explanations": [
                            "Scoped enums prevent accidental implicit conversions.",
                            "They are the recommended enum type in modern C++."
                        ]
                    },
                    {
                        "description": "Same enumerator names in different scoped enums.",
                        "codeExamples": [
                            {
                                "description": "No name collision between scoped enums.",
                                "code": "#include <iostream>\n\nenum class Color {\n    Red,\n    Green,\n    Blue\n};\n\nenum class TrafficLight {\n    Red,\n    Yellow,\n    Green\n};\n\nint main() {\n    Color c = Color::Red;\n    TrafficLight t = TrafficLight::Red;\n    \n    std::cout << \"Color::Red = \" << static_cast<int>(c) << '\\n';\n    std::cout << \"TrafficLight::Red = \" << static_cast<int>(t) << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "Both enums have an enumerator named `Red`.",
                                    "No conflict because they are scoped.",
                                    "Each is accessed with its own enum name."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "Color::Red = 0\nTrafficLight::Red = 0",
                            "explanations": [
                                "Both `Red` enumerators have the value 0 by default.",
                                "They are distinct types and do not conflict."
                            ]
                        },
                        "explanations": [
                            "Scoped enums avoid name collisions by keeping enumerators in their own scope.",
                            "This makes them safer and more maintainable."
                        ]
                    }
                ],
                "commonCases": [
                    "Defining type-safe enumerations for states, modes, or categories.",
                    "Avoiding name collisions in large codebases.",
                    "Preventing accidental implicit conversions to integers.",
                    "Using in switch statements for exhaustive checking.",
                    "Modern C++ APIs where type safety is important."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Enumeration declaration - https://en.cppreference.com/w/cpp/language/enum",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [dcl.enum] section",
                    "Microsoft Learn - Enumerations (C++) - https://learn.microsoft.com/en-us/cpp/cpp/enumerations-cpp",
                    "C++ Core Guidelines - Enum.3: Prefer class enums over “plain” enums - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Renum-class"
                ]
            }
        ]
    },
    {
        "title": "Enumerator Values and Initialization",
        "definitions": [
            "Core Definition: Enumerators are the named constants that make up an enumeration. They can have explicit values or default values assigned by the compiler.",
            "Technical Definition: Each enumerator in an enumerator-list has a value. If an enumerator has an initializer, its value is the value of the constant expression. If it has no initializer, its value is the value of the previous enumerator plus one. If the first enumerator has no initializer, its value is zero. The value of an enumerator must be representable by the underlying type. Enumerators are constants and cannot be modified at runtime.",
            "Beginner-Friendly Explanation: Each name in an enum has a number behind it. If you don't say what number, the compiler assigns them automatically: the first is 0, the next is 1, and so on. You can also give them specific numbers if you want."
        ],
        "lists": [
            {
                "title": "Default Enumerator Values",
                "definitions": [
                    "Core Definition: The automatic assignment of values to enumerators when no initializer is provided.",
                    "Technical Definition: If the first enumerator has no initializer, its value is zero. Each subsequent enumerator without an initializer has the value of the previous enumerator plus one. This applies to both scoped and unscoped enums.",
                    "Beginner-Friendly Explanation: If you don't specify numbers, the compiler starts at 0 and counts up by 1 for each name."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Default values in an enum.",
                            "code": "enum Weekday {\n    Monday,   // 0\n    Tuesday,  // 1\n    Wednesday,// 2\n    Thursday, // 3\n    Friday,   // 4\n    Saturday, // 5\n    Sunday    // 6\n};",
                            "explanations": [
                                "`Monday` is 0 by default.",
                                "Each subsequent enumerator is incremented by 1.",
                                "`Sunday` is 6."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Default enum values.",
                        "codeExamples": [
                            {
                                "description": "Printing default enum values.",
                                "code": "#include <iostream>\n\nenum Weekday {\n    Monday,\n    Tuesday,\n    Wednesday,\n    Thursday,\n    Friday,\n    Saturday,\n    Sunday\n};\n\nint main() {\n    std::cout << \"Monday: \" << Monday << '\\n';\n    std::cout << \"Wednesday: \" << Wednesday << '\\n';\n    std::cout << \"Sunday: \" << Sunday << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "`Monday` is 0.",
                                    "`Wednesday` is 2.",
                                    "`Sunday` is 6."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "Monday: 0\nWednesday: 2\nSunday: 6",
                            "explanations": [
                                "The values are assigned automatically starting from 0.",
                                "Each subsequent enumerator is incremented by 1."
                            ]
                        },
                        "explanations": [
                            "Default values are convenient when the exact numbers don't matter.",
                            "They provide a simple way to define a sequence of constants."
                        ]
                    }
                ],
                "commonCases": [
                    "Defining sequences where order matters but exact values don't.",
                    "Creating simple lists of options.",
                    "When the numeric values are not externally specified."
                ]
            },
            {
                "title": "Explicit Enumerator Values",
                "definitions": [
                    "Core Definition: Assigning specific integral values to enumerators using initializers.",
                    "Technical Definition: An enumerator can have an initializer: `enumerator = constant-expression`. The value must be a constant expression representable by the underlying type. Subsequent enumerators without initializers continue from the explicit value plus one. Explicit values can be non-contiguous, negative, or based on other constants.",
                    "Beginner-Friendly Explanation: You can give each name a specific number by writing `= number` after it. This is useful when the numbers have meaning, like error codes."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Explicit values in an enum.",
                            "code": "enum ErrorCode {\n    Success = 0,\n    FileNotFound = 404,\n    AccessDenied = 403,\n    Unknown = -1\n};",
                            "explanations": [
                                "Each enumerator has an explicit value.",
                                "Values can be non-contiguous and negative.",
                                "The underlying type must be able to represent all values."
                            ]
                        },
                        {
                            "description": "Bitmask flags using explicit values.",
                            "code": "enum Flags {\n    None = 0,\n    Read = 1 << 0,  // 1\n    Write = 1 << 1, // 2\n    Execute = 1 << 2 // 4\n};",
                            "explanations": [
                                "Each flag is a power of 2.",
                                "They can be combined using bitwise OR.",
                                "This is a common pattern for bitmasks."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Explicit enum values for error codes.",
                        "codeExamples": [
                            {
                                "description": "Error codes with specific values.",
                                "code": "#include <iostream>\n\nenum ErrorCode {\n    Success = 0,\n    FileNotFound = 404,\n    AccessDenied = 403,\n    Unknown = -1\n};\n\nint main() {\n    ErrorCode err = FileNotFound;\n    std::cout << \"Error code: \" << err << '\\n';\n    \n    err = AccessDenied;\n    std::cout << \"Error code: \" << err << '\\n';\n    \n    return 0;\n}",
                                "explanations": [
                                    "Each enumerator has an explicit value.",
                                    "`FileNotFound` is 404, `AccessDenied` is 403.",
                                    "The values are printed as integers."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "Error code: 404\nError code: 403",
                            "explanations": [
                                "The first print shows 404.",
                                "The second print shows 403."
                            ]
                        },
                        "explanations": [
                            "Explicit values are useful when the numbers have external meaning.",
                            "They allow the enum to represent specific codes accurately."
                        ]
                    },
                    {
                        "description": "Bitmask flags with explicit values.",
                        "codeExamples": [
                            {
                                "description": "Using bitwise OR with enum flags.",
                                "code": "#include <iostream>\n\nenum Flags {\n    None = 0,\n    Read = 1 << 0,\n    Write = 1 << 1,\n    Execute = 1 << 2\n};\n\nint main() {\n    int permissions = Read | Write;\n    std::cout << \"Permissions: \" << permissions << '\\n';\n    \n    if (permissions & Read) {\n        std::cout << \"Read access granted\\n\";\n    }\n    return 0;\n}",
                                "explanations": [
                                    "`Read` = 1, `Write` = 2, `Execute` = 4.",
                                    "`Read | Write` = 3.",
                                    "Bitwise AND checks if a flag is set."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "Permissions: 3\nRead access granted",
                            "explanations": [
                                "The combined permissions value is 3.",
                                "The check `permissions & Read` is true."
                            ]
                        },
                        "explanations": [
                            "Bitmask flags are a common use of unscoped enums.",
                            "They allow multiple options to be combined efficiently."
                        ]
                    }
                ],
                "commonCases": [
                    "Defining error codes or status codes with specific values.",
                    "Creating bitmask flags for permissions or options.",
                    "Matching external specifications (e.g., network protocols, file formats).",
                    "Defining non-contiguous or negative values."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Enumeration declaration - https://en.cppreference.com/w/cpp/language/enum",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [dcl.enum] section",
                    "Microsoft Learn - Enumerations (C++) - https://learn.microsoft.com/en-us/cpp/cpp/enumerations-cpp",
                    "cplusplus.com - Enumerations - https://cplusplus.com/doc/tutorial/other_data_types/#enumerations"
                ]
            }
        ]
    },
    {
        "title": "Enum Conversions and Type Safety",
        "definitions": [
            "Core Definition: Enum conversions refer to the rules governing how enumerators and enum values can be converted to other types. Type safety refers to the degree to which the compiler prevents operations between incompatible types.",
            "Technical Definition: Unscoped enumerators implicitly convert to integers via integral promotion. Scoped enumerators do not implicitly convert to integers. Both scoped and unscoped enums can be explicitly converted to integers using `static_cast`. An integer can be explicitly converted to an enum type using `static_cast`, but the behavior is undefined if the value is not representable by the enum. The underlying type of an enum can be obtained using `std::underlying_type` (C++11).",
            "Beginner-Friendly Explanation: Unscoped enums automatically turn into integers, which can be convenient but also dangerous because you might accidentally use them where an integer is expected. Scoped enums are safer because they don't automatically convert—you have to explicitly cast them if you want an integer. This prevents many common bugs."
        ],
        "lists": [
            {
                "title": "Implicit Conversions",
                "definitions": [
                    "Core Definition: Automatic conversion of enumerators to other types without an explicit cast.",
                    "Technical Definition: Unscoped enumerators undergo integral promotion: they convert to `int` if `int` can represent all values of the enum, otherwise to a larger integral type. Scoped enumerators do not implicitly convert to any other type. Unscoped enums can also be converted to their underlying type and then to other integral types. Enums can be converted to floating-point types via integral promotion.",
                    "Beginner-Friendly Explanation: Unscoped enums automatically become integers when needed. Scoped enums do not—they stay as their own type."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Implicit conversion of unscoped enum to int.",
                            "code": "enum Color { Red, Green, Blue };\n\nint x = Green; // implicit conversion to int\nif (x == 1) { /* ... */ }",
                            "explanations": [
                                "`Green` implicitly converts to `int`.",
                                "It can be used in integer contexts."
                            ]
                        },
                        {
                            "description": "No implicit conversion for scoped enum.",
                            "code": "enum class Color { Red, Green, Blue };\n\n// int x = Color::Green; // Error: no implicit conversion\nint x = static_cast<int>(Color::Green); // OK: explicit",
                            "explanations": [
                                "Scoped enumerators do not implicitly convert.",
                                "Explicit `static_cast` is required."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Implicit vs. explicit conversion.",
                        "codeExamples": [
                            {
                                "description": "Comparing unscoped and scoped enums.",
                                "code": "#include <iostream>\n\nenum Unscoped { A, B, C };\nenum class Scoped { A, B, C };\n\nint main() {\n    Unscoped u = B;\n    if (u == 1) {\n        std::cout << \"Unscoped B == 1\\n\";\n    }\n    \n    Scoped s = Scoped::B;\n    // if (s == 1) { } // Error: no implicit conversion\n    if (static_cast<int>(s) == 1) {\n        std::cout << \"Scoped B == 1\\n\";\n    }\n    \n    return 0;\n}",
                                "explanations": [
                                    "`u == 1` works because unscoped enums convert to int.",
                                    "`s == 1` would be an error without a cast.",
                                    "`static_cast<int>(s) == 1` works."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "Unscoped B == 1\nScoped B == 1",
                            "explanations": [
                                "Both comparisons succeed with the appropriate conversions.",
                                "The scoped enum requires an explicit cast."
                            ]
                        },
                        "explanations": [
                            "Unscoped enums are more permissive but less safe.",
                            "Scoped enums enforce type safety at the cost of verbosity."
                        ]
                    }
                ],
                "commonCases": [
                    "Using unscoped enums in switch statements and arithmetic.",
                    "Using scoped enums in modern C++ APIs for type safety.",
                    "Converting enums to integers for serialization or logging.",
                    "Converting integers to enums when parsing input."
                ]
            },
            {
                "title": "Explicit Conversions",
                "definitions": [
                    "Core Definition: Converting an enum value to another type (or vice versa) using an explicit cast.",
                    "Technical Definition: `static_cast` can be used to convert an enum value to an integer or an integer to an enum value. Converting an integer to an enum is undefined behavior if the value is not representable by the enum. `static_cast` can also convert between different enum types. `reinterpret_cast` should not be used for enums.",
                    "Beginner-Friendly Explanation: If you need to turn an enum into a number or a number into an enum, you use a cast like `static_cast<int>(myEnum)`. This tells the compiler you know what you're doing."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Explicit conversion with static_cast.",
                            "code": "enum class Color { Red, Green, Blue };\n\nColor c = Color::Green;\nint value = static_cast<int>(c); // enum to int\n\nColor c2 = static_cast<Color>(1); // int to enum (must be valid)",
                            "explanations": [
                                "`static_cast<int>(c)` converts the enum to its integer value.",
                                "`static_cast<Color>(1)` converts an integer to the enum.",
                                "The integer must be a valid enumerator value."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Converting between enum and integer.",
                        "codeExamples": [
                            {
                                "description": "Explicit conversions in practice.",
                                "code": "#include <iostream>\n\nenum class Color : int {\n    Red = 1,\n    Green = 2,\n    Blue = 3\n};\n\nint main() {\n    Color c = Color::Green;\n    int value = static_cast<int>(c);\n    std::cout << \"Green value: \" << value << '\\n';\n    \n    Color c2 = static_cast<Color>(3);\n    if (c2 == Color::Blue) {\n        std::cout << \"Converted to Blue\\n\";\n    }\n    \n    return 0;\n}",
                                "explanations": [
                                    "`static_cast<int>(c)` converts `Color::Green` to 2.",
                                    "`static_cast<Color>(3)` converts 3 to `Color::Blue`.",
                                    "The comparison `c2 == Color::Blue` is true."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "Green value: 2\nConverted to Blue",
                            "explanations": [
                                "`Color::Green` has value 2.",
                                "The integer 3 is converted back to `Color::Blue`."
                            ]
                        },
                        "explanations": [
                            "Explicit conversions are necessary for scoped enums.",
                            "They provide control but require the programmer to ensure validity."
                        ]
                    }
                ],
                "commonCases": [
                    "Printing scoped enum values by converting to integers.",
                    "Serializing enums to binary or text formats.",
                    "Parsing integer values from input and converting to enums.",
                    "Interfacing with APIs that use integers for enum-like values."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Enumeration declaration - https://en.cppreference.com/w/cpp/language/enum",
                    "cppreference.com - static_cast - https://en.cppreference.com/w/cpp/language/static_cast",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [dcl.enum] and [expr.static.cast] sections",
                    "C++ Core Guidelines - Enum.3: Prefer class enums over “plain” enums - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Renum-class"
                ]
            }
        ]
    },
    {
        "title": "Forward Declaration of Enums",
        "definitions": [
            "Core Definition: A forward declaration of an enum declares the enum type without defining its enumerators, allowing the type to be used before its full definition.",
            "Technical Definition: Since C++11, an enumeration with a fixed underlying type can be forward-declared. The syntax is: `enum identifier : type;` for unscoped enums, and `enum class identifier : type;` for scoped enums. The underlying type must be specified in the forward declaration and must match the definition. Forward-declared enums are incomplete types until defined.",
            "Beginner-Friendly Explanation: Forward declaration lets you tell the compiler 'there's an enum called Status, but I'll tell you what values it has later.' This is useful in header files to avoid including the full definition."
        ],
        "lists": [
            {
                "title": "Forward Declaration Syntax and Rules",
                "definitions": [
                    "Core Definition: The syntax for declaring an enum before defining it.",
                    "Technical Definition: An opaque enum declaration is a declaration of the form `enum identifier : type;` or `enum class identifier : type;`. It introduces the enum name as an incomplete type. The underlying type must be fixed and must match the definition. The enum can be used in pointers, references, and function declarations before being defined.",
                    "Beginner-Friendly Explanation: You can declare an enum without listing its values, as long as you say what integer type it uses. This lets you use the enum's name in function signatures without including the full definition."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Forward declaration of a scoped enum.",
                            "code": "enum class Status : int; // forward declaration\n\nvoid process(Status s); // OK: Status is an incomplete type",
                            "explanations": [
                                "`enum class Status : int;` declares the enum without defining it.",
                                "The underlying type `int` must be specified.",
                                "`Status` can be used in function declarations."
                            ]
                        },
                        {
                            "description": "Forward declaration of an unscoped enum.",
                            "code": "enum Color : unsigned char; // forward declaration\n\nColor getColor(); // OK",
                            "explanations": [
                                "Unscoped enums can also be forward-declared if the underlying type is fixed.",
                                "The underlying type must be specified."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Forward declaration in a header file.",
                        "codeExamples": [
                            {
                                "description": "Reducing dependencies with forward declaration.",
                                "code": "// status.h\n#ifndef STATUS_H\n#define STATUS_H\n\nenum class Status : int; // forward declaration\n\nvoid process(Status s);\n\n#endif\n\n// status.cpp\n#include \"status.h\"\n#include <iostream>\n\nenum class Status : int {\n    Ok = 0,\n    Error = 1,\n    Unknown = 2\n};\n\nvoid process(Status s) {\n    if (s == Status::Ok) {\n        std::cout << \"OK\\n\";\n    } else {\n        std::cout << \"Error\\n\";\n    }\n}",
                                "explanations": [
                                    "`status.h` forward-declares `Status` and declares `process`.",
                                    "`status.cpp` includes the header and defines the enum and function.",
                                    "Other files can include `status.h` without the full enum definition."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "(No output; compile-time example)",
                            "explanations": [
                                "This demonstrates how forward declaration reduces header dependencies.",
                                "The full definition is only needed in the .cpp file."
                            ]
                        },
                        "explanations": [
                            "Forward declaration is a key technique for reducing compile-time dependencies.",
                            "It is especially useful in large projects with many header files."
                        ]
                    }
                ],
                "commonCases": [
                    "Reducing header dependencies in large projects.",
                    "Breaking circular dependencies between headers.",
                    "Speeding up compilation by minimizing included definitions.",
                    "Hiding implementation details in .cpp files."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Enumeration declaration - https://en.cppreference.com/w/cpp/language/enum",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [dcl.enum] section",
                    "Microsoft Learn - Enumerations (C++) - https://learn.microsoft.com/en-us/cpp/cpp/enumerations-cpp",
                    "C++ Core Guidelines - Enum.3: Prefer class enums over “plain” enums - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Renum-class"
                ]
            }
        ]
    },
    {
        "title": "Enums in Switch Statements",
        "definitions": [
            "Core Definition: Enums are commonly used in switch statements to create readable, exhaustive branching logic based on the enum's values.",
            "Technical Definition: A switch statement can use an enum type for its condition. The case labels must be constant expressions of the enum type (or implicitly convertible to it). For scoped enums, the case labels must use the scoped enumerator names (e.g., `case Color::Red:`). The compiler may warn if not all enumerators are handled.",
            "Beginner-Friendly Explanation: Enums and switch statements are a perfect match. You can switch on an enum value and have a case for each possible value. This makes your code very clear and easy to follow."
        ],
        "lists": [
            {
                "title": "Using Enums in Switch Statements",
                "definitions": [
                    "Core Definition: The pattern of using an enum variable as the condition in a switch statement.",
                    "Technical Definition: The switch condition can be an expression of enum type. Each case label must be a constant expression of the same enum type (or promotable to it for unscoped enums). For scoped enums, the case labels must be qualified enumerator names. It is good practice to handle all enumerators and include a default case for safety.",
                    "Beginner-Friendly Explanation: You can write `switch (myEnum) { case EnumValue::A: ... }`. The compiler may warn if you forget to handle a value."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Switch on an unscoped enum.",
                            "code": "enum Color { Red, Green, Blue };\n\nvoid printColor(Color c) {\n    switch (c) {\n        case Red:\n            std::cout << \"Red\\n\";\n            break;\n        case Green:\n            std::cout << \"Green\\n\";\n            break;\n        case Blue:\n            std::cout << \"Blue\\n\";\n            break;\n    }\n}",
                            "explanations": [
                                "The switch condition is an enum value.",
                                "Case labels are unscoped enumerators.",
                                "Each case handles one enumerator."
                            ]
                        },
                        {
                            "description": "Switch on a scoped enum.",
                            "code": "enum class Color { Red, Green, Blue };\n\nvoid printColor(Color c) {\n    switch (c) {\n        case Color::Red:\n            std::cout << \"Red\\n\";\n            break;\n        case Color::Green:\n            std::cout << \"Green\\n\";\n            break;\n        case Color::Blue:\n            std::cout << \"Blue\\n\";\n            break;\n    }\n}",
                            "explanations": [
                                "The switch condition is a scoped enum value.",
                                "Case labels use the scoped enumerator names.",
                                "Each case handles one enumerator."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Exhaustive switch on an enum.",
                        "codeExamples": [
                            {
                                "description": "Handling all enum values in a switch.",
                                "code": "#include <iostream>\n\nenum class Color { Red, Green, Blue };\n\nvoid printColor(Color c) {\n    switch (c) {\n        case Color::Red:\n            std::cout << \"Red\\n\";\n            break;\n        case Color::Green:\n            std::cout << \"Green\\n\";\n            break;\n        case Color::Blue:\n            std::cout << \"Blue\\n\";\n            break;\n    }\n}\n\nint main() {\n    printColor(Color::Green);\n    printColor(Color::Blue);\n    return 0;\n}",
                                "explanations": [
                                    "The switch handles all three enumerators.",
                                    "Each case prints the color name.",
                                    "The function is called with different values."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "Green\nBlue",
                            "explanations": [
                                "`printColor(Color::Green)` prints 'Green'.",
                                "`printColor(Color::Blue)` prints 'Blue'."
                            ]
                        },
                        "explanations": [
                            "Switch statements on enums are clear and maintainable.",
                            "Handling all cases ensures no value is missed."
                        ]
                    }
                ],
                "commonCases": [
                    "Implementing state machines where each state is an enum value.",
                    "Dispatching based on a command or message type.",
                    "Handling different error codes.",
                    "Processing different event types in event-driven systems."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - switch statement - https://en.cppreference.com/w/cpp/language/switch",
                    "cppreference.com - Enumeration declaration - https://en.cppreference.com/w/cpp/language/enum",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [stmt.switch] and [dcl.enum] sections",
                    "C++ Core Guidelines - Enum.3: Prefer class enums over “plain” enums - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Renum-class"
                ]
            }
        ]
    },
]