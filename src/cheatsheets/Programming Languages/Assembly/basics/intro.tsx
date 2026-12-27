import { type Components } from "../../../../components/Documentation"

export const AsmIntro: Components[] = [
    {
        title: 'What is Assembly Language?',
        definitions: [
            `Every computer contains a microprocessor (CPU) that controls the computer's arithmetic, logical, and control operations.`,
            <>Each processor family has its own collection of instructions used to perform tasks such as:<ul>
                <li>Reading input from a keyboard</li>
                <li>Displaying information on a screen</li>
                <li>Performing calculations</li>
                <li>Accessing memory and devices</li>
            </ul></>,
            `These instructions are called machine language instructions.`,
            `A processor directly understands only machine language, which consists of binary values (1s and 0s). However, machine language is difficult for humans to read and write because it is complex and hard to understand.`,
            `To solve this problem, assembly language was created. Assembly language is a low-level programming language designed for a specific processor family that uses symbolic names and readable instructions instead of raw binary code.`
        ],
        example: {
            codeExamples: [
                {description: 'Machine language', code: `10110000 01100001`},
                {description: 'Assembly language', code: `MOV AL, 61H`}
            ],
            explanation: 'Assembly language makes programming easier while still providing direct control over hardware.'
        }
    }, {
        title: 'Advantages of Assembly Language',
        definitions: [
            `Hardware Mastery: Delivers precise hardware control and highly optimized code by allowing direct access to system registers.`,
            `Resource Efficiency: Ensures minimal memory usage and faster execution times through granular, low-level resource management.`,
            `Specialized Application: Ideal for programming microcontrollers, sensors, and other embedded systems.`,
            `System-Level Development: Essential for building foundational elements like operating system kernels, device drivers, and controllers.`,
            `Cybersecurity & Reversing: Serves as a vital tool for security research, uncovering vulnerabilities, and reverse-engineering.`
        ]
    }, {
        title: 'Disadvantages of Assembly Language',
        definitions: [
            `Steep Learning Curve: Complex and challenging to learn, presenting a high barrier to entry for beginners.`,
            `Zero Portability: Highly machine-dependent; code written for one processor architecture rarely works on another.`,
            `Poor Maintainability: Cumbersome and lengthy, making large-scale projects difficult to maintain over time.`,
            `Time-Consuming: Requires writing significantly more lines of code to achieve basic tasks compared to higher-level languages.`,
            `Difficult Debugging: Finding and fixing errors is a painstaking process due to the lack of built-in abstractions.`
        ]
    }, {
        title: 'Basic Features of PC Hardware',
        definitions: [
            <>The main internal components of a computer include:<ul>
                <li>Processor (CPU) – Executes instructions</li>
                <li>Memory (RAM) – Stores data and programs</li>
                <li>Registers – Small storage locations inside the CPU</li>
            </ul></>,
            <>Before a program runs:<ul>
                <li>The program is loaded from external storage into memory.</li>
                <li>The CPU reads the instructions.</li>
                <li>The CPU executes them.</li>
            </ul></>
        ]
    }, {
        title: 'Units of Computer Storage',
        definitions: [
            `The smallest unit of storage is a bit.`,
            <>A bit has only two possible values:<ul>
                <li>1 (ON)</li>
                <li>0 (OFF)</li>
            </ul></>,
            `A collection of 8 bits forms a byte.`
        ],
        table: {
            equalWidth: true,
            caption: 'Common data sizes',
            th: ['Data Type', 'Size'],
            td: [
                ['Word', '2 bytes'],
                ['Doubleword', '4 bytes (32 bits)'],
                ['Quadword', '8 bytes (64 bits)'],
                ['Paragraph', '16 bytes (128 bits)'],
                ['Kilobyte (KB)', '1,024 bytes'],
                ['Megabyte (MB)', '1,048,576 bytes'],
            ]
        }
    }, {
        title: 'Parity Bit',
        definitions: [
            `A parity bit is an additional bit used for basic error detection.`,
            <>Its purpose is to make the number of 1 bits either:<ul>
                <li>Odd (odd parity), or</li>
                <li>Even (even parity)</li>
            </ul></>,
            <>If the parity does not match the expected value, the system assumes an error may have occurred due to:<ul>
                <li>Hardware failures</li>
                <li>Electrical interference</li>
                <li>Data transmission problems</li>
            </ul></>
        ]
    }, {
        title: 'Binary Number System',
        definitions: [
            `The binary system uses base 2 and contains only two digits: 0 and 1`,
            `Each position in a binary number represents a power of 2.`,
            `For an 8-bit binary number:`
        ],
        table: {
            equalWidth: true,
            th: ['Bit Position', '7', '6', '5', '4', '3', '2', '1', '0'],
            td: [['Position value', '128', '64', '32', '16', '8', '4', '2', '1']]
        },
        example: {
            codeExamples: [
                {code: `11111111`},
                {description: 'Calculation', code: `11111111 = 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1\n         = 255`},
                {description: 'Output', code: `11111111₂ = 255₁₀`}
            ],
        }
    }, {
        title: 'Hexadecimal Number System',
        definitions: [
            'The hexadecimal system uses base 16.', 
            <>It contains: 0–9 and A–F, where: <ul>
                <li>A = 10</li>
                <li>B = 11</li>
                <li>C = 12</li>
                <li>D = 13</li>
                <li>E = 14</li>
                <li>F = 15</li>
            </ul></>,
            `Hexadecimal is commonly used because it provides a shorter and more readable representation of binary values.`
        ],
        table: {
            equalWidth: true,
            caption: 'Decimal, Binary, and Hexadecimal Comparison',
            th: ['Decimal', 'Binary', 'Hex'],
            td: [
                ['0',  '0000', '0'],
                ['1',  '0001', '1'],
                ['2',  '0010', '2'],
                ['3',  '0011', '3'],
                ['10', '1010', 'A'],
                ['15', '1111', 'F'],
            ]
        }
    }, {
        title: 'Binary to Hexadecimal Conversion',
        definition: 'Group binary digits into sets of four from right to left.',
        example: {
            codeExamples: [
                {code: `1000 1100 1101 0001`},
                {description: 'Conversion:', code: `1000 = 8\n1100 = C\n1101 = D\n0001 = 1`},
                {description: 'Result', code: `1000110011010001₂ = 8CD1₁₆`}
            ]
        }
    }, {
        title: 'Hexadecimal to Binary Conversion',
        definition: 'Replace each hexadecimal digit with its 4-bit binary equivalent.',
        example: {
            codeExamples: [
                {code: `FAD8`},
                {description: 'Conversion:', code: `F = 1111\nA = 1010\nD = 1101\n8 = 1000`},
                {description: 'Result', code: `1111 1010 1101 1000`}
            ]
        }
    }, {
        title: 'Binary Arithmetic'
    }
]

/*

Binary Addition Rules
Operation	Result
0 + 0	0
1 + 0	1
1 + 1	10
1 + 1 + 1	11

Example:

  60 = 00111100
+ 42 = 00101010
----------------
 102 = 01100110
Two's Complement (Negative Numbers)

Negative numbers are represented using two's complement.

Steps:

Reverse all bits
Add 1

Example: Convert +53 to -53

53          = 00110101
Reverse bits= 11001010
Add 1       = 00000001
-----------------------
-53         = 11001011
Binary Subtraction Using Two's Complement

To subtract a number:

Convert the number being subtracted into two's complement
Add it to the original number

Example: 53 − 42

53           = 00110101
42           = 00101010
Reverse bits = 11010101
Add 1        = 00000001
-42          = 11010110

53 + (-42)

00110101
11010110
---------
00001011

Result:

11

The overflow bit is discarded.

Addressing Data in Memory

The processor performs instructions through the Fetch–Decode–Execute Cycle.

The cycle consists of:

Fetching the instruction from memory
Decoding the instruction
Executing the instruction

This process continues repeatedly while the program runs.

Memory Storage and Byte Order

Suppose we store the hexadecimal value:

0725H

This requires two bytes:

High-order byte (Most Significant Byte): 07
Low-order byte (Least Significant Byte): 25

Most processors store data in little-endian format, meaning:

Lower byte → lower memory address
Higher byte → higher memory address

Memory example:

Address	Value
1000	25
1001	07

When the processor reads the value back, it reconstructs it as:

0725H
Types of Memory Addressing
Absolute Address

Directly refers to a specific memory location.

Example:

Address: 1000H
Segment Address (Offset Address)

Uses:

Starting address of a memory segment
Offset value inside that segment

Example:

Segment:Offset

1000:0020

Actual memory location is calculated from both values.
*/