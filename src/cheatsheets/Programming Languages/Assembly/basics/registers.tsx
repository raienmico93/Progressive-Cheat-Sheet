import { type Components } from "../../../../components/Documentation"

export const AsmRegisters: Components[] = [
    {
        title: 'What is Registers?',
        definitions: [
            `Registers are very small, extremely fast storage locations inside the CPU used to hold data, memory addresses, instructions, and intermediate results during execution. `,
            `Think of registers as the CPU's "working table" where calculations happen immediately.`
        ],
        table: { 
            equalWidth: true, 
            th: ['64-bit', '32-bit', '16-bit', '8-bit', 'Purpose'], 
            td: [ 
                ['RAX', 'EAX', 'AX', 'AL', 'Return value, accumulator'], 
                ['RBX', 'EBX', 'BX', 'BL', 'Callee-saved'], 
                ['RCX', 'ECX', 'CX', 'CL', '4th argument, counter'], 
                ['RDX', 'EDX', 'DX', 'DL', '3rd argument, I/O'], 
                ['RSI', 'ESI', 'SI', 'SIL', '2nd argument, source index'], 
                ['RDI', 'EDI', 'DI', 'DIL', '1st argument, dest index'], 
                ['RBP', 'EBP', 'BP', 'BPL', 'Base pointer (callee-saved)'], 
                ['RSP', 'ESP', 'SP', 'SPL', 'Stack pointer'], 
                ['R8-R15', 'R8D-R15D', 'R8W-R15W', 'R8B-R15B', '5th-6th args, callee-saved (R12-R15)'] 
            ] 
        }
    }, {
        title: 'General-Purpose Registers (GPRs)',
        definition: 'These are used for arithmetic operations, storing temporary values, counters, and addresses.',
        lists: [
            {
                title: 'Accumulator Register',
                definitions: [
                    `RAX (Register A Extended) is the primary accumulator register in x86-64 architecture. `,
                    `It receives the result of most arithmetic, logical, and data transfer operations. `,
                    `Additionally, it holds function return values in the System V AMD64 ABI calling convention.`
                ],
                examples: [
                    {
                        description: 'Basic Arithmetic',
                        codeExample: {code: `MOV EAX, 5       ; Load 5 into EAX\nADD EAX, 10      ; Add 10 to EAX (Result 15 stays in EAX)`},
                        explanations: [
                            `Here, we load \(5\) and \(10\) into registers.`,
                            `The ADD instruction uses the EAX Accumulator register by default to compute the sum and stores the resulting \(15\) directly back into it.`
                        ]
                    }, 
                ],
            }, {
                title: 'Base Register',
                definitions: [
                    `RBX (Register B Extended) is a general-purpose register with no dedicated hardware role in most operations. `,
                    `However, historically and in certain conventions, it serves as a base pointer for accessing data structures. `,
                    `In the System V AMD64 ABI, it's a callee-saved register, meaning functions must preserve its value.`
                ],
                examples: [
                    {
                        codeExample: {code: `MOV EBX, my_array        ; Load the base address of an array into EBX
MOV EAX, [EBX + 4]       ; Access the second element (4 bytes from the base)`},
                        explanation: `In this example, EBX holds the "base" starting point of an array. By adding an offset (like 4), the CPU calculates the exact memory location of the desired data.`
                    }
                ]
            }, {
                title: 'Counter Register',
                definitions: [
                    `RCX (Register C Extended) is traditionally used as a counter register in loop operations. `,
                    `The name "CX" originates from its use in count-prefixed instructions (rep, loop) in older x86 architectures. `,
                    `In x86-64, it serves as the 4th function argument register.`
                ],
                examples: [
                    {
                        description: 'The Standard Loop Counter: The LOOP instruction automatically decrements RCX (or ECX) by 1. It jumps to the target label if the register is not zero.',
                        codeExample: {code: `section .text
    global _start

_start:
    mov rcx, 5          ; Set loop counter

myLoop:
    ; --- Loop body work happens here ---
    
    dec rcx             ; Decrement RCX and set flags
    jnz myLoop          ; Jump back if RCX is not zero

    ; Exit program
    mov rax, 60         ; syscall: exit
    xor rdi, rdi        ; status: 0 (optimized zeroing)
    syscall`},
                        explanations: [
                            `mov rcx, 3 places the value 3 into the 64-bit counter register.`,
                            `The program executes the code inside my_loop.`,
                            `loop my_loop subtracts 1 from RCX (making it 2) and jumps back to my_loop.`,
                            `This repeats until RCX becomes 0, at which point the loop terminates.`
                        ]
                    },
                ]
            }, {
                title: 'Data Register',
                definitions: [
                    `RDX (Register D Extended) serves as the data register, typically used as an extension to RAX in arithmetic operations. `,
                    `It's particularly important in multiplication and division where it holds high-order bits.`,
                    `It also serves as the 3rd function argument.`
                ],
                examples: [
                     {
                        description: 'Division (Implicit Dividend): Before executing a 64-bit division (div or idiv), the 128-bit dividend must be split across RDX and RAX. RDX holds the upper 64 bits. After division, RDX holds the remainder',
                        codeExample: {code: `mov rax, 10                 ; Load dividend lower bits into RAX
mov rdx, 0                  ; Clear RDX (upper bits of dividend)
mov rbx, 3                  ; Load divisor into RBX
div rbx                     ; Divide RDX:RAX by RBX`},
                        explanations: [
                            `The CPU divides the combined 128-bit value of RDX:RAX by 3. `,
                            `RAX gets the quotient (3). RDX stores the remainder (1).`
                        ]
                    },
                ]
            },
        ]
    }, {
        title: 'Pointer Registers',
        lists: [
            {
                title: 'The Instruction Pointer',
                definitions: [
                    `The Instruction Pointer (also known as the Program Counter) is a critical CPU register that keeps track of the memory address for the next instruction to be executed. `,
                    `As the processor finishes one command, it automatically updates this pointer to point to the very next task in line.`
                ],
                example: {
                    codeExample: {
                        code: `section .data
    msg db "Hello, World!", 0xA  ; String with a newline
    len equ $ - msg              ; Length of the string
    array dq 10, 20, 30, 40      ; Array of 64-bit integers

section .text
    global _start

_start:
    ; 1. Using RSI for a System Call (Linux stdout)
    mov rax, 1          ; syscall: sys_write
    mov rdi, 1          ; file descriptor: stdout
    mov rsi, msg        ; RSI = address of the string (Source Index)
    mov rdx, len        ; RDX = length of data
    syscall

    ; 2. Using RSI as an Array Pointer
    lea rsi, [array]    ; RSI now points to the start of the array
    mov rax, [rsi]      ; Load first element (10) into RAX
    mov rbx, [rsi + 8]  ; Load second element (20) into RBX (8-byte offset)

    ; Exit program
    mov rax, 60         ; syscall: sys_exit
    xor rdi, rdi        ; exit status: 0
    syscall`
                    }
                }
            }, {
                title: 'The Stack Pointer',
                definitions: [
                    `Stack Pointer is a special x64 register that points to the top of the stack. `,
                    `The CPU automatically updates RSP during stack operations such as push, pop, call, and ret.`
                ],
                example: {
                    codeExample: {
                        code: `section .text
global _start

_start:
    ; 1. Push a value onto the stack
    mov rax, 0x12345678       ; Load a test value
    push rax                  ; RSP = RSP - 8; [RSP] = 0x12345678

    ; 2. Allocate space for a local variable manually
    sub rsp, 8                ; Reserve 8 bytes on the stack
    mov qword [rsp], 0xAAAA   ; Store a value in the newly allocated space

    ; 3. Clean up the manual allocation
    add rsp, 8                ; RSP = RSP + 8 (effectively "deleting" 0xAAAA)

    ; 4. Pop the original value back
    pop rbx                   ; RBX = [RSP]; RSP = RSP + 8 (RBX is now 0x12345678)

    ; Exit program (Linux syscall)
    mov rax, 60               ; sys_exit
    xor rdi, rdi              ; exit code 0
    syscall`
                    }
                }
            }, {
                title: 'The Base Pointer',
                definition: 'The Source Index register is RSI (64-bit). Historically, its primary purpose was to hold the source address for string and memory block operations, though it is now a general-purpose register used frequently for passing function arguments. ',
                example: {
                    codeExample: {
                        code: `section .text
global _start

_start:
    call my_function
    ; Exit program (Linux x64)
    mov rax, 60         ; sys_exit
    xor rdi, rdi        ; status 0
    syscall

my_function:
    ; --- Prologue ---
    push rbp            ; Save the caller's base pointer
    mov rbp, rsp        ; Set the base pointer to the current stack pointer
    sub rsp, 16         ; Allocate 16 bytes for local variables

    ; --- Using RBP to access local variables ---
    mov qword [rbp-8], 42  ; Store '42' in the first local variable slot
    mov rax, [rbp-8]       ; Load that value back into RAX

    ; --- Epilogue ---
    mov rsp, rbp        ; Deallocate local variables by restoring RSP
    pop rbp             ; Restore the caller's base pointer
    ret                 ; Return to caller`
                    }
                }
            }
        ]
    }, {
        title: 'Index Registers',
        definition: '',
        lists: [
            {
                title: 'Source Index',
                definitions: [
                    `In assembly language, the Source Index register (commonly abbreviated as SI in 16-bit architecture or ESI / RSI in 32-bit and 64-bit architectures) is primarily used for indexed memory addressing and string manipulation operations.`,
                    `It generally points to a source data stream or an array base in the data segment.`,
                ],
                examples: [
                    {
                        description: 'Indexed Addressing Mode (Array Traversal)',
                        codeExample: {
                            code: `MOV SI, 0                   ; Initialize the Source Index register to 0
MOV AL, [my_array + SI]     ; Load the 1st byte of 'my_array' into AL
INC SI                      ; Increment the index by 1 byte
MOV BL, [my_array + SI]     ; Load the 2nd byte of 'my_array' into BL`
                        },
                        explanations: [
                            `MOV SI, 0: Explicitly resets the SI register so that it references the very beginning (index 0) of your targeted data structure.`,
                            `MOV AL, [my_array + SI]: The CPU calculates the physical memory address by adding the base address of my_array to the current value of SI. Because SI is 0, it fetches the first element.`,
                            `INC SI: Adds 1 to SI.`,
                            `MOV BL, [my_array + SI]: Now that SI is 1, this statement resolves to my_array + 1, successfully reading the second byte into the BL register`
                        ]
                    }, {
                        description: 'String Primitive Operations (LODSB)',
                        codeExample: {
                            code: `LEA SI, my_string      ; Load the effective address of the string into SI
LODSB                  ; Copy the byte at [SI] into AL, then advance SI`
                        },
                        explanations: [
                            `LEA SI, my_string: Loads the memory offset of my_string directly into the SI register, preparing it as the source data pointer.`,
                            ``
                        ]
                    }
                ]
            }
        ]
    }, {
        title: 'Control Registers',
        definition: ''
    }, {
        title: 'Segment Registers',
        definition: ''
    }, {
        title: '',
        
    }
]

/**/