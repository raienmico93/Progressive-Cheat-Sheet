import { type Components } from "../../../../components/Documentation"

export const CStructure: Components[] = [
    {
        title: 'Overview',
        definitions: [
            `A typical C program contains several important sections that work together to create a complete and functional application. Some sections are mandatory, while others are optional depending on the program’s complexity, readability, and requirements.`,
            'Every C program generally begins with one or more **preprocessor directives** such as `#include` statements and must contain a `main()` function, which serves as the entry point of the program.',
            <>In addition to the main() function, a C program may also contain:<ul>
                <li>Header files</li>
                <li>Macros and constants</li>
                <li>Global variable declarations</li>
                <li>Function declarations</li>
                <li>User-defined functions</li>
                <li>Comments</li>
            </ul></>,
            `Understanding the structure of a C program is essential for writing organized, maintainable, and efficient code.`
        ]
    }, {
        title: 'Basic Structure of a C Program',
        definition: <>A typical C program consists of the following sections:<ul>
            <li>Preprocessor Section</li>
            <li>Global Declaration Section</li>
            <li>main() Function</li>
            <li>User-Defined Functions (Subroutines)</li>
            <li>Comments</li>
        </ul></>,
        lists: [
            {
                title: '1.1. The Preprocessor Section',
                definitions: [
                    `The C compiler provides several built-in library files called **header files**, which have the .h extension.`,
                    `Header files contain predefined functions, macros, and declarations that can be used in a C program.`,
                    'To include a header file in a program, the `#include` directive is used.'
                ],
                example: {
                    codeExample: {code: `#include <stdio.h>`},
                    explanation: 'The `#include` statement is called a **preprocessor directive** because it is processed before actual compilation begins.'
                },
                table: {
                    caption: 'Common Header Files in C', equalWidth: true,
                    th: ['Header File', 'Purpose'],
                    td: [
                        ['stdio.h', 'Input and output functions (`printf`, `scanf`)'],
                        ['string.h', 'String manipulation functions'],
                        ['math.h', 'Mathematical functions'],
                        ['stdlib.h', 'Memory allocation and utility functions'],
                        ['ctype.h', 'Character handling functions'],
                        ['time.h', 'Date and time functions'],
                    ]
                }
            }, {
                title: '1.2. Preprocessor Directives in C',
                definitions: [
                    <>Apart from `#include`, C also provides other important preprocessor directives such as:<ul>
                        <li>#define</li>
                        <li>#ifdef</li>
                        <li>#ifndef</li>
                        <li>#endif</li>
                    </ul></>,
                    `These directives help define constants, macros, and conditional compilation rules.`
                ],
                examples: [
                    {
                        description: 'Defining Constants Using `#define`',
                        codeExample: {
                            description: 'The `#define` directive is used to define symbolic constants.',
                            code: `#define PI 3.14159`,
                            explanation: 'Once defined, the constant can be used throughout the program.'
                        }
                    }, {
                        description: 'Program Using Constant',
                        codeExample: {
                            code: `#include <stdio.h>

#define PI 3.14159

int main() {
    int radius = 5;
    float area = PI * radius * radius;

    printf("Area: %f", area);

    return 0;
}`
                        },
                        outputExample: {outputCode: `Area: 78.539749`}
                    }
                ]
            }, {
                title: '1.3. Macros in C',
                definitions: [
                    'Macros are also created using the `#define` directive. ',
                    `They behave similarly to functions but are expanded directly by the preprocessor before compilation.`,
                    `Macros are generally faster than functions because they avoid function-call overhead.`
                ],
                examples: [
                    {
                        description: 'Macro Definition',
                        codeExample: {
                            code: `#define AREA(r) (PI * r * r)`
                        }
                    }, {
                        description: 'Program Using Macro',
                        codeExample: {
                            code: `#include <stdio.h>

#define PI 3.14159
#define AREA(r) (PI * r * r)

int main() {

    int radius = 5;
    float area = AREA(radius);

    printf("Area: %f", area);

    return 0;
}`
                        },
                        outputExample: {outputCode: `Area: 78.539749`}
                    }
                ]
            }, {
                title: 'The `main()` Function',
                definitions: [
                    'Every C program must contain a `main()` function because it acts as the starting point of program execution.',
                    'When a C program runs, the compiler first looks for the `main()` function.',
                    'A C program may contain many functions, but execution always begins from `main()`.'
                ],
                example: {
                    syntax: {codeSyntax: `int main() {\n    // Statements\n    return 0;\n}`},
                    codeExample: {
                        code: `#include <stdio.h>\n\nint main() {\n\n    printf("Hello, World!\\n");\n\n    return 0;\n}`
                    },
                    outputExample: {outputCode: `Hello, World!`}
                }
            }
        ]
    }
]

/*

# Important Points About `main()`

* It is mandatory in every C program.
* It can contain:

  * Variable declarations
  * Loops
  * Conditional statements
  * Function calls
* Every statement usually ends with a semicolon (`;`).
* The `return 0;` statement indicates successful program execution.



# Return Type of Functions
In C, every function has a return type.
The return type specifies the type of value returned by the function.
The `main()` function usually returns an integer value.

int main()
```

Older C compilers allowed omission of the return type, which defaulted to `int`, but modern compilers generate warnings for this practice.

---

# 3. Global Declaration Section

The global declaration section contains:

* Global variables
* Function declarations
* User-defined data types

Variables declared globally can be accessed by all functions in the program.

---

# Example: Global Variables
int total = 0;
float average = 0.0;

---

# Function Forward Declaration

A function declaration tells the compiler about a function before its actual definition appears.

## Example

```c id="7t4h7q"
float area(float height, float width);
```

This is also called a **function prototype** or **forward declaration**.

---

# 4. User-Defined Functions (Subroutines)

Large programs are divided into smaller reusable functions for better readability and maintainability.

These functions are known as **user-defined functions** or **subroutines**.

Functions can be called from:

* `main()`
* Other functions

---

# Advantages of Using Functions

* Improves code readability
* Encourages code reuse
* Simplifies debugging
* Reduces redundancy
* Makes maintenance easier

---

# Example of User-Defined Function

```c id="xv56xy"
#include <stdio.h>

void displayMessage();

int main() {

    displayMessage();

    return 0;
}

void displayMessage() {

    printf("Welcome to C Programming!");
}
```

---
*/