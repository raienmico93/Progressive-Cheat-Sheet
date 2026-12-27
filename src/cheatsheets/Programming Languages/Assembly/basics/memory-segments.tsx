import { type Components } from "../../../../components/Documentation"

export const AsmMemorySegments: Components[] = [
    {
        title: 'What is Memory Segments?',
        definitions: [
            `In x64 assembly, a program's virtual memory is divided into distinct sections (or segments) to manage memory efficiently, enforce security permissions, and organize data. `,
            `The 64-bit flat memory model primarily uses four core segments: Code, Data, Stack, and Heap.`
        ]
    }, {
        title: '.text Section',
        definitions: [
            `Stores the executable machine instructions (the actual code) of the program.`,
            `This segment is generally read-only to prevent accidental modification of instructions during runtime.`
        ],
        example: {
            codeExample: {code: `section .text
    global _start\n
_start:
    mov rax, 60         ; System call number for exit
    xor rdi, rdi        ; Exit code 0
    syscall             ; Triggers kernel to terminate`},
            explanations: [
                `The .text directive tells the assembler the following lines are executable instructions.`,
                `The CPU reads its instruction pointer (RIP) from this memory space. `
            ]
        }
    }, {
        title: '.data Section',
        definitions: [
            `Stores initialized global and static variables.`,
            `This memory space is allocated and filled before the program runs. It is readable and writable.`
        ],
        example: {
            codeExample: {code: `section .data
    greeting db 'Hello, World!', 0xA  ; String with a newline character
    user_age dw 25                    ; 16-bit integer initialized to 25`},
            explanations: [
                `greeting and user_age are specific variables given exact initial values.`,
                `When the program loads into memory, these values are already present and can be modified later during runtime.`
            ]
        }
    }, {
        title: '.bss Section',
        definitions: [
            `Block Started by Symbol. Stores uninitialized global and static variables.`,
            `It allocates space but does not occupy actual space in the executable file on disk.`,
            `The OS zeros out this memory when loading the program.`
        ],
        example: {
            codeExample: {code: `section .bss
    buffer   resb 64   ; Reserve 64 bytes for a text buffer
    counter  resd 1    ; Reserve 1 double-word (4 bytes) for a counter`},
            explanations: [
                `buffer and counter do not need initial values; they will store data generated during runtime (like user input). `,
                `Reserving space via resb or resd keeps the final executable file size small.`
            ]
        }
    }, {
        title: 'Stack Segment (.stack or implicit)',
        definitions: [
            `A Last-In, First-Out (LIFO) memory region used for temporary storage, passing function arguments, local variables, and maintaining return addresses. `,
            `It grows "downward" from high memory addresses to low memory addresses.`
        ],
        example: {
            codeExample: {code: `section .text
    global main
main:
    push rbp                ; Save the old base pointer to stack
    mov rbp, rsp            ; Set current stack frame
    sub rsp, 16             ; Allocate 16 bytes on stack for local variables

    mov qword [rbp-8], 50   ; Store local variable

    add rsp, 16             ; Deallocate local space
    pop rbp                 ; Restore old base pointer
    ret                     ; Return to caller address (popped from stack)`},
            explanation: `The push and pop instructions dynamically allocate and retrieve data from the stack segment, using the RSP (Stack Pointer) register to track the top of the stack. ` 
        }
    }, {
        title: 'Heap Segment',
        definition: `A large pool of memory used for dynamic memory allocation (allocating and freeing memory manually at runtime via OS calls like brk/mmap or C library functions like malloc).`,
        example: {
            description: '(Note: The heap is not defined statically using assembly sections. It must be requested from the OS via system calls or C library functions).',
            codeExample: {code: `section .text
    ; In x64 assembly, Heap memory is acquired via system calls
    mov rax, 12         ; Linux sys_brk syscall (change data segment limit)
    xor rdi, rdi        ; Call with 0 to get current break (end of heap)
    syscall`},
            explanations: [
                `Unlike the .data and .stack segments which are strictly managed by the program boundaries.`,
                `The heap allows the program to request precisely needed blocks of memory dynamically for complex data structures (like linked lists or dynamic arrays).`
            ],
        }
    }
]

/**/