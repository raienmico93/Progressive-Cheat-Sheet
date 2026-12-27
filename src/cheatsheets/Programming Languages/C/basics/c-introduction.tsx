import { type Components } from "../../../../components/Documentation"

export const CIntro: Components[] = [
    {
        title: 'What is C Language?',
        definitions: [
            `C is a powerful, general-purpose, high-level programming language developed by Dennis M. Ritchie at Bell Labs for developing the UNIX operating system.`,
            `The language was first implemented on the DEC PDP-11 computer in 1972.`,
            `In 1978, Brian Kernighan and Dennis Ritchie published the first widely accepted description of the language, commonly referred to as the K&R Standard.`,
            `The UNIX operating system, its compiler, and many UNIX applications were written entirely in C.`,
            `Over time, C became one of the most influential and widely used programming languages in the world.`
        ]
    }, {
        title: 'Why C Became Popular',
        definitions: [
            <>C gained widespread popularity because it offers:<ul>
                <li>Easy learning curve</li>
                <li>Structured programming approach</li>
                <li>Efficient and fast execution</li>
                <li>Low-level memory and hardware access</li>
                <li>Portability across multiple platforms</li>
            </ul></>,
            `Its balance between high-level programming features and low-level hardware control makes C extremely powerful for system programming and performance-critical applications.`
        ]
    }, {
        title: 'Important Facts About C',
        definitions: [
            `C was originally created to develop the UNIX operating system.`,
            `It evolved from the earlier **B programming language**.`,
            `The language was standardized by the **American National Standards Institute (ANSI)** in 1988.`,
            `UNIX was almost entirely written in C.`,
            `Many modern operating systems and software tools are still implemented in C.`,
            `Popular systems such as Linux and MySQL are largely written in C.`
        ]
    }, {
        title: 'Why Use the C Language?',
        definitions: [
            <>C was initially designed for system-level development because it can produce highly efficient machine code comparable to assembly language.<ul>
                <li>Today, C is widely used in:</li>
                <li>Operating Systems</li>
                <li>Compilers</li>
                <li>Assemblers</li>
                <li>Text Editors</li>
                <li>Print Spoolers</li>
                <li>Network Drivers</li>
                <li>Databases</li>
                <li>Utilities</li>
                <li>Interpreters</li>
                <li>Modern Software Applications</li>
            </ul></>,
            `C is often called the **mother language** because many modern programming languages such as C++, Java, and Python borrow syntax and concepts from it.`,
            <>The language also provides:<ul>
                <li>Fine-grained hardware control</li>
                <li>High execution speed</li>
                <li>Efficient memory management</li>
                <li>Excellent portability</li>
            </ul></>,
            `Although higher-level languages have become more common for application development, C remains essential in areas where performance, portability, and direct hardware interaction are critical.`
        ]
    }, {
        title: 'Advantages of C Language',
        definitions: [
            <><strong>1. Efficiency and Speed</strong> - C is highly efficient and executes programs quickly. It provides direct access to memory and hardware, making it suitable for high-performance applications.</>,
            <><strong>2. Portability</strong> - C programs can run on multiple platforms with little or no modification due to standardized compilers available across operating systems.</>,
            <><strong>3. Close to Hardware</strong> - C supports low-level programming features such as pointers and direct memory manipulation, making it ideal for system programming.</>,
            <><strong>4. Rich Standard Library</strong> - C includes a comprehensive standard library for: <ul>
                <li>Input and output operations</li>
                <li>String handling</li>
                <li>Mathematical calculations</li>
                <li>Memory management</li>
            </ul></>,
            <><strong>5. Structured Programming</strong> - Functions, loops, and conditional statements help developers write organized, modular, and maintainable code.</>,
            <><strong>6. Procedural Language</strong> - C follows the procedural programming paradigm, which simplifies many programming tasks.</>,
            <><strong>7. Versatility</strong> -  C can be used to develop: <ul>
                <li>Operating systems</li>
                <li>Embedded systems</li>
                <li>Compilers</li>
                <li>Device drivers</li>
                <li>Application software</li>
                <li>Firmware</li>
            </ul></>
        ]
    }, {
        title: 'Drawbacks of C Language',
        definitions: [
            <><strong>1. Manual Memory Management</strong> - Developers must manually allocate and free memory using functions like `malloc()` and `free()`.</>,
            <><strong>2. No Object-Oriented Features</strong> - C does not support object-oriented programming concepts such as classes and inheritance.</>,
            <><strong>3. No Garbage Collection</strong> - Memory cleanup must be performed manually, which may lead to memory leaks if not handled properly.</>,
            <><strong>4. No Built-in Exception Handling</strong> - C does not provide built-in exception handling mechanisms like modern programming languages.</>
        ]
    }, {
        title: 'Applications of C Language',
        definitions: [
            <><strong>System Programming</strong> - C is extensively used to build operating systems, kernels, and firmware.</>,
            <><strong>Embedded Systems</strong> - Microcontrollers and industrial automation systems commonly use C.</>,
            <><strong>Compiler Development</strong> - Many compilers and interpreters are implemented in C.</>,
            <><strong>Database Systems</strong> - C is used in database engines because of its speed and efficient memory handling.</>,
            <><strong>Networking Software</strong> - Routers, protocols, and networking tools are often developed using C.</>,
            <><strong>Game Development</strong> - Many game engines and gaming applications rely on C for performance optimization.</>,
            <><strong>Scientific Applications</strong> - Simulation software, numerical analysis tools, and scientific computing systems frequently use C.</>,
            <><strong>Text Editors and IDEs</strong> - Popular editors like Vim and Emacs were developed using C.</>
        ]
    }
]

/*
# Getting Started with C Programming

To learn C effectively, it is important to understand the structure of a C program.

A typical C program contains the following components:

---

# 1. Header Files

Header files contain declarations for functions, constants, and macros.

Commonly used header files include:

## `stdio.h`

Provides input and output functions such as `printf()` and `scanf()`.

```c
#include <stdio.h>
```

## `stdlib.h`

Contains utility functions like memory allocation and random number generation.

```c
#include <stdlib.h>
```

## `math.h`

Provides mathematical functions such as `sqrt()`, `sin()`, and `cos()`.

```c
#include <math.h>
```

## `string.h`

Used for string manipulation functions like `strcpy()` and `strlen()`.

```c
#include <string.h>
```

## `ctype.h`

Contains character handling functions such as `isalpha()` and `isdigit()`.

```c
#include <ctype.h>
```

## `stdbool.h`

Defines Boolean values `true` and `false`.

```c
#include <stdbool.h>
```

## `time.h`

Provides date and time functions.

```c
#include <time.h>
```

## `limits.h`

Defines implementation-specific limits for integer types.

```c
#include <limits.h>
```

---

# 2. Macros and Constants

Macros and constants allow reusable values throughout the program.

## Example

```c
#include <stdio.h>

#define PI 3.14159

int main() {
    float radius = 5.0;
    float area = PI * radius * radius;

    printf("Area of the circle: %f\n", area);

    return 0;
}
```

## Output

```text
Area of the circle: 78.539749
```

---

# 3. Global Declarations

Global variables and function declarations can be accessed throughout the program.

## Example

```c
#include <stdio.h>

// Global variable declaration
int globalVariable;

int main() {

    return 0;
}
```

---

# 4. Main Function

Every C program must contain a `main()` function because it serves as the entry point of the program.

## Example

```c
int main() {
    float radius = 5.0;
    float area = PI * radius * radius;

    printf("Area of the circle: %f\n", area);

    return 0;
}
```

---

# 5. Functions in C

Functions help organize code into reusable blocks.

## Example

```c
#include <stdio.h>

// Function declaration
void sampleFunction();

int main() {

    // Function call
    sampleFunction();

    return 0;
}

// Function definition
void sampleFunction() {

    printf("This is a sample function.\n");
}
```

---

# C Source Files

C programs are typically written in one or more text files with the `.c` extension.

Examples:

* `hello.c`
* `program.c`

You can write C programs using editors such as:

* Vim
* Vi
* Visual Studio Code
* Code::Blocks
* Dev-C++
* Sublime Text

---

# Conclusion

C remains one of the most influential programming languages in computer science. Its speed, portability, efficiency, and close interaction with hardware make it indispensable for system programming, embedded systems, compilers, and performance-critical applications.

Learning C provides a strong foundation for understanding modern programming languages and computer architecture.
*/