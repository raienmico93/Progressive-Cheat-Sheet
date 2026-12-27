import { type Components } from "../../../../components/Documentation"

export const CPPPreprocessor: Components[] = [
    {
        title: 'What is Preprocessor?',
        definitions: [
            `The C++ preprocessor is a text-processing phase that alters your source code before actual compilation begins.`,
            `Operating through directives starting with #, it manages file inclusions, macro replacements, and conditional compilation.`,
            `Directives are not C++ statements and do not require semicolons.`
        ]
    }, {
        title: '#include (File Inclusion)', definition: 'Inserts the contents of another file directly into the current translation unit.',
        definitions: [
            `<file>: Searches standard library paths.`,
            `"file": Searches the local directory first.`
        ],
        example: {codeExample: {code: `#include <iostream>  // Includes standard I/O stream library\n#include "my_lib.h"  // Includes a user-defined header file`},}
    }, {
        title: '#define (Macro Definitions)', definition: 'Creates a macro, mapping a name to a constant value or a snippet of code.',
        definitions: [
            `Constant Macro: Text replacement for variables.`,
            `Function Macro: Acts like a small function.`
        ],
        example: {
            codeExample: {
                code: `#include <iostream>\n
#define PI 3.14159                    // Constant macro
#define SQUARE(x) ((x) * (x))         // Function macro with safe parentheses

int main() {
    float area = PI * SQUARE(5);          // Preprocessor expands to: 3.14159 * ((5) * (5))
    std::cout << area;

    return 0;
}`
            },
            outputExample: {outputCode: `78.5397`},
        }
    }, {
        title: '#undef (Undefine a Macro)', definition: 'Cancels or "undefines" a previously defined macro.',
        example: {
            codeExample: {
                code: `// Online C++ compiler to run C++ program online
#include <iostream>

#define TIMEOUT 100      // ... code using TIMEOUT ...
#undef TIMEOUT           // Undefines TIMEOUT so it can be redefined

int main() {
    std::cout << TIMEOUT; // Error when TIMEOUT becomes undefined
    return 0;
}`
            },
        }
    }, {
        title: 'Conditional Compilation', definition: 'Compiles specific code blocks only if a certain macro is defined (#ifdef) or not defined (#ifndef).',
        lists: [
            {
                title: '#ifdef (If Defined)', definition: 'Evaluates to true if the specified macro is currently defined.',
                example: {
                    codeExample: {code: `#include <iostream>\n\n#define DEBUG_MODE\n
int main() {\n
    #ifdef DEBUG_MODE
        std::cout << "Debug: Program is running in debug mode.\\n";
    #endif\n
    return 0;
}`},
                    outputExample: {outputCode: `Debug: Program is running in debug mode.`},
                    explanation: `Because DEBUG_MODE is defined, the preprocessor includes the cout statement before passing the code to the compiler.`
                }
            }, {
                title: '#ifndef (If Not Defined)', definition: 'Evaluates to true if the specified macro is not currently defined. Very commonly used for "Include Guards" to prevent duplicate class definitions.',
                example: {
                    codeExample: {code: `#include <iostream>\n\n#ifndef CONFIG_VALUE\n    #define CONFIG_VALUE 100\n#endif\n
int main() {
    std::cout << CONFIG_VALUE;\n
    return 0;
}`},
                    outputExample: {outputCode: `100`},
                    explanation: `If CONFIG_VALUE hasn't been defined yet, the preprocessor will define it as 100. This is helpful for assigning default configuration values.`
                }
            }, {
                title: '#if (If)', definition: 'Evaluates a constant mathematical expression. If the expression evaluates to a non-zero value (true), the block is compiled.',
                example: {
                    codeExample: {code: `#include <iostream>\n\n#define PLATFORM_MAC 1\n
int main() {
    #if PLATFORM_MAC == 1\n        std::cout << "Compiling for macOS.\\n";\n    #endif\n
    return 0;
}`},
                    outputExample: {outputCode: `Compiling for macOS.`},
                    explanation: `The preprocessor evaluates whether PLATFORM_MAC equals 1. Since it does, the macOS output statement is included.`
                }
            }, {
                title: '#else', definition: 'Acts as a fallback, executing if the preceding #ifdef, #ifndef, or #if conditions are evaluated as false.',
                example: {
                    codeExample: {code: `#include <iostream>

#define VERSION 2

int main() {
    #if VERSION == 3
        std::cout << "Using v3 features.\\n";
    #else
        std::cout << "Using legacy v2 features.\\n";
    #endif
    
    return 0;
}`},
                    outputExample: {outputCode: `Using legacy v2 features.`},
                    explanation: `Since VERSION is not 3, the preprocessor ignores the first block and instead passes the code inside the #else block to the compiler.`
                }
            }, {
                title: '#elif (Else If)', definition: 'Combines else and if to check secondary conditions if the preceding #if or #elif blocks are false.',
                example: {
                    codeExample: {code: `#include <iostream>\n\n#define LANG_ES\n
int main() {
    #ifdef LANG_EN
        std::cout << "Hello!\\n";
    #elif defined(LANG_ES)
        std::cout << "¡Hola!\\n";
    #else
        std::cout << "Greeting unknown.\\n";
    #endif\n
    return 0;
}`},
                    outputExample: {outputCode: `¡Hola!`},
                    explanation: `The first #ifdef evaluates to false, so it checks #elif defined(LANG_ES). Since LANG_ES is defined, it outputs "¡Hola!".`
                }
            }, {
                title: '#endif', definition: 'Marks the mandatory termination point of any #if, #ifdef, or #ifndef conditional block.',
                example: {
                    codeExample: {code: `#ifdef LOGGING_ENABLED\n    // Code block\n#endif `},
                    explanation: `The #endif informs the preprocessor that the conditional block initiated by #ifdef is now complete.`
                }
            },
        ]
    }, {
        title: 'Inclusion Guards', definition: 'A combination of directives used to prevent a header file from being included multiple times in the same file, which would result in redefinition errors.',
        example: {
            codeExample: {
                code: `#ifndef HEADER_NAME_H
#define HEADER_NAME_H

// Header file contents go here

#endif`
            },
            explanations: [
                `The first time the file is included, HEADER_NAME_H is not defined, so it processes the file and defines the macro. `,
                `If included again, the preprocessor skips the entire block because HEADER_NAME_H is now defined.`
            ]
        }
    }, {
        title: '#error (Error Directive)', definition: 'Forces the preprocessor to stop the compilation process and display a custom error message.',
        example: {
            codeExample: {
                code: `#if __cplusplus < 201703L\n    #error "C++17 or later is required to compile this project!"\n#endif`
            },
            explanation: `If the compiler is configured to use an older C++ standard (meaning the predefined __cplusplus value is less than the C++17 requirement), the preprocessor will halt the build and print the specified error string.`
        }
    }, {
        title: 'Line Control & Pragma', definition: '#line overrides the current line number and filename for compiler error reporting. #pragma provides additional, compiler-specific information or instructions (such as disabling specific warnings).',
        example: {
            codeExample: {
                code: `#line 200 "CoreLogic.cpp"\n#pragma once`
            },
            explanations: [
                `#line 200 forces the compiler to treat the next line as line 200 of "CoreLogic.cpp".`,
                `The #pragma once directive is a modern, one-line version of an inclusion guard that ensures a header is compiled only once.`
            ]
        }
    }, {
        title: '', 
        lists: [
            {
                title: '', definition: '',
                example: {
                    codeExample: {
                        code: ``
                    },
                    outputExample: {outputCode: ``},
                    explanation: ``
                }
            }, 
        ]
    }, 
]

export const CPPPredefinedMacros: Components[] = [
    {
        title: 'What is Predefined Macros?', definitions: [
            `C++ predefined macros are built-in directives provided by the compiler to give information about the translation unit.`, 
            `They are essential for writing portable code, debugging, and conditional compilation`],
    }, {
        title: 'Standard Predefined Macros',
        lists: [
            {
                title: '__cplusplus', definition: 'Returns an integer representing the C++ language version currently being compiled.',
                example: {
                    codeExample: {code: `if (__cplusplus >= 202002L) { \n    cout << "C++20" << endl; \n}`},
                    outputExample: {outputCode: `C++20`},
                    explanation: 'Used to conditionally compile features based on C++ standards (e.g., 201703L for C++17).'
                }
            }, {
                title: '__LINE__', definition: 'Expands to the current line number of the file (integer).',
                example: {
                    codeExample: {code: `#include <iostream>\n\nint main() {\n    std::cout << "Error Line: " << __LINE__ << std::endl;\n    return 0;\n}`},
                    outputExample: {outputCode: `4`},
                    explanation: 'Useful for logging and debugging exactly where code execution reaches.'
                }
            }, {
                title: '__FILE__', definition: 'Expands to the name of the current source file as a string literal.',
                example: {
                    codeExample: {code: `#include <iostream>\n\nint main() {\n    std::cout << __FILE__ << std::endl;\n    return 0;\n}`},
                    outputExample: {outputCode: `/tmp/eyDvgMdRYq/main.cpp`},
                    explanation: 'Helps track which file threw an exception or triggered a log event.'
                }
            }, {
                title: '__DATE__', definition: 'Expands to the current compilation date in the format Mmm dd yyyy (string).',
                example: {
                    codeExample: {code: `#include <iostream>\n\nint main() {\n    std::cout << __DATE__ << std::endl;\n    return 0;\n}`},
                    outputExample: {outputCode: `Jun 1 2026`},
                    explanation: 'Useful for embedding a build timestamp into your application binary.'
                }
            }, {
                title: '__TIME__', definition: 'Expands to the compilation time in the format hh:mm:ss (string).',
                example: {
                    codeExample: {code: `#include <iostream>\n\nint main() {\n    std::cout << __TIME__ << std::endl;\n    return 0;\n}`},
                    outputExample: {outputCode: `11:27:54`},
                    explanation: 'Works alongside __DATE__ to provide precise build timestamps.'
                }
            }, 
        ]
    }, {
        title: 'Function & Class Identification Macros',
        lists: [
            {
                title: '__func__', definition: 'Expands to the name of the current function as a static const char*.',
                example: {
                    codeExample: {code: `#include <iostream>\n
void calculateData() {\n    std::cout << "Inside function: " << __func__ << std::endl;\n}\n
int main() {\n    calculateData();\n    return 0;\n}`},
                    outputExample: {outputCode: `Inside function: calculateData`},
                    explanation: 'Essential for automated tracing and logging without hardcoding names.'
                }
            }, {
                title: '__FUNCTION__', definition: 'Microsoft specific (MSVC) equivalent to __func__. Standard in older GCC versions.',
                example: {
                    codeExample: {code: `#include <iostream>\n
void calculateData() {\n    std::cout << "Inside function: " << __FUNCTION__ << std::endl;\n}\n
int main() {\n    calculateData();\n    return 0;\n}`},
                    outputExample: {outputCode: `Inside function: calculateData`},
                    explanation: 'Kept mostly for backward compatibility.'
                }
            }, {
                title: '__PRETTY_FUNCTION__ (GCC/Clang extension)', definition: 'Provides the function name plus its full signature and return type.',
                example: {
                    codeExample: {code: `#include <iostream>\n
void calculateData() {\n    std::cout << "Inside function: " << __PRETTY_FUNCTION__ << std::endl;\n}\n
int main() {\n    calculateData();\n    return 0;\n}`},
                    outputExample: {outputCode: `Inside function: void calculate()`},
                    explanation: 'Great for heavy template debugging.'
                }
            }, {
                title: '__FUNCSIG__ (MSVC extension)', definition: 'Provides the decorated function signature as a string literal.',
                example: {
                    codeExample: {code: `class MyClass {
public:
    void myMethod() {
        std::cout << "Sig: " << __FUNCSIG__ << std::endl;
        std::cout << "Name: " << __FUNCDNAME__ << std::endl;
    }
};
// Output (MSVC): 
// Sig: void __thiscall MyClass::myMethod(void)
// Name: ?myMethod@MyClass@@QAEXXZ`},
                    explanation: 'Useful in Windows environments for low-level debugging, error reporting, or interfacing with C++ exception handlers'
                }
            }
        ]
    }
]
/*
void test() { std::cout << __FUNCSIG__; }Outputs void __cdecl test(void). 
*/