import {type Components} from "../../../../components/Documentation"

export const CPPNamespaces: Components[] = [
    {
        "title": "C++ Namespaces: Comprehensive Programming Cheat Sheet",
        "definitions": [
            "Core Definition: A namespace in C++ is a declarative region that provides a scope to the identifiers (names of types, functions, variables, etc.) inside it, allowing for the logical grouping of code and preventing naming conflicts.",
            "Technical Definition: According to the ISO C++ Standard, a namespace is a named declarative region that introduces a namespace scope. Namespaces can be nested, can contain any kind of declaration, and are used for large-scale program organization, preventing name collisions by creating distinct scopes for identifiers. Namespace definitions are only allowed at namespace scope, including the global scope.",
            "Beginner-Friendly Explanation: Think of a namespace as a labeled box for your code. If you have two functions with the same name in different boxes, the compiler won't get confused because it knows which box to look inside. This is like having two 'John's in a school—one in the 'Art' class and one in the 'Science' class—they are distinguishable by their class (namespace)."
        ]
    },
    {
        "title": "Named Namespace Definition",
        "definitions": [
            "Core Definition: A named namespace is a namespace that is introduced with a specific identifier, creating a named scope for its members.",
            "Technical Definition: A named-namespace-definition is a declaration of the form `namespace identifier { namespace-body }`. The identifier is introduced as a namespace-name into the declarative region in which the definition appears. Multiple definitions with the same name are allowed and all declarations from those definitions are members of the same namespace.",
            "Beginner-Friendly Explanation: A named namespace is like giving a specific name to a container of code. For example, `namespace Math { ... }` creates a container called 'Math'. You can add more things to the 'Math' container later by writing `namespace Math { ... }` again."
        ],
        "lists": [
            {
                "title": "Namespace Declaration and Extension",
                "definitions": [
                    "Core Definition: The process of defining a namespace for the first time or adding more declarations to an already existing namespace.",
                    "Technical Definition: An original-namespace-definition introduces a new namespace-name. An extension-namespace-definition reopens an existing namespace. Out-of-namespace definitions and redeclarations are allowed only after the point of declaration, at namespace scope, in an enclosing namespace, and using qualified-id syntax.",
                    "Beginner-Friendly Explanation: You can create a namespace, and later in your code (or in another file), you can reopen that same namespace to add more functions or variables to it. This is like adding more items to a box you've already labeled."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "General syntax for defining and extending a named namespace.",
                            "code": "namespace MyNamespace {\n    // declarations\n}\n\n// Extension\nnamespace MyNamespace {\n    // more declarations\n}",
                            "explanations": [
                                "`namespace MyNamespace` declares or reopens the namespace.",
                                "The curly braces `{ }` enclose the namespace body.",
                                "Declarations inside the body become members of the namespace."
                            ]
                        },
                        {
                            "description": "Out-of-namespace definition of a member function.",
                            "code": "namespace MyNamespace {\n    void myFunction();\n}\n\n// Definition outside the namespace\nvoid MyNamespace::myFunction() {\n    // ...\n}",
                            "explanations": [
                                "The function `myFunction` is declared inside the namespace.",
                                "It is then defined outside using the `MyNamespace::` qualified name.",
                                "This is allowed after the point of declaration and at namespace scope."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Basic namespace definition and usage.",
                        "codeExamples": [
                            {
                                "description": "Defining a namespace and accessing its members.",
                                "code": "#include <iostream>\n\nnamespace Math {\n    int add(int a, int b) {\n        return a + b;\n    }\n}\n\nint main() {\n    std::cout << Math::add(3, 4) << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "The `Math` namespace contains the `add` function.",
                                    "In `main`, `Math::add` is used to call the function.",
                                    "The `::` operator is the scope resolution operator."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "7",
                            "explanations": [
                                "The program calls `Math::add(3, 4)` which returns `7`.",
                                "`std::cout` prints `7` followed by a newline."
                            ]
                        },
                        "explanations": [
                            "The namespace `Math` prevents the `add` function from colliding with any other `add` function in the global namespace.",
                            "Accessing `Math::add` explicitly uses qualified name lookup."
                        ]
                    },
                    {
                        "description": "Extending a namespace across multiple blocks.",
                        "codeExamples": [
                            {
                                "description": "Namespace extension in action.",
                                "code": "#include <iostream>\n\nnamespace MyLib {\n    void func1() { std::cout << \"func1\\n\"; }\n}\n\nnamespace MyLib {\n    void func2() { std::cout << \"func2\\n\"; }\n}\n\nint main() {\n    MyLib::func1();\n    MyLib::func2();\n    return 0;\n}",
                                "explanations": [
                                    "The `MyLib` namespace is opened twice.",
                                    "`func1` and `func2` are both members of `MyLib`.",
                                    "They are called using `MyLib::`."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "func1\nfunc2",
                            "explanations": [
                                "The first call prints 'func1'.",
                                "The second call prints 'func2'."
                            ]
                        },
                        "explanations": [
                            "The namespace is extended by a second definition with the same name.",
                            "All members from both definitions are part of the same namespace."
                        ]
                    }
                ],
                "commonCases": [
                    "Organizing library code into a namespace to avoid polluting the global namespace.",
                    "Splitting a large namespace across multiple header and source files.",
                    "Defining member functions of a class that is inside a namespace outside of the namespace block."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Namespaces - https://en.cppreference.com/w/cpp/language/namespace",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [namespace] section",
                    "cplusplus.com - Namespaces - https://cplusplus.com/doc/tutorial/namespaces/"
                ]
            }
        ]
    },
    {
        "title": "Namespace Aliases",
        "definitions": [
            "Core Definition: A namespace alias is a new name that refers to an existing namespace, allowing for a shorter or more convenient identifier.",
            "Technical Definition: A namespace-alias-definition declares an alternative name for a namespace according to the syntax `namespace identifier = qualified-namespace-specifier;`. The alias must be a name not previously used and is valid for the duration of the scope in which it is introduced.",
            "Beginner-Friendly Explanation: If you have a very long namespace name like `Company::Project::Module::SubModule`, you can create a short alias like `namespace Mod = Company::Project::Module::SubModule;` and then just write `Mod::function()` instead of typing the whole thing."
        ],
        "lists": [
            {
                "title": "Namespace Alias Definition",
                "definitions": [
                    "Core Definition: The act of creating an alias for a namespace.",
                    "Technical Definition: Syntax forms: `namespace alias_name = ns_name;`, `namespace alias_name = ::ns_name;`, `namespace alias_name = nested_name::ns_name;`. The alias_name must not be previously used in the scope.",
                    "Beginner-Friendly Explanation: You give a nickname to a namespace so you don't have to write its full name every time."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "General syntax for namespace alias.",
                            "code": "namespace short_name = long_namespace_name;\nnamespace short_name = ::global_ns;\nnamespace short_name = outer::inner;",
                            "explanations": [
                                "`short_name` is the new alias.",
                                "`long_namespace_name` is the existing namespace.",
                                "The alias must be unique in its scope."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Using a namespace alias to simplify access to a nested namespace.",
                        "codeExamples": [
                            {
                                "description": "Alias for a deeply nested namespace.",
                                "code": "#include <iostream>\n\nnamespace Company {\n    namespace Project {\n        namespace Module {\n            int value = 42;\n        }\n    }\n}\n\nnamespace Mod = Company::Project::Module;\n\nint main() {\n    std::cout << Mod::value << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "`Mod` is an alias for `Company::Project::Module`.",
                                    "`Mod::value` accesses the member `value` from the original namespace.",
                                    "This avoids writing the full qualified name."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "42",
                            "explanations": [
                                "The alias `Mod` resolves to `Company::Project::Module`.",
                                "`Mod::value` is the same as `Company::Project::Module::value`.",
                                "The output is `42`."
                            ]
                        },
                        "explanations": [
                            "The alias makes the code cleaner and more readable.",
                            "The original namespace name can still be used if needed."
                        ]
                    }
                ],
                "commonCases": [
                    "Creating a short alias for `std::chrono::system_clock` or similar standard library namespaces.",
                    "Providing a stable interface name while the underlying implementation namespace changes.",
                    "Simplifying unit tests by aliasing the namespace under test."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Namespace aliases - https://en.cppreference.com/w/cpp/language/namespace_alias",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [namespace.alias] section",
                    "Microsoft Learn - Namespaces (C++) - https://learn.microsoft.com/en-us/cpp/cpp/namespaces-cpp"
                ]
            }
        ]
    },
    {
        "title": "Using Directives",
        "definitions": [
            "Core Definition: A using-directive is a statement that allows all names from a specified namespace to be used without explicit qualification within the scope where the directive appears.",
            "Technical Definition: A using-directive has the form `using namespace ns_name;`. From the point of view of unqualified name lookup, every name from `ns_name` is visible as if it were declared in the nearest enclosing namespace that contains both the using-directive and `ns_name`. Using-directives are transitive for unqualified lookup.",
            "Beginner-Friendly Explanation: A using directive is like saying 'for the rest of this function (or file), I want to use names from this namespace without having to write the namespace name every time.' It's a convenience feature, but can lead to confusion if overused."
        ],
        "lists": [
            {
                "title": "Using Directive Syntax and Semantics",
                "definitions": [
                    "Core Definition: The `using namespace` construct that imports all names from a namespace into the current scope for unqualified lookup.",
                    "Technical Definition: `using namespace ns_name;` is allowed at namespace scope and block scope. It does not add names to the declarative region, but affects name lookup. It is transitive: if namespace A has a using-directive for B, and B has one for C, then names from C are visible in A.",
                    "Beginner-Friendly Explanation: It's a way to tell the compiler, 'If you can't find a name here, look in this namespace too.'"
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "General syntax for a using directive.",
                            "code": "using namespace ns_name;",
                            "explanations": [
                                "`ns_name` is the name of the namespace whose members will be made visible.",
                                "The directive affects unqualified name lookup from that point onward in the current scope."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Using a using-directive to access standard library names.",
                        "codeExamples": [
                            {
                                "description": "Using `std` namespace without qualification.",
                                "code": "#include <iostream>\n#include <vector>\n\nusing namespace std;\n\nint main() {\n    vector<int> vec = {1, 2, 3};\n    for (int i : vec) {\n        cout << i << ' ';\n    }\n    cout << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "`using namespace std;` makes all names from `std` visible.",
                                    "`vector` and `cout` can be used without `std::` prefix.",
                                    "The program outputs the elements of the vector."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "1 2 3",
                            "explanations": [
                                "The vector is initialized with `{1, 2, 3}`.",
                                "The range-based for loop prints each element followed by a space.",
                                "A newline is printed at the end."
                            ]
                        },
                        "explanations": [
                            "The using-directive simplifies code by removing the need for `std::`.",
                            "However, it is generally recommended to avoid `using namespace std;` at global scope, especially in headers."
                        ]
                    },
                    {
                        "description": "Ambiguity caused by using-directives.",
                        "codeExamples": [
                            {
                                "description": "Two namespaces with the same function name.",
                                "code": "#include <iostream>\n\nnamespace A { void func() { std::cout << \"A::func\\n\"; } }\nnamespace B { void func() { std::cout << \"B::func\\n\"; } }\n\nint main() {\n    using namespace A;\n    using namespace B;\n    // func(); // Error: ambiguous\n    A::func(); // OK\n    return 0;\n}",
                                "explanations": [
                                    "Both `A` and `B` have a `func` function.",
                                    "After both using-directives, an unqualified call to `func()` is ambiguous.",
                                    "Explicit qualification resolves the ambiguity."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "A::func",
                            "explanations": [
                                "Only `A::func()` is called explicitly.",
                                "The program would not compile if `func();` were uncommented."
                            ]
                        },
                        "explanations": [
                            "This demonstrates the danger of using-directives: they can introduce ambiguity.",
                            "Best practice is to use them only in local scopes or for transition purposes."
                        ]
                    }
                ],
                "commonCases": [
                    "Using `using namespace std;` in small test programs or competitive programming.",
                    "Using `using namespace` inside a function to access a namespace without polluting the global scope.",
                    "Providing backward compatibility when migrating code from a non-namespaced version."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Using-directives - https://en.cppreference.com/w/cpp/language/namespace#Using-directives",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [namespace.udir] section",
                    "C++ Core Guidelines - SF.6: Use `using namespace` directives for transition, for foundation libraries (such as `std`), or within a local scope (only) - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Rs-using"
                ]
            }
        ]
    },
    {
        "title": "Using Declarations",
        "definitions": [
            "Core Definition: A using-declaration introduces a specific name from a namespace or base class into the current scope, making it available for unqualified lookup.",
            "Technical Definition: A using-declaration has the form `using nested-name-specifier unqualified-id;` (until C++17) or `using declarator-list;` (since C++17). It introduces the named entity into the declarative region where the using-declaration appears. All restrictions on regular declarations, hiding, and overloading apply.",
            "Beginner-Friendly Explanation: A using declaration is like saying 'I want to use just this one function from that namespace without the namespace prefix.' It's more targeted than a using directive because it only brings in one name at a time."
        ],
        "lists": [
            {
                "title": "Using Declaration Syntax and Semantics",
                "definitions": [
                    "Core Definition: A declaration that makes a single name from a namespace or class accessible without qualification.",
                    "Technical Definition: Syntax: `using ::f;` (global function f), `using A::g;` (function g from namespace A). Since C++17, multiple names can be introduced: `using A::g, A::h;`. The declaration must name a member of a namespace or a base class member.",
                    "Beginner-Friendly Explanation: It's like picking one specific item from a box and putting it on your desk so you can use it without reaching into the box each time."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "General syntax for a using declaration.",
                            "code": "using namespace_name::member_name;\nusing ::global_member; // for global namespace\nusing Base::member; // in a class definition",
                            "explanations": [
                                "`namespace_name::member_name` specifies the entity to introduce.",
                                "The introduced name can be used without qualification in the current scope."
                            ]
                        },
                        {
                            "description": "Multiple using declarations (C++17).",
                            "code": "using A::f, A::g, A::h;",
                            "explanations": [
                                "Introduced in C++17.",
                                "Equivalent to three separate using-declarations."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Using a using-declaration to bring a function into the global scope.",
                        "codeExamples": [
                            {
                                "description": "Using declaration for a function.",
                                "code": "#include <iostream>\n\nnamespace Math {\n    int add(int a, int b) { return a + b; }\n}\n\nusing Math::add;\n\nint main() {\n    std::cout << add(5, 3) << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "`using Math::add;` makes `add` available without `Math::`.",
                                    "`add(5, 3)` calls `Math::add`.",
                                    "The output is `8`."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "8",
                            "explanations": [
                                "The function `Math::add` is called with arguments 5 and 3.",
                                "It returns 8, which is printed."
                            ]
                        },
                        "explanations": [
                            "The using-declaration provides a more controlled way to introduce names compared to a using-directive.",
                            "Only the specified name is introduced."
                        ]
                    },
                    {
                        "description": "Using declaration in a class to expose a base class member.",
                        "codeExamples": [
                            {
                                "description": "Exposing a hidden base class function.",
                                "code": "#include <iostream>\n\nclass Base {\npublic:\n    void func() { std::cout << \"Base::func\\n\"; }\n};\n\nclass Derived : public Base {\npublic:\n    using Base::func; // Brings func into Derived scope\n    void func(int) { std::cout << \"Derived::func(int)\\n\"; }\n};\n\nint main() {\n    Derived d;\n    d.func();    // calls Base::func\n    d.func(10);  // calls Derived::func(int)\n    return 0;\n}",
                                "explanations": [
                                    "`Derived` hides `Base::func` with its own `func(int)`.",
                                    "`using Base::func;` brings `Base::func` into `Derived` scope.",
                                    "Now both overloads are visible."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "Base::func\nDerived::func(int)",
                            "explanations": [
                                "`d.func()` calls `Base::func` because it was brought into scope.",
                                "`d.func(10)` calls `Derived::func(int)`."
                            ]
                        },
                        "explanations": [
                            "Using declarations are commonly used in derived classes to unhide base class members.",
                            "This allows overload resolution to consider both base and derived functions."
                        ]
                    }
                ],
                "commonCases": [
                    "Exposing a specific function from the `std` namespace, such as `using std::cout;`.",
                    "Bringing base class overloads into a derived class to avoid name hiding.",
                    "Introducing a specific type from a namespace for use in a limited scope."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Using-declarations - https://en.cppreference.com/w/cpp/language/namespace#Using-declarations",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [namespace.udecl] section",
                    "C++ Core Guidelines - SF.6: Use `using namespace` directives for transition, for foundation libraries (such as `std`), or within a local scope (only) - https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Rs-using"
                ]
            }
        ]
    },
    {
        "title": "Nested Namespaces",
        "definitions": [
            "Core Definition: A nested namespace is a namespace defined inside another namespace, creating a hierarchical namespace structure.",
            "Technical Definition: A nested-namespace-definition has the form `namespace A::B::C { ... }` (since C++17), which is equivalent to `namespace A { namespace B { namespace C { ... } } }`. Prior to C++17, nested namespaces had to be defined by explicitly nesting namespace definitions.",
            "Beginner-Friendly Explanation: Just like folders inside folders on a computer, you can have namespaces inside namespaces. For example, `Company::Project` means the `Project` namespace is inside the `Company` namespace."
        ],
        "lists": [
            {
                "title": "Nested Namespace Definition",
                "definitions": [
                    "Core Definition: The definition of a namespace within another namespace's body.",
                    "Technical Definition: Before C++17, nested namespaces required writing nested `namespace` blocks. C++17 introduced the syntax `namespace A::B::C { ... }` as a more concise alternative. The nested namespace can be extended using the same syntax.",
                    "Beginner-Friendly Explanation: You can group namespaces inside other namespaces to create a hierarchy, like `A::B::C`."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Traditional nested namespace definition (pre-C++17).",
                            "code": "namespace A {\n    namespace B {\n        namespace C {\n            // declarations\n        }\n    }\n}",
                            "explanations": [
                                "Each namespace is explicitly nested inside the previous one.",
                                "The innermost namespace is `A::B::C`."
                            ]
                        },
                        {
                            "description": "Concise nested namespace definition (C++17).",
                            "code": "namespace A::B::C {\n    // declarations\n}",
                            "explanations": [
                                "Introduced in C++17.",
                                "Equivalent to the traditional nesting."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Accessing members of a nested namespace.",
                        "codeExamples": [
                            {
                                "description": "Using C++17 nested namespace syntax.",
                                "code": "#include <iostream>\n\nnamespace Company::Project::Module {\n    int value = 100;\n}\n\nint main() {\n    std::cout << Company::Project::Module::value << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "The nested namespace is defined in one line (C++17).",
                                    "The member `value` is accessed using the full qualified name.",
                                    "The output is `100`."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "100",
                            "explanations": [
                                "The variable `value` is initialized to 100.",
                                "`std::cout` prints it."
                            ]
                        },
                        "explanations": [
                            "The nested namespace creates a hierarchy `Company::Project::Module`.",
                            "Using the full name ensures no ambiguity."
                        ]
                    },
                    {
                        "description": "Extending a nested namespace.",
                        "codeExamples": [
                            {
                                "description": "Adding to a nested namespace later.",
                                "code": "#include <iostream>\n\nnamespace A::B {\n    int x = 5;\n}\n\nnamespace A::B {\n    int y = 10;\n}\n\nint main() {\n    std::cout << A::B::x << ' ' << A::B::y << '\\n';\n    return 0;\n}",
                                "explanations": [
                                    "The nested namespace `A::B` is defined twice.",
                                    "Both `x` and `y` are members of `A::B`.",
                                    "The output is `5 10`."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "5 10",
                            "explanations": [
                                "`x` is 5, `y` is 10.",
                                "Both are printed with a space between."
                            ]
                        },
                        "explanations": [
                            "Nested namespaces can be extended just like regular namespaces.",
                            "The concise syntax makes extension easy."
                        ]
                    }
                ],
                "commonCases": [
                    "Organizing a large library into a hierarchical namespace structure, e.g., `boost::asio::ip`.",
                    "Using C++17 nested namespace syntax to reduce boilerplate in header files.",
                    "Creating a namespace hierarchy for a project with multiple modules."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Nested namespaces - https://en.cppreference.com/w/cpp/language/namespace#Nested_namespaces",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [namespace.def] section",
                    "N4230: Nested namespace definition (Revision 1) - https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2014/n4230.html"
                ]
            }
        ]
    },
    {
        "title": "Inline Namespaces",
        "definitions": [
            "Core Definition: An inline namespace is a namespace that is declared with the `inline` keyword. Members of an inline namespace are treated as if they are members of the enclosing namespace in many situations.",
            "Technical Definition: An inline namespace is defined using `inline namespace ns_name { ... }` (since C++11). A using-directive that names the inline namespace is implicitly inserted into the enclosing namespace. The inline namespace and its enclosing namespace are both added to the set of associated namespaces used in argument-dependent lookup (ADL). This property is transitive.",
            "Beginner-Friendly Explanation: An inline namespace is like a transparent box inside a bigger box. If you look in the bigger box, you can see everything in the transparent box as well. It's often used by libraries to have different versions of the same code, but the user doesn't have to know about the version number."
        ],
        "lists": [
            {
                "title": "Inline Namespace Definition and Semantics",
                "definitions": [
                    "Core Definition: A namespace declared with the `inline` keyword, whose members are automatically visible in the enclosing namespace.",
                    "Technical Definition: Syntax: `inline namespace ns_name { ... }` (C++11). The inline namespace must be defined in the original namespace definition. The `inline` keyword cannot appear in an extension-namespace-definition unless the original definition also used `inline`. Members of an inline namespace can be partially specialized, explicitly instantiated, or explicitly specialized as if they were members of the enclosing namespace.",
                    "Beginner-Friendly Explanation: It's a way to hide a version number from users. For example, `std::literals::string_literals` is an inline namespace, so you can use `std::string_literals` or just `std::literals` to access it."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "General syntax for an inline namespace.",
                            "code": "namespace outer {\n    inline namespace v1 {\n        // declarations\n    }\n}",
                            "explanations": [
                                "`v1` is an inline namespace inside `outer`.",
                                "Members of `v1` can be accessed as `outer::member` or `outer::v1::member`."
                            ]
                        },
                        {
                            "description": "C++20 nested inline namespace syntax.",
                            "code": "namespace A::B::inline C {\n    // declarations\n}",
                            "explanations": [
                                "Introduced in C++20.",
                                "Equivalent to `namespace A { namespace B { inline namespace C { ... } } }`."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Basic inline namespace for library versioning.",
                        "codeExamples": [
                            {
                                "description": "Simulating library versioning with inline namespaces.",
                                "code": "#include <iostream>\n\nnamespace Lib {\n    inline namespace v2 {\n        void print() { std::cout << \"Lib v2\\n\"; }\n    }\n    namespace v1 {\n        void print() { std::cout << \"Lib v1\\n\"; }\n    }\n}\n\nint main() {\n    Lib::print();      // calls v2::print\n    Lib::v1::print();  // calls v1::print\n    return 0;\n}",
                                "explanations": [
                                    "`v2` is an inline namespace, so its `print` is visible as `Lib::print`.",
                                    "`v1` is not inline, so it requires explicit qualification.",
                                    "The output shows v2's print is called by default."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "Lib v2\nLib v1",
                            "explanations": [
                                "The first call `Lib::print()` resolves to `Lib::v2::print`.",
                                "The second call `Lib::v1::print()` explicitly calls the v1 version."
                            ]
                        },
                        "explanations": [
                            "This pattern allows library authors to introduce new versions without breaking existing code that uses the unqualified name.",
                            "Users can still access older versions explicitly if needed."
                        ]
                    },
                    {
                        "description": "Inline namespace and ADL.",
                        "codeExamples": [
                            {
                                "description": "Inline namespace members found by ADL.",
                                "code": "#include <iostream>\n\nnamespace A {\n    inline namespace B {\n        struct X {};\n        void func(X) { std::cout << \"A::B::func called\\n\"; }\n    }\n}\n\nint main() {\n    A::X x;\n    func(x); // ADL finds A::B::func because B is inline\n    return 0;\n}",
                                "explanations": [
                                    "`X` is defined in the inline namespace `B` within `A`.",
                                    "ADL considers the inline namespace `B` as an associated namespace.",
                                    "The call to `func(x)` finds `A::B::func`."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "A::B::func called",
                            "explanations": [
                                "The function `func` is found via ADL.",
                                "It prints a message."
                            ]
                        },
                        "explanations": [
                            "Inline namespaces participate in ADL, making it easier to use functions without explicit qualification."
                        ]
                    }
                ],
                "commonCases": [
                    "Standard library implementation using inline namespaces for ABI versioning (e.g., `std::__1`, `std::__cxx11`).",
                    "Providing multiple implementations of the same API for different platforms or configurations.",
                    "Enabling seamless upgrades of a library by making the new version the default via an inline namespace."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Inline namespaces - https://en.cppreference.com/w/cpp/language/namespace#Inline_namespaces",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [namespace.def] section",
                    "C++ Stories - Inline Namespaces - https://www.cppstories.com/2018/08/inline-namespaces/"
                ]
            }
        ]
    },
    {
        "title": "Unnamed (Anonymous) Namespaces",
        "definitions": [
            "Core Definition: An unnamed namespace is a namespace definition without a name, defined as `namespace { ... }`. Its members have internal linkage and are unique to the translation unit.",
            "Technical Definition: An unnamed-namespace-definition behaves as if it were replaced by `inline namespace unique { /* empty body */ } using namespace unique;` where `unique` is a unique identifier per translation unit. Since C++11, all names declared in an unnamed namespace have internal linkage.",
            "Beginner-Friendly Explanation: An unnamed namespace is a way to say 'this code is private to this file.' It's like having a secret drawer in your desk that no one else can see. It's commonly used to replace the `static` keyword for file-local functions and variables."
        ],
        "lists": [
            {
                "title": "Unnamed Namespace Semantics",
                "definitions": [
                    "Core Definition: A namespace definition without a name, giving its members internal linkage.",
                    "Technical Definition: Syntax: `namespace { ... }` or `inline namespace { ... }` (C++11). The unnamed namespace is treated as having a unique name, and a using-directive is implicitly inserted into the enclosing namespace. Since C++11, all names declared in an unnamed namespace have internal linkage.",
                    "Beginner-Friendly Explanation: It's a way to make sure that the functions and variables you define can only be used in the same source file, preventing conflicts with other files."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "General syntax for an unnamed namespace.",
                            "code": "namespace {\n    int internalVar;\n    void internalFunc() { /* ... */ }\n}",
                            "explanations": [
                                "The namespace has no name.",
                                "Members are accessible without qualification in the same translation unit.",
                                "They have internal linkage (since C++11)."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Using an unnamed namespace for file-local functions.",
                        "codeExamples": [
                            {
                                "description": "Unnamed namespace to hide implementation details.",
                                "code": "#include <iostream>\n\nnamespace {\n    void helper() {\n        std::cout << \"Helper function called\\n\";\n    }\n}\n\nvoid publicFunc() {\n    helper(); // can call helper without qualification\n}\n\nint main() {\n    publicFunc();\n    // helper(); // if uncommented, this would work because it's in the same translation unit\n    return 0;\n}",
                                "explanations": [
                                    "`helper` is defined in an unnamed namespace.",
                                    "It can be called from `publicFunc` without qualification.",
                                    "It is not accessible from other translation units (if they existed)."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "Helper function called",
                            "explanations": [
                                "`publicFunc` calls `helper`, which prints the message."
                            ]
                        },
                        "explanations": [
                            "The unnamed namespace gives `helper` internal linkage, making it local to the file.",
                            "This is a common replacement for `static` functions."
                        ]
                    },
                    {
                        "description": "Unnamed namespace nested in a named namespace.",
                        "codeExamples": [
                            {
                                "description": "Internal helper inside a named namespace.",
                                "code": "#include <iostream>\n\nnamespace Lib {\n    namespace {\n        void internal() {\n            std::cout << \"Lib::internal\\n\";\n        }\n    }\n    void publicAPI() {\n        internal();\n    }\n}\n\nint main() {\n    Lib::publicAPI();\n    // Lib::internal(); // Error: not accessible\n    return 0;\n}",
                                "explanations": [
                                    "`internal` is in an unnamed namespace inside `Lib`.",
                                    "It is accessible within `Lib` but not from outside.",
                                    "`publicAPI` can call it."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "Lib::internal",
                            "explanations": [
                                "`publicAPI` calls `internal`, which prints the message."
                            ]
                        },
                        "explanations": [
                            "The unnamed namespace provides internal linkage for `internal`.",
                            "It is not part of the public interface of `Lib`."
                        ]
                    }
                ],
                "commonCases": [
                    "Defining helper functions that are only used within a single .cpp file.",
                    "Replacing `static` global variables and functions with a more idiomatic C++ construct.",
                    "Encapsulating implementation details of a library that should not be exposed to users."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Unnamed namespaces - https://en.cppreference.com/w/cpp/language/namespace#Unnamed_namespaces",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [namespace.unnamed] section",
                    "SEI CERT C++ Coding Standard - DCL59-CPP: Do not define an unnamed namespace in a header file - https://wiki.sei.cmu.edu/confluence/display/cplusplus/DCL59-CPP.+Do+not+define+an+unnamed+namespace+in+a+header+file"
                ]
            }
        ]
    },
    {
        "title": "Global Namespace and Scope Resolution",
        "definitions": [
            "Core Definition: The global namespace is the outermost namespace that contains all other namespaces and entities not declared in a named namespace. It is accessed using the scope resolution operator `::` with no preceding name.",
            "Technical Definition: The global namespace is the namespace that exists outside of any explicit namespace definition. Entities declared outside of any namespace belong to the global namespace. The `::` operator can be used to explicitly qualify a name in the global namespace, e.g., `::func()`.",
            "Beginner-Friendly Explanation: The global namespace is like the main folder on your computer. Everything that isn't inside a specific folder is in the main folder. You can access it explicitly with `::` if you need to distinguish it from a name in a namespace."
        ],
        "lists": [
            {
                "title": "Global Namespace Access",
                "definitions": [
                    "Core Definition: The top-level namespace that contains all other namespaces and global entities.",
                    "Technical Definition: The global namespace is the implicit namespace that encompasses the entire program. Names declared at global scope (outside any function or class) belong to the global namespace. Qualified lookup with `::` prefix accesses the global namespace.",
                    "Beginner-Friendly Explanation: It's the default namespace for everything that isn't put in a named namespace."
                ],
                "syntax": {
                    "codeExamples": [
                        {
                            "description": "Accessing the global namespace explicitly.",
                            "code": "int globalVar = 10;\n\nnamespace MyNS {\n    int globalVar = 20;\n    void func() {\n        int globalVar = 30;\n        // Access local\n        std::cout << globalVar << '\\n'; // 30\n        // Access namespace\n        std::cout << MyNS::globalVar << '\\n'; // 20\n        // Access global\n        std::cout << ::globalVar << '\\n'; // 10\n    }\n}",
                            "explanations": [
                                "`::globalVar` refers to the global variable.",
                                "`MyNS::globalVar` refers to the namespace member.",
                                "`globalVar` alone refers to the local variable."
                            ]
                        }
                    ]
                },
                "examples": [
                    {
                        "description": "Resolving name hiding with the global scope operator.",
                        "codeExamples": [
                            {
                                "description": "Accessing global variable from inside a namespace.",
                                "code": "#include <iostream>\n\nint value = 100;\n\nnamespace A {\n    int value = 200;\n    void print() {\n        std::cout << value << '\\n';      // A::value (200)\n        std::cout << ::value << '\\n';    // global value (100)\n    }\n}\n\nint main() {\n    A::print();\n    return 0;\n}",
                                "explanations": [
                                    "Inside `A::print`, unqualified `value` refers to `A::value`.",
                                    "`::value` refers to the global `value`.",
                                    "Both are printed."
                                ]
                            }
                        ],
                        "outputExample": {
                            "outputCode": "200\n100",
                            "explanations": [
                                "First line prints `A::value` (200).",
                                "Second line prints the global `value` (100)."
                            ]
                        },
                        "explanations": [
                            "The global scope operator allows explicit access to the global namespace even when a name is hidden by a namespace member."
                        ]
                    }
                ],
                "commonCases": [
                    "Disambiguating between a local variable and a global variable.",
                    "Accessing a global function that has been hidden by a namespace-scoped function.",
                    "Using `::` to ensure that a function call resolves to the global namespace, not a namespace member."
                ]
            },
            {
                "header": "References",
                "references": [
                    "cppreference.com - Namespaces - https://en.cppreference.com/w/cpp/language/namespace",
                    "ISO/IEC 14882:2020 (C++20 Standard) - [basic.scope.namespace] section",
                    "cplusplus.com - Namespaces - https://cplusplus.com/doc/tutorial/namespaces/"
                ]
            }
        ]
    }
]