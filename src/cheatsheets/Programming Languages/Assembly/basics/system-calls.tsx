import { type Components } from "../../../../components/Documentation"

export const AsmSystemCall: Components[] = [
    {
        title: 'What is System Call?',
        definition: 'An x86_64 system call is a mechanism that allows a user-space program to request a privileged service (like I/O or memory management) from the operating system kernel. The syscall instruction triggers this.',
        
    }, {
        title: 'The Calling Convention (Registers)',

    }, {
        title: 'Frequently Used Linux x86-64 System Calls',
        table: {
            equalWidth: true,
            th: ['Register', 'System V (Linux/macOS)', 'Windows (Microsoft x64)', 'Type'],
            td: [
                ['RAX', 'Return Value', 'Return Value', 'Caller-Saved'],
                ['RDI', '1st Argument', 'General Purpose', 'Caller-Saved'],
                ['RSI', '2nd Argument', 'General Purpose', 'Caller-Saved'],
                ['RDX', '3rd Argument', '2nd Argument', 'Caller-Saved'],
                ['RCX', '4th Argument', '1st Argument', 'Caller-Saved'],
                ['R8', '5th Argument', '3rd Argument', 'Caller-Saved'],
                ['R9', '6th Argument', '4th Argument', 'Caller-Saved'],
                ['R10-R11', 'Temporary/Linker', 'Temporary', 'Caller-Saved'],
                ['RBX', 'General Purpose', 'General Purpose', 'Callee-Saved'],
                ['RBP', 'Frame Pointer (Optional)', 'Frame Pointer', 'Callee-Saved'],
                ['RSP', 'Stack Pointer', 'Stack Pointer', 'Callee-Saved'],
                ['R12-R15', 'General Purpose', 'General Purpose', 'Callee-Saved'],
            ]
        }
    }, {
        title: 'Essential Linux System Calls',
        lists: [
            {
                title: 'sys_read (System ID: 0)',
                definition: 'Reads bytes of data from a specified file descriptor (like standard input) into a memory buffer. Registers Used:',
                definitions: [
                    `rax = 0 (sys_read number)`,
                    `rdi = File descriptor (0 for stdin)`,
                    `rsi = Pointer to the buffer variable`,
                    `rdx = Maximum number of bytes to read`
                ],
                example: {
                    codeExample: {code: `mov rax, 0        ; sys_read
mov rdi, 0        ; stdin
mov rsi, buffer   ; memory buffer to store input
mov rdx, 32       ; maximum bytes to read
syscall           ; invoke operating system`},
                    explanations: [
                        `Places 0 in rax to tell the kernel to read input. rdi is set to 0 to read from the keyboard/stdin.`,
                        `rsi and rdx dictate where the input is saved and how large it can be, before passing execution to the kernel to wait for user input.`
                    ]
                }
            }, {
                title: 'sys_write (Syscall ID: 1)',
                definition: 'Writes a specified number of bytes from a memory buffer to a file descriptor (such as standard output). Registers Used:',
                definitions: [
                    `rax = 1 (sys_write number)`,
                    `rdi = File descriptor (1 for stdout)`,
                    `rsi = Pointer to the message string`,
                    `rdx = Message length (in bytes)`
                ],
                example: {
                    codeExample: {code: `mov rax, 1        ; sys_write
mov rdi, 1        ; stdout
mov rsi, msg      ; pointer to string
mov rdx, 13       ; length of message
syscall           ; invoke operating system`},
                    explanations: [
                        `Moves the integer 1 into rax to designate the write syscall. `,
                        `It then routes the message payload address (rsi) and its size (rdx) into place before trapping into kernel mode to print the data to the console. `
                    ]
                }
            }, {
                title: 'sys_open (Syscall ID: 2)',
                definition: 'Opens or creates a file, returning a file descriptor integer to be used for subsequent I/O operations. Registers Used:',
                definitions: [
                    `rax = 2 (sys_open number)`,
                    `rdi = Pointer to the file name string`,
                    `rsi = Access mode/flags (e.g. O_RDONLY, O_WRONLY)`,
                    `rdx = File permission mode (used if file is newly created)`
                ],
                example: {
                    codeExample: {code: `mov rax, 2        ; sys_open
mov rdi, filepath ; pointer to filename string
mov rsi, 0        ; O_RDONLY (read-only mode)
mov rdx, 0        ; file permissions (ignored if opening only)
syscall           ; invoke operating system`},
                    explanations: [
                        `Sets rax to 2, which is the open syscall. `,
                        `It points rdi to the file location and sets rsi to 0 to open the file in read-only format.`,
                        `The syscall instruction executes it, and the resulting file descriptor (a positive integer) is returned in rax.`
                    ]
                }
            }, {
                title: 'sys_close (Syscall ID: 3)',
                definition: 'Closes an open file descriptor, freeing up system resources and flushing any data associated with it. Registers Used:',
                definitions: [
                    `rax = 3 (sys_close number)`,
                    `rdi = The file descriptor to close`
                ],
                example: {
                    codeExample: {code: `mov rax, 3        ; sys_close
mov rdi, [fd]     ; file descriptor integer to close
syscall           ; invoke operating system`},
                    explanations: [
                        `Loads 3 into rax identifying the close syscall. `,
                        `It moves the file descriptor integer—which was previously obtained via a sys_open syscall—into rdi. `,
                        `Triggering the syscall releases the file. `
                    ]
                }
            }, {
                title: 'sys_exit (Syscall ID: 60)',
                definition: 'Terminates the current process immediately, returning an exit status code to the operating system. Registers Used:',
                definitions: [
                    `rax = 60 (sys_exit number)`,
                    `rdi = Exit code (0 for successful termination)`
                ],
                example: {
                    codeExample: {code: `mov rax, 60       ; sys_exit
mov rdi, 0        ; exit code 0 (success)
syscall           ; invoke operating system`},
                    explanations: [
                        `Loads 60 into rax identifying the exit routine. `,
                        `Setting rdi to 0 signals to the OS that the program is terminating without errors, and syscall finishes the process. `
                    ]
                }
            }
        ]
    }
]

/*

*/