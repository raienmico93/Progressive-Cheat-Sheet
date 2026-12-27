import { type Components } from "../../../../components/Documentation"

export const AsmNumberSystems: Components[] = [
    {
        title: 'What is Number Systems',
        definitions: [
            `Number systems in Assembly language govern how data is represented, stored, and manipulated by the CPU.`,
            `The four primary systems are Binary (machine base), Octal (legacy), Decimal (human base), and Hexadecimal (programmer base).`
        ]
    }, {
        title: 'Binary (Base-2)',
        definitions: [
            `This represents the actual state of the computer's switches (transistors).`,
            `A base-2 system utilizing digits 0 and 1. It is fundamental to all digital computing.`,
            `Each position in a binary number represents a power of 2. For an 8-bit binary number:`,
        ],
        examples: [
            {
                codeExample: {
                    description: 'Append the suffix b at the end of the number.',
                    code: `mov al, 01010101b   ; Loads a specific bit pattern into AL.\nand ebx, 00000011b  ; Masks EBX to check the lowest 2 bits.`,
                    explanations: [
                        `Use Binary when setting specific Bitmasks or manipulating Flags (e.g., checking if bit 0 is set).`,
                        `It allows you to visualize exactly which bits are on or off. Grouping is by 1 bit.`
                    ]
                }
            }
        ]
    }, {
        title: 'Octal (Base-8)',
        definitions: [
            'Historically popular in UNIX and legacy systems; less common today but still supported.',
            'A base-8 system using digits 0 through 7.'
        ],
        examples: [
            {
                codeExample: {
                    description: `Append the suffix o or q. (Note: o can look like the letter 'O', so q is often preferred in assembly to avoid confusion, e.g., 77q). Some modern assemblers support C-style prefix 0 (e.g., 077).`,
                    code: `; 77o is Decimal 63 (7*8 + 7)
mov ah, 77o         

; Example using 'q' (NASM/TASM style)
mov ax, 144q        ; Octal 144 = 1*(8^2) + 4*(8^1) + 4 = 64 + 32 + 4 = 100 decimal.`,
                    explanations: [
                        `Octal groups binary digits in sets of three. While less used now, it appears in file permissions (chmod) and some embedded systems. `,
                        `It is mathematically convenient for 12-bit or 24-bit architectures.`
                    ]
                }
            }
        ]
    }, {
        title: 'Decimal (Base-10)',
        definitions: [
            `This is the standard number system humans use daily.`,
            `A base-10 system using digits 0 through 9. `,
            `It is intuitive for counting and arithmetic that relates to human concepts (e.g., loop iterations).`
        ],
        examples: [
            {
                codeExample: {
                    description: `Usually written normally. In most assemblers (like MASM/NASM), you can append a d suffix to denote decimal explicitly (e.g., 10d), though it is often optional`,
                    code: `mov cx, 100      ; Moves the decimal value 100 into CX.\nmov eax, 4096    ; Moves the decimal value 4096 into EAX.`,
                    explanations: [
                        `Use Decimal when the number is naturally base-10 (e.g., screen coordinates, loop counts, array sizes). `,
                        `The assembler converts this to binary (e.g., 100 becomes 01100100b) before the CPU processes it.`
                    ]
                }
            }
        ]
    }, {
        title: 'Hexadecimal (Base-16)',
        definitions: [
            'The industry standard for low-level programming.',
            'A base-16 system using digits 0-9 and letters A-F (where A=10, B=11... F=15).'
        ],
        examples: [
            {
                codeExample: {
                    description: `Append h (e.g., 0FFh). Crucial Rule: If the number begins with a letter (e.g., FF), you must prefix it with a zero (0FFh) so the assembler doesn't confuse it for a variable name. Modern assemblers also accept the C-style prefix 0x (e.g., 0xFF).`,
                    code: `mov al, 0FFh     ; Loads 255 (decimal) into AL.
mov eax, 1Bh     ; Loads hex 1B (27 decimal).
mov ebx, 0BADh   ; Loads "BAD" (2989 decimal).`,
                    explanations: [
                        `Hex is the most practical shorthand for Bytes.`,
                        `One hex digit represents 4 bits (a nibble), and two hex digits represent a full byte (8 bits).`,
                        `This makes reading memory dumps and machine code significantly easier than binary or decimal.`
                    ]
                }
            }
        ]
    },
]


/*


*/