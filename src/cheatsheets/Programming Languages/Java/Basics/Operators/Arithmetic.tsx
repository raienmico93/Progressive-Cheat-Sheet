import { type Components } from "../../../../../components/Documentation"

export const JavaArithmeticOperators: Components[] = [
    {
        title: "What are the arithmetic operators?", definitions: [
            'Arithmetic operators are symbols that perform mathematical operations on numeric operands, producing a numeric result.',
            'These are binary or unary operators defined in the Java Language Specification (JLS §§15.17–15.18) that implement addition, subtraction, multiplication, division, and remainder operations on primitive numeric types following IEEE 754 standards for floating-point arithmetic and two\'s-complement integer arithmetic.',
            'Arithmetic operators are the basic math symbols (+, -, *, /, %) that let you perform calculations with numbers in Java—just like you would use a calculator.'
        ], lists:[
            {header:'Purpose',definitions:[
            'To perform basic mathematical computations on numeric data types.','To enable numeric data transformation and manipulation in algorithms.','To implement counting, indexing, and accumulation logic in programs.',
            'To concatenate String values using the + operator.','To compute remainders for divisibility checks and modular arithmetic.','To increment or decrement values by one using unary operators.'
        ]}
        ]
    }, {title: "Addition Operator (+)", definitions:[
            'The binary + operator computes the sum of two numeric operands.',
            'The binary + operator performs addition on numeric operands after binary numeric promotion. If either operand is of type String, the operator performs string concatenation instead. Integer addition overflow results in the low-order bits of the mathematical sum represented in two\'s-complement format. Floating-point addition follows IEEE 754 rules and may produce NaN, infinity, or signed zero results.',
            'The + sign adds two numbers together, just like in regular math. It can also join text strings together.'
        ],lists:[
            {header:'Purpose',definitions:['To calculate the sum of two or more numeric values.','To accumulate values in loops and counters.','To concatenate String objects into longer strings.','To implement arithmetic expressions and formulas.']},
            {header:'Syntax',example: {
                codeExample:{code:`operand1 + operand2`},explanations: ['**Required**: A left-hand operand (numeric or String type).','**Required**: The + operator symbol.','**Required**: A right-hand operand (numeric or String type).','**Optional**: Parentheses to override precedence.'],
            }},{header:'Examples', examples:[
                {description:'Basic Integer Addition', codeExample:{code:`int a = 10;\nint b = 20;\nint sum = a + b;\nSystem.out.println("a + b = " + sum);\n\n// Multiple additions\nint total = 5 + 3 + 2;\nSystem.out.println("5 + 3 + 2 = " + total);`},
                    outputExample:{outputCode:`a + b = 30\n5 + 3 + 2 = 10`,explanation:'The + operator adds the integer operands and returns their sum. Multiple additions are evaluated left-to-right due to left-associativity.'},
                }, {description:'Floating-Point Addition', codeExample:{code:`double x = 2.5;\ndouble y = 3.7;\ndouble result = x + y;\nSystem.out.println("2.5 + 3.7 = " + result);\n\n// Precision example\ndouble imprecise = 0.1 + 0.2;\nSystem.out.println("0.1 + 0.2 = " + imprecise);`},
                    outputExample:{outputCode:`2.5 + 3.7 = 6.2\n0.1 + 0.2 = 0.30000000000000004`,explanation:'Floating-point addition follows IEEE 754 rules. The second example demonstrates floating-point precision limitations—0.1 and 0.2 cannot be represented exactly in binary, so the result is slightly off.'},
                }, {description:'String Concatenation', codeExample:{code:`String firstName = "John";\nString lastName = "Doe";\nString fullName = firstName + " " + lastName;\nSystem.out.println(fullName);\n\n// Mixing types\nint age = 25;\nSystem.out.println("Age: " + age);\n\n// Order matters\nSystem.out.println(10 + 20 + " = result");\nSystem.out.println("result = " + 10 + 20);`},
                    outputExample:{outputCode:`John Doe\nAge: 25\n30 = result\nresult = 1020`,explanation:'When a String is involved, + performs concatenation. In 10 + 20 + " = result", the numeric addition happens first (left-to-right), then concatenation with the String. In "result = " + 10 + 20, concatenation happens from left to right, so 10 and 20 are treated as Strings.'},
                }, 
            ]},{header:'Use Cases', definitions:['Calculating totals and sums in financial or statistical applications.','Accumulating values in loops (e.g., sum += value).','Building Strings through concatenation for output messages.',
                    'Incrementing counters and indices.','Implementing mathematical formulas and equations.'
                ]},
                {header:'Common Errors', examples:[
                {description:'Error 1: Accidental String Concatenation', codeExamples:[
                    {description:'Incorrect: produces String, not numeric sum', code:`int a = 5;\nint b = 3;\nint result = a + b + "";  // ERROR: result is String, not int`,},
                    {description:'Correct', code:`int a = 5;\nint b = 3;\nint result = a + b;  // result = 8`},
                ],explanation:'Mixing String and numeric operands changes the operation from addition to concatenation.'
                },{description:'Error 2: Integer Overflow', codeExamples:[
                    {description:'Incorrect: silent overflow', code:`int max = Integer.MAX_VALUE;\nint overflow = max + 1;  // overflow = -2147483648`},
                    {description:'Correct', code:`int max = Integer.MAX_VALUE;\ntry {\n    int safe = Math.addExact(max, 1);  // Throws ArithmeticException\n} catch (ArithmeticException e) {\n    // Handle overflow\n}`}
                ],explanation:'Integer overflow silently wraps to the minimum value. Use Math.addExact() for overflow detection.'
                },
            ]},{header:'References',references:[
                'https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.18.2',
                'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op1.html',
                'https://docs.oracle.com/javase/8/docs/api/java/lang/Math.html#addExact-int-int-'
            ]}
        ],
    }, {
        title: "Subtraction Operator (-)", definitions: [
            'The binary - operator computes the difference between two numeric operands.',
            'The binary - operator performs subtraction on numeric operands after binary numeric promotion. The left-hand operand is the minuend and the right-hand operand is the subtrahend. For both integer and floating-point subtraction, a - b produces the same result as a + (-b).',
            'The minus sign subtracts the second number from the first number, just like in basic arithmetic.'
        ],lists:[
            {header:'Purpose',definitions:[
                'To decrement values and implement countdown logic.','To calculate distances, differences, and deltas.','To calculate the difference between two numeric values.',
                'To compare magnitudes through difference calculation.','To implement negative values and sign changes.',
            ]},{header:'Syntax',example: {
                codeExample:{code:`operand1 - operand2`},explanation: [
                    '**Required**: A left-hand operand (minuend) of numeric type.','**Required**: The - operator symbol.',
                    '**Required**: A right-hand operand (subtrahend) of numeric type.','**Optional**: Parentheses to override precedence.'
                ]
            }},{header:'Examples', examples:[
                {
                    description:'Basic Integer Subtraction', codeExample:{code:`int a = 20;\nint b = 8;\nint diff = a - b;\nSystem.out.println("20 - 8 = " + diff);\n\n// Negative result\nint negative = 5 - 10;\nSystem.out.println("5 - 10 = " + negative);`},
                    outputExample:{outputCode:`20 - 8 = 12\n5 - 10 = -5`,explanation:'The - operator subtracts the right operand from the left operand. The result can be negative.'},
                }, {
                    description:'Floating-Point Subtraction', codeExample:{code:`double x = 10.5;\ndouble y = 3.2;\ndouble diff = x - y;\nSystem.out.println("10.5 - 3.2 = " + diff);\n\n// Signed zero behavior\ndouble zero = 0.0;\nSystem.out.println("0.0 - 0.0 = " + (zero - zero));\nSystem.out.println("-0.0 = " + (-zero));`},
                    outputExample:{outputCode:`10.5 - 3.2 = 7.3\n0.0 - 0.0 = 0.0\n-0.0 = -0.0`,explanation:'For floating-point operands, 0.0 - 0.0 yields positive zero, while -0.0 yields negative zero.'},
                }, {
                    description:'Subtraction Overflow', codeExample:{code:`int min = Integer.MIN_VALUE;\nint overflow = min - 1;\nSystem.out.println("Integer.MIN_VALUE - 1 = " + overflow);\n\n// Safe alternative\ntry {\n    int safe = Math.subtractExact(min, 1);\n} catch (ArithmeticException e) {\n    System.out.println("Overflow detected!");\n}`},
                    outputExample:{outputCode:`Integer.MIN_VALUE - 1 = 2147483647\nOverflow detected!`,explanation:'Integer subtraction overflows silently, wrapping from minimum to maximum value. Math.subtractExact() detects and throws an exception.'},
                }, 
            ]},{header:'Common Errors', examples:[
                {description:'Error 1: Integer Underflow', codeExamples:[
                    {description:'Incorrect: silent underflow', code:`int min = Integer.MIN_VALUE;\nint underflow = min - 1;  // underflow = Integer.MAX_VALUE`},
                    {description:'Correct', code:`int min = Integer.MIN_VALUE;\nint underflow = Math.subtractExact(min, 1);  // Throws ArithmeticException`}
                ],explanation:'Subtracting from the minimum integer value causes underflow, wrapping to the maximum value.'
                }
            ]},{header:'References',references:[
                'https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.18.2','https://docs.oracle.com/javase/8/docs/api/java/lang/Math.html#subtractExact-int-int-'
            ]}
        ],
    }, {
        title: "Multiplication Operator (*)", definitions:[
            'The binary * operator computes the product of two numeric operands.',
            'The binary * operator performs multiplication after binary numeric promotion (JLS §5.6.2). Integer multiplication overflow results in the low-order bits of the mathematical product represented in two\'s-complement format (JLS §15.17.1). Floating-point multiplication follows IEEE 754 rules and may produce NaN, infinity, or signed zero results (JLS §15.17.1).',
            'The asterisk multiplies two numbers together, just like the multiplication sign in math.'
        ],lists:[
            {header:'Purpose',definitions:[
                'To calculate the product of two or more numeric values.','To scale values by a factor.','To calculate areas, volumes, and other geometric measurements.',
                'To implement compound interest and growth calculations.','To perform unit conversions and scaling operations.'
            ]},{header:'Syntax',example: {
                codeExample:{code:`operand1 * operand2`},
                explanation: [
                '**Required**: A left-hand operand of numeric type.','**Required**: The * operator symbol.',
                '**Required**: A right-hand operand of numeric type.','**Optional**: Parentheses to override precedence.'
            ]
            }},{header:'Examples', examples:[
                {
                    description:'Basic Integer Multiplication', codeExample:{code:`int a = 6;\nint b = 7;\nint product = a * b;\nSystem.out.println("6 * 7 = " + product);\n\n// Multiple multiplication\nint volume = 2 * 3 * 4;\nSystem.out.println("2 * 3 * 4 = " + volume);`},
                    outputExample:{outputCode:`6 * 7 = 42\n2 * 3 * 4 = 24`,explanation:'The * operator multiplies the operands. Multiple multiplications are evaluated left-to-right due to left-associativity.'},
                }, {
                    description:'Floating-Point Multiplication', codeExample:{code:`double x = 2.5;\ndouble y = 4.0;\ndouble product = x * y;\nSystem.out.println("2.5 * 4.0 = " + product);\n\n// Precision example\ndouble imprecise = 0.1 * 0.2;\nSystem.out.println("0.1 * 0.2 = " + imprecise);`},
                    outputExample:{outputCode:`2.5 * 4.0 = 10.0\n0.1 * 0.2 = 0.020000000000000004`,explanation:'Floating-point multiplication follows IEEE 754 rules. The second example shows precision limitations.'},
                }, {
                    description:'Multiplication Overflow', codeExample:{code:`int large = 1000000;\nint overflow = large * large;\nSystem.out.println("1,000,000 * 1,000,000 = " + overflow);\n// Actual value: 1,000,000,000,000 (fits in long)\n
// Safe alternative\ntry {\n    int safe = Math.multiplyExact(large, large);\n} catch (ArithmeticException e) {\n    System.out.println("Overflow detected!");\n}\n
// Using long\nlong safeLong = (long) large * large;\nSystem.out.println("Using long: " + safeLong);`},
                    outputExample:{outputCode:`1,000,000 * 1,000,000 = -727379968\nOverflow detected!\nUsing long: 1000000000000`,
                        explanation:'Integer multiplication overflows silently, producing incorrect results. Casting to long before multiplication prevents overflow.'},
                }, 
            ]},{header:'Use Cases', definitions:[
                'Calculating areas, volumes, and other geometric properties.','Scaling values by constants or factors.','Calculating compound interest and growth.',
                'Performing unit conversions (e.g., inches to centimeters).','Implementing mathematical formulas and scientific calculations.'
            ]},{header:'Common Errors', examples:[
                {description:'Error 1: Integer Overflow', codeExamples:[
                    {description:'Incorrect - silent overflow', code:`int result = 100000 * 100000;  // result = 1410065408 (incorrect)`},
                    {description:'Correct', code:`long result = 100000L * 100000;  // result = 10000000000`}
                ],explanation:'The product exceeds int range. Using long literal forces long arithmetic.'
                },{description:'Error 2: Accidental Integer Division in Multiplication', codeExamples:[
                    {description:'Incorrect - integer division before multiplication', code:`double result = 5 / 2 * 3;  // result = 6.0, not 7.5`},
                    {description:'Correct', code:`double result = 5.0 / 2 * 3;  // result = 7.5`}
                ],explanation:'Integer division truncates. Using floating-point literal forces floating-point arithmetic.'
                },
            ]},{header:'References',references:[
                'https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.1','https://docs.oracle.com/javase/8/docs/api/java/lang/Math.html#multiplyExact-int-int-'
            ]}
        ],
    }, {
        title: "Division Operator (/)", definitions:[
                'The binary / operator computes the quotient of two numeric operands.',
                'The binary / operator performs division after binary numeric promotion. Integer division rounds toward zero (truncation). If the divisor is zero in integer division, an ArithmeticException is thrown. Floating-point division follows IEEE 754 rules and may produce NaN, infinity, or signed zero results.',
                'The forward slash divides the first number by the second number. For whole numbers, it gives the quotient (dropping any remainder).'
            ],lists:[
                {header:'Purpose',definitions:[
                'To calculate the quotient of two numeric values.','To perform equal distribution and partitioning operations.',
                'To calculate averages and rates.','To convert between units and scales.','To implement algorithms requiring division.'
            ]},{header:'Syntax',example: {
                codeExample:{code:`operand1 / operand2`},explanation: [
                '**Required**: A left-hand operand (dividend) of numeric type.','**Required**: The / operator symbol.',
                '**Required**: A right-hand operand (divisor) of numeric type.','**Optional**: Parentheses to override precedence.'
            ]
            }},{header:'Examples', examples:[
                {
                    description:'Integer Division (Truncation Toward Zero)', codeExample:{code:`int a = 17;\nint b = 5;\nint quotient = a / b;\nSystem.out.println("17 / 5 = " + quotient);\n\n// Negative division\nSystem.out.println("-17 / 5 = " + (-17 / 5));\nSystem.out.println("17 / -5 = " + (17 / -5));\nSystem.out.println("-17 / -5 = " + (-17 / -5));`},
                    outputExample:{outputCode:`17 / 5 = 3\n-17 / 5 = -3\n17 / -5 = -3\n-17 / -5 = 3`,explanation:'Integer division truncates toward zero. The fractional part is discarded, not rounded. The sign follows the sign of the mathematical quotient.'},
                }, {
                    description:'Floating-Point Division', codeExample:{code:`double x = 17.0;\ndouble y = 5.0;\ndouble quotient = x / y;\nSystem.out.println("17.0 / 5.0 = " + quotient);\n
// Division by zero (floating-point)\ndouble inf = 5.0 / 0.0;\nSystem.out.println("5.0 / 0.0 = " + inf);\n
// Zero divided by zero\ndouble nan = 0.0 / 0.0;\nSystem.out.println("0.0 / 0.0 = " + nan);`},
                    outputExample:{outputCode:`17.0 / 5.0 = 3.4\n5.0 / 0.0 = Infinity\n0.0 / 0.0 = NaN`,explanation:'Floating-point division produces exact or rounded results. Division by zero yields infinity, and zero divided by zero yields NaN (Not-a-Number).'},
                }, {
                    description:'Division by Zero Exception', codeExample:{code:`try {\n    int result = 10 / 0;\n} catch (ArithmeticException e) {\n    System.out.println("Cannot divide by zero!");\n}\n// Special overflow case\nint special = Integer.MIN_VALUE / -1;\nSystem.out.println("Integer.MIN_VALUE / -1 = " + special);`},
                    outputExample:{outputCode:`Cannot divide by zero!\nInteger.MIN_VALUE / -1 = -2147483648`,explanation:'Integer division by zero throws ArithmeticException. The special case Integer.MIN_VALUE / -1 overflows but does not throw an exception.'},
                }, 
            ]},{header:'Use Cases', definitions:[
    'Calculating averages and means.','Performing proportional distribution and sharing.','Converting between units of measurement.',
    'Calculating rates and ratios.','Implementing algorithms that require division (e.g., binary search midpoints).'
]},{header:'Common Errors', examples:[
                {description:'Error 1: Integer Division Truncation', codeExamples:[
                    {description:'Incorrect - expects 2.5 but gets 2', code:`double average = (5 + 2) / 2;  // average = 2.0`},
                    {description:'Correct', code:`double average = (5 + 2) / 2.0;  // average = 2.5`}
                ],explanation:'Both operands are integers, so integer division is performed. Using 2.0 forces floating-point division.'
                },{description:'Error 2: Division by Zero', codeExamples:[
                    {description:'Incorrect - throws ArithmeticException', code:`int result = 10 / 0;`},
                    {description:'Correct', code:`if (divisor != 0) {\n    int result = dividend / divisor;\n} else {\n    // Handle division by zero\n}`}
                ],explanation:'Integer division by zero always throws an exception.'
                },{description:'Error 3: Overflow in Integer.MIN_VALUE / -1', codeExamples:[
                    {description:'Incorrect - produces Integer.MIN_VALUE, not expected positive value', code:`int result = Integer.MIN_VALUE / -1;  // result = -2147483648`},
                    {description:'Correct', code:`try {\n    int result = Math.divideExact(Integer.MIN_VALUE, -1);\n} catch (ArithmeticException e) {\n    // Handle overflow\n}`}
                ],explanation:'This special case overflows but doesn\'t throw an exception with the / operator. Use Math.divideExact() for overflow detection.'
                }
            ]},{header:'References',references:['https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.2','https://docs.oracle.com/javase/8/docs/api/java/lang/Math.html#divideExact-int-int-']}
        ],
    }, {
        title: "Remainder Operator (%)", definitions:[
            'The binary % operator computes the remainder of dividing one numeric operand by another.',
            'The binary % operator computes the remainder after division following binary numeric promotion. For integers, the remainder satisfies (a / b) * b + (a % b) == a. The sign of the remainder equals the sign of the dividend. Integer remainder by zero throws ArithmeticException. Floating-point remainder follows IEEE 754 rules.',
            'The percent sign gives you the remainder left over after division. For example, 17 % 5 = 2 because 5 goes into 17 three times with 2 left over.'
        ],lists:[
            {header:'Purpose',definitions:[
                'To determine if a number is divisible by another (remainder of zero).','To extract the last digit or least significant part of a number.',
                'To implement cyclic or wrapping behavior (e.g., array indexing).','To perform modular arithmetic and hashing.','To distribute items evenly and find the remainder.'
            ]},{header:'Syntax',example: {
                            codeExample:{code:`operand1 % operand2`},explanation: [
                '**Required**: A left-hand operand (dividend) of numeric type.','**Required**: The % operator symbol.',
                '**Required**: A right-hand operand (divisor) of numeric type.','**Optional**: Parentheses to override precedence.'
            ]
            }},{header:'Examples', examples:[
                {
                    description:'Integer Remainder', codeExample:{code:`int a = 17;\nint b = 5;\nint remainder = a % b;\nSystem.out.println("17 % 5 = " + remainder);\n
// Sign of remainder equals sign of dividend\nSystem.out.println("-17 % 5 = " + (-17 % 5));\nSystem.out.println("17 % -5 = " + (17 % -5));\nSystem.out.println("-17 % -5 = " + (-17 % -5));\n
// Even/Odd check\nSystem.out.println("10 is even: " + (10 % 2 == 0));\nSystem.out.println("7 is odd: " + (7 % 2 != 0));`},
                    outputExample:{outputCode:`17 % 5 = 2\n-17 % 5 = -2\n17 % -5 = 2\n-17 % -5 = -2\n10 is even: true\n7 is odd: true`,
                        explanation:'The remainder is what\'s left after division. The sign of the remainder follows the sign of the dividend (left operand).'},
                }, {
                    description:'Floating-Point Remainder', codeExample:{code:`double x = 17.5;\ndouble y = 5.0;\ndouble remainder = x % y;\nSystem.out.println("17.5 % 5.0 = " + remainder);\n\n// Floating-point remainder examples\nSystem.out.println("5.0 % 2.0 = " + (5.0 % 2.0));\nSystem.out.println("5.0 % 0.0 = " + (5.0 % 0.0));  // NaN`},
                    outputExample:{outputCode:`17.5 % 5.0 = 2.5\n5.0 % 2.0 = 1.0\n5.0 % 0.0 = NaN`,explanation:'Floating-point remainder follows IEEE 754 rules. Remainder by zero yields NaN.'},
                }, {
                    description:'Common Use Cases', codeExample:{code:`// Last digit extraction\nint number = 12345;\nint lastDigit = number % 10;\nSystem.out.println("Last digit of 12345: " + lastDigit);\n
// Cyclic behavior (wrap-around)\nint index = 7;\nint arraySize = 5;\nint wrapped = index % arraySize;\nSystem.out.println("Index 7 wraps to: " + wrapped);\n
// Divisibility check\nSystem.out.println("100 divisible by 4: " + (100 % 4 == 0));`},
                    outputExample:{outputCode:`Last digit of 12345: 5\nIndex 7 wraps to: 2\n100 divisible by 4: true`,explanation:'The remainder operator is useful for extracting digits, implementing circular buffers, and checking divisibility.'},
                }, 
            ]},{header:'Use Cases', definitionsOrderly:[
  'Checking divisibility and primality testing.','Extracting digits from numbers (e.g., last digit with % 10).','Implementing circular buffers and wrap-around indexing.',
  'Generating hash codes and implementing hash tables.','Distributing items evenly (e.g., round-robin scheduling).'
]},{header:'Common Errors', examples:[
                {description:'Error 1: Remainder by Zero', codeExamples:[
                    {description:'Incorrect - throws ArithmeticException', code:`int result = 10 % 0;`},
                    {description:'Correct', code:`if (divisor != 0) {\n    int result = dividend % divisor;\n} else {\n    // Handle division by zero\n}`}
                ],explanation:'Integer remainder by zero throws ArithmeticException.'
                },{description:'Error 2: Confusing Remainder with Modulo', codeExamples:[
                    {code:`// Java's % is remainder, not mathematical modulo for negative numbers\nSystem.out.println(-1 % 5);  // -1, not 4`},
                ],explanation:'In Java, % returns the remainder, which can be negative. For true modulo (always non-negative), use Math.floorMod().'
                },
            ]},{header:'References',references:[
                'https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.17.3',
                'https://docs.oracle.com/javase/8/docs/api/java/lang/Math.html#floorMod-int-int-'
            ]}
        ],
    }, 
]
