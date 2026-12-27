import { type Components } from "../../../../../components/Documentation"

export const JavaBitwiseOperators: Components[] = [
    {
        "title": "Topic Overview: Java Bitwise Operators",
        "definitions": [
            "**Core Definition:** Java bitwise operators are symbols that perform operations directly on the individual bits of integral type operands (byte, short, int, long, char), producing a result of the same integral type. They also function as logical operators when applied to boolean operands.",
            "**Technical Definition:** According to the Java Language Specification (JLS §15.22), the bitwise and logical operators include the AND operator `&`, exclusive OR operator `^`, and inclusive OR operator `|`. These operators may be used to compare two operands of numeric type (in which case they perform bitwise operations) or two operands of type boolean (in which case they perform logical operations)[reference:0]. The unary bitwise complement operator `~` (JLS §15.15.5) inverts the bit pattern of its operand. Shift operators `<<`, `>>`, and `>>>` (JLS §15.19) shift bit patterns to the left or right[reference:1].",
            "**Beginner-Friendly Explanation:** Think of bitwise operators as tools that work at the smallest level of data—individual 1s and 0s (bits). Instead of working with whole numbers like 5 or 10, they look at the binary representation of those numbers and perform operations on each bit position. For example, `5 & 3` looks at the binary `0101` and `0011`, compares each bit, and produces `0001` (which is 1). It's like having a magnifying glass that lets you examine and manipulate the microscopic building blocks of numbers."
        ]
    },
    {
        "title": "Bitwise AND Operator (&)",
        "definitions": [
            "**Core Definition:** The bitwise AND operator (`&`) performs a bitwise conjunction: for each bit position, the result bit is 1 if and only if both corresponding bits of the operands are 1; otherwise, the result bit is 0.",
            "**Technical Definition:** As specified in JLS §15.22.1, when both operands are of a type convertible to a primitive integral type, binary numeric promotion is performed. The result value is the bitwise AND of the operand values[reference:4]. When both operands are of type boolean or Boolean, the result is true if both operand values are true; otherwise, false (JLS §15.22.2)[reference:5]. The `&` operator has higher precedence than `^` and `|`[reference:6].",
            "**Beginner-Friendly Explanation:** The `&` operator compares two numbers bit by bit. For each position, if both bits are 1, the result has a 1; otherwise, it has a 0. Think of it as a \"both must be true\" check at the bit level. For example, `5 & 3` checks `0101` and `0011`—only the last bit has 1s in both, so the result is `0001` (which is 1)."
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "int result = leftOperand & rightOperand;",
                        "explanation": "The `&` operator is placed between two integral or boolean expressions. Both operands are always evaluated."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic bitwise AND with integers",
                        "codeExample": {
                            "code": "int a = 5;  // binary: 0101\nint b = 3;  // binary: 0011\nint result = a & b;\nSystem.out.println(\"5 & 3 = \" + result);",
                            "explanation": "5 in binary is 0101, 3 is 0011. Comparing bit by bit: 0&0=0, 1&0=0, 0&1=0, 1&1=1. Result is 0001, which is 1 in decimal."
                        },
                        "outputExample": {
                            "outputCode": "5 & 3 = 1",
                            "explanation": "Only the least significant bit has 1s in both operands, so the result is 1."
                        }
                    },
                    {
                        "description": "Using & as a bit mask to extract specific bits",
                        "codeExample": {
                            "code": "int value = 0x2A;  // binary: 0010 1010 (42 in decimal)\nint mask = 0x0F;    // binary: 0000 1111 (15 in decimal)\nint extracted = value & mask;\nSystem.out.println(\"Extracted lower 4 bits: \" + extracted);",
                            "explanation": "The mask 0x0F keeps only the lower 4 bits. value & mask extracts those bits: 0x2A & 0x0F = 0x0A (10)."
                        },
                        "outputExample": {
                            "outputCode": "Extracted lower 4 bits: 10",
                            "explanation": "The lower 4 bits of 42 (0x2A) are 1010, which is 10 in decimal."
                        }
                    },
                    {
                        "description": "Using & with boolean operands (no short-circuiting)",
                        "codeExample": {
                            "code": "boolean a = true;\nboolean b = false;\nboolean result = a & b;\nSystem.out.println(\"true & false = \" + result);",
                            "explanation": "Unlike `&&`, the `&` operator evaluates both operands. Since one is false, the result is false."
                        },
                        "outputExample": {
                            "outputCode": "true & false = false",
                            "explanation": "Both operands must be true for the result to be true. Since b is false, the result is false."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Bit masking:** `if ((flags & MASK) != 0)`—test if specific flags are set.",
                    "**Modulo power of two:** `int mod = value & (powerOfTwo - 1)`—faster than `%` for powers of two.",
                    "**Extracting bit fields:** `int field = (value & FIELD_MASK) >> shift`—extract a specific bit field.",
                    "**Clearing bits:** `value = value & ~CLEAR_MASK`—clear specific bits.",
                    "**Checking even/odd:** `if ((n & 1) == 0)`—check if `n` is even."
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Confusing `&` with `&&` (using bitwise AND instead of logical AND)",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "String name = null;\nif (name != null & name.equals(\"John\")) {\n    System.out.println(\"Hello John\");\n}",
                                "explanation": "The `&` operator does NOT short-circuit. Both operands are evaluated. Since name is null, name.equals(\"John\") throws a NullPointerException."
                            },
                            {
                                "description": "Correct",
                                "code": "String name = null;\nif (name != null && name.equals(\"John\")) {\n    System.out.println(\"Hello John\");\n}",
                                "explanation": "The `&&` operator short-circuits. Since name != null is false, name.equals(\"John\") is never evaluated, preventing NullPointerException."
                            }
                        ]
                    },
                    {
                        "description": "Using `&` with floating-point types",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "double d = 5.5;\nint result = d & 3;",
                                "explanation": "The `&` operator cannot be used with floating-point operands. This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "double d = 5.5;\nint result = (int)d & 3;",
                                "explanation": "Cast the floating-point value to an integral type first, then apply the bitwise AND."
                            }
                        ]
                    },
                    {
                        "description": "Precedence issues with `&` and arithmetic operators",
                        "codeExamples": [
                            {
                                "description": "Incorrect (ambiguous)",
                                "code": "int result = x & y + z;",
                                "explanation": "`+` has higher precedence than `&`, so this is evaluated as `x & (y + z)`. This may not be what the programmer intended."
                            },
                            {
                                "description": "Correct",
                                "code": "int result = (x & y) + z;  // Or\nint result = x & (y + z);  // Explicit grouping",
                                "explanation": "Use parentheses to make the intended evaluation order explicit and avoid precedence pitfalls."
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "title": "Bitwise Inclusive OR Operator (|)",
        "definitions": [
            "**Core Definition:** The bitwise inclusive OR operator (`|`) performs a bitwise disjunction: for each bit position, the result bit is 1 if at least one of the corresponding bits of the operands is 1; otherwise, the result bit is 0.",
            "**Technical Definition:** As specified in JLS §15.22.1, when both operands are of a type convertible to a primitive integral type, binary numeric promotion is performed. The result value is the bitwise inclusive OR of the operand values[reference:9]. When both operands are of type boolean or Boolean, the result is false if both operand values are false; otherwise, true (JLS §15.22.2)[reference:10]. The `|` operator has the lowest precedence among the bitwise operators[reference:11].",
            "**Beginner-Friendly Explanation:** The `|` operator compares two numbers bit by bit. For each position, if at least one bit is 1, the result has a 1; only if both bits are 0 does the result have a 0. Think of it as an \"at least one must be true\" check at the bit level. For example, `5 | 3` checks `0101` and `0011`—bits that have a 1 in either operand become 1, so the result is `0111` (which is 7)."
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "int result = leftOperand | rightOperand;",
                        "explanation": "The `|` operator is placed between two integral or boolean expressions. Both operands are always evaluated."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic bitwise OR with integers",
                        "codeExample": {
                            "code": "int a = 5;  // binary: 0101\nint b = 3;  // binary: 0011\nint result = a | b;\nSystem.out.println(\"5 | 3 = \" + result);",
                            "explanation": "5 in binary is 0101, 3 is 0011. Comparing bit by bit: 0|0=0, 1|0=1, 0|1=1, 1|1=1. Result is 0111, which is 7 in decimal."
                        },
                        "outputExample": {
                            "outputCode": "5 | 3 = 7",
                            "explanation": "Any bit position with a 1 in either operand becomes 1 in the result, producing 0111 (7)."
                        }
                    },
                    {
                        "description": "Using | to combine bit flags",
                        "codeExample": {
                            "code": "int FLAG_READ = 0x01;   // 0001\nint FLAG_WRITE = 0x02;  // 0010\nint FLAG_EXECUTE = 0x04; // 0100\nint permissions = FLAG_READ | FLAG_WRITE;\nSystem.out.println(\"Permissions: \" + Integer.toBinaryString(permissions));",
                            "explanation": "Combining flags using | sets all the corresponding bits. FLAG_READ | FLAG_WRITE = 0001 | 0010 = 0011 (3)."
                        },
                        "outputExample": {
                            "outputCode": "Permissions: 11",
                            "explanation": "The binary representation shows bits 0 and 1 are set (0011), indicating both read and write permissions are enabled."
                        }
                    },
                    {
                        "description": "Using | with boolean operands (no short-circuiting)",
                        "codeExample": {
                            "code": "boolean a = true;\nboolean b = false;\nboolean result = a | b;\nSystem.out.println(\"true | false = \" + result);",
                            "explanation": "Unlike `||`, the `|` operator evaluates both operands. Since at least one is true, the result is true."
                        },
                        "outputExample": {
                            "outputCode": "true | false = true",
                            "explanation": "At least one operand is true, so the result is true."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Setting flags:** `flags = flags | FLAG_ENABLED`—enable a specific flag.",
                    "**Combining permissions:** `int permissions = READ | WRITE | EXECUTE`.",
                    "**Bit field merging:** Combine multiple bit fields into a single value.",
                    "**Default values:** `int value = baseValue | DEFAULT_MASK`—set default bits.",
                    "**Bitwise OR in cryptographic operations.**"
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Confusing `|` with `||` (using bitwise OR instead of logical OR)",
                        "codeExamples": [
                            {
                                "description": "Incorrect (performance issue)",
                                "code": "boolean isValid = true;\nboolean result = isValid | expensiveMethod();",
                                "explanation": "The `|` operator does NOT short-circuit. Both operands are evaluated, so expensiveMethod() is called even though it's unnecessary, wasting performance."
                            },
                            {
                                "description": "Correct",
                                "code": "boolean isValid = true;\nboolean result = isValid || expensiveMethod();",
                                "explanation": "The `||` operator short-circuits. Since isValid is true, expensiveMethod() is never called, improving performance."
                            }
                        ]
                    },
                    {
                        "description": "Using `|` with floating-point types",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "float f = 5.5f;\nint result = f | 3;",
                                "explanation": "The `|` operator cannot be used with floating-point operands. This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "float f = 5.5f;\nint result = (int)f | 3;",
                                "explanation": "Cast the floating-point value to an integral type first, then apply the bitwise OR."
                            }
                        ]
                    },
                    {
                        "description": "Precedence issues with `|` and other operators",
                        "codeExamples": [
                            {
                                "description": "Incorrect (ambiguous)",
                                "code": "int result = x | y & z;",
                                "explanation": "`&` has higher precedence than `|`, so this is evaluated as `x | (y & z)`. This may not be what the programmer intended."
                            },
                            {
                                "description": "Correct",
                                "code": "int result = (x | y) & z;  // Or\nint result = x | (y & z);  // Explicit grouping",
                                "explanation": "Use parentheses to make the intended evaluation order explicit and avoid precedence pitfalls."
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "title": "Bitwise Exclusive OR Operator (^)",
        "definitions": [
            "**Core Definition:** The bitwise exclusive OR (XOR) operator (`^`) performs a bitwise exclusive disjunction: for each bit position, the result bit is 1 if and only if the corresponding bits of the operands are different (one is 1 and the other is 0); otherwise, the result bit is 0.",
            "**Technical Definition:** As specified in JLS §15.22.1, when both operands are of a type convertible to a primitive integral type, binary numeric promotion is performed. The result value is the bitwise exclusive OR of the operand values[reference:15]. When both operands are of type boolean or Boolean, the result is true if the operand values are different; otherwise, false (JLS §15.22.2)[reference:16]. The `^` operator has precedence between `&` and `|`[reference:17].",
            "**Beginner-Friendly Explanation:** The `^` operator compares two numbers bit by bit. For each position, if the bits are different (one is 1 and the other is 0), the result has a 1; if they are the same (both 0 or both 1), the result has a 0. Think of it as a \"different?\" check at the bit level. For example, `5 ^ 3` checks `0101` and `0011`—bits that differ become 1, so the result is `0110` (which is 6)."
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "int result = leftOperand ^ rightOperand;",
                        "explanation": "The `^` operator is placed between two integral or boolean expressions. Both operands are always evaluated."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic bitwise XOR with integers",
                        "codeExample": {
                            "code": "int a = 5;  // binary: 0101\nint b = 3;  // binary: 0011\nint result = a ^ b;\nSystem.out.println(\"5 ^ 3 = \" + result);",
                            "explanation": "5 in binary is 0101, 3 is 0011. Comparing bit by bit: 0^0=0, 1^0=1, 0^1=1, 1^1=0. Result is 0110, which is 6 in decimal."
                        },
                        "outputExample": {
                            "outputCode": "5 ^ 3 = 6",
                            "explanation": "Bits that differ between the operands become 1, producing 0110 (6)."
                        }
                    },
                    {
                        "description": "Using ^ to toggle bits",
                        "codeExample": {
                            "code": "int flags = 0b0011;  // 3\nint TOGGLE_MASK = 0b0010;  // 2\nint toggled = flags ^ TOGGLE_MASK;\nSystem.out.println(\"Before: \" + Integer.toBinaryString(flags));\nSystem.out.println(\"After toggling: \" + Integer.toBinaryString(toggled));",
                            "explanation": "XOR with a mask toggles all bits where the mask has 1s. 0011 ^ 0010 = 0001 (the second bit is flipped)."
                        },
                        "outputExample": {
                            "outputCode": "Before: 11\nAfter toggling: 1",
                            "explanation": "The binary representation shows the second bit (value 2) was toggled off, changing 0011 to 0001."
                        }
                    },
                    {
                        "description": "Using ^ with boolean operands",
                        "codeExample": {
                            "code": "boolean a = true;\nboolean b = false;\nboolean result = a ^ b;\nSystem.out.println(\"true ^ false = \" + result);",
                            "explanation": "XOR returns true when the operands are different. true and false are different, so the result is true."
                        },
                        "outputExample": {
                            "outputCode": "true ^ false = true",
                            "explanation": "Since the operands are different, the XOR result is true."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Toggling flags:** `flags = flags ^ FLAG_MASK`—toggle specific flags.",
                    "**Swapping variables:** `a = a ^ b; b = a ^ b; a = a ^ b;`—swap without a temporary variable.",
                    "**Simple encryption:** XOR cipher for basic obfuscation.",
                    "**Detecting differences:** `int diff = a ^ b`—find bits that differ.",
                    "**Parity checks:** XOR to calculate parity bits.",
                    "**Finding the missing number:** In an array where all numbers appear twice except one, XOR all numbers to find the unique one."
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Using ^ with non-boolean/non-integral types",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "double d = 5.5;\nint result = d ^ 3;",
                                "explanation": "The `^` operator cannot be used with floating-point operands. This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "double d = 5.5;\nint result = (int)d ^ 3;",
                                "explanation": "Cast the floating-point value to an integral type first, then apply XOR."
                            }
                        ]
                    },
                    {
                        "description": "Misunderstanding XOR property (expecting AND or OR behavior)",
                        "codeExamples": [
                            {
                                "description": "Incorrect expectation",
                                "code": "int result = 5 ^ 3;  // Expecting 1 or 7, but getting 6",
                                "explanation": "Some programmers mistakenly expect XOR to behave like AND or OR. XOR returns 1 only when bits differ, not when both are 1."
                            },
                            {
                                "description": "Correct understanding",
                                "code": "// 5 ^ 3 = 6 (0101 ^ 0011 = 0110)\n// Use & for AND, | for OR, ^ for XOR",
                                "explanation": "Understand the truth table for each operator: & (both 1), | (at least one 1), ^ (different)."
                            }
                        ]
                    },
                    {
                        "description": "Precedence issues with ^",
                        "codeExamples": [
                            {
                                "description": "Incorrect (ambiguous)",
                                "code": "int result = x ^ y & z;",
                                "explanation": "`&` has higher precedence than `^`, so this is evaluated as `x ^ (y & z)`. This may not be what the programmer intended."
                            },
                            {
                                "description": "Correct",
                                "code": "int result = (x ^ y) & z;  // Or\nint result = x ^ (y & z);  // Explicit grouping",
                                "explanation": "Use parentheses to make the intended evaluation order explicit."
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "title": "Bitwise Complement Operator (~)",
        "definitions": [
            "**Core Definition:** The bitwise complement operator (`~`), also known as the unary bitwise NOT operator, inverts all bits of its operand: every 0 becomes 1, and every 1 becomes 0.",
            "**Technical Definition:** As specified in JLS §15.15.5, the unary bitwise complement operator `~` performs a bitwise complement on its operand. The operand must be of a primitive integral type. The result is the bitwise complement of the operand value. In two's complement representation, `~x` is equivalent to `-x - 1`[reference:21].",
            "**Beginner-Friendly Explanation:** The `~` operator flips every bit in a number. If you have the binary `0101` (5), applying `~` gives `1010` (which is -6 in Java's two's complement). Think of it as the bit-level equivalent of saying \"NOT\" to every single bit. For example, `~5` changes all 0s to 1s and all 1s to 0s."
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "int result = ~operand;",
                        "explanation": "The `~` operator is placed immediately before the operand (prefix notation)."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic bitwise complement on a positive integer",
                        "codeExample": {
                            "code": "int a = 5;  // binary: 0000 0000 0000 0000 0000 0000 0000 0101\nint result = ~a;\nSystem.out.println(\"~5 = \" + result);\nSystem.out.println(\"Binary: \" + Integer.toBinaryString(result));",
                            "explanation": "`~5` flips all 32 bits. In two's complement, this equals -6. The binary representation shows all bits inverted."
                        },
                        "outputExample": {
                            "outputCode": "~5 = -6\nBinary: 11111111111111111111111111111010",
                            "explanation": "All bits of 5 are inverted. In two's complement, this represents -6."
                        }
                    },
                    {
                        "description": "Using ~ to create a mask for clearing bits",
                        "codeExample": {
                            "code": "int value = 0b0111;  // 7\nint CLEAR_MASK = 0b0010;  // Bit 1 to clear\nint cleared = value & ~CLEAR_MASK;\nSystem.out.println(\"Before: \" + Integer.toBinaryString(value));\nSystem.out.println(\"After clearing: \" + Integer.toBinaryString(cleared));",
                            "explanation": "`~CLEAR_MASK` creates a mask with all bits set except bit 1. `value & ~CLEAR_MASK` clears only bit 1 while preserving all other bits."
                        },
                        "outputExample": {
                            "outputCode": "Before: 111\nAfter clearing: 101",
                            "explanation": "The second bit (value 2) was cleared, changing 0111 to 0101 (5)."
                        }
                    },
                    {
                        "description": "Relationship between ~ and negative numbers",
                        "codeExample": {
                            "code": "int x = 5;\nint negX = ~x + 1;\nSystem.out.println(\"~5 + 1 = \" + negX);\nSystem.out.println(\"-5 = \" + (-5));",
                            "explanation": "In two's complement, `-x = ~x + 1`. This demonstrates the relationship between bitwise complement and negation."
                        },
                        "outputExample": {
                            "outputCode": "~5 + 1 = -5\n-5 = -5",
                            "explanation": "`~5 + 1` equals -5, confirming the two's complement relationship."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Clearing bits:** `value = value & ~mask`—clear specific bits.",
                    "**Creating inverse masks:** `int inverseMask = ~mask`.",
                    "**Two's complement arithmetic:** `-value = ~value + 1`.",
                    "**Bitwise negation in algorithms.**",
                    "**Implementing bitwise NOT in cryptographic operations.**"
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Using ~ with boolean instead of !",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "boolean flag = true;\nboolean result = ~flag;",
                                "explanation": "The `~` operator cannot be used with boolean operands. This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "boolean flag = true;\nboolean result = !flag;",
                                "explanation": "Use the logical complement operator `!` for boolean negation."
                            }
                        ]
                    },
                    {
                        "description": "Misunderstanding the result of ~ on small types",
                        "codeExamples": [
                            {
                                "description": "Incorrect expectation",
                                "code": "byte b = 5;\nbyte result = ~b;  // Compile error: possible lossy conversion",
                                "explanation": "Unary numeric promotion promotes byte to int before applying `~`. The result is int, not byte, and cannot be assigned to a byte without an explicit cast."
                            },
                            {
                                "description": "Correct",
                                "code": "byte b = 5;\nint result = ~b;  // Or\nbyte result = (byte)~b;",
                                "explanation": "Use an int variable or explicitly cast the result back to byte."
                            }
                        ]
                    },
                    {
                        "description": "Using ~ with floating-point types",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "double d = 5.5;\ndouble result = ~d;",
                                "explanation": "The `~` operator cannot be used with floating-point operands. This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "double d = 5.5;\nint result = ~(int)d;",
                                "explanation": "Cast the floating-point value to an integral type first, then apply complement."
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "title": "Signed Left Shift Operator (<<)",
        "definitions": [
            "**Core Definition:** The signed left shift operator (`<<`) shifts the bits of the left operand to the left by the number of positions specified by the right operand. Bits shifted out on the left are discarded, and zeroes are shifted in on the right.",
            "**Technical Definition:** As specified in JLS §15.19, the left shift operator `<<` shifts the bit pattern of the left operand to the left by the distance specified by the right operand. If the promoted type of the left operand is int, only the five lowest-order bits of the right operand are used as the shift distance (i.e., distance & 0x1F). If the promoted type is long, only the six lowest-order bits are used (distance & 0x3F)[reference:24].",
            "**Beginner-Friendly Explanation:** The `<<` operator moves all the bits in a number to the left. Each left shift multiplies the number by 2 (for each position shifted). For example, `5 << 1` takes `0101` and shifts left by one position, producing `1010` (10). It's like adding a zero to the right of the binary number."
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "int result = leftOperand << rightOperand;",
                        "explanation": "The `<<` operator is placed between the value to shift (left operand) and the number of positions to shift (right operand)."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic left shift (multiplication by powers of two)",
                        "codeExample": {
                            "code": "int a = 5;  // binary: 0101\nint result1 = a << 1;  // 5 * 2 = 10\nint result2 = a << 2;  // 5 * 4 = 20\nSystem.out.println(\"5 << 1 = \" + result1);\nSystem.out.println(\"5 << 2 = \" + result2);",
                            "explanation": "Left shift by n positions multiplies by 2^n. `5 << 1` = 10, `5 << 2` = 20."
                        },
                        "outputExample": {
                            "outputCode": "5 << 1 = 10\n5 << 2 = 20",
                            "explanation": "Each left shift doubles the value."
                        }
                    },
                    {
                        "description": "Creating a bit mask using <<",
                        "codeExample": {
                            "code": "int mask = 1 << 3;  // 1 shifted left by 3 = binary 1000 (8)\nSystem.out.println(\"Mask: \" + Integer.toBinaryString(mask));",
                            "explanation": "`1 << position` creates a mask with a 1 at the specified bit position (0-indexed from the right)."
                        },
                        "outputExample": {
                            "outputCode": "Mask: 1000",
                            "explanation": "The mask has a 1 at bit position 3 (0-indexed), representing the value 8."
                        }
                    },
                    {
                        "description": "Shift distance masking behavior",
                        "codeExample": {
                            "code": "int value = 1;\nint result1 = value << 32;  // Same as << 0\nint result2 = value << 33;  // Same as << 1\nSystem.out.println(\"1 << 32 = \" + result1);\nSystem.out.println(\"1 << 33 = \" + result2);",
                            "explanation": "For int, only the lower 5 bits of the shift distance are used. 32 & 0x1F = 0, so `1 << 32` is the same as `1 << 0`. 33 & 0x1F = 1, so it's the same as `1 << 1`."
                        },
                        "outputExample": {
                            "outputCode": "1 << 32 = 1\n1 << 33 = 2",
                            "explanation": "Shifting by 32 on an int is a no-op (same as shifting by 0). Shifting by 33 is the same as shifting by 1."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Fast multiplication by powers of two:** `x << n` instead of `x * (int)Math.pow(2, n)`.",
                    "**Building bit masks:** `int mask = 1 << position`.",
                    "**Bit packing:** Packing multiple small values into a single integer.",
                    "**Setting a specific bit:** `flags = flags | (1 << position)`.",
                    "**Efficient calculation of powers of two:** `int powerOfTwo = 1 << n`."
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Shifting by a distance equal to or greater than the bit width",
                        "codeExamples": [
                            {
                                "description": "Incorrect expectation",
                                "code": "int value = 1;\nint result = value << 32;  // Expecting 0 or overflow, but gets 1",
                                "explanation": "For int, only lower 5 bits of the shift distance are used. 32 & 0x1F = 0, so it's a no-op. This is often unexpected."
                            },
                            {
                                "description": "Correct understanding",
                                "code": "int value = 1;\nint result = value << 32;  // Same as << 0, result is 1\n// To shift by 32 bits, use long: long result = value << 32",
                                "explanation": "Understand the shift distance masking behavior. Use long for shifts greater than 31 on int values."
                            }
                        ]
                    },
                    {
                        "description": "Using << with floating-point types",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "double d = 5.5;\ndouble result = d << 1;",
                                "explanation": "The `<<` operator cannot be used with floating-point operands. This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "double d = 5.5;\nint result = (int)d << 1;",
                                "explanation": "Cast the floating-point value to an integral type first, then shift."
                            }
                        ]
                    },
                    {
                        "description": "Assuming << preserves sign for negative numbers in all cases",
                        "codeExamples": [
                            {
                                "description": "Incorrect assumption",
                                "code": "int negative = -5;\nint result = negative << 1;  // -10",
                                "explanation": "Left shift on a negative number is still a valid operation and follows the same rules. `-5 << 1` = -10. The sign is preserved in the sense that the mathematical result is -10, but this is due to two's complement arithmetic."
                            },
                            {
                                "description": "Correct understanding",
                                "code": "// -5 in binary (32-bit): 11111111111111111111111111111011\n// -5 << 1: 11111111111111111111111111110110 = -10",
                                "explanation": "Left shift works the same for negative numbers. The result is the mathematical value, which may overflow."
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "title": "Signed Right Shift Operator (>>)",
        "definitions": [
            "**Core Definition:** The signed right shift operator (`>>`) shifts the bits of the left operand to the right by the number of positions specified by the right operand. The sign bit (the most significant bit) is preserved and shifted into the vacated positions on the left (sign extension).",
            "**Technical Definition:** As specified in JLS §15.19, the signed right shift operator `>>` shifts the bit pattern of the left operand to the right by the distance specified by the right operand. The sign bit is extended (copied) into the vacated leftmost positions. This is known as sign extension. For positive numbers, this is equivalent to floor division by a power of two[reference:27][reference:28].",
            "**Beginner-Friendly Explanation:** The `>>` operator moves all the bits in a number to the right. Each right shift divides the number by 2 (for each position shifted), rounding down toward negative infinity. The leftmost bits are filled with copies of the original sign bit. For example, `10 >> 1` takes `1010` and shifts right by one position, producing `0101` (5). For negative numbers, `-10 >> 1` preserves the negative sign, producing `-5`."
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "int result = leftOperand >> rightOperand;",
                        "explanation": "The `>>` operator is placed between the value to shift (left operand) and the number of positions to shift (right operand)."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic right shift on positive numbers (division by powers of two)",
                        "codeExample": {
                            "code": "int a = 20;  // binary: 10100\nint result1 = a >> 1;  // 20 / 2 = 10\nint result2 = a >> 2;  // 20 / 4 = 5\nSystem.out.println(\"20 >> 1 = \" + result1);\nSystem.out.println(\"20 >> 2 = \" + result2);",
                            "explanation": "Right shift by n positions divides by 2^n. `20 >> 1` = 10, `20 >> 2` = 5."
                        },
                        "outputExample": {
                            "outputCode": "20 >> 1 = 10\n20 >> 2 = 5",
                            "explanation": "Each right shift halves the value."
                        }
                    },
                    {
                        "description": "Sign extension with negative numbers",
                        "codeExample": {
                            "code": "int negative = -20;\nint result1 = negative >> 1;  // -20 / 2 = -10\nint result2 = negative >> 2;  // -20 / 4 = -5\nSystem.out.println(\"-20 >> 1 = \" + result1);\nSystem.out.println(\"-20 >> 2 = \" + result2);",
                            "explanation": "For negative numbers, sign extension preserves the sign. `-20 >> 1` = -10, `-20 >> 2` = -5."
                        },
                        "outputExample": {
                            "outputCode": "-20 >> 1 = -10\n-20 >> 2 = -5",
                            "explanation": "The sign is preserved—the result remains negative."
                        }
                    },
                    {
                        "description": "Shift distance masking behavior",
                        "codeExample": {
                            "code": "int value = 32;\nint result1 = value >> 32;  // Same as >> 0\nint result2 = value >> 33;  // Same as >> 1\nSystem.out.println(\"32 >> 32 = \" + result1);\nSystem.out.println(\"32 >> 33 = \" + result2);",
                            "explanation": "For int, only the lower 5 bits of the shift distance are used. 32 & 0x1F = 0, so `32 >> 32` is the same as `32 >> 0`. 33 & 0x1F = 1, so it's the same as `32 >> 1`."
                        },
                        "outputExample": {
                            "outputCode": "32 >> 32 = 32\n32 >> 33 = 16",
                            "explanation": "Shifting by 32 on an int is a no-op. Shifting by 33 is the same as shifting by 1."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Fast division by powers of two:** `x >> n` instead of `x / (int)Math.pow(2, n)`.",
                    "**Extracting signed bit fields:** `int field = value >> shift`.",
                    "**Preserving sign in bit shifts:** When the sign must be maintained.",
                    "**Implementing arithmetic shifts.**",
                    "**Efficient calculation of division by powers of two.**"
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Confusing >> with >>> (signed vs. unsigned right shift)",
                        "codeExamples": [
                            {
                                "description": "Incorrect expectation",
                                "code": "int negative = -1;\nint result = negative >> 4;  // -1 (sign extended)",
                                "explanation": "`>>` uses sign extension, so -1 >> 4 is still -1. This may be unexpected if zero-fill was intended."
                            },
                            {
                                "description": "Correct (use >>> for zero-fill)",
                                "code": "int negative = -1;\nint result = negative >>> 4;  // 268435455",
                                "explanation": "`>>>` uses zero extension, filling with 0s instead of sign bits. Use this when you don't want sign preservation."
                            }
                        ]
                    },
                    {
                        "description": "Rounding behavior for negative numbers",
                        "codeExamples": [
                            {
                                "description": "Incorrect assumption",
                                "code": "int result = -3 >> 1;  // Expecting -1, but getting -2",
                                "explanation": "`>>` rounds toward negative infinity, not toward zero. `-3 / 2` with integer division in Java rounds toward zero (-1), but `>>` rounds toward negative infinity (-2)."
                            },
                            {
                                "description": "Correct understanding",
                                "code": "// -3 >> 1 = -2 (rounds toward negative infinity)\n// -3 / 2 = -1 (rounds toward zero)",
                                "explanation": "Be aware that `>>` and `/` have different rounding behaviors for negative numbers."
                            }
                        ]
                    },
                    {
                        "description": "Using >> with floating-point types",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "double d = 5.5;\ndouble result = d >> 1;",
                                "explanation": "The `>>` operator cannot be used with floating-point operands. This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "double d = 5.5;\nint result = (int)d >> 1;",
                                "explanation": "Cast the floating-point value to an integral type first, then shift."
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "title": "Unsigned Right Shift Operator (>>>)",
        "definitions": [
            "**Core Definition:** The unsigned right shift operator (`>>>`) shifts the bits of the left operand to the right by the number of positions specified by the right operand. Zeroes are shifted into the vacated positions on the left, regardless of the sign of the original value (zero extension).",
            "**Technical Definition:** As specified in JLS §15.19, the unsigned right shift operator `>>>` shifts the bit pattern of the left operand to the right by the distance specified by the right operand. Zeroes are shifted into the leftmost positions, regardless of the sign of the original value. This is known as zero extension. This operator always produces a non-negative result when the shift distance is less than the bit width[reference:29][reference:30].",
            "**Beginner-Friendly Explanation:** The `>>>` operator moves all the bits in a number to the right, but unlike `>>`, it always fills the leftmost positions with 0s, never with 1s. This means the result is always a positive number (for shifts less than the bit width). For example, `-1 >>> 1` takes the binary representation of -1 (all 1s) and shifts right, filling with 0s on the left, producing a large positive number."
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "int result = leftOperand >>> rightOperand;",
                        "explanation": "The `>>>` operator is placed between the value to shift (left operand) and the number of positions to shift (right operand)."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic unsigned right shift (zero extension vs. sign extension)",
                        "codeExample": {
                            "code": "int positive = 20;\nint negative = -20;\nint resultPositive = positive >>> 1;  // 10\nint resultNegative = negative >>> 1;  // Large positive number\nSystem.out.println(\"20 >>> 1 = \" + resultPositive);\nSystem.out.println(\"-20 >>> 1 = \" + resultNegative);",
                            "explanation": "For positive numbers, `>>>` behaves the same as `>>`. For negative numbers, `>>>` fills with 0s, producing a large positive number."
                        },
                        "outputExample": {
                            "outputCode": "20 >>> 1 = 10\n-20 >>> 1 = 2147483638",
                            "explanation": "-20 >>> 1 yields 2147483638 because the sign bit (1) is replaced with 0, and all other bits shift right."
                        }
                    },
                    {
                        "description": "Comparing >> and >>> on negative numbers",
                        "codeExample": {
                            "code": "int value = -1;\nint signed = value >> 4;   // -1 (sign extended)\nint unsigned = value >>> 4; // 268435455 (zero extended)\nSystem.out.println(\"-1 >> 4 = \" + signed);\nSystem.out.println(\"-1 >>> 4 = \" + unsigned);",
                            "explanation": "`>>` preserves the sign (sign extension), so -1 >> 4 is still -1. `>>>` fills with 0s, so -1 >>> 4 produces a large positive number."
                        },
                        "outputExample": {
                            "outputCode": "-1 >> 4 = -1\n-1 >>> 4 = 268435455",
                            "explanation": "The signed shift preserves -1; the unsigned shift produces 268435455 (which is 2^28 - 1)."
                        }
                    },
                    {
                        "description": "Shift distance masking behavior",
                        "codeExample": {
                            "code": "int value = 1;\nint result1 = value >>> 32;  // Same as >>> 0\nint result2 = value >>> 33;  // Same as >>> 1\nSystem.out.println(\"1 >>> 32 = \" + result1);\nSystem.out.println(\"1 >>> 33 = \" + result2);",
                            "explanation": "For int, only the lower 5 bits of the shift distance are used. 32 & 0x1F = 0, so `1 >>> 32` is the same as `1 >>> 0`. 33 & 0x1F = 1, so it's the same as `1 >>> 1`."
                        },
                        "outputExample": {
                            "outputCode": "1 >>> 32 = 1\n1 >>> 33 = 0",
                            "explanation": "Shifting by 32 on an int is a no-op. Shifting by 33 is the same as shifting by 1, which yields 0."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Treating signed integers as unsigned:** `value >>> n` for unsigned right shift.",
                    "**Getting the absolute unsigned value:** `value >>> 0` returns the unsigned value of a signed integer.",
                    "**Logical right shift operations:** Where sign should not be preserved.",
                    "**Hash code calculations:** Often use unsigned right shifts.",
                    "**Bit manipulation where sign extension is not desired.**"
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Confusing >>> with >> (unsigned vs. signed right shift)",
                        "codeExamples": [
                            {
                                "description": "Incorrect expectation",
                                "code": "int negative = -1;\nint result = negative >>> 4;  // 268435455 (not -1)",
                                "explanation": "`>>>` uses zero extension, so -1 >>> 4 produces a large positive number. This may be unexpected if sign preservation was intended."
                            },
                            {
                                "description": "Correct (use >> for sign preservation)",
                                "code": "int negative = -1;\nint result = negative >> 4;  // -1",
                                "explanation": "`>>` uses sign extension, preserving the sign. Use this when you want sign preservation."
                            }
                        ]
                    },
                    {
                        "description": "Assuming >>> exists for all types",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "byte b = -1;\nbyte result = (byte)(b >>> 4);  // 15, not 0",
                                "explanation": "byte is promoted to int before the shift. The result is an int, and casting back to byte may lose information."
                            },
                            {
                                "description": "Correct",
                                "code": "byte b = -1;\nint result = b >>> 4;  // 268435455",
                                "explanation": "Use an int variable to store the result, or carefully cast back to byte with the understanding of the bit pattern."
                            }
                        ]
                    },
                    {
                        "description": "Using >>> with floating-point types",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "double d = 5.5;\ndouble result = d >>> 1;",
                                "explanation": "The `>>>` operator cannot be used with floating-point operands. This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "double d = 5.5;\nint result = (int)d >>> 1;",
                                "explanation": "Cast the floating-point value to an integral type first, then shift."
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "title": "References",
        "references": [
            "**Oracle Java Tutorials: Bitwise and Bit Shift Operators** — https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op3.html[reference:33]",
            "**Oracle Java Tutorials: Summary of Operators** — https://docs.oracle.com/javase/tutorial/java/nutsandbolts/opsummary.html[reference:34]",
            "**Oracle Java Tutorials: Operators** — https://docs.oracle.com/javase/tutorial/java/nutsandbolts/operators.html[reference:35]",
            "**Java Language Specification, §15.22: Bitwise and Logical Operators** — https://docs.oracle.com/javase/specs/jls/se24/html/jls-15.html#jls-15.22[reference:36]",
            "**Java Language Specification, §15.22.1: Integer Bitwise Operators &, ^, and |** — https://docs.oracle.com/javase/specs/jls/se24/html/jls-15.html#jls-15.22.1[reference:37]",
            "**Java Language Specification, §15.22.2: Boolean Logical Operators &, ^, and |** — https://docs.oracle.com/javase/specs/jls/se24/html/jls-15.html#jls-15.22.2[reference:38]",
            "**Java Language Specification, §15.15.5: Bitwise Complement Operator ~** — https://docs.oracle.com/javase/specs/jls/se24/html/jls-15.html#jls-15.15.5",
            "**Java Language Specification, §15.19: Shift Operators** — https://docs.oracle.com/javase/specs/jls/se24/html/jls-15.html#jls-15.19",
            "**SEI CERT Oracle Coding Standard: NUM02-J. Avoid performing bitwise and arithmetic operations on the same data** — https://wiki.sei.cmu.edu/confluence/pages/viewpage.action?pageId=88487691[reference:39]",
            "**SEI CERT Oracle Coding Standard: NUM01-J. Do not perform bitwise and arithmetic operations on the same data** — https://wiki.sei.cmu.edu/confluence/pages/viewpage.action?pageId=88487687[reference:40]"
        ]
    }
]