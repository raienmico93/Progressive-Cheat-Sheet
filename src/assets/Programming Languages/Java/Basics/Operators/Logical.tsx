import { type Components } from "../../../../../components/Documentation"

export const JavaLogicalOperators: Components[] = [
    {
        "title": "Topic Overview: Java Logical Operators",
        "definitions": [
            "**Core Definition:** Java logical operators are symbols that perform Boolean logic operations on boolean expressions, returning a boolean result (true or false).",
            "**Technical Definition:** According to the Java Language Specification (JLS §4.2.5), logical operators operate on boolean values and expressions. The boolean type represents a logical quantity with two possible values, true and false.[reference:0] The logical operators include the conditional-and (&&), conditional-or (||), and logical complement (!) operators, which are defined in JLS §15.23, §15.24, and §15.15.6 respectively.[reference:1]",
            "**Beginner-Friendly Explanation:** Think of logical operators as decision-making tools. They let you combine questions that have yes/no (true/false) answers. For example, \"Is it raining AND is it cold?\" uses AND (&&) to check if both conditions are true. \"Is it raining OR is it snowing?\" uses OR (||) to check if at least one is true. \"Is it NOT raining?\" uses NOT (!) to reverse the answer."
        ]
    },
    {
        "title": "Conditional-AND Operator (&&)",
        "definitions": [
            "**Core Definition:** The conditional-AND operator (&&) returns true if and only if both of its boolean operands are true; otherwise, it returns false.",
            "**Technical Definition:** As specified in JLS §15.23, the conditional-and operator && is like the bitwise AND operator & (§15.22.2), but evaluates its right-hand operand only if the value of its left-hand operand is true.[reference:10] The operator exhibits short-circuit behavior: if the left operand evaluates to false, the right operand is not evaluated at all.[reference:11]",
            "**Beginner-Friendly Explanation:** The && operator asks, \"Are BOTH of these conditions true?\" If the first condition is false, Java doesn't even bother checking the second one—it already knows the answer is false. This is like saying, \"If it's NOT raining, I don't need to check if I have an umbrella.\""
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "boolean result = leftOperand && rightOperand;",
                        "explanation": "The && operator is placed between two boolean expressions. Java evaluates leftOperand first; only if it is true does it evaluate rightOperand."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic usage of && to check multiple conditions",
                        "codeExample": {
                            "code": "int age = 25;\nboolean hasLicense = true;\nboolean canDrive = (age >= 18) && hasLicense;\nSystem.out.println(\"Can drive: \" + canDrive);",
                            "explanation": "The expression (age >= 18) evaluates to true (25 >= 18). Since the left operand is true, Java then evaluates hasLicense, which is true. Both are true, so canDrive is true."
                        },
                        "outputExample": {
                            "outputCode": "Can drive: true",
                            "explanation": "Both conditions are satisfied: age is 25 (>= 18) and hasLicense is true, so the result is true."
                        }
                    },
                    {
                        "description": "Short-circuit behavior preventing evaluation of right operand",
                        "codeExample": {
                            "code": "String name = null;\nboolean result = (name != null) && name.equals(\"John\");\nSystem.out.println(\"Result: \" + result);",
                            "explanation": "The left operand (name != null) evaluates to false because name is null. Due to short-circuit behavior, Java does NOT evaluate name.equals(\"John\"). This prevents a NullPointerException.[reference:19]"
                        },
                        "outputExample": {
                            "outputCode": "Result: false",
                            "explanation": "Since the left operand is false, the entire expression is false without evaluating the right operand. No NullPointerException occurs because the right operand was never executed."
                        }
                    },
                    {
                        "description": "Using && in an if statement for validation",
                        "codeExample": {
                            "code": "int[] array = {1, 2, 3};\nint index = 2;\nif (array != null && index >= 0 && index < array.length) {\n    System.out.println(\"Value: \" + array[index]);\n} else {\n    System.out.println(\"Invalid access\");\n}",
                            "explanation": "The if condition uses three && operators. Each condition is evaluated left to right. If array is null, the subsequent conditions are skipped. If index is out of bounds, the array access is skipped. This safely prevents NullPointerException and ArrayIndexOutOfBoundsException.[reference:20]"
                        },
                        "outputExample": {
                            "outputCode": "Value: 3",
                            "explanation": "array is not null, index 2 is >= 0 and < array.length (3), so all conditions are true and the array access is performed safely."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Null-safe method calls:** `if (obj != null && obj.isValid())`—prevents NullPointerException.[reference:21]",
                    "**Range checking:** `if (value >= min && value <= max)`—validates that a value falls within bounds.",
                    "**Input validation:** `if (username != null && !username.isEmpty() && username.length() <= 20)`—validates user input.",
                    "**Authentication:** `if (user.isLoggedIn() && user.hasPermission(\"admin\"))`—checks both authentication and authorization.",
                    "**Simplifying nested if statements:** Replaces `if (a) { if (b) { ... } }` with `if (a && b) { ... }`.[reference:22]"
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Using & instead of && (bitwise AND instead of conditional AND)",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "String name = null;\nif (name != null & name.equals(\"John\")) {\n    System.out.println(\"Hello John\");\n}",
                                "explanation": "The & operator does NOT short-circuit. Both operands are evaluated. Since name is null, name.equals(\"John\") throws a NullPointerException.[reference:23]"
                            },
                            {
                                "description": "Correct",
                                "code": "String name = null;\nif (name != null && name.equals(\"John\")) {\n    System.out.println(\"Hello John\");\n}",
                                "explanation": "The && operator short-circuits. Since name != null is false, name.equals(\"John\") is never evaluated, preventing NullPointerException.[reference:24]"
                            }
                        ]
                    },
                    {
                        "description": "Misunderstanding short-circuit behavior with side effects",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "int count = 0;\nboolean result = false && (count++ > 0);\nSystem.out.println(\"Count: \" + count);",
                                "explanation": "The developer might expect count to be incremented, but due to short-circuit evaluation, the right operand (count++ > 0) is never evaluated because the left operand is false. count remains 0.[reference:25]"
                            },
                            {
                                "description": "Correct",
                                "code": "int count = 0;\nboolean result = true && (count++ > 0);\nSystem.out.println(\"Count: \" + count);",
                                "explanation": "The left operand is true, so the right operand is evaluated, incrementing count to 1. If side effects are required, ensure the left operand is true, or use & instead of &&."
                            }
                        ]
                    },
                    {
                        "description": "Using && with non-boolean operands",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "int x = 5;\nboolean result = x && true;",
                                "explanation": "x is an int, not a boolean. Java requires both operands of && to be boolean expressions. This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "int x = 5;\nboolean result = (x > 0) && true;",
                                "explanation": "The expression (x > 0) evaluates to a boolean (true), so the operands are both boolean and the code compiles correctly."
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        "title": "Conditional-OR Operator (||)",
        "definitions": [
            "**Core Definition:** The conditional-OR operator (||) returns true if at least one of its boolean operands is true; it returns false only if both operands are false.",
            "**Technical Definition:** As specified in JLS §15.24, the conditional-or operator || is like the bitwise OR operator | (§15.22.2), but evaluates its right-hand operand only if the value of its left-hand operand is false.[reference:35] The operator exhibits short-circuit behavior: if the left operand evaluates to true, the right operand is not evaluated at all.[reference:36]",
            "**Beginner-Friendly Explanation:** The || operator asks, \"Is AT LEAST ONE of these conditions true?\" If the first condition is true, Java doesn't bother checking the second one—it already knows the answer is true. This is like saying, \"If it's raining OR it's snowing, I'll take an umbrella. If it's already raining, I don't need to check if it's snowing.\""
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "boolean result = leftOperand || rightOperand;",
                        "explanation": "The || operator is placed between two boolean expressions. Java evaluates leftOperand first; only if it is false does it evaluate rightOperand."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic usage of || to check multiple conditions",
                        "codeExample": {
                            "code": "int age = 16;\nboolean hasParentalConsent = true;\nboolean canEnroll = (age >= 18) || hasParentalConsent;\nSystem.out.println(\"Can enroll: \" + canEnroll);",
                            "explanation": "The expression (age >= 18) evaluates to false (16 >= 18 is false). Since the left operand is false, Java then evaluates hasParentalConsent, which is true. Since at least one is true, canEnroll is true."
                        },
                        "outputExample": {
                            "outputCode": "Can enroll: true",
                            "explanation": "Even though age is less than 18, hasParentalConsent is true, so the condition is satisfied."
                        }
                    },
                    {
                        "description": "Short-circuit behavior with || — skipping evaluation when left is true",
                        "codeExample": {
                            "code": "int count = 0;\nboolean result = true || (count++ > 0);\nSystem.out.println(\"Result: \" + result);\nSystem.out.println(\"Count: \" + count);",
                            "explanation": "The left operand is true, so due to short-circuit behavior, the right operand (count++ > 0) is NEVER evaluated. count remains 0.[reference:42]"
                        },
                        "outputExample": {
                            "outputCode": "Result: true\nCount: 0",
                            "explanation": "Since the left operand is true, the entire expression is true without evaluating the right operand. The increment operation never occurs, so count stays 0."
                        }
                    },
                    {
                        "description": "Using || for default/fallback logic",
                        "codeExample": {
                            "code": "String primaryValue = null;\nString backupValue = \"default\";\nString value = (primaryValue != null) ? primaryValue : backupValue;\n// Alternative using || (not directly for assignment, but for conditions):\nboolean hasValue = (primaryValue != null) || (backupValue != null);\nSystem.out.println(\"Has value: \" + hasValue);",
                            "explanation": "The || checks if either primaryValue or backupValue is not null. Since primaryValue is null, the first condition is false, so Java evaluates the second condition (backupValue != null), which is true."
                        },
                        "outputExample": {
                            "outputCode": "Has value: true",
                            "explanation": "At least one of the values is not null (backupValue is \"default\"), so the result is true."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Default/fallback logic:** `if (userInput != null || defaultConfig != null)`—use user input or fall back to default.",
                    "**Multiple acceptable conditions:** `if (role.equals(\"admin\") || role.equals(\"manager\"))`—check if user has any of several roles.",
                    "**Optional feature flags:** `if (featureEnabled || debugMode)`—enable feature if flag is on OR in debug mode.",
                    "**Error recovery:** `if (primaryDataSource.isAvailable() || secondaryDataSource.isAvailable())`—use available data source.",
                    "**Input validation with multiple valid formats:** `if (email.contains(\"@\") || phoneNumber.matches(\"\\\\d{10}\"))`."
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Using | instead of || (bitwise OR instead of conditional OR)",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "boolean isValid = true;\nboolean result = isValid | expensiveMethod();\nSystem.out.println(\"Result: \" + result);",
                                "explanation": "The | operator does NOT short-circuit. Both operands are evaluated, so expensiveMethod() is called even though it's unnecessary. This wastes performance.[reference:43]"
                            },
                            {
                                "description": "Correct",
                                "code": "boolean isValid = true;\nboolean result = isValid || expensiveMethod();\nSystem.out.println(\"Result: \" + result);",
                                "explanation": "The || operator short-circuits. Since isValid is true, expensiveMethod() is never called, improving performance."
                            }
                        ]
                    },
                    {
                        "description": "Misunderstanding precedence with &&",
                        "codeExamples": [
                            {
                                "description": "Incorrect (ambiguous)",
                                "code": "boolean result = a && b || c;\n// Without parentheses, this is ambiguous to readers",
                                "explanation": "Java evaluates && before || due to precedence. This is equivalent to (a && b) || c. Many developers mistakenly read this as a && (b || c).[reference:44]"
                            },
                            {
                                "description": "Correct",
                                "code": "boolean result = (a && b) || c;  // Explicit grouping\n// OR\nboolean result = a && (b || c); // Different logic, explicit",
                                "explanation": "Using parentheses makes the intended logic explicit and prevents ambiguity. Always use parentheses when mixing && and ||."
                            }
                        ]
                    },
                    {
                        "description": "Assuming both operands are always evaluated",
                        "codeExamples": [
                            {
                                "description": "Incorrect (buggy)",
                                "code": "int x = 0;\nboolean result = (x > 0) || (++x > 0);\nSystem.out.println(\"x: \" + x);",
                                "explanation": "The developer might expect x to be incremented, but (x > 0) is false, so the right operand (++x > 0) is evaluated and x becomes 1. However, if the left operand were true, the increment would not occur—this inconsistency is a bug.[reference:45]"
                            },
                            {
                                "description": "Correct (explicit side effects)",
                                "code": "int x = 0;\nboolean leftResult = (x > 0);\nboolean rightResult = (++x > 0);\nboolean result = leftResult || rightResult;\nSystem.out.println(\"x: \" + x);",
                                "explanation": "By separating side effects from the logical expression, the code is clearer and more predictable. Side effects should not be hidden inside short-circuit operators."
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
            "**Core Definition:** The logical complement operator (!), also known as the logical NOT operator, reverses the value of a boolean expression: true becomes false, and false becomes true.",
            "**Technical Definition:** As specified in JLS §15.15.6, the logical complement operator ! performs a Boolean logical complement on its single boolean operand.[reference:55] The operator is unary (requires one operand) and returns the inverted boolean value. It is also referred to as the logical negation operator.[reference:56]",
            "**Beginner-Friendly Explanation:** The ! operator is like saying \"NOT\" in English. If something is true, adding ! makes it false. If something is false, adding ! makes it true. It's a way to flip or reverse a yes/no answer. For example, if `isRaining` is true, then `!isRaining` is false—meaning \"it is NOT raining.\""
        ],
        "lists": [
            {
                "header": "Syntax",
                "example": {
                    "codeExample": {
                        "code": "boolean result = !operand;",
                        "explanation": "The ! operator is placed immediately before the boolean expression it negates."
                    }
                }
            },
            {
                "header": "Examples",
                "examples": [
                    {
                        "description": "Basic usage of ! to negate a boolean value",
                        "codeExample": {
                            "code": "boolean isRaining = true;\nboolean isNotRaining = !isRaining;\nSystem.out.println(\"Is it raining? \" + isRaining);\nSystem.out.println(\"Is it NOT raining? \" + isNotRaining);",
                            "explanation": "The ! operator inverts isRaining from true to false. isNotRaining becomes the opposite of isRaining.[reference:62]"
                        },
                        "outputExample": {
                            "outputCode": "Is it raining? true\nIs it NOT raining? false",
                            "explanation": "isRaining is true, so !isRaining evaluates to false, correctly representing \"it is NOT raining.\""
                        }
                    },
                    {
                        "description": "Using ! in an if statement for negative conditions",
                        "codeExample": {
                            "code": "String input = \"\";\nif (!input.isEmpty()) {\n    System.out.println(\"Input has content: \" + input);\n} else {\n    System.out.println(\"Input is empty\");\n}",
                            "explanation": "The expression `!input.isEmpty()` reads as \"if input is NOT empty.\" This is more readable than `input.isEmpty() == false`."
                        },
                        "outputExample": {
                            "outputCode": "Input is empty",
                            "explanation": "input.isEmpty() is true (the string is empty), so !true evaluates to false, and the else branch executes."
                        }
                    },
                    {
                        "description": "Applying De Morgan's Law with !",
                        "codeExample": {
                            "code": "boolean isWeekend = true;\nboolean isHoliday = false;\nboolean canSleepIn = isWeekend || isHoliday;\nboolean cannotSleepIn = !(isWeekend || isHoliday);\n// Equivalent to: cannotSleepIn = !isWeekend && !isHoliday (De Morgan's Law)\nboolean cannotSleepInDeMorgan = !isWeekend && !isHoliday;\nSystem.out.println(\"Can sleep in: \" + canSleepIn);\nSystem.out.println(\"Cannot sleep in: \" + cannotSleepIn);\nSystem.out.println(\"Cannot sleep in (De Morgan): \" + cannotSleepInDeMorgan);",
                            "explanation": "De Morgan's Law states that `!(A || B)` is equivalent to `!A && !B`. Both expressions produce the same result.[reference:63]"
                        },
                        "outputExample": {
                            "outputCode": "Can sleep in: true\nCannot sleep in: false\nCannot sleep in (De Morgan): false",
                            "explanation": "Since isWeekend is true, canSleepIn is true. The negation !(true || false) is false. The De Morgan equivalent !true && !false = false && true = false, matching the result."
                        }
                    }
                ]
            },
            {
                "header": "Use Cases",
                "definitions": [
                    "**Negative condition checking:** `if (!user.isActive())`—check for inactive users.",
                    "**Toggle flags:** `isEnabled = !isEnabled`—toggle a boolean state.",
                    "**Validation rejection:** `if (!isValidEmail(email))`—reject invalid input.",
                    "**Simplifying complex conditions:** Use ! to express conditions positively: `if (!(x < min || x > max))` instead of `if (x >= min && x <= max)`.",
                    "**Loop termination:** `while (!done)`—continue until done becomes true."
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Missing parentheses with relational operators",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "int x = 5;\nboolean result = !x > 3;",
                                "explanation": "The ! operator has higher precedence than >, so this is parsed as (!x) > 3. Since !x is a boolean and > requires numeric operands, this causes a compile-time error.[reference:64]"
                            },
                            {
                                "description": "Correct",
                                "code": "int x = 5;\nboolean result = !(x > 3);",
                                "explanation": "Parentheses ensure the relational expression (x > 3) is evaluated first, then negated. x > 3 is true, so !true = false."
                            }
                        ]
                    },
                    {
                        "description": "Using ! with non-boolean operands",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "int x = 0;\nboolean result = !x;",
                                "explanation": "x is an int, not a boolean. Java requires the operand of ! to be boolean. This causes a compile-time error."
                            },
                            {
                                "description": "Correct",
                                "code": "int x = 0;\nboolean result = !(x > 0);",
                                "explanation": "The expression (x > 0) evaluates to a boolean (false), so ! can be applied correctly."
                            }
                        ]
                    },
                    {
                        "description": "Redundant double negation",
                        "codeExamples": [
                            {
                                "description": "Inefficient/Confusing",
                                "code": "boolean isValid = true;\nboolean result = !!isValid;",
                                "explanation": "!!isValid is equivalent to isValid. The double negation is redundant and reduces readability."
                            },
                            {
                                "description": "Clearer",
                                "code": "boolean isValid = true;\nboolean result = isValid;",
                                "explanation": "Using the value directly is clearer and more efficient."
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
            "**Oracle Java Tutorials: Operators** — https://docs.oracle.com/javase/tutorial/java/nutsandbolts/operators.html[reference:72]",
            "**Oracle Java Tutorials: Equality, Relational, and Conditional Operators** — https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op2.html[reference:73]",
            "**Java Language Specification, §4.2.5: The boolean Type and boolean Values** — https://docs.oracle.com/javase/specs/jls/se24/html/jls-4.html#jls-4.2.5[reference:74]",
            "**Java Language Specification, §15.15.6: Logical Complement Operator !** — https://docs.oracle.com/javase/specs/jls/se24/html/jls-15.html#jls-15.15.6[reference:75]",
            "**Java Language Specification, §15.23: Conditional-And Operator &&** — https://docs.oracle.com/javase/specs/jls/se24/html/jls-15.html#jls-15.23[reference:76]",
            "**Java Language Specification, §15.24: Conditional-Or Operator ||** — https://docs.oracle.com/javase/specs/jls/se24/html/jls-15.html#jls-15.24[reference:77]",
            "**SEI CERT Oracle Coding Standard: EXP54-J. Understand the differences between bitwise and logical operators** — https://wiki.sei.cmu.edu/confluence/pages/viewpage.action?pageId=88503343[reference:78]",
            "**Oracle Java Operator Precedence Table** — https://docs.oracle.com/javase/tutorial/java/nutsandbolts/operators.html[reference:79]",
            "**Baeldung: Using the Not Operator in If Conditions in Java** — https://www.baeldung.com/java-not-operator[reference:80]"
        ]
    }
]