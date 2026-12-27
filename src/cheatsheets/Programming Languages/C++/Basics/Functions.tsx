import { type Components } from "../../../../components/Documentation"

export const CPPFunctions: Components[] = [
    {
        "title": "C++ Functions: Comprehensive Programming Cheat Sheet",
        "definitions": [
            "Core Definition: A function in C++ is a self-contained block of code that performs a specific task, accepts input through parameters, and optionally returns a value. Functions are the fundamental building blocks of C++ programs, enabling code reuse, modularity, and abstraction.",
            "Technical Definition: According to the ISO C++ Standard, a function is a C++ entity that associates a sequence of statements (the function body) with a name and a list of zero or more function parameters. Functions are not objects: there are no arrays of functions, and functions cannot be passed by value or returned from other functions. Each function has a type, which consists of the function's return type and the types of all parameters. Functions may be defined at namespace scope or class scope. When a function is called, parameters are initialized from arguments, and the function body is executed.",
            "Beginner-Friendly Explanation: Think of a function as a recipe. It has a name (like 'bakeCake'), a list of ingredients (parameters), a set of instructions (the function body), and a final result (the return value). You can use the same recipe multiple times, just like you can call the same function multiple times in your program. This saves you from writing the same code over and over."
        ]
    },
    {
        "title": "Function Declaration and Definition",
        "definitions": [
            "Core Definition: A function declaration introduces the function name and its type to the compiler. A function definition provides the function body.",
            "Technical Definition: A function declaration is a declaration that introduces the function name and its type; it may appear in any scope. A function definition associates the function name and type with the function body; it may only appear in namespace or class scope. The general syntax is: `return-type name(parameter-list) { body }`.",
            "Beginner-Friendly Explanation: A function declaration is like telling the compiler 'Hey, there's a function called `add` that takes two integers and returns an integer.' The definition is where you actually write what the function does. You need the declaration before you use the function, but the definition can come later."
        ],
        "lists": [
            {
                "title": "Function Declaration Syntax",
                "definitions": [
                    "Core Definition: The syntax that introduces a function's name, return type, and parameters to the compiler.",
                    "Technical Definition: A function declaration consists of the return type, the function name, and the parameter list, followed by a semicolon. The parameter list may be empty. Attributes (C++11) may appear before and after the function name. The declaration does not include a function body.",
                    "Beginner-Friendly Explanation: This is the 'prototype' of the function. It tells the compiler what the function looks like so it can check that you're calling it correctly."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "General syntax for a function declaration.",
                            "code": "return-type function-name(parameter-list);",
                            "explanations": [
                                "`return-type` is the type of the value returned by the function (or `void`).",
                                "`function-name` is the identifier for the function.",
                                "`parameter-list` is a comma-separated list of parameter declarations.",
                                "A semicolon `;` terminates the declaration."
                            ]
                        },
                        {
                            "description": "Function declaration with parameters.",
                            "code": "int add(int a, int b);\nvoid printMessage(const std::string& msg);\ndouble calculateArea(double radius);",
                            "explanations": [
                                "`add` takes two `int` parameters and returns an `int`.",
                                "`printMessage` takes a `const std::string&` and returns `void`.",
                                "`calculateArea` takes a `double` and returns a `double`."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Declaring a function before using it.",
                        "codeExamples": [
                            {
                                "description": "Function declaration followed by definition.",
                                "code": "#include <iostream>\n\n// Declaration (prototype)\nint add(int a, int b);\n\nint main() {\n    std::cout << add(3, 4) << '\\n'; // OK: declaration is visible\n    return 0;\n}\n\n// Definition\ndefinition:\nint add(int a, int b) {\n    return a + b;\n}",
                                "explanations": [
                                    "The declaration `int add(int, int);` tells the compiler about `add`.",
                                    "`main` can call `add` because the declaration is visible.",
                                    "The definition appears later and provides the body."
                                ]
                            }
                        ],
                        "outputExample": {"outputCode": "7", "explanations": ["`add(3, 4)` returns 3 + 4 = 7.","The program prints 7."]},
                        "explanations": [
                            "Declarations allow functions to be used before their definitions appear.",
                            "This is essential for organizing code across multiple files."
                        ]
                    }
                ],
                "commonCases": [
                    "Declaring functions in header files for use across multiple source files.",
                    "Declaring member functions inside a class definition.",
                    "Declaring functions in a namespace to avoid name collisions.",
                    "Forward-declaring functions to break circular dependencies."
                ]
            },
            {
                "title": "Function Definition Syntax",
                "definitions": [
                    "Core Definition: The syntax that provides the actual implementation (body) of a function.",
                    "Technical Definition: A function definition consists of the function declaration followed by the function body enclosed in curly braces. The body contains variable declarations, statements, and expressions. The definition may only appear in namespace or class scope.",
                    "Beginner-Friendly Explanation: This is where you write what the function actually does. It's the 'recipe' itself, not just the name of the dish."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "General syntax for a function definition.",
                            "code": "return-type function-name(parameter-list) {\n    // function body\n}",
                            "explanations": [
                                "The declaration part is the same as for a declaration.",
                                "The body is enclosed in curly braces `{ }`.",
                                "The body contains the statements that execute when the function is called."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Defining and calling a simple function.",
                        "codeExamples": [
                            {
                                "description": "Function definition with a return value.",
                                "code": "#include <iostream>\n\nint square(int x) {\n    return x * x;\n}\n\nint main() {\n    std::cout << square(5) << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "`square` is defined to take an `int` and return its square.",
                                    "`main` calls `square(5)` and prints the result."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "25", "explanations": ["`square(5)` returns 5 * 5 = 25.", "The program prints 25."]
                        },
                        "explanations": [
                            "The definition provides the actual computation.",
                            "The function can be called multiple times with different arguments."
                        ]
                    }
                ],
                "commonCases": [
                    "Implementing functions in source (.cpp) files.",
                    "Defining member functions outside the class body using the scope resolution operator.",
                    "Defining functions in a namespace.",
                    "Writing small utility functions directly in header files (as inline)."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Functions - https://en.cppreference.com/w/cpp/language/functions",
                    "cppreference.com - Function declaration - https://en.cppreference.com/w/cpp/language/function",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [dcl.fct] and [dcl.fct.def] sections",
                    "Microsoft Learn - Functions (C++) - https://learn.microsoft.com/en-us/cpp/cpp/functions-cpp"
                ]
            }
        ]
    },
    {
        "title": "Function Parameters and Arguments",
        "definitions": [
            "Core Definition: Parameters are variables declared in a function's definition that receive values when the function is called. Arguments are the actual values passed to the function at the call site.",
            "Technical Definition: Function parameters are declared in the parameter list of a function declaration or definition. Each parameter has a type and optionally a name. When a function is called, the arguments are used to initialize the parameters. Parameters are passed by value, by reference, or by pointer. The parameter list is a comma-separated list of parameter declarations.",
            "Beginner-Friendly Explanation: Parameters are like the blanks in a fill-in-the-blank sentence. Arguments are the words you put in those blanks. For example, in `int add(int a, int b)`, `a` and `b` are parameters. When you call `add(3, 4)`, `3` and `4` are arguments."
        ],
        "lists": [
            {
                "title": "Pass by Value",
                "definitions": [
                    "Core Definition: A parameter passing mechanism where the function receives a copy of the argument's value.",
                    "Technical Definition: In pass-by-value, the parameter is initialized with a copy of the argument. Changes to the parameter inside the function do not affect the original argument. This is the default mechanism in C++ for parameters not declared as references or pointers. For class types, the copy constructor is invoked.",
                    "Beginner-Friendly Explanation: When you pass by value, you're giving the function a photocopy of your data. The function can scribble all over the copy, but your original stays untouched."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Pass by value syntax.",
                            "code": "void func(int x) {\n    x = 100; // modifies local copy only\n}",
                            "explanations": [
                                "`int x` declares a parameter that is a copy of the argument.",
                                "Assigning to `x` does not affect the caller's variable."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Demonstrating pass by value.",
                        "codeExamples": [
                            {
                                "description": "Function modifying a copy.",
                                "code": "#include <iostream>\n\nvoid modify(int x) {\n    x = 100;\n}\n\nint main() {\n    int value = 5;\n    modify(value);\n    std::cout << value << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "`modify` takes an `int` by value.",
                                    "Inside `modify`, `x` is a copy of `value`.",
                                    "Changing `x` does not affect `value`."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "5", "explanations": ["The value of `value` remains 5 because `modify` worked on a copy.", "The program prints 5."]
                        },
                        "explanations": [
                            "Pass by value provides isolation between the caller and the function.",
                            "This is the safest default for small types."
                        ]
                    }
                ],
                "commonCases": [
                    "Passing small fundamental types (int, char, bool, double).",
                    "Passing pointers (the pointer itself is copied).",
                    "Functions that should not modify the original argument.",
                    "Simple arithmetic or utility functions."
                ]
            },
            {
                "title": "Pass by Reference",
                "definitions": [
                    "Core Definition: A parameter passing mechanism where the function receives a reference (an alias) to the original argument.",
                    "Technical Definition: In pass-by-reference, the parameter is a reference to the argument. Changes to the parameter directly affect the original argument. This is achieved by declaring the parameter with the `&` symbol. For class types, no copy is made. References can be non-const (allowing modification) or const (read-only).",
                    "Beginner-Friendly Explanation: Pass by reference is like giving the function the actual document, not a copy. If the function makes changes, those changes stick."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Pass by reference syntax.",
                            "code": "void modify(int& x) {\n    x = 100; // modifies original\n}\n\nvoid print(const std::string& s) {\n    // s cannot be modified\n}",
                            "explanations": [
                                "`int& x` declares a non-const reference parameter.",
                                "`const std::string& s` declares a const reference parameter.",
                                "A non-const reference allows modification; a const reference does not."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Demonstrating pass by reference.",
                        "codeExamples": [
                            {
                                "description": "Function modifying the original argument.",
                                "code": "#include <iostream>\n\nvoid modify(int& x) {\n    x = 100;\n}\n\nint main() {\n    int value = 5;\n    modify(value);\n    std::cout << value << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "`modify` takes an `int` by reference.",
                                    "Inside `modify`, `x` is an alias for `value`.",
                                    "Changing `x` changes `value`."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "100", "explanations": ["The value of `value` is changed to 100.", "The program prints 100."]
                        },
                        "explanations": [
                            "Pass by reference allows the function to modify the caller's variable.",
                            "This is commonly used for out-parameters and large objects."
                        ]
                    }
                ],
                "commonCases": [
                    "Passing large objects (strings, vectors, custom classes) to avoid copying.",
                    "Functions that need to modify their arguments (e.g., swap).",
                    "Operator overloading (e.g., `operator<<` takes a reference to the stream).",
                    "Range-based for loops with references."
                ]
            },
            {
                "title": "Pass by Pointer",
                "definitions": [
                    "Core Definition: A parameter passing mechanism where the function receives a pointer to the argument.",
                    "Technical Definition: In pass-by-pointer, the parameter is a pointer that holds the address of the argument. The function can dereference the pointer to access or modify the original argument. The pointer itself is passed by value (a copy of the address). A null pointer can be passed to indicate the absence of an argument.",
                    "Beginner-Friendly Explanation: Pass by pointer is like giving the function a map with directions to your house. The function can go to your house and make changes. If you give a null map, the function knows there's no house to visit."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Pass by pointer syntax.",
                            "code": "void modify(int* x) {\n    if (x) {\n        *x = 100; // modifies original\n    }\n}",
                            "explanations": [
                                "`int* x` declares a pointer parameter.",
                                "The pointer must be dereferenced with `*` to access the value.",
                                "A null check is typically performed before dereferencing."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Demonstrating pass by pointer.",
                        "codeExamples": [
                            {
                                "description": "Function modifying the pointed-to value.",
                                "code": "#include <iostream>\n\nvoid modify(int* x) {\n    if (x) {\n        *x = 100;\n    }\n}\n\nint main() {\n    int value = 5;\n    modify(&value);\n    std::cout << value << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "`modify` takes an `int*` parameter.",
                                    "`&value` passes the address of `value`.",
                                    "`*x = 100` modifies the original `value`."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "100", "explanations": ["The value of `value` is changed to 100.", "The program prints 100."]
                        },
                        "explanations": [
                            "Pass by pointer allows the function to modify the original argument.",
                            "It also allows null to be passed, making the argument optional."
                        ]
                    }
                ],
                "commonCases": [
                    "Passing arrays to functions (arrays decay to pointers).",
                    "Optional parameters where nullptr indicates no argument.",
                    "Interfacing with C libraries and APIs.",
                    "Implementing data structures like linked lists and trees."
                ]
            },
            {
                "title": "Default Arguments",
                "definitions": [
                    "Core Definition: Default arguments allow a function to be called without providing one or more trailing arguments.",
                    "Technical Definition: A default argument is specified in the parameter list of a function declaration using the syntax `= initializer`. When a function is called with fewer arguments than parameters, the default arguments are used for the missing trailing parameters. Default arguments are only allowed in the parameter lists of function declarations and lambda expressions (since C++14). They are not allowed in function definitions, pointers to functions, references to functions, or typedef declarations.",
                    "Beginner-Friendly Explanation: Default arguments are like pre-filled values in a form. If you don't fill them in, the form uses the default values. For example, `void greet(string name = \"World\")` can be called as `greet()` (prints 'Hello, World') or `greet(\"Alice\")` (prints 'Hello, Alice')."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Default argument syntax.",
                            "code": "void point(int x = 3, int y = 4);\npoint(1, 2); // calls point(1, 2)\npoint(1);    // calls point(1, 4)\npoint();     // calls point(3, 4)",
                            "explanations": [
                                "`int x = 3` declares a default argument for `x`.",
                                "`int y = 4` declares a default argument for `y`.",
                                "Missing trailing arguments are replaced with their default values."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Using default arguments to simplify function calls.",
                        "codeExamples": [
                            {
                                "description": "Function with default arguments.",
                                "code": "#include <iostream>\n\nvoid greet(const std::string& name = \"World\") {\n    std::cout << \"Hello, \" << name << \"!\\n\";\n}\n\nint main() {\n    greet();\n    greet(\"Alice\");\n    return 0;\n}",
                                "explanations": [
                                    "`greet` has a default argument for `name`.",
                                    "`greet()` uses the default value \"World\".",
                                    "`greet(\"Alice\")` provides an explicit argument."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "Hello, World!\nHello, Alice!",
                            "explanations": [
                                "The first call prints 'Hello, World!'.",
                                "The second call prints 'Hello, Alice!'."
                            ]
                        },
                        "explanations": [
                            "Default arguments make the function more flexible and easier to use.",
                            "They reduce the need for overloaded functions."
                        ]
                    }
                ],
                "commonCases": [
                    "Providing default values for optional parameters in APIs.",
                    "Constructor parameters with sensible defaults.",
                    "Reducing the number of overloaded function versions.",
                    "Making functions easier to use by allowing omission of rarely used parameters."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Functions - https://en.cppreference.com/w/cpp/language/functions",
                    "cppreference.com - Default arguments - https://en.cppreference.com/w/cpp/language/default_arguments",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [dcl.fct.default] section",
                    "C++ Core Guidelines - F.16: For “in” parameters, pass cheaply-copied types by value and others by reference to const - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Rf-in"
                ]
            }
        ]
    },
    {
        "title": "Function Overloading",
        "definitions": [
            "Core Definition: Function overloading allows multiple functions to share the same name, as long as they have different parameter lists.",
            "Technical Definition: In C++, two functions can have the same name if they differ in the number, types, or order of their parameters. This is called function overloading. The compiler uses overload resolution to determine which function to call based on the arguments provided. Overloading is resolved at compile time (static polymorphism).",
            "Beginner-Friendly Explanation: Function overloading is like having multiple people with the same first name in a room. If you say 'Hey, John!' it might be ambiguous, but if you say 'Hey, John who is a doctor!' it's clear. In C++, the 'doctor' part is the parameter list. Functions can share a name as long as their parameters are different."
        ],
        "lists": [
            {
                "title": "Overload Resolution",
                "definitions": [
                    "Core Definition: The process by which the compiler determines which overloaded function to call based on the arguments provided.",
                    "Technical Definition: Overload resolution is the process of selecting the best viable function from a set of candidate functions. The compiler first builds a set of candidate functions, then trims it to viable functions (those that can accept the arguments), and finally ranks the viable functions based on the quality of the match. The best viable function is the one that requires the fewest and least costly implicit conversions.",
                    "Beginner-Friendly Explanation: When you call an overloaded function, the compiler looks at the arguments you're passing and figures out which version of the function fits best. It's like matching a key to a lock—the compiler tries to find the lock that the key fits most naturally."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Overloading based on parameter types.",
                            "code": "int add(int a, int b);\ndouble add(double a, double b);\nstd::string add(const std::string& a, const std::string& b);",
                            "explanations": [
                                "Three functions named `add` with different parameter types.",
                                "The compiler selects the appropriate one based on the arguments."
                            ]
                        },
                        {
                            "description": "Overloading based on number of parameters.",
                            "code": "void print(int a);\nvoid print(int a, int b);\nvoid print(int a, int b, int c);",
                            "explanations": [
                                "Three functions named `print` with different numbers of parameters.",
                                "The compiler selects based on the number of arguments."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Overloading functions for different types.",
                        "codeExamples": [
                            {
                                "description": "Overloaded `add` functions.",
                                "code": "#include <iostream>\n#include <string>\n\nint add(int a, int b) {\n    return a + b;\n}\n\ndouble add(double a, double b) {\n    return a + b;\n}\n\nstd::string add(const std::string& a, const std::string& b) {\n    return a + b;\n}\n\nint main() {\n    std::cout << add(3, 4) << '\\n';\n    std::cout << add(2.5, 3.5) << '\\n';\n    std::cout << add(\"Hello, \", \"World!\") << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "Three `add` functions are defined for `int`, `double`, and `std::string`.",
                                    "The compiler selects the appropriate one based on the argument types."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "7\n6\nHello, World!",
                            "explanations": [
                                "`add(3, 4)` calls the `int` version, returns 7.",
                                "`add(2.5, 3.5)` calls the `double` version, returns 6.",
                                "`add(\"Hello, \", \"World!\")` calls the `string` version, returns \"Hello, World!\"."
                            ]
                        },
                        "explanations": [
                            "Overloading provides a uniform interface for operations that are conceptually the same but operate on different types.",
                            "The compiler chooses the correct function based on the arguments."
                        ]
                    }
                ],
                "commonCases": [
                    "Mathematical functions that work on different numeric types (e.g., `abs`, `min`, `max`).",
                    "Stream output operators (`operator<<`) for different types.",
                    "Constructors with different parameter lists.",
                    "Functions that operate on different container types."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Overload resolution - https://en.cppreference.com/w/cpp/language/overload_resolution",
                    "cppreference.com - Functions - https://en.cppreference.com/w/cpp/language/functions",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [over] section",
                    "Microsoft Learn - Function Overloading (C++) - https://learn.microsoft.com/en-us/cpp/cpp/function-overloading"
                ]
            }
        ]
    },
    {
        "title": "Function Pointers and References",
        "definitions": [
            "Core Definition: A function pointer is a variable that stores the address of a function. A function reference is an alias to a function.",
            "Technical Definition: A pointer to function can be initialized with the address of a non-member function or a static member function. Because of the function-to-pointer conversion, the address-of operator is optional. Function pointers are objects and can be stored in arrays, copied, assigned, etc. A pointer to function can be used on the left-hand side of the function call operator to invoke the pointed-to function. References to functions are allowed, but functions themselves cannot be passed by value or returned from other functions.",
            "Beginner-Friendly Explanation: A function pointer is like a remote control that can point to different functions. You can change which function it points to at runtime and call that function through the pointer. A function reference is like a permanent alias to one specific function."
        ],
        "lists": [
            {
                "title": "Function Pointers",
                "definitions": [
                    "Core Definition: A pointer that holds the address of a function, allowing indirect calls.",
                    "Technical Definition: The syntax for a pointer to function is: `return-type (*pointer-name)(parameter-types);`. The pointer can be initialized with the function name (the address-of operator is optional). The pointer can be dereferenced and called using the function call operator. Function pointers can be passed as arguments, returned from functions, stored in data structures, and used to implement callbacks.",
                    "Beginner-Friendly Explanation: A function pointer is a variable that holds the address of a function. You can use it to call the function it points to. It's useful when you want to decide at runtime which function to call."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Declaring and using a function pointer.",
                            "code": "int add(int a, int b) { return a + b; }\n\nint (*funcPtr)(int, int) = &add; // or = add;\nint result = funcPtr(3, 4); // or (*funcPtr)(3, 4);",
                            "explanations": [
                                "`int (*funcPtr)(int, int)` declares a pointer to a function taking two ints and returning an int.",
                                "`&add` or `add` initializes the pointer.",
                                "`funcPtr(3, 4)` calls the function through the pointer."
                            ]
                        },
                        {
                            "description": "Passing a function pointer as an argument.",
                            "code": "void apply(int (*op)(int, int), int a, int b) {\n    std::cout << op(a, b) << '\\n';\n}",
                            "explanations": [
                                "`apply` takes a function pointer `op`.",
                                "It calls `op(a, b)` inside the function."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Using function pointers for callbacks.",
                        "codeExamples": [
                            {
                                "description": "Simple callback with a function pointer.",
                                "code": "#include <iostream>\n\nvoid greet() {\n    std::cout << \"Hello!\\n\";\n}\n\nvoid farewell() {\n    std::cout << \"Goodbye!\\n\";\n}\n\nvoid execute(void (*func)()) {\n    func();\n}\n\nint main() {\n    execute(greet);\n    execute(farewell);\n    return 0;\n}",
                                "explanations": [
                                    "`execute` takes a function pointer `func`.",
                                    "`execute(greet)` calls `greet`.",
                                    "`execute(farewell)` calls `farewell`."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "Hello!\nGoodbye!",
                            "explanations": [
                                "The first call executes `greet`.",
                                "The second call executes `farewell`."
                            ]
                        },
                        "explanations": [
                            "Function pointers allow functions to be selected and called dynamically.",
                            "This is the basis of callback mechanisms in C and C++."
                        ]
                    }
                ],
                "commonCases": [
                    "Implementing callbacks in event-driven systems.",
                    "Passing comparison functions to sorting algorithms (`std::sort`).",
                    "Creating dispatch tables for interpreters or state machines.",
                    "Interfacing with C libraries that use function pointers (e.g., `qsort`, `bsearch`)."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Pointer declaration - https://en.cppreference.com/w/cpp/language/pointer",
                    "cppreference.com - Functions - https://en.cppreference.com/w/cpp/language/functions",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [dcl.ptr] and [expr.call] sections",
                    "Microsoft Learn - Function Pointers (C++) - https://learn.microsoft.com/en-us/cpp/cpp/function-pointers"
                ]
            }
        ]
    },
    {
        "title": "Lambda Expressions",
        "definitions": [
            "Core Definition: A lambda expression is an anonymous function object that can capture variables from its enclosing scope. It is a convenient way to define a function inline.",
            "Technical Definition: A lambda expression constructs a closure: an unnamed function object capable of capturing variables in scope. The lambda expression is a prvalue expression of a unique unnamed non-union non-aggregate class type, known as the closure type. The closure type has an `operator()` that is a member function. Lambda expressions are supported since C++11.",
            "Beginner-Friendly Explanation: A lambda is like a mini-function that you can write right where you need it, without giving it a name. It can also 'capture' variables from the surrounding code, like a backpack that carries values with it."
        ],
        "lists": [
            {
                "title": "Lambda Syntax and Capture",
                "definitions": [
                    "Core Definition: The syntax for defining a lambda expression, including the capture list, parameter list, and body.",
                    "Technical Definition: The syntax is: `[captures](params) -> ret { body }`. The capture list specifies which variables from the enclosing scope are captured and how (by value or by reference). The parameter list is like a regular function's parameter list. The return type can be explicitly specified with `-> ret` or deduced from the body. The body contains the statements to execute.",
                    "Beginner-Friendly Explanation: The capture list is like a shopping list of variables you want to bring into the lambda. You can bring them by value (a copy) or by reference (the original). The rest is just like a normal function."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Basic lambda syntax.",
                            "code": "auto add = [](int a, int b) { return a + b; };\nint result = add(3, 4);",
                            "explanations": [
                                "`[]` is an empty capture list.",
                                "`(int a, int b)` is the parameter list.",
                                "`{ return a + b; }` is the body.",
                                "`auto` deduces the closure type."
                            ]
                        },
                        {
                            "description": "Lambda with capture by value and reference.",
                            "code": "int x = 10;\nint y = 20;\nauto lambda = [x, &y]() {\n    // x is captured by value (copy)\n    // y is captured by reference\n    std::cout << x << ' ' << y << '\\n';\n};",
                            "explanations": [
                                "`[x, &y]` captures `x` by value and `y` by reference.",
                                "`x` is a copy; `y` is the original variable.",
                                "The lambda takes no parameters."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Using a lambda with `std::sort`.",
                        "codeExamples": [
                            {
                                "description": "Sorting with a custom comparator lambda.",
                                "code": "#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> vec = {5, 2, 8, 1, 9};\n    \n    std::sort(vec.begin(), vec.end(), [](int a, int b) {\n        return a > b; // descending order\n    });\n    \n    for (int v : vec) {\n        std::cout << v << ' ';\n    }\n    std::cout << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "The lambda `[](int a, int b) { return a > b; }` is the comparator.",
                                    "`std::sort` uses it to sort in descending order.",
                                    "The sorted vector is printed."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "9 8 5 2 1",
                            "explanations": [
                                "The vector is sorted in descending order.",
                                "The output shows the sorted elements."
                            ]
                        },
                        "explanations": [
                            "Lambdas are perfect for short, one-off functions like comparators.",
                            "They keep the code concise and local."
                        ]
                    },
                    {
                        "description": "Lambda capturing by reference.",
                        "codeExamples": [
                            {
                                "description": "Modifying a variable via a lambda.",
                                "code": "#include <iostream>\n\nint main() {\n    int counter = 0;\n    \n    auto increment = [&counter]() {\n        ++counter;\n    };\n    \n    increment();\n    increment();\n    std::cout << counter << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "`[&counter]` captures `counter` by reference.",
                                    "The lambda increments the original `counter`.",
                                    "After two calls, `counter` is 2."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "2",
                            "explanations": [
                                "The lambda modifies the original `counter`.",
                                "After two increments, it prints 2."
                            ]
                        },
                        "explanations": [
                            "Capturing by reference allows the lambda to modify outer variables.",
                            "This is useful for stateful callbacks."
                        ]
                    }
                ],
                "commonCases": [
                    "Passing custom comparators to `std::sort`, `std::find_if`, etc.",
                    "Creating callbacks for asynchronous operations.",
                    "Using with `std::for_each` and other algorithms.",
                    "Encapsulating small, one-off functions.",
                    "Capturing `this` in member functions for event handlers."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Lambda expressions - https://en.cppreference.com/w/cpp/language/lambda",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [expr.prim.lambda] section",
                    "Microsoft Learn - Lambda expressions in C++ - https://learn.microsoft.com/en-us/cpp/cpp/lambda-expressions-in-cpp"
                ]
            }
        ]
    },
    {
        "title": "constexpr Functions",
        "definitions": [
            "Core Definition: A constexpr function is a function that can be evaluated at compile time if given constant expression arguments.",
            "Technical Definition: The `constexpr` specifier declares that it is possible to evaluate the value of the function at compile time. Such functions can be used where only compile-time constant expressions are allowed, provided appropriate arguments are given. A `constexpr` function must satisfy certain requirements (e.g., its body must be suitable for constant evaluation). Since C++11.",
            "Beginner-Friendly Explanation: A constexpr function is a function that the compiler can run while it's compiling your program, rather than when the program is running. This can make your program faster because the result is already computed before the program starts."
        ],
        "lists": [
            {
                "title": "constexpr Function Requirements",
                "definitions": [
                    "Core Definition: The conditions a function must meet to be declared `constexpr`.",
                    "Technical Definition: A `constexpr` function must have a body that is suitable for constant evaluation. Until C++14, the body was limited to a single return statement (with some exceptions). Since C++14, the body can contain loops, conditionals, and multiple statements. The function must return a literal type, and all parameters must be literal types. The function must not be virtual (until C++20).",
                    "Beginner-Friendly Explanation: The function has to be simple enough for the compiler to run it. It can't do things like read from files or allocate memory in ways that depend on runtime input."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Declaring a constexpr function.",
                            "code": "constexpr int square(int x) {\n    return x * x;\n}\n\nconstexpr int result = square(5); // evaluated at compile time\nint runtime = square(10); // may be evaluated at compile time or runtime",
                            "explanations": [
                                "`constexpr` before the return type declares the function as constexpr.",
                                "When called with a constant expression, the result is computed at compile time.",
                                "The function can also be called with runtime arguments."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Using a constexpr function for compile-time computation.",
                        "codeExamples": [
                            {
                                "description": "Compile-time factorial.",
                                "code": "#include <iostream>\n\nconstexpr int factorial(int n) {\n    return (n <= 1) ? 1 : n * factorial(n - 1);\n}\n\nint main() {\n    constexpr int fact5 = factorial(5); // compile-time\n    std::cout << fact5 << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "`factorial` is a constexpr function.",
                                    "`factorial(5)` is evaluated at compile time.",
                                    "The result is stored in `fact5`."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "120",
                            "explanations": [
                                "5! = 120.",
                                "The value is computed at compile time and printed."
                            ]
                        },
                        "explanations": [
                            "constexpr functions allow computations to be performed at compile time.",
                            "This can improve runtime performance and enable use in constant expressions."
                        ]
                    }
                ],
                "commonCases": [
                    "Computing mathematical constants at compile time.",
                    "Defining array sizes that depend on computations.",
                    "Creating compile-time lookup tables.",
                    "Implementing type traits and metaprogramming utilities.",
                    "Ensuring computations are valid constant expressions."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - constexpr specifier - https://en.cppreference.com/w/cpp/language/constexpr",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [dcl.constexpr] section",
                    "Microsoft Learn - constexpr (C++) - https://learn.microsoft.com/en-us/cpp/cpp/constexpr-cpp"
                ]
            }
        ]
    },
    {
        "title": "Inline Functions",
        "definitions": [
            "Core Definition: An inline function is a function that the compiler is encouraged to expand inline at the call site, avoiding the overhead of a function call.",
            "Technical Definition: The `inline` specifier, when used in a function's decl-specifier-seq, declares the function to be an inline function. The original intent was to hint the compiler to perform inline substitution. In modern C++, the primary purpose is to allow multiple definitions of the same function in different translation units (ODR exception). A function defined entirely inside a class/struct/union definition is implicitly inline. A function declared `constexpr` or `consteval` is implicitly inline. A deleted function is implicitly inline.",
            "Beginner-Friendly Explanation: An inline function is a function that the compiler might copy-paste into the code where it's called, instead of jumping to it. This can make the program faster, but it's mostly up to the compiler to decide."
        ],
        "lists": [
            {
                "title": "Inline Function Definition and ODR",
                "definitions": [
                    "Core Definition: The rules and behavior of functions declared with the `inline` keyword.",
                    "Technical Definition: An inline function must be defined in every translation unit where it is accessed. The definition must be reachable in the translation unit where it is accessed. An inline function with external linkage has the following properties: there may be more than one definition in the program as long as each definition appears in a different translation unit and all definitions are identical; it must be declared inline in every translation unit; it has the same address in every translation unit. Function-local static objects in all definitions are shared.",
                    "Beginner-Friendly Explanation: The `inline` keyword lets you define the same function in multiple .cpp files without getting a 'duplicate symbol' error from the linker. The compiler will merge them into one."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Declaring an inline function.",
                            "code": "inline int add(int a, int b) {\n    return a + b;\n}",
                            "explanations": [
                                "The `inline` keyword appears before the return type.",
                                "The function can be defined in a header file."
                            ]
                        },
                        {
                            "description": "Implicitly inline member function.",
                            "code": "class MyClass {\npublic:\n    int getValue() const { return value; } // implicitly inline\nprivate:\n    int value = 0;\n};",
                            "explanations": [
                                "Functions defined inside a class definition are implicitly inline.",
                                "No `inline` keyword is needed."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Using an inline function in a header file.",
                        "codeExamples": [
                            {
                                "description": "Inline function defined in a header.",
                                "code": "// math_utils.h\n#ifndef MATH_UTILS_H\n#define MATH_UTILS_H\n\ninline int square(int x) {\n    return x * x;\n}\n\n#endif",
                                "explanations": [
                                    "The `inline` keyword allows the function to be defined in a header.",
                                    "The header can be included in multiple .cpp files without linker errors."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "(No output; compile-time example)",
                            "explanations": [
                                "This header can be included in multiple source files.",
                                "The inline function will be merged by the linker."
                            ]
                        },
                        "explanations": [
                            "Inline functions solve the problem of defining functions in header files.",
                            "They are commonly used for small utility functions."
                        ]
                    }
                ],
                "commonCases": [
                    "Defining small utility functions in header files (e.g., `min`, `max`).",
                    "Member functions defined inside a class definition.",
                    "Getter and setter functions in classes.",
                    "Operator overloads defined inside a class.",
                    "Template functions (which are often implicitly inline)."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - inline specifier - https://en.cppreference.com/w/cpp/language/inline",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [dcl.inline] section",
                    "Microsoft Learn - inline (C++) - https://learn.microsoft.com/en-us/cpp/cpp/inline-functions-cpp"
                ]
            }
        ]
    },
    {
        "title": "Function Templates",
        "definitions": [
            "Core Definition: A function template is a blueprint for generating functions that can work with different data types.",
            "Technical Definition: A function template defines a family of functions. It is declared with the syntax `template<parameter-list> function-declaration`. The template parameters can be type parameters, non-type parameters, or template template parameters. When a function template is called, the compiler deduces the template arguments from the function arguments and instantiates a specific function. Function templates can be overloaded and specialized.",
            "Beginner-Friendly Explanation: A function template is like a cookie cutter that can make cookies of different shapes. You write the function once, using a placeholder type, and the compiler creates the actual function for whatever type you use it with."
        ],
        "lists": [
            {
                "title": "Function Template Declaration and Instantiation",
                "definitions": [
                    "Core Definition: The syntax for defining a function template and how it is instantiated for specific types.",
                    "Technical Definition: A function template is declared with `template<parameter-list>` followed by a function declaration. The parameter list contains type parameters (e.g., `typename T`, `class T`) and/or non-type parameters (e.g., `int N`). When the template is called, template argument deduction determines the template arguments, and the compiler instantiates a function for those arguments. Explicit instantiation can be forced with `template return-type function-name<args>(params);`.",
                    "Beginner-Friendly Explanation: You write a function template once, using a placeholder like `T`. When you call it with an `int`, the compiler creates a version for `int`. When you call it with a `double`, it creates a version for `double`. You don't have to write the same code multiple times."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Basic function template syntax.",
                            "code": "template<typename T>\nT max(T a, T b) {\n    return (a > b) ? a : b;\n}",
                            "explanations": [
                                "`template<typename T>` declares a type parameter `T`.",
                                "The function `max` takes two `T` parameters and returns `T`.",
                                "The compiler deduces `T` from the arguments."
                            ]
                        },
                        {
                            "description": "Function template with non-type parameter.",
                            "code": "template<typename T, int N>\nT sum(const T (&arr)[N]) {\n    T total = 0;\n    for (int i = 0; i < N; ++i) {\n        total += arr[i];\n    }\n    return total;\n}",
                            "explanations": [
                                "`int N` is a non-type template parameter.",
                                "The template can accept arrays of different sizes.",
                                "`N` is deduced from the array size."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Using a function template with different types.",
                        "codeExamples": [
                            {
                                "description": "Generic max function.",
                                "code": "#include <iostream>\n#include <string>\n\ntemplate<typename T>\nT max(T a, T b) {\n    return (a > b) ? a : b;\n}\n\nint main() {\n    std::cout << max(3, 7) << '\\n';\n    std::cout << max(2.5, 1.8) << '\\n';\n    std::cout << max(std::string(\"apple\"), std::string(\"banana\")) << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "The `max` template is instantiated for `int`, `double`, and `std::string`.",
                                    "The compiler generates a separate function for each type."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "7\n2.5\nbanana",
                            "explanations": [
                                "`max(3, 7)` returns 7.",
                                "`max(2.5, 1.8)` returns 2.5.",
                                "`max(\"apple\", \"banana\")` returns \"banana\"."
                            ]
                        },
                        "explanations": [
                            "Function templates provide a powerful mechanism for generic programming.",
                            "They allow the same algorithm to work with any type that supports the required operations."
                        ]
                    }
                ],
                "commonCases": [
                    "Standard algorithms (`std::sort`, `std::find`, `std::max`).",
                    "Container classes (`std::vector`, `std::map`).",
                    "Mathematical functions that work with different numeric types.",
                    "Utility functions like `swap` and `min`.",
                    "Type-safe wrappers and adapters."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Function template - https://en.cppreference.com/w/cpp/language/function_template",
                    "cppreference.com - Templates - https://en.cppreference.com/w/cpp/language/templates",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [temp] section",
                    "Microsoft Learn - Function Templates (C++) - https://learn.microsoft.com/en-us/cpp/cpp/function-templates"
                ]
            }
        ]
    },
    {
        "title": "Variadic Functions",
        "definitions": [
            "Core Definition: A variadic function is a function that can accept a variable number of arguments.",
            "Technical Definition: Variadic functions are functions (e.g., `std::printf`) that take a variable number of arguments. To declare a variadic function, an ellipsis `...` is used as the last parameter. The arguments can be accessed using the macros and types defined in the `<cstdarg>` header: `va_start`, `va_arg`, `va_copy`, and `va_end`. Default argument promotions are applied to variadic arguments. Since C++11, variadic templates are often a better alternative.",
            "Beginner-Friendly Explanation: A variadic function is like a function that can take any number of arguments. For example, `printf` can take one format string and then any number of additional arguments. It's useful when you don't know in advance how many arguments you'll need to pass."
        ],
        "lists": [
            {
                "title": "Variadic Function Declaration and Usage",
                "definitions": [
                    "Core Definition: The syntax for declaring a variadic function and how to access its arguments.",
                    "Technical Definition: A variadic function is declared with an ellipsis `...` as the last parameter. Inside the function, the `va_list` type is used to hold the variable arguments. The `va_start` macro initializes the `va_list`, `va_arg` retrieves the next argument, `va_end` cleans up, and `va_copy` (C++11) makes a copy. The type of each argument must be known to the function; there is no type checking.",
                    "Beginner-Friendly Explanation: To use a variadic function, you first declare it with `...` at the end of the parameter list. Inside, you use special macros to step through the arguments one by one. You have to know what type each argument is supposed to be."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Declaring and using a variadic function.",
                            "code": "#include <cstdarg>\n#include <iostream>\n\nint sum(int count, ...) {\n    va_list args;\n    va_start(args, count);\n    int total = 0;\n    for (int i = 0; i < count; ++i) {\n        total += va_arg(args, int);\n    }\n    va_end(args);\n    return total;\n}",
                            "explanations": [
                                "`int sum(int count, ...)` declares a variadic function.",
                                "`va_list args;` declares a variable to hold the arguments.",
                                "`va_start(args, count);` initializes the list, starting after `count`.",
                                "`va_arg(args, int)` retrieves the next argument as an `int`.",
                                "`va_end(args);` cleans up."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "A simple variadic sum function.",
                        "codeExamples": [
                            {
                                "description": "Variadic function summing a variable number of integers.",
                                "code": "#include <iostream>\n#include <cstdarg>\n\nint sum(int count, ...) {\n    va_list args;\n    va_start(args, count);\n    int total = 0;\n    for (int i = 0; i < count; ++i) {\n        total += va_arg(args, int);\n    }\n    va_end(args);\n    return total;\n}\n\nint main() {\n    std::cout << sum(3, 10, 20, 30) << '\\n';\n    std::cout << sum(5, 1, 2, 3, 4, 5) << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "`sum` takes a count followed by the integers to sum.",
                                    "`va_start` initializes the argument list after `count`.",
                                    "The loop retrieves `count` integers using `va_arg`.",
                                    "`va_end` cleans up."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "60\n15",
                            "explanations": [
                                "The first call sums 10 + 20 + 30 = 60.",
                                "The second call sums 1 + 2 + 3 + 4 + 5 = 15."
                            ]
                        },
                        "explanations": [
                            "Variadic functions are useful when the number of arguments is not fixed.",
                            "However, they lack type safety and require careful use."
                        ]
                    }
                ],
                "commonCases": [
                    "Implementing `printf`-style formatted output functions.",
                    "Creating logging functions that accept a format string and variable arguments.",
                    "Wrapping C library functions that use variadic arguments.",
                    "Implementing functions that need to accept a variable number of arguments for configuration."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Variadic functions - https://en.cppreference.com/w/cpp/language/variadic_arguments",
                    "cppreference.com - Variadic arguments - https://en.cppreference.com/w/cpp/language/variadic_arguments",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [expr.call] and [support.runtime] sections",
                    "Microsoft Learn - Variadic Functions (C++) - https://learn.microsoft.com/en-us/cpp/cpp/variadic-functions"
                ]
            }
        ]
    },
]
/*[
    {
        title: 'What is Functions in C++?',
        definitions: [
            `A function is a reusable block of code that performs a specific task.`,
            `Instead of writing the same code repeatedly, you can place it inside a function and call it whenever needed.`
        ],
        exampleForm: {
            inputsForms: [
                {label: 'Write the return message', value: 'Hello!, C++'}
            ],
            example: (e) => ({
                syntax: {codeSyntax: `return_type function_name(parameters) {\n    // code\n}`},
                codeExample: {
                    code: `#include <iostream>\nusing namespace std;\n
void greet() {\n    cout << "${e[0].value}" << endl;\n}\n\nint main() {\n    greet();\n}`, 
                    explanations: [
                        `void means the function returns nothing.`,
                        `greet is the function name.`,
                        `greet(); calls the function.`
                    ],
                }, outputExample: {outputCode: e[0].value}
            })
        }
    }, {
        title: 'Function Declaration and Definition',
        definitions: [
            `A declaration tells the compiler about a function's name, return type, and parameters.`,
            `A definition contains the actual code block (body) of the function.`
        ],
        example: {
            codeExample: {
                code: `#include <iostream>\nusing namespace std;\n
// Declaration\nint add(int, int);\n
int main()\n{\n    cout << add(5, 3);\n    return 0;\n}\n
// Definition\nint add(int a, int b)\n{\n    return a + b;\n}`, 
                explanation: 'The declaration at the top allows main() to know add() exists before it is fully defined below.'
            }
        }
    }, {
        title: 'Return Types',
        definition: `The return type specifies the data type of the value the function sends back to the caller.`,
        examples: [
            {
                description: 'Function returns an integer.',
                isTwoCols: true,
                codeExample: {code: `#include <iostream>\nusing namespace std;\n
int square(int n) {\n    return n * n;\n}\n
int main() {\n    cout << square(4);\n}`}, 
                outputExample: {outputCode: '16'},
                explanation: 'Safe for local variables because the caller gets its own copy. Avoid for very large objects (like big std::vector) unless using modern C++ move semantics.'
            }, {
                description: `Use void if the function returns no value.`,
                isTwoCols: true,
                codeExample: {code: `#include <iostream>\nusing namespace std;\n
void printMessage() {\n    cout << "Hello World!";\n    // No return statement needed\n}\n
int main() {\n    printMessage();\n    return 0;\n}`}, 
                outputExample: {outputCode: 'Hello!'}, 
                explanation: 'The void keyword tells the compiler no data is coming back. Attempting to assign void to a variable causes a compile-error.'
            }
        ],
        table: {
            equalWidth: true,
            th: ['Return Type', 'Description', 'Example Value', 'Use Case'],
            td: [
                ['int', 'Returns a standard integer.', '42, -5', 'Counts, basic math operations.'],
                ['double', 'Returns a floating-point number with decimals', '3.14, -0.01', 'Precise calculations, geometry, physics.'],
                ['char', 'Returns a single character.', `'a', 'Z'`, 'Storing single symbols or letters.'],
                ['bool', 'Returns a boolean flag (True or False).', 'true, false', 'Conditional checks, state evaluation.'],
                ['string', 'Returns a sequence of characters.', '"Hello"', 'Words, text processing.'],
                ['void', 'Returns absolutely nothing.', '(none)', `Actions that don't need to pass a value back (e.g., printing to the console).`],
            ]
        },
    }, {
        title: 'Parameters and Arguments',
        definitions: [
            `Parameters are the variable placeholders defined in a function's header. It define what type of data a function expects.`,
            `Arguments are the actual values passed into those parameters when the function is called. It provide the actual data to process.`
        ],
        example: {
            codeExample: {
                code: `#include <iostream>\nusing namespace std;\n
int multiply(int num1, int num2) {\n    return num1 * num2;\n}\n
int main() {
    int a = 5;\n    int b = 4;\n
    int result = multiply(a, b); \n\n    cout << "The product is: " << result << endl;\n    return 0;\n}`, 
            }, outputExample: {outputCode: `The product is: 20`},
            explanations: [
                <><strong>Function Definition with Parameters:</strong> 'int num1' and 'int num2' are parameters acting as placeholders.</>,
                <><strong>Function Call with Arguments:</strong> 'a' and 'b' are the actual arguments passed (evaluates to 5 and 4).</>,
                <><strong>The Connection:</strong> The value of the first argument (a, which is 5) is copied into the first parameter (num1). The second argument (b, which is 4) is copied into the second parameter (num2).</>
            ]
        }
    }, {
        title: 'Pass by Value',
        definition: 'In this method, the function receives a duplicate of the original argument. The formal parameter and the actual argument occupy separate memory locations.',
        example: {
            codeExample: {
                code: `#include <iostream>\nusing namespace std;\n
void increment(int num) {
    num = num + 10;       // Only the local copy is changed
}

int main() {
    int x = 5;
    increment(x);
    cout << x; // Output: 5 (unchanged)
    return 0;
}`
            }, outputExample: {outputCode: `5`}, explanations: [
            `When increment(x) is called, C++ creates a copy of x (value 5) and assigns it to num.`,
            `The function adds 10 to num, but because num is a local copy, the original x in main stays 5.`
        ]
        }
    }, {
        title: 'Pass by Reference',
        definition: ' The function receives a reference to the original variable, acting as an alias. It tells the function exactly where the original data is stored in memory.',
        example: {
            codeExample: {
                code: `#include <iostream>\nusing namespace std;\n
void increment(int &num) { // Notice the & symbol
    num = num + 10;        // Directly modifies the original variable
}

int main() {
    int x = 5;
    increment(x);
    cout << x; // Output: 15 (modified)
    return 0;
}`, 
            }, outputExample: {outputCode: `15`}, explanations: [
                `The & syntax indicates that num is a reference to the argument passed.`,
                `Instead of copying 5, the function accesses the memory location of x directly. Changing num inside the function immediately changes x.`
            ]
        }
    }, {
        title: 'Default arguments',
        definitions: [
            `Default arguments in C++ allow you to assign predefined values to function parameters.`,
            `If a caller omits an argument for a parameter with a default value, the compiler automatically fills it in.`,
            `This feature minimizes code duplication and provides flexibility in function calls.`
        ], 
        example: {
            codeExample: {
                code: `#include <iostream>\nusing namespace std;\n
void greetUser(string name = "Guest") {\n    cout << "Welcome, " << name << "!" << endl;\n}\n
int main() {
    greetUser("Alice"); // Output: Welcome, Alice!
    greetUser();        // Output: Welcome, Guest! (default is used)
    return 0;
}`
            },outputExample: {outputCode: `Welcome, Alice!\nWelcome, Guest!`},
            explanations: [
                `The parameter name is assigned a default value of "Guest". In the greetUser("Alice") call, the default value is overridden by "Alice".`,
                `In the second call, greetUser(), no argument is passed, prompting the compiler to use "Guest".`,
            ]
        }
    }, {
        title: 'Function Overloading',
        definitions: [
            `Function Overloading in C++ allows you to define multiple functions with the same name but different parameter lists.`,
            `It is a form of compile-time polymorphism that makes code cleaner by using one intuitive name for similar operations on different data types.`
        ],
        lists: [
            {
                title: 'Overloading by Number of Parameters',
                definition: 'You can define multiple functions with the same name that take a different count of arguments.',
                example: {
                    codeExample: {
                        code: `#include <iostream>\nusing namespace std;\n
void display(int a) { \n    cout << "One argument: " << a << endl; \n}\n
void display(int a, int b) { \n    cout << "Two arguments: " << a << ", " << b << endl; \n}\n
int main() {\n    display(5);\n    display(5, 10);\n\n    return 0;\n}`
                    },
                    outputExample: {outputCode: 'One argument: 5\nTwo arguments: 5, 10'},
                    explanations: [
                        `When calling display(5), the compiler matches the first version. `,
                        `When calling display(5, 10), it matches the second.`
                    ]
                }
            }, {
                title: 'Overloading by Type of Parameters',
                definition: 'Functions can have the same number of parameters but different data types.',
                example: {
                    codeExample: {
                        code: `#include <iostream>\nusing namespace std;\n
void print(int i) { \n    cout << "Integer: " << i << endl; \n}\n
void print(double d) { \n    cout << "Double: " << d << endl; \n}\n
void print(string s) { \n    cout << "String: " << s << endl; \n}\n
int main() {\n    print(1);\n    print(1.1);\n    print("One");\n\n    return 0;\n}`
                    },
                    outputExample: {outputCode: 'Integer: 1\nDouble: 1.1\nString: One'},
                    explanation: `The compiler selects the correct version based on the argument type (e.g., print(3.14) calls the double version).`
                }
            }, {
                title: 'Overloading by Sequence (Order) of Parameters',
                definition: 'Even with the same types, changing their order creates a unique signature.',
                example: {
                    codeExample: {
                        code: `#include <iostream>\nusing namespace std;\n
void data(int a, double b) { \n    cout << "Int then Double" << endl; \n}\n
void data(double a, int b) { \n    cout << "Double then Int" << endl; \n}\n
int main() {\n    data(10, 9.9);\n    data(9.9, 10);\n\n    return 0;\n}`
                    },
                    outputExample: {outputCode: 'Int then Double\nDouble then Int'},
                    explanation: `data(10, 5.5) and data(5.5, 10) are distinct calls because the parameter sequence differs. `
                }
            }
        ]
    }, {
        title: 'Inline Function',
        definitions: [
            `An inline function in C++ is a request to the compiler to replace the function call directly with the function's code at compile time. `,
            `This "inline expansion" is designed to eliminate the overhead of traditional function calls, such as pushing arguments to the stack or jumping to a different memory address.`
        ],
        example: {
            codeExample: {
                code: `#include <iostream>\nusing namespace std;\n
inline int square(int x) {\n    return x * x;\n}\n
int main() {\n    cout << square(10);\n    return 0;\n}`
            },
            outputExample: {outputCode: `100`},
            explanations: [
                `When you call square(10), the compiler may replace that call directly with 10 * 10 in the binary.`,
                `This saves the time it would take to create a new "activation record" (stack frame) for a tiny calculation.`
            ]
        }
    }, {
        title: 'Recursive Function',
        definitions: [
            `A C++ recursive function is a programming technique where a function calls itself to break down a complex problem into smaller, manageable subproblems.`,
            <>
            It requires two main components: a base case (to stop the function from calling itself) and a recursive case (where the self-call occurs).
            <ul>
                <li><strong>Base Case:</strong> The condition that halts the recursion. Without it, the function will run infinitely and crash the program with a stack overflow.</li>
                <li><strong>Recursive Case:</strong> The condition where the function calls a modified version of itself, moving progressively closer to the base case.</li>
            </ul>
            </>
        ],
        example: {
            codeExample: {code: `#include <iostream>\nusing namespace std;\n\nint factorial(int n) {
    // Base Case\n    if (n <= 1) {\n        return 1;\n    }
    // Recursive Case\n    else {\n        return n * factorial(n - 1);\n    }
}\n
int main() {\n    int num = 5;\n    cout << "Factorial of " << num << " is " << factorial(num);\n    return 0;\n}`}, 
            outputExample: {outputCode: '120'}, explanation: <>When calling factorial(5), the execution stack builds up until it reaches the base case:
<ol>
    <li>factorial(5) returns 5 * factorial(4)</li>
    <li>factorial(4) returns 4 * factorial(3)</li>
    <li>factorial(3) returns 3 * factorial(2)</li>
    <li>factorial(2) returns 2 * factorial(1)</li>
    <li>factorial(1) hits the base case and returns 1.</li>
    <li>The stack unwinds: 2 * 1 = 2 → 3 * 2 = 6 → 4 * 6 = 24 → 5 * 24 = 120</li>
</ol></>
        }
    }
]
*/