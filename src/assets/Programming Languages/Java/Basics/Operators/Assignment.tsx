import { type Components } from "../../../../../components/Documentation"

export const JavaAssignmentOperators: Components[] = [
    {
        "title": "Topic Overview: Java Assignment Operators",
        "definitions": [
            "**Core Definition:** Java assignment operators are binary operators that store the value of the right-hand operand into the variable specified by the left-hand operand. All assignment operators are syntactically right-associative, meaning they group from right to left.",
            "**Technical Definition:** According to the Java Language Specification, there are 12 assignment operators. An assignment expression's left operand must be a variable (a named variable, a field, or an array component). At run time, the result of the assignment expression is the value of the variable after the assignment has occurred.[reference:2][reference:3] The type of the assignment expression is the type of the variable after capture conversion.",
            "**Beginner-Friendly Explanation:** Think of assignment operators as ways to put values into variables. The most common one is `=` (equals), which simply stores a value into a variable. For example, `int x = 5;` puts the number 5 into the variable `x`. There are also shortcut operators like `+=` that let you perform an operation and an assignment in one step—`x += 3` is a shorter way of writing `x = x + 3`."
        ]
    },
    {
        "title": "Simple Assignment Operator (=)",
        "definitions": [
            "**Core Definition:** The simple assignment operator (`=`) stores the value of the right-hand operand into the variable specified by the left-hand operand.[reference:17]",
            "**Technical Definition:** As specified in JLS §15.26.1, if the type of the right-hand operand is not assignment compatible with the type of the variable, a compile-time error occurs. At run time, the expression is evaluated, and the value is stored in the variable. For array access expressions, the array reference and index are evaluated before the right-hand operand.[reference:18][reference:19]",
            "**Beginner-Friendly Explanation:** The `=` operator is the most basic way to put a value into a variable. Everything on the right side of the `=` is calculated first, and then the result is stored in the variable on the left. For example, `int age = 25;` stores the value 25 in the variable `age`."
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "variable = expression;",
                        "explanation": "The `=` operator is placed between a variable (left operand) and an expression (right operand). The expression is evaluated first, and the result is stored in the variable."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic assignment to primitive variables",
                        "codeExample": {
                            "code": "int x = 5;\nint y = 10;\nint z = x + y;\nSystem.out.println(\"x = \" + x);\nSystem.out.println(\"y = \" + y);\nSystem.out.println(\"z = \" + z);",
                            "explanation": "`x` is assigned the value 5, `y` is assigned 10, and `z` is assigned the result of `x + y` (15). The right-hand expression is evaluated before the assignment."
                        },
                        "outputExample": {
                            "outputCode": "x = 5\ny = 10\nz = 15",
                            "explanation": "Each variable stores the value assigned to it. `z` stores the sum of `x` and `y`."
                        }
                    },
                    {
                        "description": "Chained assignment (right-associative)",
                        "codeExample": {
                            "code": "int a, b, c;\na = b = c = 10;\nSystem.out.println(\"a = \" + a);\nSystem.out.println(\"b = \" + b);\nSystem.out.println(\"c = \" + c);",
                            "explanation": "Due to right-associativity, `c = 10` executes first (assigning 10 to `c` and returning 10), then `b = 10` (assigning 10 to `b` and returning 10), then `a = 10`."
                        },
                        "outputExample": {
                            "outputCode": "a = 10\nb = 10\nc = 10",
                            "explanation": "All three variables receive the same value (10) due to the chained assignment."
                        }
                    },
                    {
                        "description": "Assignment expression returning a value",
                        "codeExample": {
                            "code": "int x;\nint y = (x = 5) + 3;\nSystem.out.println(\"x = \" + x);\nSystem.out.println(\"y = \" + y);",
                            "explanation": "The assignment `x = 5` evaluates to 5, then `5 + 3` is computed, giving 8, which is assigned to `y`."
                        },
                        "outputExample": {
                            "outputCode": "x = 5\ny = 8",
                            "explanation": "`x` is assigned 5, and the assignment expression returns 5, which is used in the addition to compute `y`."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Variable initialization:** `int count = 0;`—initialize a counter variable.",
                    "**Object reference assignment:** `String name = \"John\";`—assign a string reference.[reference:34]",
                    "**Updating variables:** `total = total + amount;`—update a running total.",
                    "**Chained initialization:** `x = y = z = 0;`—initialize multiple variables to the same value.",
                    "**Assignment within expressions:** `while ((line = reader.readLine()) != null)`—assign and test in one step."
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Confusing `=` with `==` (assignment vs. equality comparison)",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "if (x = 5) {\n    System.out.println(\"x is 5\");\n}",
                                "explanation": "This uses assignment `=` instead of equality comparison `==`. In Java, `x = 5` assigns 5 to `x` and returns 5, but `if` expects a boolean condition, causing a compile-time error (incompatible types)."
                            },
                            {
                                "description": "Correct",
                                "code": "if (x == 5) {\n    System.out.println(\"x is 5\");\n}",
                                "explanation": "Use `==` for comparison, not `=`. The equality operator returns a boolean value appropriate for `if` conditions."
                            }
                        ]
                    },
                    {
                        "description": "Type mismatch without explicit casting",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "int x;\ndouble d = 3.14;\nx = d;",
                                "explanation": "Assigning a `double` to an `int` without casting causes a compile-time error because it may lose precision (possible lossy conversion)."
                            },
                            {
                                "description": "Correct",
                                "code": "int x;\ndouble d = 3.14;\nx = (int) d;  // x becomes 3",
                                "explanation": "Use an explicit cast to convert the `double` to an `int`. Be aware that fractional parts are truncated."
                            }
                        ]
                    },
                    {
                        "description": "Assigning to a final variable",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "final int MAX = 100;\nMAX = 200;",
                                "explanation": "A `final` variable cannot be reassigned after initialization. This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "final int MAX = 100;\n// MAX = 200;  // Not allowed\nint newValue = MAX * 2;",
                                "explanation": "Use a different variable for values that need to change, or declare the variable without `final` if reassignment is needed."
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "title": "Arithmetic Compound Assignment Operators (+=, -=, *=, /=, %=)",
        "definitions": [
            "**Core Definition:** Arithmetic compound assignment operators combine an arithmetic operation with assignment in a single expression. They perform the arithmetic operation using the current value of the left operand and the right operand, then store the result back into the left operand.[reference:43]",
            "**Technical Definition:** As specified in JLS §15.26.2, a compound assignment expression of the form `E1 op= E2` is equivalent to `E1 = (T) ((E1) op (E2))`, where `T` is the type of `E1`. The left-hand operand is evaluated only once. The operation is performed, and the result is cast to the type of the left-hand variable before assignment.[reference:44][reference:45]",
            "**Beginner-Friendly Explanation:** These operators are shortcuts that let you perform an operation and an assignment in one step. Instead of writing `x = x + 5`, you can write `x += 5`. It's more concise and often clearer. The five arithmetic compound assignment operators are: `+=` (add and assign), `-=` (subtract and assign), `*=` (multiply and assign), `/=` (divide and assign), and `%=` (modulus and assign).[reference:46]"
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "variable op= expression;",
                        "explanation": "The compound assignment operator is written as the arithmetic operator followed immediately by `=` (no space between them). The variable is updated with the result of `variable op expression`."
                    },
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic usage of arithmetic compound assignments",
                        "codeExample": {
                            "code": "int x = 10;\nx += 5;   // x = 15\nx -= 3;   // x = 12\nx *= 2;   // x = 24\nx /= 4;   // x = 6\nx %= 5;   // x = 1\nSystem.out.println(\"Final x: \" + x);",
                            "explanation": "Each compound assignment performs the operation and stores the result back into `x`. `x += 5` is equivalent to `x = x + 5`, `x -= 3` to `x = x - 3`, and so on."
                        },
                        "outputExample": {
                            "outputCode": "Final x: 1",
                            "explanation": "Starting from 10, the operations produce: 15, 12, 24, 6, and finally 1."
                        }
                    },
                    {
                        "description": "Implicit casting with compound assignments (short example)",
                        "codeExample": {
                            "code": "short s = 1;\ns += 1;  // Compiles successfully\nSystem.out.println(\"s = \" + s);",
                            "explanation": "`s += 1` compiles even though `s = s + 1` would require an explicit cast because `s + 1` promotes `s` to `int`. The compound assignment implicitly casts the result back to `short`.[reference:59]"
                        },
                        "outputExample": {
                            "outputCode": "s = 2",
                            "explanation": "The `short` variable `s` is incremented by 1, resulting in 2."
                        }
                    },
                    {
                        "description": "String concatenation with += (String)",
                        "codeExample": {
                            "code": "String message = \"Hello\";\nmessage += \" World\";\nSystem.out.println(message);",
                            "explanation": "When the left operand is a `String`, `+=` performs string concatenation rather than arithmetic addition.[reference:60]"
                        },
                        "outputExample": {
                            "outputCode": "Hello World",
                            "explanation": "The strings are concatenated, and the result is stored back in `message`."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Incrementing counters:** `count += 1;` or `count++` for increment by 1.",
                    "**Accumulating totals:** `total += amount;`—add a value to a running total.",
                    "**Decreasing values:** `balance -= withdrawal;`—subtract from a balance.",
                    "**Scaling values:** `value *= factor;`—multiply a value by a factor.",
                    "**Percentages and fractions:** `value /= 2;`—divide by 2.",
                    "**String building:** `result += part;`—concatenate strings efficiently."
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Division by zero with /= (integer)",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "int x = 10;\nx /= 0;",
                                "explanation": "Dividing an integer by zero throws an `ArithmeticException` at runtime.[reference:61]"
                            },
                            {
                                "description": "Correct",
                                "code": "int x = 10;\nif (divisor != 0) {\n    x /= divisor;\n} else {\n    System.out.println(\"Cannot divide by zero\");\n}",
                                "explanation": "Always check that the divisor is not zero before performing integer division."
                            }
                        ]
                    },
                    {
                        "description": "Confusing += with =+ (order matters)",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "int x = 5;\nx =+ 3;  // This is assignment, not compound!",
                                "explanation": "`=+` is not a valid compound operator. It is parsed as `x = +3`, which assigns positive 3 to `x`, overwriting the previous value."
                            },
                            {
                                "description": "Correct",
                                "code": "int x = 5;\nx += 3;  // x becomes 8",
                                "explanation": "The correct compound assignment operator is `+=` (plus sign before equals)."
                            }
                        ]
                    },
                    {
                        "description": "String += with non-String types (unexpected result)",
                        "codeExamples": [
                            {
                                "description": "Unexpected",
                                "code": "String s = \"Value: \";\ns += 42;\nSystem.out.println(s);",
                                "explanation": "This works because `+=` on a `String` converts the right operand to a `String` via `String.valueOf()` and concatenates."
                            },
                            {
                                "description": "Expected behavior",
                                "code": "// Output: Value: 42",
                                "explanation": "The integer 42 is automatically converted to a string and appended, which may be surprising if arithmetic was intended."
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "title": "Bitwise and Shift Compound Assignment Operators (&=, ^=, |=, <<=, >>=, >>>=)",
        "definitions": [
            "**Core Definition:** Bitwise and shift compound assignment operators combine bitwise or shift operations with assignment. They perform the operation using the current value of the left operand and the right operand, then store the result back into the left operand.[reference:69]",
            "**Technical Definition:** As specified in JLS §15.26.2, these compound assignment operators follow the same rules as arithmetic compound assignments: `E1 op= E2` is equivalent to `E1 = (T) ((E1) op (E2))`, where `T` is the type of `E1`. The left-hand operand is evaluated only once.[reference:70][reference:71]",
            "**Beginner-Friendly Explanation:** These operators are shortcuts for bitwise and shift operations combined with assignment. Instead of writing `x = x & mask`, you can write `x &= mask`. The six operators are: `&=` (bitwise AND and assign), `^=` (bitwise XOR and assign), `|=` (bitwise OR and assign), `<<=` (left shift and assign), `>>=` (signed right shift and assign), and `>>>=` (unsigned right shift and assign).[reference:72]"
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "variable op= expression;",
                        "explanation": "The compound assignment operator is written as the bitwise or shift operator followed immediately by `=` (no space between them)."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Bitwise compound assignments (&=, |=, ^=)",
                        "codeExample": {
                            "code": "int flags = 0b0011;  // 3\nflags |= 0b0100;      // Set bit 2: 0b0111 (7)\nflags &= 0b0110;      // Keep bits 1-2: 0b0110 (6)\nflags ^= 0b0010;      // Toggle bit 1: 0b0100 (4)\nSystem.out.println(\"flags = \" + flags);",
                            "explanation": "`|=` sets bits, `&=` clears bits (keeps only bits in the mask), and `^=` toggles bits. Each operation modifies `flags` in place."
                        },
                        "outputExample": {
                            "outputCode": "flags = 4",
                            "explanation": "Starting from 3 (0011): OR with 4 (0100) gives 7 (0111); AND with 6 (0110) gives 6 (0110); XOR with 2 (0010) gives 4 (0100)."
                        }
                    },
                    {
                        "description": "Shift compound assignments (<<=, >>=, >>>=)",
                        "codeExample": {
                            "code": "int value = 8;     // 1000\nvalue <<= 1;        // 16 (10000)\nvalue >>= 2;        // 4 (100)\nvalue >>>= 1;       // 2 (10)\nSystem.out.println(\"value = \" + value);",
                            "explanation": "`<<=` shifts left (multiplies by 2^n), `>>=` shifts right with sign extension (divides by 2^n), and `>>>=` shifts right with zero extension."
                        },
                        "outputExample": {
                            "outputCode": "value = 2",
                            "explanation": "Starting from 8: left shift by 1 gives 16; right shift by 2 gives 4; unsigned right shift by 1 gives 2."
                        }
                    },
                    {
                        "description": "Implicit casting with bitwise compound assignments",
                        "codeExample": {
                            "code": "byte b = 0b0011;\nb |= 0b1000;  // b becomes 0b1011 (11)\nSystem.out.println(\"b = \" + b);",
                            "explanation": "The compound assignment `|=` implicitly casts the result back to `byte`, even though `b | 0b1000` produces an `int`."
                        },
                        "outputExample": {
                            "outputCode": "b = 11",
                            "explanation": "The byte variable `b` is updated with the bitwise OR result."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Setting flags:** `flags |= FLAG_ENABLED;`—enable a specific flag.",
                    "**Clearing flags:** `flags &= ~FLAG_ENABLED;`—disable a specific flag.",
                    "**Toggling flags:** `flags ^= FLAG_ENABLED;`—toggle a specific flag.",
                    "**Bit shifting in algorithms:** `value <<= 1;`—multiply by 2 efficiently.",
                    "**Extracting bit fields:** `value >>= shift;`—shift to align bits.",
                    "**Unsigned operations:** `value >>>= 1;`—unsigned right shift."
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Using bitwise compound assignments on boolean or floating-point types",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "boolean flag = true;\nflag &= false;",
                                "explanation": "Bitwise operators `&=` cannot be used with boolean operands in compound assignment form (though `&` works with boolean, `&=` does not). This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "boolean flag = true;\nflag = flag && false;  // Or use logical operators",
                                "explanation": "Use logical operators (`&&`, `||`, `!`) for boolean logic instead of bitwise compound assignments."
                            }
                        ]
                    },
                    {
                        "description": "Shift distance exceeding bit width",
                        "codeExamples": [
                            {
                                "description": "Unexpected behavior",
                                "code": "int x = 1;\nx <<= 32;  // x remains 1, not 0!",
                                "explanation": "For `int`, only the lower 5 bits of the shift distance are used. 32 & 0x1F = 0, so `x <<= 32` is equivalent to `x <<= 0`. This is often unexpected."
                            },
                            {
                                "description": "Expected behavior with correct distance",
                                "code": "int x = 1;\nx <<= 31;  // x becomes -2147483648 (the sign bit)",
                                "explanation": "Shifting by 31 is valid and produces the expected result (the sign bit is set)."
                            }
                        ]
                    },
                    {
                        "description": "Confusing >>= with >>>= (signed vs. unsigned)",
                        "codeExamples": [
                            {
                                "description": "Incorrect expectation",
                                "code": "int x = -8;\nx >>= 2;   // -2 (sign extended)",
                                "explanation": "`>>=` preserves the sign bit (sign extension). The result is -2, not a large positive number."
                            },
                            {
                                "description": "Correct (use >>>= for zero extension)",
                                "code": "int x = -8;\nx >>>= 2;  // 1073741822 (zero extended)",
                                "explanation": "`>>>=` fills with zeros (zero extension), producing a large positive number. Use this when sign preservation is not desired."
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
            "**Oracle Java Tutorials: Operators** — https://docs.oracle.com/javase/tutorial/java/nutsandbolts/operators.html[reference:82]",
            "**Oracle Java Tutorials: Assignment, Arithmetic, and Unary Operators** — https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op1.html[reference:83]",
            "**Oracle Java Tutorials: Summary of Operators** — https://docs.oracle.com/javase/tutorial/java/nutsandbolts/opsummary.html",
            "**Java Language Specification, §15.26: Assignment Operators** — https://docs.oracle.com/javase/specs/jls/se23/html/jls-15.html#jls-15.26[reference:84]",
            "**Java Language Specification, §15.26.1: Simple Assignment Operator =** — https://docs.oracle.com/javase/specs/jls/se23/html/jls-15.html#jls-15.26.1[reference:85]",
            "**Java Language Specification, §15.26.2: Compound Assignment Operators** — https://docs.oracle.com/javase/specs/jls/se23/html/jls-15.html#jls-15.26.2[reference:86]",
            "**Java Language Specification, §5.2: Assignment Contexts** — https://docs.oracle.com/javase/specs/jls/se23/html/jls-5.html#jls-5.2",
            "**SEI CERT Oracle Coding Standard: EXP51-J. Do not perform assignments in conditional expressions** — https://wiki.sei.cmu.edu/confluence/pages/viewpage.action?pageId=88487701[reference:87]",
            "**Dev.java: Using Operators in Your Programs** — https://dev.java/learn/using-operators-in-your-programs/[reference:88]"
        ]
    }
]