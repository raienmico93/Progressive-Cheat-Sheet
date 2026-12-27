import { type Components } from "../../../../components/Documentation"

export const CPPTemplates: Components[] = [
    {
        title: 'What is Templates?', definitions: [
            `C++ templates are a powerful feature enabling generic programming.`,
            `They allow you to write a single function or class that works with multiple, interchangeable data types without rewriting the code.`,
        ]
    }, {
        title: 'Function Templates', definitions: [
            `Function templates act as a blueprint for a family of functions.`,
            `Instead of writing separate overloaded functions for int, double, or char, you define a single function with a placeholder type.`
        ],
        example: {
            codeExample: {
                code: `#include <iostream>

// Template definition
template <typename T>
T findMax(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    // Compiler automatically deduces types
    std::cout << findMax(10, 20)    << "\\n";    // Output: 20 (int)
    std::cout << findMax(3.14, 1.5) << "\\n";    // Output: 3.14 (double)
    std::cout << findMax('a', 'z')  << "\\n";    // Output: z (char)
    
    return 0;
}`
            },
            outputExample: {outputCode: `20\n3.14\nz`},
            explanations: [
                `template <typename T> tells the compiler that a template is being defined and T is a placeholder for a generic data type.`,
                `When you call findMax(10, 20), the compiler sees the arguments are integers and generates a hidden version of findMax specifically for int.`,
                `Note: You can also use template <class T>. typename and class mean the same thing in this context.`
            ]
        }
    }, {
        title: 'Class Templates', definitions: [
            `Class templates define a blueprint for a generic class.`,
            `They are heavily used in the C++ Standard Library (STL) to create data structures like vectors, queues, and stacks that can hold any data type.`
        ],
        example: {
            codeExample: {
                code: `#include <iostream>

// Template definition
template <typename T>
class Box {
    private:
        T content;
    public:
        Box(T val) : content(val) {}
        
        T getContent() {
            return content;
        }
};

int main() {
    // Instantiate with specific data types
    Box<int> intBox(123);
    Box<std::string> strBox("Templates");
    
    std::cout << intBox.getContent() << "\\n"; // Output: 123
    std::cout << strBox.getContent() << "\\n"; // Output: Templates
    
    return 0;
}`
            },
            outputExample: {outputCode: `123\nTemplates`}, explanations: [
                `The template <typename T> prefix applies to the class definition. `,
                `T is used inside the class as the data type for the private member content and return types.`,
                `Unlike function templates where the compiler can deduce the type from function arguments, you must explicitly declare the type in angle brackets when creating an object of a class template (e.g., Box<int>).`
            ]
        }
    }, {
        title: 'Template Parameters', lists: [
            {
                title: 'Type Template Parameters', definitions: [
                    `Acts as a placeholder for a specific data type (e.g., int, double, or custom classes).`,
                    `Defined using the typename or class keywords.`
                ],
                example: {
                    codeExample: {
                        code: `#include <iostream>\nusing namespace std;\n\ntemplate <typename T>
T add(T a, T b) {\n    return a + b;\n}\n
int main() {\n    cout << add<int>(5, 10)       << "\\n";   // 15 \n    cout << add<double>(3.1, 4.2) << "\\n";   // 7.3\n}`
                    },
                    outputExample: {outputCode: `15\n7.3`},
                    explanations: [
                        `T is an abstract placeholder.`,
                        `When add<int> is called, the compiler generates a version of the function replacing T with int.`,
                    ]
                }
            }, {
                title: 'Non-Type Template Parameters', definitions: [
                    `Acts as a placeholder for a constant value (e.g., integers, pointers, or enums) rather than a type.`,
                    `These values are resolved at compile-time.`
                ],
                example: {
                    codeExample: {
                        code: `#include <iostream>\nusing namespace std;\n
template <typename T, int Size>\nclass FixedArray {\n    T data[Size]; // Size is a compile-time constant\n};\n
int main() {\n    FixedArray<int, 100> arr1; // Creates an array of 100 integers\n    FixedArray<char, 50> arr2; // Creates an array of 50 characters\n}`
                    },
                    explanations: [
                        `Size is evaluated during compilation.`,
                        `It allows arrays or structures to hardcode their bounds based on the template argument, removing the need for dynamic memory allocation.`,
                    ]
                }
            }, {
                title: 'Template Template Parameters', definitions: [
                    `Acts as a placeholder for an entirely different template class. `,
                    `It allows a template to accept a container type without strictly defining what that container holds.`
                ],
                example: {
                    codeExample: {
                        code: `#include <iostream>\nusing namespace std;\n
template <typename T, template <typename> class Container>
class Collection {\n    Container<T> items;\n};\n
int main() {\n    // std::vector takes one template type, so it fits template <typename>\n    Collection<int, std::vector> intCollection;\n}`
                    },
                    outputExample: {outputCode: `15\n7.3`},
                    explanations: [
                        `Container is a template itself.`,
                        `It is declared as template <typename> class, meaning it expects a template that takes one type parameter (like std::vector, std::list, or std::deque).`,
                    ]
                }
            }
        ]
    }, {
        title: 'Template Specialization', definitions: [
            `C++ Template Specialization allows you to define custom implementations of a function or class template for specific data types.`,
            `It provides a way to override generic logic when a primary template's default behavior is inefficient, incorrect, or requires type-specific optimization.`
        ], lists: [
            {
                title: 'Full (Explicit) Template Specialization',
                definitions: [
                    `Provides a completely bespoke implementation for a specific, concrete data type.`,
                    `All template parameters are explicitly defined.`
                ],
                example: {
                    codeExample: {
                        code: `#include <iostream>
using namespace std;

// 1. Primary Template (General logic for all types)
template <typename T>
class DataProcessor {
public:
    void process(T value) {
        cout << "Generic processing: " << value << endl;
    }
};

// 2. Full Specialization for 'char'
template <>
class DataProcessor<char> {
public:
    void process(char value) {
        cout << "Specialized char processing (ASCII): " << (int)value << endl;
    }
};

int main() {
    DataProcessor<int> intProcessor;
    intProcessor.process(42);       // Output: Generic processing: 42

    DataProcessor<char> charProcessor;
    charProcessor.process('A');     // Output: Specialized char processing (ASCII): 65
    return 0;
}
`
                    },
                    outputExample: {outputCode: `Generic processing: 42\nSpecialized char processing (ASCII): 65`},
                    explanations: [
                        `The compiler sees DataProcessor<char> and realizes there is an exact match for template<> class DataProcessor<char>.`,
                        `It bypasses the primary template entirely and runs the specialized version.`
                    ]
                }, 
            }, {
                title: 'Partial Template Specialization', definitions: [
                    `Customizes a template for a subset of types or conditions. `,
                    `You fix some template parameters while leaving others generic. `,
                    `This is primarily used with class templates (partial specialization is not allowed for standalone function templates).`
                ], examples: [
                    {
                        codeExample: {
                            description: 'Class Template (Partial Specialization)',
                            code: `#include <iostream>
using namespace std;

// 1. Primary Template (Two generic types)
template <typename T, typename U>
class KeyValuePair {
    public:
        KeyValuePair(T k, U v) {
            cout << "Generic Pair - Key: " << k << ", Value: " << v << endl;
        }
};

// 2. Partial Specialization (When the Value 'U' is specifically an 'int')
template <typename T>
class KeyValuePair<T, int> {
    public:
        KeyValuePair(T k, int v) {
            cout << "Specialized Pair (Value is int) - Key: " << k << ", Value: " << v << endl;
        }
};

int main() {
    KeyValuePair<string, double> p1("Pi", 3.14);
    KeyValuePair<string, int> p2("Age", 30);
    return 0;
}
`
                        },
                        outputExample: {outputCode: `Generic Pair - Key: Pi, Value: 3.14\nSpecialized Pair (Value is int) - Key: Age, Value: 30`},
                        explanation: `When instantiating KeyValuePair<string, int>, the compiler matches the second parameter to int and uses the partially specialized template, while still leaving the first parameter T completely generic for the user to define.`
                    }
                ]
            }
        ]
    }, {
        title: '',
        definitions: [
            ``,
            ``
        ],
        example: {
            codeExample: {
                code: ``
            },
            outputExample: {outputCode: ``},
            explanations: [
                ``,
                ``,
                ``
            ]
        }
    }
]
