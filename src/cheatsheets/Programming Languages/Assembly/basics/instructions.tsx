import { type Components } from "../../../../components/Documentation"

export const AsmInstructions: Components[] = [
    {
        title: 'What is Instructions in Assembly?',
        definition: ''
    }, {
        title: 'Notations',
        table: { 
            equalWidth: true, 
            th: ['Notation', 'Full Name', 'Description'], 
            td: [ 
                ['<reg>', 'Register operand', 'Must be a register.'], 
                ['<reg8>, <reg16>, <reg32>, <reg64>', 'Register with size requirement', 'Specific register size (e.g., reg8 = al; reg32 = eax).'], 
                ['<dest>', 'Destination operand', 'Register or memory; contents will be overwritten by the result.'], 
                ['<RXdest>', 'Floating-point destination', 'Must be a floating-point register; contents will be overwritten.'], 
                ['<src>', 'Source operand', 'Value remains unchanged after the instruction.'], 
                ['<imm>', 'Immediate value', 'Constant specified in decimal, hex, octal, or binary.'], 
                ['<mem>', 'Memory location', 'A variable name or an indirect reference (memory address).'], 
                ['<op> or <operand>', 'General operand', 'Can be either a register or memory.'], 
                ['<op8>, <op16>, <op32>, <op64>', 'Operand with size requirement', 'Register or memory of a specific size (e.g., op8 is byte-sized).'], 
                ['<label>', 'Program label', 'A marker for a location within the program code.'] 
            ] 
        }
    }, {
        title: 'Data Movement Instructions',
        table: { 
            equalWidth: true, 
            th: ['Mnemonic', 'Operand', 'Description'], 
            td: [ 
                ['MOV', '<dest>, <src>', 'Copy src into dest (both can be reg, mem, or imm for the source).'], 
                ['MOVSX', '<dest>, <src>', 'Move with sign‑extend (src = 8/16/32 bit, dest = 16/32/64 bit).'], 
                ['MOVZX', '<dest>, <src>', 'Move with zero‑extend.'], 
                ['MOVS', '<dest>, <src>', 'Move string (used with REP prefix).'], 
                ['LEA', '<dest>, <src>', 'Load Effective Address (stores the address of src into dest; src must be a mem operand).'], 
                ['PUSH', '<src>', 'Push src onto the stack (src may be reg, mem, or imm).'], 
                ['POP', '<dest>', 'Pop top of stack into dest (dest may be reg or mem).'], 
                ['XCHG', '<dest>, <src>', 'Exchange contents of dest and src (both must be regs, or one reg & one mem).'], 
                ['XLAT', '—', 'AL ← [EBX+AL] (lookup table translation).'], 
                ['IN', '<dest>, <src>', 'Input from I/O port (dest = AL/AX/EAX, src = immediate port).'], 
                ['OUT', '<dest>, <src>', 'Output to I/O port (src = AL/AX/EAX, dest = immediate port).'] 
            ] 
        }
    }, {
        title: 'Stack Data Movement Instructions',
        table: {
            equalWidth: true,
            th: ['Instruction', 'Description'],
            td: [
                ['PUSH (Push onto Stack)', 'Decrements the stack pointer (RSP) and stores the source operand at the top of the stack.'],
                ['POP (Pop from Stack)', 'Loads the value from the top of the stack into the destination and then increments the stack pointer.'],
                ['PUSHFQ', 'Pushes the full 64-bit RFLAGS register onto the stack.'],
                ['POPFQ', 'Pops the top 64-bit value off the stack into the RFLAGS register.']
            ]
        }
    }, {
        title: 'Size Extension Instructions',
        table: {
            equalWidth: true,
            th: ['Mnemonic (Full Name)', 'Description'],
            td: [
                ['MOVZX (Move with Zero-Extend)', 'Copies a smaller source to a larger destination, filling the extra high bits with zeros.'],
                ['MOVSX (Move with Sign-Extend)', 'Copies a smaller source to a larger destination, filling the extra high bits with the value of the sign bit.'],
            ]
        }
    }, {
        title: 'Data Conversion instructions',
        table: { 
            equalWidth: true, 
            th: ['Instruction', 'Operand', 'Description'], 
            td: [
                ['movzx', '<reg16>, <op8>\n<reg32>, <op8>\n<reg32>, <op16>\n<reg64>, <op8>\n<reg64>, <op16>', 'Unsigned widening conversion.\nNote 1: Both operands cannot be memory.\nNote 2: Destination operands cannot be an immediate.\nNote 3: Immediate values not allowed.'],
                ['cbw', '-', 'Convert byte in al into word in ax.\nNote: Only works for al to ax register.'],
                ['cwd', '-', 'Convert word in ax into double-word in dx:ax.\nNote: Only works for ax to dx:ax registers.'],
                ['cwde', '-', 'Convert word in ax into double-word in eax.\nNote: Only works for ax to eax register.'],
                ['cdq', '-', 'Convert double-word in eax into quadword in edx:eax.\nNote: Only works for eax to edx:eax registers.'],
                ['cdqe', '-', 'Convert double-word in eax into quadword in rax.\nNote: Only works for rax register.'],
                ['cqo', '-', 'Convert quadword in rax into word in doublequadword in rdx:rax.\nNote: Only works for rax to rdx:rax registers.'],
                ['movsx', '<reg16>, <op8>\n<reg32>, <op8>\n<reg32>, <op16>\n<reg64>, <op8>\n<reg64>, <op16>', 'Signed widening conversion (via sign extension).\nNote 1: Both operands cannot be memory.\nNote 2: Destination operands cannot be an immediate.\nNote 3: Immediate values not allowed.'],
                ['movsxd', '<reg64>, <op32>', 'Signed widening conversion (via sign extension).\nNote 1: Both operands cannot be memory.\nNote 2: Destination operands cannot be an immediate.\nNote 3: Immediate values not allowed.']
            ] 
        }

    }, {
        title: 'Arithmetic Instructions',
        table: { 
            equalWidth: true, 
            th: ['Mnemonic', 'Operands', 'Description'], 
            td: [ 
                ['ADD', '<dest>, <src>', 'dest ← dest + src'], 
                ['ADC', '<dest>, <src>', 'Add with carry'], 
                ['SUB', '<dest>, <src>', 'dest ← dest – src'], 
                ['SBB', '<dest>, <src>', 'Subtract with borrow'], 
                ['MUL', '<src>', 'Unsigned multiply: AX = AL * src (8‑bit); DX:AX = AX * src (16‑bit); EDX:EAX = EAX * src (32‑bit)'], 
                ['IMUL', '<src> or <dest>,<src>', 'Signed multiply (single‑operand form)'], 
                ['DIV', '<src>', 'Unsigned divide: AL = AX / src (8‑bit), AH = remainder; etc.'], 
                ['IDIV', '<src>', 'Signed divide'], 
                ['INC', '<dest>', 'dest ← dest + 1'], 
                ['DEC', '<dest>', 'dest – 1'], 
                ['NEG', '<dest>', 'dest ← 0 – dest (two’s‑complement)'], 
                ['CMP', '<dest>, <src>', 'dest – src (sets flags only)'], 
                ['TEST', '<dest>, <src>', 'dest AND src (sets flags only)'] 
            ] 
        }
    }, {
        title: 'Data Movement Instructions',
        table: {
            equalWidth: true,
            th: ['Mnemonic', 'Operands', 'Description'],
            td: [
                ['AND', '<dest>, <src>', 'dest ← dest & src'],
                ['OR', '<dest>, <src>', 'dest ← dest | src'],
                ['XOR', '<dest>, <src>', 'dest ← dest ^ src'],
                ['NOT', '<dest>', 'dest ← ~dest'],
                ['SHL', '<dest>, <src>', 'Shift left (logical) – src may be immediate or CL'],
                ['SHR', '<dest>, <src>', 'Shift right (logical)'],
                ['SAL', '<dest>, <src>', 'Arithmetic left (identical to SHL)'],
                ['SAR', '<dest>, <src>', 'Arithmetic right (sign‑extended)'],
                ['ROL', '<dest>, <src>', 'Rotate left'],
                ['ROR', '<dest>, <src>', 'Rotate right'],
                ['RCL', '<dest>, <src>', 'Rotate through carry left'],
                ['RCR', '<dest>, <src>', 'Rotate through carry right'],
                ['BT', '<dest>, <src>', 'Test bit (copies selected bit into CF)'],
                ['BTS', '<dest>, <src>', 'Test & set bit'],
                ['BTR', '<dest>, <src>', 'Test & reset bit'],
                ['BTC', '<dest>, <src>', 'Test & complement bit']
            ]
        }
    }, {
        title: 'Control‑Transfer (branches & calls)',
        table: { 
            equalWidth: true, 
            th: ['Mnemonic', 'Operand', 'Description'], 
            td: [ 
                ['JMP', '<label> / <dest>', 'Unconditional jump'],
                ['JE / JZ', '<label>', 'Jump if equal/zero (ZF=1)'],
                ['JNE / JNZ', '<label>', 'Jump if not equal (ZF=0)'],
                ['JA / JNBE', '<label>', 'Jump if above (CF=0 & ZF=0)'],
                ['JAE / JNB', '<label>', 'Jump if above or equal (CF=0)'],
                ['JB / JNAE', '<label>', 'Jump if below (CF=1)'],
                ['JBE / JNA', '<label>', 'Jump if below or equal (CF=1 or ZF=1)'],
                ['JG / JNLE', '<label>', 'Jump if greater (ZF=0 & SF=OF)'],
                ['JGE / JNL', '<label>', 'Jump if greater or equal (SF=OF)'],
                ['JL / JNGE', '<label>', 'Jump if less (SF≠OF)'],
                ['JLE / JNG', '<label>', 'Jump if less or equal (ZF=1 or SF≠OF)'],
                ['JC', '<label>', 'Jump if carry (CF=1)'],
                ['JNC', '<label>', 'Jump if not carry (CF=0)'],
                ['JO', '<label>', 'Jump if overflow (OF=1)'],
                ['JNO', '<label>', 'Jump if not overflow'],
                ['JS', '<label>', 'Jump if sign (SF=1)'],
                ['JNS', '<label>', 'Jump if not sign'],
                ['CALL', '<label> / <dest>', 'Call procedure (pushes RIP/EIP onto stack)'],
                ['RET', '[imm]', 'Return from procedure (optional pop of imm bytes to adjust ESP)'],
                ['LOOP', '<label>', 'Decrement CX/ECX/RCX and jump if not zero'],
                ['LOOPE / LOOPZ', '<label>', 'Loop while equal/zero (CX≠0 & ZF=1)'],
                ['LOOPNE / LOOPNZ', '<label>', 'Loop while not equal/zero (CX≠0 & ZF=0)']
            ] 
        }
    }, {
        title: 'String / Memory‑Block Operations',
        table: {
            equalWidth: true,
            th: ['Mnemonic', 'Operands', 'Description'],
            td: [
                ['MOVS', '<dest>, <src>', 'Move string (byte, word, dword) – used with REP'],
                ['CMPS', '<dest>, <src>', 'Compare string'],
                ['SCAS', '<dest>', 'Scan string (search AL/AX/EAX)'],
                ['LODS', '<src>', 'Load string into AL/AX/EAX'],
                ['STOS', '<dest>', 'Store string from AL/AX/EAX'],
                ['REP', 'prefix', 'Repeat following string instruction rcx times'],
                ['REPE / REPZ', 'prefix', 'Repeat while equal/zero'],
                ['REPNE / REPNZ', 'prefix', 'Repeat while not equal/non‑zero']
            ]
        }
    }
]

export const AsmDataMovement: Components[] = [
    {
        title: '',
    }, {
        title: 'MOV (Move Data)',
        definitions: [
            `Copies data from a source operand to a destination operand.`,
            `Note that you cannot move data directly from one memory location to another; you must use a register as an intermediary.`,
        ],
        example: {syntax: {codeSyntax: `mov destination, source`}},
        examples: [
            {
                description: 'Register to Register',
                codeExample: {code: `mov rax, 50\nmov rbx, rax`},
                explanations: [
                    `First Line copies the immediate value 100 into the 64-bit register rax.`,
                    `Second Line copies the 64-bit register rax into the 64-bit register rbx.`
                ]
            }, {
                description: 'Immediate to Register',
                codeExample: {code: `mov rcx, 100`},
                explanation: 'This copies the immediate value 100 into the 64-bit register rcx.'
            }, {
                description: 'Register to Memory',
                codeExample: {code: `mov rax, 25\nmov [number], rax`}
            }, {
                description: 'Memory to Register',
                codeExample: {code: `mov rbx, [number]`}
            }
        ],
    }, {
        title: 'MOVABS (Move Data Absolute)',
        definitions: [
            `A specialized version of mov that allows moving a full 64-bit immediate (literal) value into a register. `,
            `Standard mov instructions are typically limited to 32-bit immediate values.`
        ]
    }, {
        title: 'MOVZX (Move with Zero Extension)',
        definition: 'Copies a smaller source to a larger destination and fills the remaining high-order bits with zeros.',
        example: {
            codeExample: {code: `MOV BL, 255\nMOVZX EAX, BL`},
            explanation: 'Copies the 8-bit value from SIL into the lower 8 bits of RAX and clears the upper 56 bits.'
        }
    }, {
        title: 'MOVSX (Move with Sign Extension)',
        definition: 'Copies a smaller source to a larger destination while preserving the sign bit (sign-extension).',
        example: {
            codeExample: {code: `MOV BL,-5\nMOVSX EAX, BL`},
            explanation: 'Copies the 32-bit value in EAX to the 64-bit RBX, filling the upper 32 bits with the value of the 31st bit (the sign bit) of EAX.'
        }
    }, {
        title: 'LEA (Load Effective Address)',
        definitions: [
            `Calculates an address from the source operand (using the memory addressing mode) and stores it in the destination register.`,
            `Crucially, it does not fetch the data at that address; it just stores the address itself.`
        ],
        example: {
            codeExample: {code: `MOV RBX, 100\nLEA RAX, [RBX+8]`}
        }
    }, {
        title: 'XCHG (Exchange)',
        definition: 'Swaps the contents of two registers or a register and a memory location.',
        example: {
            codeExample: {code: `MOV RAX, 5\nMOV RBX, 10\nXCHG RAX, RBX`},
            explanations: [
                `MOV RAX, 5:  Moves the immediate value 5 into the rax register.`,
                `MOV RBX, 10: Moves the immediate value 10 into the rbx register.`,
                `XCHG RAX, RBX: Executes the exchange instruction, which swaps the contents of the two specified registers.`
            ]
        }
    }, {
        title: 'Stack Operations',
        lists: [
            {
                title: 'PUSH (Push onto Stack)',
                definition: 'Decrements the stack pointer (RSP) and copies the operand to the new top of the stack.',
                example: {
                    codeExample: {code: `MOV RAX,100\nPUSH RAX`},
                    explanations: [
                        ``,
                        ``
                    ]
                }
            }, {
                title: 'POP (Pop from Stack)',
                definition: 'Copies the value from the top of the stack into the destination and then increments the stack pointer (RSP).',
                example: {
                    codeExample: {code: `PPOP RBX`},
                    explanations: [
                        ``,
                        ``
                    ]
                }
            }
        ]
    }, {
        title: 'Summary'
    }
]

export const AsmArithmetic: Components[] = [
    {
        title: '',
    }, {
        title: 'Basic Operations',
        
    }
]

export const AsmLogical: Components[] = [
    {
        title: '',
    }
]

export const AsmBitManipulation: Components[] = [
    {
        title: '',
    }
]

export const AsmControlFlowAndBranching: Components[] = [
    {
        title: '',
    }
]