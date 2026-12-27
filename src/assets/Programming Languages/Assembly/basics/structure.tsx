import { type Components } from "../../../../components/Documentation"

export const AsmStructure: Components[] = [
    {
        title: 'Overview',
        definitions: [
            `An x64 assembly program is structured into specific segments that organize how data and code are loaded into memory. `,
            `While specific syntax can vary between assemblers like NASM or MASM, the core sections remain consistent across the architecture.`
        ]
    }, {
        title: 'Program Sections (Memory Segments)',
        lists: [
            {
                title: '.data',
                definition: 'Used for declaring initialized data or constants that do not change during execution.',
                example: {
                    codeExample: {code: `section .data\n    msg db "Hello World", 10`},
                    explanations: [
                        `db (Define Byte) reserves memory for the string.`,
                        `The equ directive is used here to calculate the number of bytes between the current location ($) and the start of message.`
                    ]
                }
            }, {
                title: '.bss',
                definition: 'Used for declaring uninitialized variables. Memory is reserved but not filled with specific values.',
                example: {
                    codeExample: {code: `section .bss\n    buffer resb 64`},
                    explanation: `resb (Reserve Byte) tells the assembler to set aside 64 bytes of memory that the program can use during execution. `
                }
            }, {
                title: '.text',
                definition: 'Contains the actual executable code. This is where the processor starts reading instructions.',
                example: {
                    codeExample: {code: `section .text\n    _start: mov rax, 60`},
                    explanations: [
                        `The global _start directive makes the entry point visible to the linker. `,
                        `The syscall instruction is the modern 64-bit way to request services from the operating system, such as exiting the program.`
                    ]
                }
            }
        ]
    }, {
        title: 'Basic Hello World Structure',
        example: {
            codeExample: {
                code: `section .data
    msg db 'Hello, x64!', 0xA  ; Define 'msg' with a newline (0xA)

section .text
    global _start              ; Required for the linker to find the entry point

_start:
    ; Write the message to stdout
    mov rax, 1                 ; System call number for sys_write (Linux)
    mov rdi, 1                 ; File descriptor 1 (stdout)
    mov rsi, msg               ; Pointer to the message string
    mov rdx, 12                ; Length of the message
    syscall                    ; Call the kernel

    ; Exit the program
    mov rax, 60                ; System call number for sys_exit
    xor rdi, rdi               ; Return code 0 (success)
    syscall`
            }
        }
    }
]