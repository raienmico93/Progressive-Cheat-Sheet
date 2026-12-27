import { type Components } from "../../../../components/Documentation"

export const Operators: Components[] = [
    {
        title: '?'
    }
]

export const Arithmetic: Components[] = [
    {
        title: 'What are aritmetic operators?', definitions: [
            `The Arithmetic operators are symbols used to perform mathematical calculations on variables and values.`,
            `They are foundational for manipulating numeric data in your programs.`
        ],
    }, {
        title: 'Addition (+)', definitions: [
            `The addition operator (+) is a binary arithmetic operator used to sum two operands (variables, literals, or expressions).`,
            `It increases the value of the left operand by the value of the right operand.`,
            `It works seamlessly across data types like int, float, and double.`
        ], examples: [
            {
                description: 'Integer Addition. Adds two whole numbers together.', 
                codeExample: {code: `int a = 15;\nint b = 25;\nint result = a + b; // sum becomes 40\n\nConsole.WriteLine(sum);`},
                outputExample: {outputCode: `40`},
                explanation: 'The + operator evaluates the variables a and b, calculates their arithmetic sum (15 + 25 = 40), and assigns the resulting value (40) to the sum variable.', 
            }, {
                description: 'Floating-Point Addition. Adds two decimal numbers together.', 
                codeExample: {code: `double price = 19.99;\ndouble tax = 1.50;\ndouble total = price + tax; // total becomes 21.49\n\nConsole.WriteLine(total);`},
                outputExample: {outputCode: `21.49`},
                explanations: [`Because decimals require fractional precision, both operands are declared as double.`, `The operator computes (19.99 + 1.50 = 21.49) and stores the exact floating-point value.`]
            }, {
                description: 'Mixed-Type Addition (Implicit Type Promotion). Adds an integer and a floating-point number.', 
                codeExample: {code: `int base = 5;\ndouble extra = 2.75;\ndouble result = base + extra; // result becomes 7.75\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: `7.75`},
                explanations: [
                    `C# cannot directly add different data types together.`,
                    `The compiler automatically promotes the int to a double before performing the addition. `,
                    `The sum (5.0 + 2.75 = 7.75) is saved in result.`
                ]
            }, {
                description: 'Variable & Value (Literal) Addition. Adds a literal number to an existing variable.', 
                codeExample: {code: `int score = 50;\nscore = score + 10; // score becomes 60\n\nConsole.WriteLine(score);`},
                outputExample: {outputCode: `60`},
                explanations: [
                    `The right side is evaluated first: the current value of score (50) is added to (10). `,
                    `The resulting value (60) overwrites the old value inside the score variable.`
                ]
            }, {
                description: 'Chained Addition. Adds more than two operands sequentially in a single statement.',
                codeExample: {code: `int x = 10, y = 20, z = 30;\nint grandTotal = x + y + z; // grandTotal becomes 60\n\nConsole.WriteLine(grandTotal);`},
                outputExample: {outputCode: `60`},
                explanations: [
                    `Due to left-to-right associativity, the operator first computes x + y, resulting in 30. `,
                    `It then adds z (30 + 30) to give a final result of 60.`
                ]
            }
        ]
    },{
        title: 'Subtraction (-)', definitions: [
            `The subtraction operator (-) in C# is a binary arithmetic operator that subtracts the second operand (right) from the first operand (left). `,
            `It evaluates to the difference between the two numbers and works seamlessly across all numeric data types, including integers, floating-point numbers, and mixed data types.`,
        ], examples: [
            {
                description: 'Integer Subtraction. Subtracts one whole integer from another. The result will always be an integer.',
                codeExample: {code: `int a = 20;\nint b = 8;\nint result = a - b; // result is 12\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: `12`},
                explanations: [
                    `Here, a (20) and b (8) are both integer types. `,
                    'The compiler calculates 20 - 8, which mathematically equals 12.',
                    `The result is stored as an integer variable.`
                ]
            }, {
                description: 'Floating-Point (Decimal) Subtraction. Subtracts floating-point numbers. The result preserves the decimal values.',
                codeExample: {code: `double num1 = 15.75;\ndouble num2 = 4.25;\ndouble difference = num1 - num2; // difference is 11.50\n\nConsole.WriteLine(difference);`},
                outputExample: {outputCode: `11.50`},
                explanations: [
                    `Floating-point precision is applied here. 15.75 - 4.25 evaluates to exactly 11.5.`,
                    `Both double operands ensure that no precision is lost, giving a decimal representation.`
                ]
            }, {
                description: 'Mixed-Type Subtraction. Subtracts operands of different numeric types (e.g., int and float).',
                codeExample: {code: `double bigNumber = 50.5;\nint smallNumber = 10;\ndouble result = bigNumber - smallNumber; // result is 40.5\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: `40.5`},
                explanations: [
                    `when operands are of different types, the compiler automatically promotes the smaller type (the integer) to the larger type (the floating-point number) before carrying out the subtraction.`,
                    `The result is safely stored as a double. `
                ]
            },
        ]
    },{
        title: 'Multiplication (*)', definitions: [
            `The multiplication operator (*) in C# is a binary operator used to multiply two values.`,
            `It works with integers, floating-point numbers, and custom objects through operator overloading.`
        ], examples: [
            {
                description: 'Integer Multiplication. Multiplies two whole numbers (integers).',
                codeExample: {code: `int a = 4;\nint b = 3;\nint result = a * b; // 5 * 4\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: `20`},
                explanations: [
                    `The variable a is 4 and b is 3. `,
                    `When a * b is evaluated, the product is calculated mathematically as 12, which is then stored in the integer variable result.`
                ]
            }, {
                description: 'Floating-Point Multiplication. Multiplies numbers containing decimals (like float or double)',
                codeExample: {code: `double x = 2.5;\ndouble y = 4.0f;\ndouble result = x * y; // result is 10.0\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: `10.0`},
                explanations: [
                    `The variable x is 2.5 and y is 4.0. `,
                    `Multiplying them mathematically yields 10.0. Since floating-point types preserve decimal precision, 10.0 is safely assigned to result.`
                ]
            }, {
                description: 'Multiplying Variables and Constants. You can mix variables with hard-coded numeric values (literals).',
                codeExample: {code: `int principal = 100;\nint result = principal * 5; // result is 500\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: `500`},
                explanations: [
                    `Here, the value of the variable principal (100) is multiplied by the literal 5. `,
                    `The calculated product is 500, which is stored in the result variable.`
                ]
            },
        ]
    },{
        title: 'Division (/)', definitions: [
            `The C# division operator (/) is a binary operator that divides a left operand (dividend) by a right operand (divisor).`,
            <>Its behavior splits into two distinct modes:
            <ul><li>Integer Division (discards decimals)</li><li>Floating-Point Division (preserves decimals)</li></ul>
            which are determined by the data types you divide.</>
        ], examples: [
            {
                description: `Integer Division. When both the dividend and divisor are integers (int), C# performs integer division.`,
                codeExample: {code: `int a = 9;\nint b = 4;\n\nint result = a / b; \n// result is 2 (the remainder 1 is discarded)\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: `2`},
                explanations: [
                    `Because both a and b are declared as int, C# enforces integer arithmetic. `,
                    `Mathematically, 9 / 4 = 2.25.`,
                    `However, the fractional part .25 is chopped off, resulting in 2.`,
                    `The result is always an integer, and the decimal portion (remainder) is completely truncated.`
                ]
            }, {
                description: `Floating-Point Division. If either the dividend or the divisor (or both) is a floating-point data type (float or double).`,
                codeExample: {code: `double a = 9.0;\ndouble b = 4.0;\ndouble result = a / b; \n// result is 2.25\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: `2.25`},
                explanations: [
                    `Since a and b are specified as double types, C# understands that a decimal quotient is expected. `,
                    `The calculation 9.0 / 4.0 is executed natively and stored exactly as 2.25.`,
                ]
            }, {
                description: 'Mixed-Type Division. When dividing an integer by a floating-point number (or vice versa)',
                codeExample: {code: `int a = 9;\ndouble b = 4.0;\ndouble result = a / b; \n// result is 2.25\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: `2.25`},
                explanations: [
                    `Before the division occurs, the integer 9 is temporarily promoted to 9.0 by the compiler.`,
                    `Because b is also a double, floating-point division is used, yielding a precise 2.25.`,
                ]
            }, {
                description: 'Division by Zero (Runtime Error). Dividing any number by exactly zero (0 or 0.0) is mathematically undefined.',
                codeExample: {code: `int a = 10;\nint b = 0;\nint result = a / b;\n// CRITICAL ERROR: Undefined behavior!\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: `undefined`},
                explanations: [
                    `Attempting to divide an integer by an absolute zero will cause your program to throw a SIGFPE (Signal Floating-Point Exception) or crash during runtime. `,
                    `If floating-point types are used (e.g., 10.0 / 0.0, the result becomes inf (infinity) instead of crashing, though it is still poor practice.`
                ]
            },
        ]
    }, {
        title: 'Modulus (%)', definitions: [
            `The modulus operator (%) computes the remainder left over after dividing one integer by another.`,
            `It is strictly used with integer types (like int, long) and is widely used for tasks like checking for even/odd numbers, time calculations, and data looping,`
        ], examples: [
            {
                description: 'Basic Modulo Operation',
                codeExample: {code: `int a = 10;\nint b = 3;\nint result = a % b; // result is 1\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: `1`},
                explanations: [
                    `Returns the remainder when a is divided by b. It operates on the mathematical principle: a = (q * b) + r, where r is the remainder.`,
                    `3 goes into 10 exactly three times (totaling 9). The remainder, or what is left over to get from 9 to 10, is 1. `,
                ]
            }
        ]
    }
]

export const Comparison: Components[] = [
    {
        title: 'What are Comparison Operators?', definitions: [
            `The Comparison operators evaluate relationships between two values or variables. `,
            `They return a boolean result: 1 for true and 0 for false.`,
            `These form the backbone of conditional statements (like if-else) and loops.`
        ]
    }, {
        title: 'Equal to (==)', definition: 'Compares the numerical values of two variables of integer types.',
        examples: [
            {
                description: 'Basic Integer Comparison. Compares the numerical values of two variables of integer types.',
                codeExample: {code: `int a = 5;\nint b = 5;\n\nConsole.WriteLine(a == b);`},
                outputExample: {outputCode: 'True'},
                explanations: [
                    `The program evaluates whether a holds the same numerical value as b.`,
                    `Since 5 == 5 , the condition evaluates to true and the message prints.`
                ]
            }, {
                description: 'Floating-Point Comparison. Compares two floating-point numbers (floats/doubles).',
                codeExample: {code: `double x = 0.1 + 0.2;\ndouble y = 0.3;\n\nConsole.WriteLine(x == y);`},
                outputExample: {outputCode: 'False'},
                explanations: [
                    `This outputs "Not Equal" due to IEEE 754 precision errors in binary floating-point math.`,
                    `Comparing floats directly with == is risky; programmers usually check if the difference is extremely small (e.g., < 0.00001).`
                ]
            }, {
                description: 'Character Comparison. Compares two characters by evaluating their underlying ASCII values.',
                codeExample: {code: `char ch1 = 'A';\nchar ch2 = 65; // ASCII value of 'A'\n\nConsole.WriteLine(ch1 == ch2);`},
                outputExample: {outputCode: 'True'},
                explanations: [
                    `C# maps characters to integer ASCII values.`,
                    `Because 'A' has an ASCII decimal value of 65, comparing 'A' to evaluates to true. `
                ]
            }, {
                description: 'Boolean Comparison. Compares two boolean values or conditions.',
                codeExample: {code: `bool boolean = true;\n\nConsole.WriteLine(boolean == true);`},
                outputExample: {outputCode: 'True'},
                explanations: [
                    `The code verifies if boolean is identical to true`,
                    `Note that if (boolean) is the cleaner, preferred C# syntax, but == explicitly shows the comparison.`
                ]
            }, {
                description: 'String Comparison. Evaluates if two std::string objects contain the exact same characters in the same order.',
                codeExample: {code: `string str1 = "C#";\nstring str2 = "C#";\n\nConsole.WriteLine(str1 == str2);`},
                outputExample: {outputCode: 'True'},
                explanations: [
                    `The == operator is overloaded for std::string to check for lexical equivalence.`,
                    `It will return true if str1 and str2 have the same length and matching characters.`
                ]
            }
        ]
    }, {
        title: 'Not Equal to (!=)', definitions: [
            `The C# not-equal-to operator (!=) is a relational operator that compares two operands. `,
            `It returns true if the operands are not equal, and false if they are equal.`,
            `It evaluates to a Boolean value (1 for true, 0 for false)`
        ], examples: [
            {
                description: 'Comparing Integers. Compares the numerical values of two whole numbers.',
                codeExample: {code: `int a = 5;\nint b = 10;\nbool result = (a != b); // result is True because 5 is not equal to 10.\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: 'True'},
                explanations: [
                    `The program evaluates whether a and b hold identical numerical values. `,
                    `Since 5 != 10 is a valid inequality, the condition passes and stores 1 (true) in the boolean variable.`
                ]
            }, {
                description: 'Comparing Floating-Point Numbers (Decimals). Compares decimal numbers or floating-point types (float or double).',
                codeExample: {code: `double x = 5.5;\ndouble y = 5.6;\nbool result = (x != y); // result is True because 5.5 does not equal 5.6.\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: 'True'},
                explanations: [
                    `It compares the exact fractional values.`,
                    `This is useful for validating that two calculated decimal measurements are not the exact same.`
                ]
            }, {
                description: 'Comparing Characters. Compares the ASCII/Unicode value of two characters.',
                codeExample: {code: `char ch1 = 'A';\nchar ch2 = 'B';\nbool result = (ch1 != ch2); // result is True because 'A' (65) != 'B' (66).\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: 'True'},
                explanations: [
                    `Under the hood, characters are represented by integers (ASCII values). `,
                    `Because A has an ASCII value of 65 and B has 66, the not-equal statement returns true. `
                ]
            }, {
                description: 'Comparing Strings (std::string). Checks whether the textual content of two string variables is identical.',
                codeExample: {code: `string word1 = "Apple";\nstring word2 = "Orange";\n\nConsole.WriteLine(word1 == word2);`},
                outputExample: {outputCode: 'True'},
                explanations: [
                    `C# overloads the != operator to compare strings directly.`,
                    `Because "Apple" and "Orange" are different words, the if block executes.`
                ]
            }
        ]
    }, {
        title: 'Greater than (>)', definitions: [
            `The greater than (>) operator is a relational operator that checks if the left operand is strictly larger than the right operand.`, 
            `It evaluates to a boolean value: 1 (true) if the condition is met, or 0 (false) otherwise.`
        ], examples: [
            {
                description: 'Basic Numeric Comparison. Compares two standard numbers or variables. Evaluates to true if the left number is larger.',
                codeExample: {code: `int a = 10;\nint b = 5;\nbool result = (a > b); // result is true (1)\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: 'True'},
                explanation: `Because 10 is mathematically greater than 5, the condition resolves to true, storing 1 in the boolean variable.`,
            }, {
                description: 'Character Comparison. Compares characters based on their underlying ASCII (or Unicode) values.',
                codeExample: {code: `char ch1 = 'B';\nchar ch2 = 'A';\nbool result = (ch1 > ch2); // result is true (1)\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: 'True'},
                explanations: [`The ASCII value for 'B' is 66, and for 'A' is 65.`, `Since 66 > 65, the expression returns true.`]
            }, {
                description: 'String Comparison. Compares standard std::string objects lexicographically (alphabetically) from left to right.',
                codeExample: {code: `string word1 = "Cat";\nstring word2 = "Bat";\nbool result = (word1 > word2); // result is true (1)\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: 'True'},
                explanations: [
                    `The operator compares the first characters: 'C' (ASCII 67) is greater than 'B' (ASCII 66).`,
                    `Therefore, the condition immediately evaluates to true.`
                ]
            }, {
                description: 'Floating-Point Comparison. Compares float or double data types.',
                codeExample: {code: `double weight = 75.5;\n\ncout << (weight > 70.0);`},
                outputExample: {outputCode: '1'},
                explanations: [
                    `Similar to integers, it checks the decimal value exactly. Since 75.5 is larger than 70.0, the condition triggers the block.`,
                    `Note: For highly precise scientific decimals, you often use an (epsilon) threshold to avoid floating-point inaccuracies.`
                ]
            }
        ]
    }, {
        title: 'Less than (<)', definitions: [
            'The less than operator (<) evaluates whether the operand on its left is strictly smaller than the operand on its right.',
            'It is a binary relational operator that returns a boolean value: 1 (true) if the condition is satisfied, and 0 (false) if it is not.'
        ], examples: [
            {
                description: 'Basic Comparison (Integers). Compares two standard integer variables to see if the left value is mathematically smaller than the right.',
                codeExample: {code: `int a = 5;\nint b = 10;\nbool result = (a < b); // Evaluates to true (1)\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: 'True'},
                explanations: [
                    `C# evaluates 5 < 10. `,
                    `Since 5 is less than 10, the statement is true and the boolean variable result holds 1.`
                ]
            }, {
                description: 'Floating-Point Comparison. Compares fractional/decimal values. The operator assesses if the left decimal is strictly smaller than the right decimal.',
                codeExample: {code: `double x = 5.99;\ndouble y = 6.12;\nbool result = (x < y); // Evaluates to true (1)\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: 'True'},
                explanations: [
                    `Even though the numbers are decimals, C# evaluates their mathematical magnitudes. `,
                    `5.99 < 6.12, the expression resolves to true.`
                ]
            }, {
                description: 'Character Comparison. Compares characters based on their underlying ASCII integer values.',
                codeExample: {code: `char char1 = 'A'; // ASCII value is 65\nchar char2 = 'B'; // ASCII value is 66\nbool result = (char1 < char2); // Evaluates to True\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: 'True'},
                explanations: [
                    `It does not look at the letters themselves, but at their numerical representations in the system (ASCII)`,
                    `Since 65 is less than 66, 'A' < 'B' resolves to true. `
                ]
            }
        ]
    }, {
        title: 'Greater than or Equal to (>=)', definitions: [
            `The greater than or equal to operator (>=) is a binary relational operator used to compare two values.`,
            `It returns a boolean value (true or false) based on whether the value on the left is greater than or equal to the value on the right.`
        ], examples: [
            {
                description: 'Basic Integer Comparison. Compares two standard whole numbers.',
                codeExample: {code: `int a = 10;\nint b = 5;\nbool result = (a >= b); // Returns true\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: 'True'},
                explanations: [`The variable a holds 10 and b holds 5.`, `Since 10 is strictly greater than 5, the condition is met and the expression evaluates to true.`]
            }, {
                description: 'Exact Equality Comparison. Checks the boundary condition where both numbers are identical',
                codeExample: {code: `int x = 20;\nint y = 20;\nbool result = (a >= b);\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: 'True'},
                explanations: [`The operator includes an "equal to" check.`,`Because 20 equals 20, the expression evaluates to true and the code block runs.`]
            }
        ]
    }, {
        title: 'Less than or Equal to (<=)', definitions: [
            `Less Than or Equal To (<=) operator is a binary relational operator used to compare two values. `,
            `It returns a boolean value (true or false) based on whether the left operand is smaller than or equal to the right operand.`
        ], examples: [
            {
                description: 'Basic Integer Comparison. Compares two standard whole numbers.',
                codeExample: {code: `int a = 5;\nint b = 10;\nbool result = (a <= b); // Returns Rrue\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: 'True'},
                explanations: [`The variable a holds 5 and b holds 10.`, `Since 5 is strictly less than 10, the condition is met and the expression evaluates to true.`]
            }, {
                description: 'Exact Equality Comparison. Checks the boundary condition where both numbers are identical',
                codeExample: {code: `int x = 20;\nint y = 20;\nbool result = (a <= b);\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: 'True'},
                explanations: [`The operator includes an "equal to" check.`,`Because 20 equals 20, the expression evaluates to true and the code block runs.`]
            }
        ]
    }
]

export const Logical: Components[] = [
    {
        title: 'What is Logical Operators?', definitions: [
            `The Logical operators (&&, ||, !) evaluate multiple conditions and return a boolean value (true or false). `,
            `They are fundamental for building complex decision-making control flows in your programs.`
        ]
    }, {
        title: 'Logical AND (&&)', definitions: [
            `the logical AND operator (&&) evaluates two conditions and returns true only if both operands are true. Otherwise, it returns false.`,
            `It is primarily used to control execution flow in conditional statements (like if statements) when multiple criteria must be met simultaneously`
        ], examples: [
            {
                description: 'Basic Boolean Evaluation (Both True)',
                codeExample: {code: `bool isWeekend = true;\nbool isSunny = true;\nbool goOut = (isWeekend && isSunny);\n\nConsole.WriteLine(goOut);`},
                outputExample: {outputCode: `True`},
                explanations: [`Here, isWeekend evaluates to true (1) and isSunny evaluates to true (1).`, `Because both required conditions are satisfied, the goOut variable becomes true (1).`]
            }, {
                description: 'Relational Comparison (False Result)',
                codeExample: {code: `int age = 20;\nint minAge = 18;\nint minId = 100;\nbool isAllowed = (age >= minAge && age >= minId);\n\nConsole.WriteLine(isAllowed);`},
                outputExample: {outputCode: `False`},
                explanations: [
                    `In this scenario, age >= minAge is true (20 >= 18). However, age >= minId is false (20 is not >= 100)`,
                    `Because one condition evaluates to false, the combined isAllowed result evaluates to false.`
                ]
            }
        ],
        table: {
            equalWidth: true,
            th: ['A', 'B', 'Result (A && B)'],
            td: [['false', 'false', 'false'],['false', 'true', 'false'],['true', 'false', 'false'],['true', 'true', 'true'],]
        }
    }, {
        title: 'Logical OR (||)', definitions: [
            `The logical OR operator is represented by the symbol ||.`,
            `It is a binary operator used to combine two boolean expressions.`,
            `It returns true if at least one of its operands evaluates to true and false only if both operands are false.`
        ], examples: [
            {
                description: 'The operator is placed between two expressions. If either expression is true, the entire condition evaluates to true',
                codeExample: {code: `int x = 10;\nbool result = (x > 5 || x < 2);\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: `True`},
                explanation: `The first condition x > 5 is true. Even though x < 2 is false, the || operator returns true because one condition is met.`,
            }, {
                description: 'Non-Boolean Operands. any non-zero value is treated as true, while exactly zero is false.',
                codeExample: {code: `int status = 5; // non-zero\nbool result = (status || false);\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: `True`},
                explanations: [
                    `The integer 5 is evaluated as true. `,
                    `The OR operation true || false results in true. `
                ]
            }, {
                description: 'Combining Multiple Conditions. Multiple || operators can be chained together to check several possibilities at once.',
                codeExample: {code: `char grade = 'B';\nbool result = (grade == 'A' || grade == 'B' || grade == 'C');\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: `True`},
                explanations: [
                    `The compiler checks each condition from left to right.`,
                    `As soon as it hits grade == 'B', it stops evaluating the rest and executes the code block.`
                ]
            }
        ],
        table: {
            equalWidth: true,
            th: ['A', 'B', 'Result (A || B)'],
            td: [['false', 'false', 'false'],['false', 'true', 'true'],['true', 'false', 'true'],['true', 'true', 'true'],]
        }
    }, {
        title: 'Logical NOT (!)', definitions: [
            `The Logical NOT operator (!) is a unary operator that inverts the truth value of a condition.`,
            `It converts true to false and false to true (or any non-zero value to 0, and 0 to 1).`
        ], examples: [
            {
                description: 'Simple Boolean Inversion. Inverts a basic boolean variable. If the value is true, !true evaluates to false.',
                codeExample: {code: `bool isRaining = True;\nbool isSunny = !isRaining; // isSunny is now False\n\nConsole.WriteLine(isSunny);`},
                outputExample: {outputCode: `False`},
                explanations: [
                    `The NOT operator in front of isRaining flips its state. `,
                    `Because isRaining is true, placing ! in front of it evaluates the expression as false.`
                ]
            }, {
                description: 'Relational Expression Inversion. Flips the resulting boolean output of a mathematical comparison.',
                codeExample: {code: `int x = 5;\nint y = 10;\nbool result = !(x > y); // result is now True\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: `True`},
                explanations: [
                    `First, the condition inside the parenthesis (x > y) is evaluated.`,
                    `Since 5 is not greater than 10, that part evaluates to false. `,
                    `Applying the ! operator to false reverses it to true.`
                ]
            }, {
                description: 'Toggle State (Alternating logic). Continuously swaps a boolean state back and forth.',
                codeExample: {code: `bool lightOn = false;\nlightOn = !lightOn; // lightOn is now true\nlightOn = !lightOn; // lightOn is now False\n\nConsole.WriteLine(loghtOn);`},
                explanations: [
                    `Applying !var consecutively assigns the inverse value back into the original variable.`,
                    `This is commonly used inside loops or event handlers to toggle switches or alternating states.`
                ]
            },
        ],
        table: {equalWidth: true,th: ['A', 'Result (!A)'],td: [['false', 'true'],['true', 'false'],]}
    }
]

export const Bitwise: Components[] = [
    {
        title: 'What are Bitwise Operators?', definitions: [
            `C# bitwise operators act directly on the binary representation of integers, allowing for efficient low-level manipulation. `,
            `The six operators & (AND), | (OR), ^ (XOR), ~ (NOT), << (Left Shift), and >> (Right Shift) operate on individual bits (0 or 1), making them essential for embedded systems, optimization, and flagging. `,
        ]
    }, {
        title: 'Bitwise AND (&)', definitions: [
            `The Bitwise AND operator (&) compares corresponding bits of two integer operands, returning 1 if both bits are 1, and 0 otherwise. `,
            `It is used for low-level tasks like masking bits (clearing/checking) and performs operations directly on the binary representation of data.`
        ], examples: [
            {
                description: 'Basic Bitwise AND',
                codeExample: {code: `int a = 12; // Binary: 00001100\nint b = 9; // Binary: 00001001\nint result = a & b;\n
// Calculation:\n//   1100 (12)\n// & 1001 (9)\n// ------\n//   1000 (8)\n\nConsole.WriteLine(result); // Output: 8`},
                outputExample: {outputCode: `8`},
                explanations: [
                    <><strong>Binary Conversion</strong>: The decimal number 12 is 1100 in binary, and 9 is 1001.</>,
                    <><strong>Bitwise Comparison (&)</strong>:
                    <ol>
                        <li>Position 4 (2<sup>3</sup>): 1 & 1 = 1 </li>
                        <li>Position 3 (2<sup>2</sup>): 1 & 0 = 0 </li>
                        <li>Position 2 (2<sup>1</sup>): 0 & 0 = 0 </li>
                        <li>Position 1 (2<sup>0</sup>): 0 & 1 = 0 </li>
                    </ol></>,
                    <><strong>Result: The resulting binary is 1100, which equals 8.</strong></>
                ]
            }
        ],
        table: {equalWidth: true, th: ['A', 'B', 'A & B'], td: [['0', '0', '0'],['0', '1', '0'],['1', '0', '0'],['1', '1', '1'],]}
    }, {
        title: 'Bitwise OR (|)', definitions: [
            `The C# Bitwise OR operator (|) compares corresponding bits of two integers and sets the result bit to 1 if at least one of the input bits is 1, otherwise setting it to 0.`,
            `It is crucial for setting specific bits ("bit masking") without changing others, often used in low-level programming.`
        ], examples: [
            {
                description: 'Basic Bitwise OR',
                codeExample: {code: `int a = 12; // Binary: 00001100\nint b = 9; // Binary: 00001001\nint result = a | b;\n
// Calculation:\n//   1100 (12)\n// | 1001 (9)\n// ------\n//   1000 (8)\n\nConsole.WriteLine(result); // Output: 13`},
                outputExample: {outputCode: `13`},
                explanations: [
                    <><strong>Binary Conversion</strong>: The decimal number 12 is 1100 in binary, and 9 is 1001.</>,
                    <><strong>Bitwise Comparison (|)</strong>:
                    <ol>
                        <li>Position 4 (2<sup>3</sup>): 1 | 1 = 1 </li>
                        <li>Position 3 (2<sup>2</sup>): 1 | 0 = 1 </li>
                        <li>Position 2 (2<sup>1</sup>): 0 | 0 = 0 </li>
                        <li>Position 1 (2<sup>0</sup>): 0 | 1 = 1 </li>
                    </ol></>,
                    <><strong>Result: The resulting binary is 1101, which equals 13 (8 + 4 + 1).</strong></>
                ]
            }
        ],
        table: {equalWidth: true, th: ['A', 'B', 'A ^ B'], td: [['0', '0', '0'],['0', '1', '1'],['1', '0', '1'],['1', '1', '0'],]}
    }, {
        title: 'Bitwise XOR (^)', definitions: [
            `The Bitwise XOR operator (^) compares corresponding bits of two integers, returning 1 if the bits differ and 0 if they are the same.`,
            `It is a binary operator, used for toggling bits, fast encryption, or finding unique elements.`
        ],  examples: [
            {
                description: 'Basic Bitwise XOR',
                codeExample: {code: `int a = 12; // Binary: 00001100\nint b = 9; // Binary: 00001001\nint result = a ^ b;\n
// Calculation:\n//   1100 (12)\n// ^ 1001 (9)\n// ------\n//   0101 (8)\n\nConsole.WriteLine(result); // Output: 5`},
                outputExample: {outputCode: `5`},
                explanations: [
                    <><strong>Binary Conversion</strong>: The decimal number 12 is 1100 in binary, and 9 is 1001.</>,
                    <><strong>Bitwise Comparison (^)</strong>:
                    <ol>
                        <li>Position 4 (2<sup>3</sup>): 1 ^ 1 = 0 </li>
                        <li>Position 3 (2<sup>2</sup>): 1 ^ 0 = 1 </li>
                        <li>Position 2 (2<sup>1</sup>): 0 ^ 0 = 0 </li>
                        <li>Position 1 (2<sup>0</sup>): 0 ^ 1 = 1 </li>
                    </ol></>,
                    <><strong>Result: The resulting binary is 0101, which equals 5 (4 + 1).</strong></>
                ]
            }
        ],
        table: {equalWidth: true, th: ['A', 'B', 'A | B'], td: [['0', '0', '0'],['0', '1', '1'],['1', '0', '1'],['1', '1', '1'],]}
    }, {
        title: 'Bitwise NOT (!)', definitions: [
            `The C# bitwise NOT operator (~) is a unary operator that performs a complement operation, inverting every bit in a binary number—changing 0s to 1s and 1s to 0s.`,
            `It works at the binary level on integers, often resulting in a change of sign and magnitude due to two's complement representation.`,
            <><strong>Formula</strong>: ~x is equal to -(x + 1)</>
        ],  examples: [
            {
                description: '',
                codeExample: {code: `int a = 4; // Binary: 00000000 ... 00000100\nint result = ~a;\n
// ~a flips bits to: 11111111 ... 11111011\n// In two's complement, this binary represents -5\n\nConsole.WriteLine(result); // Output: -5`},
                outputExample: {outputCode: `-5`},
                explanations: [
                    `For a = 4, binary is ...00000100. The operator flips this to ...11111011.`,
                    `Because the leading bit is 1, it is a negative number represented in two's complement, resulting in -5(-(4+1)).`
                ]
            }
        ]
    }, {
        title: 'Bitwise Left Shift (<<)', definitions: [
            `The C# bitwise left shift operator (<<) moves all bits of an integer to the left by a specified number of positions, filling the rightmost empty bits with 0. `,
            `It effectively multiplies the left operand by raised to the power of the right operand (a << b = a * b^2), discarding any bits shifted beyond the variable's size.`
        ], 
        examples: [
            {
                description: 'Shifting the number 5 to the left by 2 positions',
                codeExample: {code: `int a = 5; // Binary: 1001\nint b = 2;\nint result = a << b;\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: `20`},
                explanations: [
                    `The bits 01 are moved two places left.`,
                    <>Empty right spaces are filled with 5 * 2<sup>2</sup> = 5 * 4 = 20.</>
                ]
            }, {
                description: 'Shifting a value where bits are shifted out of the byte range',
                codeExample: {code: `int a = 130; // Binary: 1001\nint b = 2;\n\nint result = a << b;\n\n// 1000 0010 becomes 0000 1000 (within 8-bit limit)\nConsole.WriteLine(result);`},
                outputExample: {outputCode: `8`},
                explanations: [
                    `The leading 10 bits are shifted out (discarded).`,
                    `Only the trailing 0000 1000 remains.`
                ]
            }
        ]
    }, {
        title: 'Bitwise Right  Shift (>>)', definitions: [
            `The bitwise right shift operator (>>) shifts all bits of an integer to the right by a specified number of positions. `,
            `It acts as a fast mathematical division by 2^b (where b is the shift amount). Bits shifted off the right end are discarded.`
        ], examples: [
            {
                description: 'Shifting the number 10 to the right by 2 positions',
                codeExample: {code: `int a = 10; // Binary: 1010\nint b = 2;\n\nint result = a >> b;\n\nConsole.WriteLine(result);`},
                outputExample: {outputCode: `2`},
                explanations: [
                    `The bits 01 are discarded two places left.`,
                    <>Empty right spaces are filled with 10 / 2<sup>2</sup> = 10 / 4 = 2.</>
                ]
            },
        ]
    }
]

export const Assignment: Components[] = [
    {
        title: 'What are Assignment Operators?', definitions: [
            `The Assignment operators are symbols used to assign values to variables.`,
            `They are evaluated from right to left, meaning the expression on the right is evaluated first and then stored in the variable on the left.`
        ]
    }, {
        title: 'Basic Assignment', definition: 'Assigns the right-hand value directly to the left-hand variable.',
        example: {
            codeExample: {code: `int x = 10;`},
            explanation: `The integer variable x allocates memory and stores the value 10.`
        }
    }, {
        title: 'Addition Assignment (+=)', definition: `Adds the right value to the left variable and stores the result in the left variable.`,
        example: {
            codeExample: {code: `int x = 10;\nx -= 5; // Equivalent to x = x + 5\n\nConsole.WriteLine(x);`}, 
            outputExample: {outputCode: '15'},
            explanation: 'Initial value is 10. It adds 5 to 10, resulting in 15. x now stores 15'
        }
    }, {
        title: 'Subtraction Assignment', definition: 'Subtracts the right value from the left variable and stores the result in the left variable.',
        example: {
            codeExample: {code: `int x = 10;\nx -= 5; // Equivalent to x = x - 5\n\nConsole.WriteLine(x);`},
            outputExample: {outputCode: `5`},
            explanation: 'Initial value is 10. It subtracts 5 from 10, resulting in 5. x now stores 5'
        }
    }, {
        title: 'Multiplication Assignment (*=)', definition: 'Multiplies the left variable by the right value and stores the result in the left variable.',
        example: {
            codeExample: {code: `int x = 10;\nx *= 5; // Equivalent to x = x * 5\n\nConsole.WriteLine(x);`},
            outputExample: {outputCode: `50`},
            explanation: 'Initial value is 10. It multiply 10 by 5, resulting in 50. x now stores 50'
        }
    }, {
        title: 'Division Assignment (/=)', definition: 'Divides the left variable by the right value and stores the result in the left variable.',
        example: {
            codeExample: {code: `int x = 10;\nx /= 5; // Equivalent to x = x / 5\n\nConsole.WriteLine(x);`},
            outputExample: {outputCode: `2`},
            explanation: 'Initial value is 10. It divides 10 by 5, resulting in 2. x now stores 2'
        }
    }, {
        title: 'Modulus Assignment (%=)', definition: 'Divides the left variable by the right value and stores the remainder in the left variable.',
        example: {
            codeExample: {code: `int x = 10;\nx %= 3; // Equivalent to x = x % 3\n\nConsole.WriteLine(x);`},
            outputExample: {outputCode: `1`},
            explanation: 'Initial value is 10. 10 divided by 3 is 3 with a remainder of 1. x now stores 1'
        }
    }, {
        title: 'Bitwise AND Assignment (&=)', definition: 'Performs a bitwise AND operation on the left and right values, then stores the result in the left variable.',
        example: {
            codeExample: {code: `int x = 5;\nx &= 3; // Equivalent to x = x & 3\n\nConsole.WriteLine(x);`},
            outputExample: {outputCode: `1`},
            explanation: 'Comparing bits of 0101 and 0011 yields 0001. x now stores 1'
        }
    }, {
        title: 'Bitwise OR Assignment (|=)', definition: 'Performs a bitwise OR operation on the left and right values, then stores the result in the left variable.',
        example: {
            codeExample: {code: `int x = 4;\nx |= 2; // Equivalent to x = x | 2\n\nConsole.WriteLine(x);`},
            outputExample: {outputCode: `6`},
            explanation: 'Comparing bits of 0100 and 0010 yields 0110. x now stores 6.'
        }
    }, {
        title: 'Bitwise XOR Assignment (^=)', definition: 'Performs a bitwise exclusive OR operation on the left and right values, then stores the result in the left variable.',
        example: {
            codeExample: {code: `int x = 6;\nx ^= 3; // Equivalent to x = x ^ 3\n\nConsole.WriteLine(x);`},
            outputExample: {outputCode: `5`},
            explanation: 'Comparing bits where only one bit is 1 yields 0101. x now stores 5.'
        }
    }, {
        title: 'Left Shift Assignment (<<=)', definition: 'Shifts the bits of the left variable to the left by the number of positions specified by the right value.',
        example: {
            codeExample: {code: `int x = 2;\nx <<= 2; // Equivalent to x = x << 2\n\nConsole.WriteLine(x);`},
            outputExample: {outputCode: `8`},
            explanation: 'Shifting bits of 0010 left by two positions yields 1000. x now stores 8'
        }
    }, {
        title: 'Right Shift Assignment (>>=)', definition: 'Shifts the bits of the left variable to the right by the number of positions specified by the right value.',
        example: {
            codeExample: {code: `int x = 8;\nx >>= 2; // Equivalent to x = x >> 2\n\nConsole.WriteLine(x);`},
            outputExample: {outputCode: `2`},
            explanation: 'Shifting bits of 1000 right by two positions yields 0010. x now stores 2.'
        }
    }
]

export const UnaryOperators: Components[] = [
    {
        title: 'What are Unary Operators?', definitions: [
            `C# unary operators require only one operand to perform an operation (like changing a sign, incrementing, or checking memory size). `,
            `They typically have right-to-left associativity.`
        ]
    }, {
        title: 'Unary Plus (+)', definitions: [
            `The unary plus (+) operator indicates the positive value of its operand.`,
            `It performs no mathematical operation but is useful for explicitly declaring a value as positive, ensuring type promotion, or aligning code.`
        ], examples: [
            {
                description: 'Explicitly Expressing Positivity. Clarifies that a value is intended to be positive without changing its magnitude.',
                codeExample: {code: `int x = -10;\nint y = +x; // Explicitly assigns the positive value (remains -10)\nint z = +25; // Explicitly assigns a positive 25\n
Console.WriteLine($"y: {y}"); // Output: -10\nConsole.WriteLine($"z: {z}"); // Output: 25`},
                outputExample: {outputCode: `y: -10\nz = 25`},
                explanations: [
                    `The unary plus operator does not convert negative numbers to positive.`,
                    `In the example, +x evaluates to -10 because the base value of x was negative.`
                ]
            }
        ]
    }, {
        title: 'Unary Minus (-)', definitions: [
            `The unary minus operator (-) in C# is an arithmetic operator that acts on a single operand to reverse its algebraic sign.`,
            `It turns positive values negative and negative values positive. It does not modify the original variable but evaluates to a negated temporary value.`
        ], examples: [
            {
                description: 'Basic Variable Negation.  Reverses the sign of a numerical variable or literal. ',
                codeExample: {code: `int original = 25;\nint negated = -original; // Reverses sign to negative\n\nConsole.WriteLine("Original: " + original);\nConsole.WriteLine("Negated: " + negated);`},
                outputExample: {outputCode: `Original: 25\nNegated: -25`},
                explanations: [
                    `The operator reads the value of original (25) and calculates its negative counterpart (-25), which is then assigned to negated.`,
                    `The variable original remains completely unchanged.`
                ]
            }, {
                description: 'Literal Negation. Applies the minus sign directly to a constant value.',
                codeExample: {code: `int balance = -100;\nConsole.WriteLine("Balance: " + balance);`},
                outputExample: {outputCode: `Balance: -100`},
                explanation: `Here, -100 is an integer literal. The unary minus is used statically to initialize the balance variable with a negative numeric value.`
            }, {
                description: 'Expression Evaluation. Evaluates mathematical expressions with reversed signs.',
                codeExample: {code: `int x = 10;\nint y = 5;\n\n// Evaluates -(x + y)\nint result = -(x + y); \n\nConsole.WriteLine("Result: " + result);`},
                outputExample: {outputCode: `Result: -15`},
                explanation: `Because unary operators have higher precedence than binary arithmetic operators (like addition), C# calculates x + y first (which equals 15 and then applies the unary minus to that result, yielding -15`
            }, {
                description: 'Double Negation (Sign Flipping). Applying two unary minus operators consecutively to return to the original sign.',
                codeExample: {code: `int count = -42;\nint flipped = -(-count); // Flipping back and forth\n\nConsole.WriteLine("Flipped: " + flipped);`},
                outputExample: {outputCode: `Flipped: 42`},
                explanations: [
                    `The first unary minus calculates -(-42) implies 42. The second unary minus acts upon that 42, resulting in -42. `,
                    `Effectively, --count resolves to the same mathematical outcome as +count.`
                ]
            },
        ]
    }, {
        title: 'Increment (++)', definitions: [
            `Increment operators are unary operators that increase the value of a variable by exactly.`,
            `They come in two variations—Prefix and Postfix—which determine exactly when the value increases during expression evaluation.`
        ], lists: [
            {
                title: 'Pre Increment (++x)', definitions: [
                    `The variable is incremented before its value is used in the expression.`,
                    `It updates the variable in memory and yields the updated value for calculation.`
                ], examples: [
                    {
                        codeExample: {code: `int a = 5;\nint b = ++a; // Pre-increment\n\nConsole.WriteLine("a is: " + a); // Output: 6\nConsole.WriteLine("b is: " + b); // Output: 6`},
                        outputExample: {outputCode: `a is 6\nb is 6`},
                        explanations: [
                            `The prefix operator ++ acts directly on a`, `a is immediately increased from 5 to 6`, `This new value (6) is then assigned to b`, `As a result, both variables evaluate to 6.`
                        ]
                    }
                ]
            }, {
                title: 'Post Increment (x++)', definitions: [
                    `The variable is used in the expression with its current value first, and is only incremented after the evaluation of the current statement is complete.`,
                    `It operates on a copy of the original value for the immediate operation.`
                ], examples: [
                    {
                        codeExample: {code: `int a = 5;\nint b = a++; // Post-increment\n\nConsole.WriteLine("a is: " + a); // Output: 6\nConsole.WriteLine("b is: " + b); // Output: 5`},
                        outputExample: {outputCode: `a is 6\n b is 5`},
                        explanations: [
                            `The postfix operator ++ sits after a.`,
                            `It grabs the current value of a (5) and assigns it to b.`,
                            `Only after that assignment takes place, a itself is incremented from 5 to 6.`,
                            `This results in a being 6, but b retaining the original value of 5. `
                        ]
                    }
                ]
            }, 
        ]
    }, {
        title: 'Decrement (--)', definitions: [
            `Decrement operators are unary operators that decrease the value of a variable by exactly.`,
            `They come in two variations—Prefix and Postfix—which determine exactly when the value decreases during expression evaluation.`
        ], lists: [
            {
                title: 'Pre Decrement (--x)', definitions: [
                    `The variable is decremented before its value is used in the expression.`,
                    `It updates the variable in memory and yields the updated value for calculation.`
                ], examples: [
                    {
                        codeExample: {code: `int a = 5;\nint b = --a; // Pre-increment\n\nConsole.WriteLine("a is: " + a); // Output: 4\nConsole.WriteLine("b is: " + b); // Output: 4`},
                        outputExample: {outputCode: `a is 4\nb is 4`},
                        explanations: [
                            `The prefix operator -- acts directly on a`,
                            `a is immediately decreased from 5 to 4`,
                            `This new value (4) is then assigned to b`,
                            `As a result, both variables evaluate to 4.`
                        ]
                    }
                ]
            }, {
                title: 'Post Decrement (x--)', definitions: [
                    `The variable is used in the expression with its current value first, and is only decremented after the evaluation of the current statement is complete.`,
                    `It operates on a copy of the original value for the immediate operation.`
                ], examples: [
                    {
                        codeExample: {code: `int a = 5;\nint b = a--; // Post-increment\n\nConsole.WriteLine("a is: " + a); // Output: 4\nConsole.WriteLine("b is: " + b); // Output: 5`},
                        outputExample: {outputCode: `a is 4\nb is 5`},
                        explanations: [
                            `The postfix operator -- sits after a.`,
                            `It grabs the current value of a (5) and assigns it to b.`,
                            `Only after that assignment takes place, a itself is decremented from 5 to 4.`,
                            `This results in a being 4, but b retaining the original value of 5. `
                        ]
                    }
                ]
            }, 
        ]
    }
]

export const OtherOperators: Components[] = [
    {
        title: '?'
    }
]

export const OperatorPrecedence: Components[] = [
    {
        title: '?'
    }
]