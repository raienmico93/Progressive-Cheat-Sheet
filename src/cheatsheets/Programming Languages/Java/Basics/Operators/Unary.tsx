import { type Components } from "../../../../../components/Documentation"

export const JavaUnaryOperators: Components[] = [
    {
        "title": "Topic Overview: Java Unary Operators","definitions": [
            "**Core Definition:** Unary operators are operators that perform an operation on a single operand, producing a result. They are the simplest form of operators in Java.",
            "**Technical Definition:** According to the Java Language Specification (JLS §15.15), the unary operators include `+` (unary plus), `-` (unary minus), `++` (prefix and postfix increment), `--` (prefix and postfix decrement), `!` (logical complement), and `~` (bitwise complement). These operators are used to form unary expressions[reference:0]. The cast operator (§15.16) is also considered a unary operator[reference:1].",
            "**Beginner-Friendly Explanation:** Think of unary operators as actions you perform on a single value. They can change a number's sign, increase or decrease it by one, flip a boolean value, or invert its binary bits. For example, `-5` makes a number negative, `++count` adds 1 to `count`, and `!isReady` turns `true` into `false`."
        ]
    },{
        "title": "Unary Plus Operator (+)",
        "definitions": [
            "**Core Definition:** The unary plus operator (`+`) indicates a positive value. It does not change the value of its operand.",
            "**Technical Definition:** As specified in JLS §15.15.3, the unary plus operator performs unary numeric promotion on its operand[reference:17]. If the operand is of type `byte`, `short`, or `char`, it is promoted to `int`[reference:18]. The result type is the promoted type of the operand.",
            "**Beginner-Friendly Explanation:** The unary plus is like putting a \"+\" sign in front of a number. It doesn't change the number; it's just there to show it's positive. For example, `+5` is just `5`. It's rarely needed but can be used for clarity or symmetry with unary minus."
        ],"lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "+operand",
                        "explanation": "The unary plus operator is placed before its operand. It returns the value of the operand after unary numeric promotion."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic usage of unary plus",
                        "codeExample": {
                            "code": "int a = 5;\nint b = +a;\nSystem.out.println(\"a = \" + a);\nSystem.out.println(\"b = \" + b);",
                            "explanation": "The unary plus `+a` returns the value of `a` (5) without changing it. `b` is assigned the value 5."
                        },
                        "outputExample": {
                            "outputCode": "a = 5\nb = 5",
                            "explanation": "Both `a` and `b` have the value 5, as the unary plus does not change the value."
                        }
                    },
                    {
                        "description": "Unary plus with numeric promotion",
                        "codeExample": {
                            "code": "byte b = 10;\nint result = +b;\nSystem.out.println(\"result = \" + result);",
                            "explanation": "The unary plus promotes the `byte` value to `int`, which is then assigned to `result`."
                        },
                        "outputExample": {
                            "outputCode": "result = 10",
                            "explanation": "The `byte` value 10 is promoted to `int`, resulting in 10."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Explicit Positive Sign:** To make the positive nature of a value explicit in code.",
                    "**Numeric Promotion:** To force the promotion of a `byte`, `short`, or `char` to `int`.",
                    "**Symmetry with Unary Minus:** To balance expressions that also use unary minus."
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Using unary plus with non-numeric types",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "boolean flag = true;\nboolean result = +flag;",
                                "explanation": "The unary plus cannot be used with `boolean` operands. This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "boolean flag = true;\nboolean result = flag;",
                                "explanation": "Simply use the boolean value directly."
                            }
                        ]
                    },
                    {
                        "description": "Confusing unary plus with binary addition",
                        "codeExamples": [
                            {
                                "description": "Ambiguous",
                                "code": "int x = 5;\nint y = +x + 3;",
                                "explanation": "While valid, this can be confusing. The `+` before `x` is unary plus, and the `+` between `x` and `3` is binary addition. It's clearer to write `x + 3`."
                            },
                            {
                                "description": "Clearer",
                                "code": "int x = 5;\nint y = x + 3;",
                                "explanation": "Omitting the unary plus makes the code simpler and clearer."
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "title": "Unary Minus Operator (-)",
        "definitions": [
            "**Core Definition:** The unary minus operator (`-`) negates the value of its operand, changing its sign.",
            "**Technical Definition:** As specified in JLS §15.15.4, the unary minus operator performs unary numeric promotion on its operand[reference:24]. The result is the arithmetic negation of the promoted value. For integer types, this is the two's complement negation; for floating-point types, it follows IEEE 754 rules.",
            "**Beginner-Friendly Explanation:** The unary minus changes a number's sign. If you have a positive number, it becomes negative; if you have a negative number, it becomes positive. For example, `-5` is negative 5, and `-(-5)` is positive 5."
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "-operand",
                        "explanation": "The unary minus operator is placed before its operand. It returns the negated value after unary numeric promotion."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic usage of unary minus",
                        "codeExample": {
                            "code": "int a = 5;\nint b = -a;\nSystem.out.println(\"a = \" + a);\nSystem.out.println(\"b = \" + b);",
                            "explanation": "The unary minus `-a` negates the value of `a`, which is 5, resulting in -5. `b` is assigned the value -5."
                        },
                        "outputExample": {
                            "outputCode": "a = 5\nb = -5",
                            "explanation": "`a` remains 5, while `b` becomes -5, the negated value."
                        }
                    },
                    {
                        "description": "Unary minus with a negative number (double negation)",
                        "codeExample": {
                            "code": "int a = -5;\nint b = -a;\nSystem.out.println(\"a = \" + a);\nSystem.out.println(\"b = \" + b);",
                            "explanation": "The unary minus `-a` negates the value of `a`, which is -5, resulting in 5."
                        },
                        "outputExample": {
                            "outputCode": "a = -5\nb = 5",
                            "explanation": "`a` remains -5, while `b` becomes 5, the negated value."
                        }
                    },
                    {
                        "description": "Unary minus with numeric promotion",
                        "codeExample": {
                            "code": "byte b = 10;\nint result = -b;\nSystem.out.println(\"result = \" + result);",
                            "explanation": "The unary minus promotes the `byte` value to `int` and then negates it, resulting in -10."
                        },
                        "outputExample": {
                            "outputCode": "result = -10",
                            "explanation": "The `byte` value 10 is promoted to `int` and negated, resulting in -10."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Creating Negative Numbers:** `int negative = -5;`",
                    "**Negating Values:** `int balance = -amount;`",
                    "**Flipping Signs:** `int delta = -previousDelta;`",
                    "**Mathematical Expressions:** `double result = -Math.sqrt(x);`"
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Using unary minus with non-numeric types",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "boolean flag = true;\nboolean result = -flag;",
                                "explanation": "The unary minus cannot be used with `boolean` operands. This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "boolean flag = true;\nboolean result = !flag;",
                                "explanation": "Use the logical complement operator `!` for boolean negation."
                            }
                        ]
                    },
                    {
                        "description": "Overflow when negating Integer.MIN_VALUE",
                        "codeExamples": [
                            {
                                "description": "Unexpected",
                                "code": "int min = Integer.MIN_VALUE;\nint result = -min;\nSystem.out.println(\"result = \" + result);",
                                "explanation": "Negating `Integer.MIN_VALUE` (-2147483648) causes overflow because the positive value 2147483648 is out of range for `int`. The result is `Integer.MIN_VALUE` again."
                            },
                            {
                                "description": "Correct (using long)",
                                "code": "int min = Integer.MIN_VALUE;\nlong result = -(long)min;\nSystem.out.println(\"result = \" + result);",
                                "explanation": "Cast to `long` before negation to avoid overflow."
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "title": "Prefix Increment Operator (++var)",
        "definitions": [
            "**Core Definition:** The prefix increment operator (`++var`) increases the value of its operand by 1 and returns the incremented value.",
            "**Technical Definition:** As specified in JLS §15.15.1, a unary expression preceded by a `++` operator is a prefix increment expression[reference:30]. The operand must be a variable of a type that is convertible to a numeric type[reference:31]. The value 1 is added to the value of the variable, and the sum is stored back into the variable[reference:32]. The value of the prefix increment expression is the value of the variable after the new value is stored[reference:33].",
            "**Beginner-Friendly Explanation:** The prefix increment adds 1 to a variable and then uses the new value. Think of it as \"increment first, then use.\" For example, if `x` is 5, then `++x` changes `x` to 6 and returns 6[reference:34]."
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "++variable;",
                        "explanation": "The `++` operator is placed before the variable. The variable is incremented by 1, and the new value is returned."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic prefix increment",
                        "codeExample": {
                            "code": "int x = 5;\nint y = ++x;\nSystem.out.println(\"x = \" + x);\nSystem.out.println(\"y = \" + y);",
                            "explanation": "The prefix increment `++x` increments `x` from 5 to 6 and returns the new value 6, which is assigned to `y`."
                        },
                        "outputExample": {
                            "outputCode": "x = 6\ny = 6",
                            "explanation": "Both `x` and `y` have the value 6 because the increment happens before the value is used."
                        }
                    },
                    {
                        "description": "Prefix increment in a loop",
                        "codeExample": {
                            "code": "int i = 0;\nwhile (++i < 5) {\n    System.out.println(\"i = \" + i);\n}",
                            "explanation": "The prefix increment `++i` increments `i` before the comparison. The loop prints `i` values from 1 to 4."
                        },
                        "outputExample": {
                            "outputCode": "i = 1\ni = 2\ni = 3\ni = 4",
                            "explanation": "`i` is incremented to 1 before the check, so the loop starts at 1 and stops when `i` becomes 5."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Loop Counters:** `for (int i = 0; i < 10; ++i)`",
                    "**Incrementing Before Use:** When the incremented value is needed immediately.",
                    "**Concise Increment:** `++count;` as a standalone statement."
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Using prefix increment with a final variable",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "final int MAX = 10;\nint result = ++MAX;",
                                "explanation": "A `final` variable cannot be modified. The prefix increment attempts to change the value of `MAX`, causing a compile-time error[reference:46]."
                            },
                            {
                                "description": "Correct",
                                "code": "int max = 10;\nint result = ++max;",
                                "explanation": "Use a non-final variable for increment operations."
                            }
                        ]
                    },
                    {
                        "description": "Using prefix increment with a non-numeric type",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "String s = \"hello\";\nString result = ++s;",
                                "explanation": "The increment operator cannot be used with `String` or other non-numeric types. This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "String s = \"hello\";\nString result = s;",
                                "explanation": "Use the variable directly without increment."
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "title": "Postfix Increment Operator (var++)",
        "definitions": [
            "**Core Definition:** The postfix increment operator (`var++`) increases the value of its operand by 1 and returns the original value before the increment.",
            "**Technical Definition:** As specified in JLS §15.14.2, the postfix increment expression's operand must be a variable of a type that is convertible to a numeric type. The value 1 is added to the value of the variable, and the sum is stored back into the variable. The value of the postfix increment expression is the value of the variable before the new value is stored.",
            "**Beginner-Friendly Explanation:** The postfix increment adds 1 to a variable but uses the old value first. Think of it as \"use first, then increment.\" For example, if `x` is 5, then `x++` returns 5 but changes `x` to 6[reference:50]."
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "variable++;",
                        "explanation": "The `++` operator is placed after the variable. The variable is incremented by 1, but the original value is returned."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic postfix increment",
                        "codeExample": {
                            "code": "int x = 5;\nint y = x++;\nSystem.out.println(\"x = \" + x);\nSystem.out.println(\"y = \" + y);",
                            "explanation": "The postfix increment `x++` returns the original value of `x` (5) and then increments `x` to 6. `y` is assigned the value 5."
                        },
                        "outputExample": {
                            "outputCode": "x = 6\ny = 5",
                            "explanation": "`x` becomes 6, but `y` is assigned the original value 5."
                        }
                    },
                    {
                        "description": "Postfix increment in a loop",
                        "codeExample": {
                            "code": "int i = 0;\nwhile (i++ < 5) {\n    System.out.println(\"i = \" + i);\n}",
                            "explanation": "The postfix increment `i++` returns the current value of `i` for the comparison, then increments `i`. The loop prints `i` values from 1 to 5."
                        },
                        "outputExample": {
                            "outputCode": "i = 1\ni = 2\ni = 3\ni = 4\ni = 5",
                            "explanation": "`i` starts at 0, is compared (0 < 5), then incremented to 1 and printed. This continues until `i` becomes 5, which is printed after the comparison (5 < 5 is false, but the increment already happened)."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Loop Counters:** `for (int i = 0; i < 10; i++)`",
                    "**Incrementing After Use:** When the original value is needed before the increment.",
                    "**Concise Increment:** `count++;` as a standalone statement."
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Using postfix increment with a final variable",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "final int MAX = 10;\nint result = MAX++;",
                                "explanation": "A `final` variable cannot be modified. The postfix increment attempts to change the value of `MAX`, causing a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "int max = 10;\nint result = max++;",
                                "explanation": "Use a non-final variable for increment operations."
                            }
                        ]
                    },
                    {
                        "description": "Using postfix increment with a non-numeric type",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "String s = \"hello\";\nString result = s++;",
                                "explanation": "The increment operator cannot be used with `String` or other non-numeric types. This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "String s = \"hello\";\nString result = s;",
                                "explanation": "Use the variable directly without increment."
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "title": "Prefix Decrement Operator (--var)",
        "definitions": [
            "**Core Definition:** The prefix decrement operator (`--var`) decreases the value of its operand by 1 and returns the decremented value.",
            "**Technical Definition:** As specified in JLS §15.15.2, a unary expression preceded by a `--` operator is a prefix decrement expression[reference:58]. The operand must be a variable of a type that is convertible to a numeric type[reference:59]. The value 1 is subtracted from the value of the variable, and the difference is stored back into the variable[reference:60]. The value of the prefix decrement expression is the value of the variable after the new value is stored[reference:61].",
            "**Beginner-Friendly Explanation:** The prefix decrement subtracts 1 from a variable and then uses the new value. Think of it as \"decrement first, then use.\" For example, if `x` is 5, then `--x` changes `x` to 4 and returns 4[reference:62]."
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "--variable;",
                        "explanation": "The `--` operator is placed before the variable. The variable is decremented by 1, and the new value is returned."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic prefix decrement",
                        "codeExample": {
                            "code": "int x = 5;\nint y = --x;\nSystem.out.println(\"x = \" + x);\nSystem.out.println(\"y = \" + y);",
                            "explanation": "The prefix decrement `--x` decrements `x` from 5 to 4 and returns the new value 4, which is assigned to `y`."
                        },
                        "outputExample": {
                            "outputCode": "x = 4\ny = 4",
                            "explanation": "Both `x` and `y` have the value 4 because the decrement happens before the value is used."
                        }
                    },
                    {
                        "description": "Prefix decrement in a loop",
                        "codeExample": {
                            "code": "int i = 5;\nwhile (--i > 0) {\n    System.out.println(\"i = \" + i);\n}",
                            "explanation": "The prefix decrement `--i` decrements `i` before the comparison. The loop prints `i` values from 4 down to 1."
                        },
                        "outputExample": {
                            "outputCode": "i = 4\ni = 3\ni = 2\ni = 1",
                            "explanation": "`i` is decremented to 4 before the check, so the loop starts at 4 and stops when `i` becomes 0."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Loop Counters:** `for (int i = 10; i > 0; --i)`",
                    "**Decrementing Before Use:** When the decremented value is needed immediately.",
                    "**Concise Decrement:** `--count;` as a standalone statement."
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Using prefix decrement with a final variable",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "final int MIN = 0;\nint result = --MIN;",
                                "explanation": "A `final` variable cannot be modified. The prefix decrement attempts to change the value of `MIN`, causing a compile-time error[reference:74]."
                            },
                            {
                                "description": "Correct",
                                "code": "int min = 0;\nint result = --min;",
                                "explanation": "Use a non-final variable for decrement operations."
                            }
                        ]
                    },
                    {
                        "description": "Using prefix decrement with a non-numeric type",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "String s = \"hello\";\nString result = --s;",
                                "explanation": "The decrement operator cannot be used with `String` or other non-numeric types. This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "String s = \"hello\";\nString result = s;",
                                "explanation": "Use the variable directly without decrement."
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "title": "Postfix Decrement Operator (var--)",
        "definitions": [
            "**Core Definition:** The postfix decrement operator (`var--`) decreases the value of its operand by 1 and returns the original value before the decrement.",
            "**Technical Definition:** As specified in JLS §15.14.3, the postfix decrement expression's operand must be a variable of a type that is convertible to a numeric type. The value 1 is subtracted from the value of the variable, and the difference is stored back into the variable. The value of the postfix decrement expression is the value of the variable before the new value is stored.",
            "**Beginner-Friendly Explanation:** The postfix decrement subtracts 1 from a variable but uses the old value first. Think of it as \"use first, then decrement.\" For example, if `x` is 5, then `x--` returns 5 but changes `x` to 4[reference:78]."
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "variable--;",
                        "explanation": "The `--` operator is placed after the variable. The variable is decremented by 1, but the original value is returned."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic postfix decrement",
                        "codeExample": {
                            "code": "int x = 5;\nint y = x--;\nSystem.out.println(\"x = \" + x);\nSystem.out.println(\"y = \" + y);",
                            "explanation": "The postfix decrement `x--` returns the original value of `x` (5) and then decrements `x` to 4. `y` is assigned the value 5."
                        },
                        "outputExample": {
                            "outputCode": "x = 4\ny = 5",
                            "explanation": "`x` becomes 4, but `y` is assigned the original value 5."
                        }
                    },
                    {
                        "description": "Postfix decrement in a loop",
                        "codeExample": {
                            "code": "int i = 5;\nwhile (i-- > 0) {\n    System.out.println(\"i = \" + i);\n}",
                            "explanation": "The postfix decrement `i--` returns the current value of `i` for the comparison, then decrements `i`. The loop prints `i` values from 4 down to 0."
                        },
                        "outputExample": {
                            "outputCode": "i = 4\ni = 3\ni = 2\ni = 1\ni = 0",
                            "explanation": "`i` starts at 5, is compared (5 > 0), then decremented to 4 and printed. This continues until `i` becomes 0, which is printed after the comparison (0 > 0 is false, but the decrement already happened)."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Loop Counters:** `for (int i = 10; i > 0; i--)`",
                    "**Decrementing After Use:** When the original value is needed before the decrement.",
                    "**Concise Decrement:** `count--;` as a standalone statement."
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Using postfix decrement with a final variable",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "final int MIN = 0;\nint result = MIN--;",
                                "explanation": "A `final` variable cannot be modified. The postfix decrement attempts to change the value of `MIN`, causing a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "int min = 0;\nint result = min--;",
                                "explanation": "Use a non-final variable for decrement operations."
                            }
                        ]
                    },
                    {
                        "description": "Using postfix decrement with a non-numeric type",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "String s = \"hello\";\nString result = s--;",
                                "explanation": "The decrement operator cannot be used with `String` or other non-numeric types. This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "String s = \"hello\";\nString result = s;",
                                "explanation": "Use the variable directly without decrement."
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "title": "Logical Complement Operator (!)",
        "definitions": [
            "**Core Definition:** The logical complement operator (`!`), also known as the logical NOT operator, inverts the value of a boolean expression. If the operand is `true`, the result is `false`; if the operand is `false`, the result is `true`.",
            "**Technical Definition:** As specified in JLS §15.15.6, the logical complement operator `!` performs a boolean logical complement on its operand[reference:86]. The operand must be of type `boolean` or `Boolean`[reference:87]. The result is `true` if the operand is `false`; otherwise, `false`[reference:88].",
            "**Beginner-Friendly Explanation:** The `!` operator is like saying \"NOT\" in English. It flips a boolean value. If something is `true`, adding `!` makes it `false`. If something is `false`, adding `!` makes it `true`. For example, `!isRaining` is `true` if `isRaining` is `false`."
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "!operand",
                        "explanation": "The `!` operator is placed before its boolean operand. It returns the negated boolean value."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic logical complement",
                        "codeExample": {
                            "code": "boolean isRaining = true;\nboolean isNotRaining = !isRaining;\nSystem.out.println(\"Is it raining? \" + isRaining);\nSystem.out.println(\"Is it NOT raining? \" + isNotRaining);",
                            "explanation": "The `!` operator inverts `isRaining` from `true` to `false`. `isNotRaining` becomes `false`."
                        },
                        "outputExample": {
                            "outputCode": "Is it raining? true\nIs it NOT raining? false",
                            "explanation": "`isRaining` is `true`, so `!isRaining` is `false`."
                        }
                    },
                    {
                        "description": "Using ! in an if statement",
                        "codeExample": {
                            "code": "String input = \"\";\nif (!input.isEmpty()) {\n    System.out.println(\"Input has content: \" + input);\n} else {\n    System.out.println(\"Input is empty\");\n}",
                            "explanation": "The expression `!input.isEmpty()` reads as \"if input is NOT empty.\" This is more readable than `input.isEmpty() == false`."
                        },
                        "outputExample": {
                            "outputCode": "Input is empty",
                            "explanation": "`input.isEmpty()` is `true`, so `!true` is `false`, and the `else` branch executes."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Negative Condition Checking:** `if (!user.isActive())`—check for inactive users.",
                    "**Toggle Flags:** `isEnabled = !isEnabled`—toggle a boolean state.",
                    "**Validation Rejection:** `if (!isValidEmail(email))`—reject invalid input.",
                    "**Loop Termination:** `while (!done)`—continue until `done` becomes `true`."
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Using ! with non-boolean types",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "int x = 0;\nboolean result = !x;",
                                "explanation": "The `!` operator cannot be used with `int` or other non-boolean types. This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "int x = 0;\nboolean result = !(x > 0);",
                                "explanation": "Use a boolean expression as the operand, such as a comparison."
                            }
                        ]
                    },
                    {
                        "description": "Missing parentheses with complex expressions",
                        "codeExamples": [
                            {
                                "description": "Ambiguous",
                                "code": "boolean result = !a && b;",
                                "explanation": "Due to precedence, `!` is applied to `a` first, resulting in `(!a) && b`. This may not be what the programmer intended if they wanted `!(a && b)`."
                            },
                            {
                                "description": "Clear",
                                "code": "boolean result = !(a && b);",
                                "explanation": "Using parentheses makes the intent clear: negate the entire `a && b` expression."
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
            "**Core Definition:** The bitwise complement operator (`~`) inverts all bits of its integral operand: every `0` becomes `1`, and every `1` becomes `0`.",
            "**Technical Definition:** As specified in JLS §15.15.5, the unary bitwise complement operator `~` performs a bitwise complement on its operand[reference:97]. The operand must be of a primitive integral type[reference:98]. The result is the bitwise complement of the operand value. In two's complement representation, `~x` is equivalent to `-x - 1`[reference:99].",
            "**Beginner-Friendly Explanation:** The `~` operator flips every bit in a number. If you have the binary `0101` (5), applying `~` gives `1010` (which is -6 in Java's two's complement). Think of it as the bit-level equivalent of saying \"NOT\" to every single bit[reference:100]."
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "~operand",
                        "explanation": "The `~` operator is placed before its integral operand. It returns the bitwise complement."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic bitwise complement",
                        "codeExample": {
                            "code": "int a = 5;  // binary: 0000 0000 0000 0000 0000 0000 0000 0101\nint result = ~a;\nSystem.out.println(\"~5 = \" + result);\nSystem.out.println(\"Binary: \" + Integer.toBinaryString(result));",
                            "explanation": "`~5` flips all 32 bits. In two's complement, this equals -6[reference:108]."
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
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Clearing Bits:** `value = value & ~mask`—clear specific bits.",
                    "**Creating Inverse Masks:** `int inverseMask = ~mask`.",
                    "**Two's Complement Arithmetic:** `-value = ~value + 1`[reference:109]."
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
                                "explanation": "The `~` operator cannot be used with `boolean` operands. This causes a compile-time error."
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
                                "explanation": "Unary numeric promotion promotes `byte` to `int` before applying `~`. The result is `int`, not `byte`, and cannot be assigned to a `byte` without an explicit cast."
                            },
                            {
                                "description": "Correct",
                                "code": "byte b = 5;\nint result = ~b;  // Or\nbyte result = (byte)~b;",
                                "explanation": "Use an `int` variable or explicitly cast the result back to `byte`."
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
            "**Oracle Java Tutorials: Arithmetic Operators** — https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op1.html",
            "**Oracle Java Tutorials: Bitwise and Bit Shift Operators** — https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op3.html",
            "**Oracle Java Tutorials: Equality, Relational, and Conditional Operators** — https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op2.html",
            "**Java Language Specification, §15.15: Unary Operators** — https://docs.oracle.com/javase/specs/jls/se23/html/jls-15.html#jls-15.15",
            "**Java Language Specification, §15.15.1: Prefix Increment Operator ++** — https://docs.oracle.com/javase/specs/jls/se23/html/jls-15.html#jls-15.15.1",
            "**Java Language Specification, §15.15.2: Prefix Decrement Operator --** — https://docs.oracle.com/javase/specs/jls/se23/html/jls-15.html#jls-15.15.2",
            "**Java Language Specification, §15.15.3: Unary Plus Operator +** — https://docs.oracle.com/javase/specs/jls/se23/html/jls-15.html#jls-15.15.3",
            "**Java Language Specification, §15.15.4: Unary Minus Operator -** — https://docs.oracle.com/javase/specs/jls/se23/html/jls-15.html#jls-15.15.4",
            "**Java Language Specification, §15.15.5: Bitwise Complement Operator ~** — https://docs.oracle.com/javase/specs/jls/se23/html/jls-15.html#jls-15.15.5",
            "**Java Language Specification, §15.15.6: Logical Complement Operator !** — https://docs.oracle.com/javase/specs/jls/se23/html/jls-15.html#jls-15.15.6",
            "**Java Language Specification, §15.14.2: Postfix Increment Operator ++** — https://docs.oracle.com/javase/specs/jls/se23/html/jls-15.html#jls-15.14.2",
            "**Java Language Specification, §15.14.3: Postfix Decrement Operator --** — https://docs.oracle.com/javase/specs/jls/se23/html/jls-15.html#jls-15.14.3",
            "**Baeldung: A Guide to Increment and Decrement Unary Operators in Java** — https://www.baeldung.com/java-unary-operators"
        ]
    }
]