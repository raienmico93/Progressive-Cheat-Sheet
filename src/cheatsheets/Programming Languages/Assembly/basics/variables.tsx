import { type Components } from "../../../../components/Documentation"

export const AsmVariables: Components[] = [
    {
        title: 'Overview',
        definitions: [
            `In Assembly language, variables are not dynamically typed like in high-level languages. `,
            `Instead, they are explicit memory allocations declared using specific directives (commands to the assembler) that define exactly how many bytes of storage space a variable will take up in the computer's memory.`
        ]
    }, {
        title: 'Data Allocation Directives',
        lists: [
            {
                title: 'DB (Define Byte)',
                definitions: [
                    `The DB (Define Byte) directive is a pseudo-instruction used to allocate and optionally initialize 1 or more bytes of memory for variables.`,
                    `While not an executable CPU instruction, it instructs the assembler to reserve specific storage space in the data segment.`
                ],
                examples: [
                    {description: 'Single Integer', codeExample: {code: `AGE DB 25`}, explanation: 'Allocates 1 byte and initializes it with the decimal value 25.'},
                    {description: 'Hexadecimal', codeExample: {code: `VAL DB 50H`}, explanation: 'Reserves 1 byte and stores the hex value 50 (decimal 80).'},
                    {description: 'Character', codeExample: {code: `CHAR DB 'A'`}, explanation: 'Reserves 1 byte and stores the ASCII value of \'A\' (41H).'},
                    {description: 'String', codeExample: {code: `MSG DB 'HELLO'`}, explanation: 'Allocates 5 bytes (one for each character) and stores their respective ASCII codes.'},
                    {description: 'Multiple Values', codeExample: {code: `LIST DB 1, 2, 3`}, explanation: 'Creates an array of 3 bytes, initializing them to 1, 2, and 3 respectively.'},
                    {description: 'Uninitialized', codeExample: {code: `TEMP DB ?`}, explanation: 'Reserves 1 byte of space but does not assign a starting value.'},
                    {description: 'Repeated Data', codeExample: {code: `BUF DB 10 DUP(0)`}, explanation: 'Uses the DUP operator to reserve 10 bytes, all initialized to zero.'},
                ]
            }, {
                title: 'DW (Define Word)',
                definition: 'the DW (Define Word) directive allocates and initializes 16 bits (2 bytes) of storage in memory. It is primarily used to declare integer variables (equivalent to short/int in C), memory addresses, and arrays.',
                examples: [
                    {description: 'Basic Single Variable Initialization', codeExample: {code: `wCounter DW 15000     ; Allocates 2 bytes, initialized to decimal 15000
wHexVal  DW 0F424h    ; Allocates 2 bytes, initialized to hex F424`}, explanation: 'The assembler reserves 2 bytes for wCounter. Due to little-endian architecture, hex 0F424h is stored in memory as 24 (low byte) followed by 0F (high byte). '},
                    {description: 'Multiple Values (Comma-Separated)', codeExample: {code: `wScores DW 95, 87, 100 ; Reserves 6 bytes total (2 bytes * 3 values)`}, explanation: 'The label wScores acts as a pointer to the first word (95). The next word (87) resides at wScores + 2, and the third (100) at wScores + 4. '},
                    {description: 'Uninitialized Variable', codeExample: {code: `wResult DW ?          ; Reserves 2 bytes, no initial value assigned`}, explanation: 'Instructs the assembler to skip 2 bytes and assign an offset/label to it. Useful for variables that will be calculated and populated dynamically at runtime. '},
                    {description: 'Array Declaration with DUP (Duplicate)', codeExample: {code: `wBuffer DW 100 DUP(0) ; Reserves 200 bytes (100 words), setting all to 0`}, explanation: 'The DUP operator is highly efficient for zeroing out arrays or buffers without needing to write manual loops in the code segment.'},
                ]
            }, {
                title: 'DD (Define Doubleword)',
                definition: 'The DD (Define Doubleword) directive in assembly allocates 4 bytes (32 bits) of memory.',
                examples: [
                    {codeExample: {code: `salary dd 55000`}, explanation: 'Reserves 4 bytes in memory for salary, storing the 32-bit representation of the value '},
                ]
            }, {
                title: 'DQ (Define Quadword)',
                definition: 'Allocates 1 quadword (8 bytes or 64 bits) of memory. Perfect for huge integers, 64-bit floats, and 64-bit memory addresses.',
                examples: [
                    {codeExample: {code: `distance dq 123456789012`}, explanation: 'Reserves 8 bytes of storage space for distance and initializes it with the specified large number.'},
                ]
            }, {
                title: '',
                definition: '',
                examples: [
                    {description: '', codeExample: {code: ``}, explanation: ''},
                ]
            }, 
        ]
    }
]

