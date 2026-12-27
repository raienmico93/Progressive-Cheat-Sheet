import { type Components } from "../../../../components/Documentation"

export const SQLNumericFunc: Components[] = [
    {
        title: "SQL Numeric Functions",
        definitions: [
            "SQL numeric functions are built-in routines that perform calculations on numeric data types and return numeric results. They allow for mathematical operations, rounding, truncation, sign detection, and random number generation directly within SQL queries.",
            "A standardized set of scalar functions defined by the SQL standard (ISO/IEC 9075) that operate on exact numeric, approximate numeric, and integer data types. They are implemented with dialect-specific variations across relational database management systems (RDBMS), including MySQL, PostgreSQL, SQL Server, Oracle, and SQLite.",
            "Think of SQL numeric functions as a calculator inside your database. Instead of pulling raw numbers out and doing math in your application, you can tell the database to do the math for you while it reads the data."
        ]
    },
    {
        title: "Absolute and Sign Functions",
        definitions: [
            "Functions that return the non-negative magnitude of a number or indicate its sign.",
            "Scalar functions that strip sign information (absolute value) or extract sign information (positive, negative, or zero).",
            "These functions help you understand whether a number is positive, negative, or zero, and let you ignore the sign when you only care about the size."
        ],
        lists: [
            {
                title: "ABS",
                definitions: [
                    "Returns the absolute (non-negative) value of a numeric expression.",
                    "Mathematically, for a given numeric input x, ABS(x) returns |x|. If x is NULL, returns NULL. Works on all numeric data types.",
                    "Imagine you have a number like -5; ABS gives you 5, which is the distance from zero without a direction."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `ABS(numeric_expression)`,
                            explanations: [
                                "numeric_expression: Any valid numeric expression (column, literal, calculation) that evaluates to a number.",
                                "Returns the same data type as the input, or a wider type if needed (e.g., integer may become bigint in some systems)."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Basic usage with literal and column",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT ABS(-15) AS abs_literal, ABS(price - 100) AS price_diff_abs\nFROM products;`,
                                explanations: [
                                    "ABS(-15) returns 15.",
                                    "ABS(price - 100) computes the absolute difference between price and 100 for each row."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `abs_literal | price_diff_abs\n-----------|---------------\n15         | 25\n15         | 5\n15         | 0`,
                            explanations: [
                                "For each product row, the price difference is made non-negative.",
                                "The literal -15 is transformed to 15."
                            ]
                        },
                        explanations: [
                            "ABS is often used in reporting to show magnitude of change without indicating direction."
                        ]
                    },
                    {
                        description: "Using ABS in WHERE clause to filter near-zero values",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT *\nFROM measurements\nWHERE ABS(value) < 0.001;`,
                                explanations: [
                                    "Finds all rows where the measured value is very close to zero (within ±0.001)."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `id | value\n---|-------\n2  | 0.0005\n5  | -0.0008`,
                            explanations: [
                                "Rows with values whose absolute value is less than 0.001 are returned."
                            ]
                        },
                        explanations: [
                            "This is a common pattern for floating-point comparisons to avoid exact equality issues."
                        ]
                    }
                ],
                commonCases: [
                    "Financial applications: computing absolute difference between forecast and actual.",
                    "Data cleaning: identifying outliers where |value| exceeds a threshold.",
                    "Geospatial calculations: distance as absolute coordinate difference."
                ]
            },
            {
                title: "SIGN",
                definitions: [
                    "Returns an indicator of the sign of a numeric expression: -1 for negative, 0 for zero, 1 for positive.",
                    "The SIGN function maps any number to one of three integer values based on its sign, returning NULL for NULL input.",
                    "It's like asking: is this number positive, negative, or exactly zero? The answer is -1, 0, or 1."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `SIGN(numeric_expression)`,
                            explanations: [
                                "numeric_expression: Any numeric value.",
                                "Returns integer: -1, 0, or 1."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Categorizing values by sign",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT amount, SIGN(amount) AS sign_indicator\nFROM transactions;`,
                                explanations: [
                                    "For each transaction amount, returns -1, 0, or 1."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `amount | sign_indicator\n-------|---------------\n-50    | -1\n0      | 0\n120    | 1`,
                            explanations: [
                                "Negative amounts get -1, zero gets 0, positive gets 1."
                            ]
                        },
                        explanations: [
                            "Useful for summarizing data by sign without multiple CASE statements."
                        ]
                    }
                ],
                commonCases: [
                    "Financial analysis: separating credits and debits.",
                    "Statistical analysis: detecting trend direction.",
                    "Data quality: flagging unexpected negative values."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Passing a non-numeric string to ABS or SIGN",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT ABS('abc');`,
                                explanations: [
                                    "In many databases, this causes a conversion error or returns 0 with a warning.",
                                    "The string cannot be implicitly cast to a numeric type."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT ABS(CAST('123' AS DECIMAL(10,2)));`,
                                explanations: [
                                    "Explicitly cast the string to a numeric type before applying the function.",
                                    "Or ensure the column is already numeric."
                                ]
                            }
                        ],
                        explanations: [
                            "Always validate data types before applying numeric functions.",
                            "Use TRY_CAST or TRY_CONVERT (SQL Server) for safe conversion."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "MySQL ABS() - https://dev.mysql.com/doc/refman/8.0/en/mathematical-functions.html#function_abs",
                    "PostgreSQL Mathematical Functions - https://www.postgresql.org/docs/current/functions-math.html",
                    "SQL Server ABS (Transact-SQL) - https://learn.microsoft.com/en-us/sql/t-sql/functions/abs-transact-sql",
                    "Oracle ABS - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/ABS.html",
                    "SQL Standard (ISO/IEC 9075) - https://www.iso.org/standard/63555.html"
                ]
            }
        ]
    },
    {
        title: "Rounding and Truncation Functions",
        definitions: [
            "Functions that adjust a numeric value to a specified precision by either rounding to the nearest value or removing extra decimal places.",
            "Mathematical operations that map a number to a nearby representable value based on a given number of decimal places or digits. Rounding may follow different rules (nearest, up, down, towards zero), while truncation simply discards unwanted digits without rounding.",
            "These functions help you clean up messy decimal numbers. Rounding gives you the closest nice number, while truncation just chops off the extra digits."
        ],
        lists: [
            {
                title: "ROUND",
                definitions: [
                    "Returns a number rounded to a specified number of decimal places or to the nearest integer if no precision is given.",
                    "Rounds a numeric expression to a specified length or precision. Uses half-up rounding by default in most SQL implementations (e.g., 2.5 rounds to 3). The precision can be positive (decimal places), zero (integer), or negative (to the left of decimal point).",
                    "If you have 3.14159 and want only two decimals, ROUND gives you 3.14. If the next digit is 5 or more, it rounds up."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `ROUND(numeric_expression, decimal_places)`,
                            explanations: [
                                "numeric_expression: The number to round.",
                                "decimal_places: Optional integer indicating the number of digits after the decimal point. Default is 0 if omitted.",
                                "If decimal_places is negative, rounding occurs to the left of the decimal point (e.g., -2 rounds to nearest hundred)."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Rounding to two decimal places",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT ROUND(123.4567, 2) AS rounded_value;`,
                                explanations: [
                                    "Rounds 123.4567 to 2 decimal places: 123.46."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `rounded_value\n--------------\n123.46`,
                            explanations: [
                                "The third decimal digit (6) is >=5, so the second decimal is incremented from 5 to 6."
                            ]
                        },
                        explanations: [
                            "Commonly used for financial reporting."
                        ]
                    },
                    {
                        description: "Rounding to nearest hundred",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT ROUND(12345, -2) AS rounded_hundred;`,
                                explanations: [
                                    "Negative precision rounds to the left of decimal point: nearest hundred."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `rounded_hundred\n----------------\n12300`,
                            explanations: [
                                "12345 is between 12300 and 12400; the digit in tens place (4) is less than 5, so round down."
                            ]
                        },
                        explanations: [
                            "Useful for summarizing large numbers."
                        ]
                    }
                ],
                commonCases: [
                    "E-commerce: rounding prices to two decimals.",
                    "Statistics: rounding percentages to whole numbers.",
                    "Inventory: rounding quantities to nearest pack size."
                ]
            },
            {
                title: "CEIL / CEILING",
                definitions: [
                    "Returns the smallest integer greater than or equal to a given numeric value.",
                    "The ceiling function maps a real number to the least integer not less than that number. For positive numbers, it rounds up; for negative numbers, it rounds toward positive infinity.",
                    "Think of a number line: CEIL always moves to the right to the next whole number. So 2.1 becomes 3, and -2.1 becomes -2."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax (CEIL or CEILING depending on DBMS)",
                            code: `CEIL(numeric_expression)  -- PostgreSQL, MySQL\nCEILING(numeric_expression) -- SQL Server, Oracle`,
                            explanations: [
                                "numeric_expression: Any numeric value.",
                                "Returns an integer (or numeric type with zero scale)."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Calculating required boxes for items",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT CEIL(items_count / 10.0) AS boxes_needed\nFROM orders;`,
                                explanations: [
                                    "Divide total items by items per box (10). CEIL ensures at least one box even for partial fill."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `boxes_needed\n-------------\n3\n1\n5`,
                            explanations: [
                                "If items_count=25, 25/10=2.5, CEIL gives 3.",
                                "If items_count=8, gives 1.",
                                "If items_count=42, gives 5."
                            ]
                        },
                        explanations: [
                            "Avoids under-allocation when dealing with discrete units."
                        ]
                    }
                ],
                commonCases: [
                    "Logistics: calculating number of containers or pallets.",
                    "Pagination: total pages from record count and page size.",
                    "Billing: rounding up to whole hours or units."
                ]
            },
            {
                title: "FLOOR",
                definitions: [
                    "Returns the largest integer less than or equal to a given numeric value.",
                    "The floor function maps a real number to the greatest integer not greater than that number. For positive numbers, it rounds down; for negative numbers, it rounds toward negative infinity.",
                    "FLOOR is the opposite of CEIL: it always moves to the left on the number line. So 2.9 becomes 2, and -2.9 becomes -3."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `FLOOR(numeric_expression)`,
                            explanations: [
                                "numeric_expression: Any numeric value.",
                                "Returns an integer (or numeric type with zero scale)."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Computing complete hours from minutes",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT FLOOR(minutes / 60) AS complete_hours\nFROM work_log;`,
                                explanations: [
                                    "Divide minutes by 60, FLOOR gives full hours."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `complete_hours\n----------------\n2\n0\n1`,
                            explanations: [
                                "150 minutes -> 2 hours, 45 minutes -> 0 hours, 90 minutes -> 1 hour."
                            ]
                        },
                        explanations: [
                            "Useful when partial hours are not counted."
                        ]
                    }
                ],
                commonCases: [
                    "Time tracking: converting minutes to whole hours.",
                    "Discount calculation: rounding down to nearest dollar.",
                    "Age computation: floor(years between now and birthdate)."
                ]
            },
            {
                title: "TRUNCATE",
                definitions: [
                    "Returns a number truncated to a specified number of decimal places, discarding extra digits without rounding.",
                    "Truncation cuts off digits beyond the specified precision. If precision is 0, it returns the integer part. Negative precision truncates the integer part (e.g., TRUNCATE(12345, -2) = 12300).",
                    "It's like taking scissors and cutting off the number at a certain point. No rounding, just chop."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax (varies by DBMS)",
                            code: `MySQL: TRUNCATE(number, decimals)\nPostgreSQL: TRUNC(number, decimals)\nSQL Server: ROUND(number, decimals, 1) -- third parameter indicates truncation\nOracle: TRUNC(number, decimals)`,
                            explanations: [
                                "number: The numeric value.",
                                "decimals: Number of decimal places to keep; can be negative."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Truncating to two decimal places",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT TRUNCATE(123.4567, 2) AS truncated_value;  -- MySQL`,
                                explanations: [
                                    "Removes digits after second decimal: 123.45."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `truncated_value\n----------------\n123.45`,
                            explanations: [
                                "The digits 6 and 7 are discarded, no rounding."
                            ]
                        },
                        explanations: [
                            "Useful when you want to report a price without rounding up."
                        ]
                    }
                ],
                commonCases: [
                    "Financial calculations where rounding is prohibited.",
                    "Data extraction: taking the integer part of a decimal.",
                    "Generating report buckets by truncating to tens, hundreds."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Confusing ROUND with TRUNCATE",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT ROUND(2.5) AS result; -- user expected 2 (truncation)`,
                                explanations: [
                                    "ROUND(2.5) returns 3, not 2, because of half-up rounding."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT TRUNCATE(2.5,0) AS result; -- returns 2`,
                                explanations: [
                                    "TRUNCATE discards the decimal part without rounding."
                                ]
                            }
                        ],
                        explanations: [
                            "Know the difference: ROUND may go up or down, TRUNCATE always cuts."
                        ]
                    },
                    {
                        description: "Using negative precision incorrectly",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT ROUND(1234, -5); -- returns 0, but user expected 1200`,
                                explanations: [
                                    "Negative precision rounds to the nearest multiple of 10^5, so 1234 rounds to 0."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT ROUND(1234, -2); -- returns 1200`,
                                explanations: [
                                    "Choose precision based on desired rounding bucket (hundreds => -2)."
                                ]
                            }
                        ],
                        explanations: [
                            "Understand the power of ten associated with negative precision."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "MySQL Mathematical Functions - https://dev.mysql.com/doc/refman/8.0/en/mathematical-functions.html",
                    "PostgreSQL Math Functions - https://www.postgresql.org/docs/current/functions-math.html",
                    "SQL Server ROUND (Transact-SQL) - https://learn.microsoft.com/en-us/sql/t-sql/functions/round-transact-sql",
                    "Oracle ROUND and TRUNC - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/ROUND.html",
                    "SQLite Core Functions - https://www.sqlite.org/lang_corefunc.html"
                ]
            }
        ]
    },
    {
        title: "Exponential and Logarithmic Functions",
        definitions: [
            "Functions that compute powers, roots, exponentials, and logarithms of numeric values.",
            "Mathematical functions including POWER (x^y), SQRT (square root), EXP (e^x), LN (natural logarithm), and LOG (logarithm with specified base). These are often used in scientific, financial, and engineering calculations.",
            "These functions help you deal with growth, decay, and scaling. For example, POWER lets you square or cube a number, SQRT finds the side length of a square with a given area, and LN helps with compound interest calculations."
        ],
        lists: [
            {
                title: "POWER",
                definitions: [
                    "Returns the value of a number raised to the power of another number.",
                    "POWER(base, exponent) computes base^exponent. Both arguments are numeric; the result type depends on inputs. If base or exponent is NULL, returns NULL.",
                    "If you want to multiply a number by itself several times, POWER does it for you. For example, 2 to the power of 3 is 8."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `POWER(base, exponent)  -- SQL standard\nPOW(base, exponent)   -- MySQL alias`,
                            explanations: [
                                "base: The base number.",
                                "exponent: The power to raise the base to.",
                                "Returns base raised to exponent."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Calculating compound interest factor",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT principal * POWER(1 + rate/100, years) AS future_value\nFROM investments;`,
                                explanations: [
                                    "Computes future value using compound interest formula: principal * (1 + r)^n."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `future_value\n-------------\n1102.50\n1210.00\n1331.00`,
                            explanations: [
                                "Assuming principal=1000, rate=5%, years=2 => 1000 * 1.1025 = 1102.50",
                                "Years=3 => 1000 * 1.157625 = 1157.625, but output shows rounded."
                            ]
                        },
                        explanations: [
                            "Common in financial projections."
                        ]
                    }
                ],
                commonCases: [
                    "Finance: compound interest, present value.",
                    "Science: exponential growth/decay.",
                    "Statistics: variance calculations involve squaring differences."
                ]
            },
            {
                title: "SQRT",
                definitions: [
                    "Returns the square root of a non-negative numeric expression.",
                    "For a non-negative number x, SQRT(x) returns the positive square root. If x is negative, an error is raised or NaN returned, depending on DBMS. If x is NULL, returns NULL.",
                    "SQRT gives you the number that, when multiplied by itself, equals the input. For example, SQRT(9) = 3 because 3*3=9."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `SQRT(numeric_expression)`,
                            explanations: [
                                "numeric_expression: Non-negative number.",
                                "Returns a floating-point result."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Calculating distance from coordinates",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT SQRT(POWER(x2-x1, 2) + POWER(y2-y1, 2)) AS distance\nFROM points;`,
                                explanations: [
                                    "Euclidean distance formula between two points."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `distance\n---------\n5\n13\n7.071`,
                            explanations: [
                                "For points (0,0) and (3,4): sqrt(9+16)=5."
                            ]
                        },
                        explanations: [
                            "Used in geographic or graphical applications."
                        ]
                    }
                ],
                commonCases: [
                    "Geometry: distance calculations.",
                    "Statistics: standard deviation.",
                    "Engineering: root mean square."
                ]
            },
            {
                title: "EXP",
                definitions: [
                    "Returns the value of the mathematical constant e raised to the power of a given numeric expression.",
                    "EXP(x) computes e^x, where e is Euler's number (approximately 2.718281828). The function is the inverse of the natural logarithm LN.",
                    "If you need to model continuous growth, EXP helps you compute the result of exponential growth over time."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `EXP(numeric_expression)`,
                            explanations: [
                                "numeric_expression: The exponent.",
                                "Returns e raised to that exponent."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Continuous compound interest",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT principal * EXP(rate * years) AS continuous_fv\nFROM investments;`,
                                explanations: [
                                    "Formula for continuous compounding: P * e^(rt)."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `continuous_fv\n--------------\n1105.17\n1221.40\n1349.86`,
                            explanations: [
                                "For P=1000, r=0.05, t=2: 1000 * e^(0.1) ≈ 1105.17."
                            ]
                        },
                        explanations: [
                            "Used in theoretical finance."
                        ]
                    }
                ],
                commonCases: [
                    "Finance: continuous compounding.",
                    "Physics: radioactive decay.",
                    "Biology: population growth models."
                ]
            },
            {
                title: "LN / LOG",
                definitions: [
                    "LN returns the natural logarithm (base e) of a positive number. LOG can return logarithm with a specified base or natural logarithm depending on DBMS.",
                    "LN(x) = log_e(x) for x > 0. LOG(x) may be natural log (PostgreSQL) or base-10 log (SQL Server) unless a base is specified. LOG(base, x) computes logarithm of x to the given base.",
                    "Logarithms answer: what power do I need to raise the base to get the number? Natural log uses base e, common log uses base 10."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax variants",
                            code: `LN(numeric_expression)              -- natural log (all DBMS)\nLOG(numeric_expression)             -- natural log (PostgreSQL), base 10 (SQL Server)\nLOG(base, numeric_expression)      -- log with specified base (MySQL, PostgreSQL)\nLOG10(numeric_expression)          -- base-10 log (MySQL, PostgreSQL, SQL Server)`,
                            explanations: [
                                "Argument must be positive.",
                                "Returns NULL if input is NULL.",
                                "If base is specified, base must be positive and not equal to 1."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Calculating years to double investment",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT LN(2) / LN(1 + annual_rate) AS years_to_double\nFROM investment_params;`,
                                explanations: [
                                    "Rule of 72 alternative: exact time to double using continuous compounding."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `years_to_double\n----------------\n14.21\n10.24\n7.27`,
                            explanations: [
                                "For rate=5%, ln(2)/ln(1.05) ≈ 14.21 years."
                            ]
                        },
                        explanations: [
                            "Useful in retirement planning."
                        ]
                    }
                ],
                commonCases: [
                    "Finance: time to reach financial goals.",
                    "Science: pH calculations (log base 10).",
                    "Data analysis: log transformations for skewed data."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Passing negative or zero to LOG or LN",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT LN(0);`,
                                explanations: [
                                    "LN(0) is undefined; many databases return an error or NULL."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT LN(NULLIF(0,0)); -- returns NULL, or use CASE to handle`,
                                explanations: [
                                    "Prevent invalid input by checking value or using NULLIF."
                                ]
                            }
                        ],
                        explanations: [
                            "Always validate that inputs to log functions are positive."
                        ]
                    },
                    {
                        description: "Confusing LOG base across DBMS",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT LOG(100); -- expecting natural log (2.302) but SQL Server returns base-10 log (2)`,
                                explanations: [
                                    "In SQL Server, LOG defaults to base 10, while in PostgreSQL it's natural log."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT LN(100) AS natural_log, LOG10(100) AS common_log; -- explicit functions`,
                                explanations: [
                                    "Use LN for natural log and LOG10 for base-10 to avoid ambiguity."
                                ]
                            }
                        ],
                        explanations: [
                            "Be aware of dialect differences; prefer explicit function names."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "MySQL Mathematical Functions - https://dev.mysql.com/doc/refman/8.0/en/mathematical-functions.html",
                    "PostgreSQL Math Functions - https://www.postgresql.org/docs/current/functions-math.html",
                    "SQL Server Mathematical Functions (Transact-SQL) - https://learn.microsoft.com/en-us/sql/t-sql/functions/mathematical-functions-transact-sql",
                    "Oracle SQL Functions - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SQL-Functions.html",
                    "ISO/IEC 9075 SQL Standard - https://www.iso.org/standard/63555.html"
                ]
            }
        ]
    },
    {
        title: "Modulo and Random Functions",
        definitions: [
            "Functions that compute the remainder of division and generate pseudo-random numbers.",
            "Modulo operations return the remainder after integer division. Random functions generate pseudo-random floating-point numbers between 0 (inclusive) and 1 (exclusive), often with seed control.",
            "Modulo helps you find what's left over after dividing things evenly. Random functions give you a way to get unpredictable numbers for sampling or testing."
        ],
        lists: [
            {
                title: "MOD",
                definitions: [
                    "Returns the remainder of one number divided by another.",
                    "MOD(dividend, divisor) computes the remainder of the integer division. Sign of result follows dividend in most systems. Equivalent to % operator in many databases.",
                    "If you have 10 cookies and 3 friends, each gets 3 cookies, and there's 1 left over. MOD(10,3) = 1."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `MOD(dividend, divisor)   -- standard\n-- or\ndividend % divisor        -- operator form in many DBMS`,
                            explanations: [
                                "dividend: The number to be divided.",
                                "divisor: The number to divide by; cannot be zero.",
                                "Returns integer remainder."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Checking even or odd numbers",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT id, CASE WHEN MOD(id, 2) = 0 THEN 'Even' ELSE 'Odd' END AS parity\nFROM table;`,
                                explanations: [
                                    "Uses MOD to determine parity."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `id | parity\n---|-------\n1  | Odd\n2  | Even\n3  | Odd`,
                            explanations: [
                                "MOD(id,2) returns 0 for even, 1 for odd."
                            ]
                        },
                        explanations: [
                            "Simple and efficient."
                        ]
                    },
                    {
                        description: "Distributing rows into N buckets",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT id, MOD(id, 4) AS bucket\nFROM records;`,
                                explanations: [
                                    "Assigns each row to one of 4 buckets based on id."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `id | bucket\n---|-------\n1  | 1\n2  | 2\n3  | 3\n4  | 0\n5  | 1`,
                            explanations: [
                                "Buckets are 0,1,2,3 repeating."
                            ]
                        },
                        explanations: [
                            "Useful for parallel processing or sampling."
                        ]
                    }
                ],
                commonCases: [
                    "Generating hash partitions.",
                    "Creating cyclic schedules (e.g., every 7 days).",
                    "Validating check digits (e.g., Luhn algorithm)."
                ]
            },
            {
                title: "RAND / RANDOM",
                definitions: [
                    "Generates a pseudo-random floating-point number between 0 (inclusive) and 1 (exclusive).",
                    "RAND() (SQL Server, MySQL) and RANDOM() (PostgreSQL) return a pseudo-random number using a deterministic algorithm. Some databases allow a seed to produce repeatable sequences.",
                    "It's like rolling a dice but in the database. The number is unpredictable but generated by a formula, so with the same seed you can get the same sequence."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `RAND()          -- SQL Server, MySQL (returns FLOAT)\nRAND(seed)      -- with seed for repeatable sequence\nRANDOM()        -- PostgreSQL (no seed parameter; use SETSEED())`,
                            explanations: [
                                "No arguments or a seed integer.",
                                "Returns a float in [0,1)."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Selecting a random sample of rows",
                        codeExamples: [
                            {
                                description: "SQL code (SQL Server)",
                                code: `SELECT TOP 10 *\nFROM large_table\nORDER BY NEWID();  -- or ORDER BY RAND() in MySQL`,
                                explanations: [
                                    "NEWID() generates a unique identifier per row, effectively randomizing order.",
                                    "In MySQL, ORDER BY RAND() is simpler but can be slow on large tables."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `(10 random rows)`,
                            explanations: [
                                "Different set of rows each time."
                            ]
                        },
                        explanations: [
                            "Common for A/B testing or data exploration."
                        ]
                    },
                    {
                        description: "Generating a random integer between 1 and 100",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT FLOOR(RAND() * 100) + 1 AS random_int;`,
                                explanations: [
                                    "RAND() gives [0,1), multiply by 100 gives [0,100), floor yields 0-99, add 1 yields 1-100."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `random_int\n-----------\n37`,
                            explanations: [
                                "Output varies each execution."
                            ]
                        },
                        explanations: [
                            "Useful for generating test scores or random IDs."
                        ]
                    }
                ],
                commonCases: [
                    "Data anonymization: replacing sensitive values with random numbers.",
                    "Monte Carlo simulations.",
                    "Random assignment in experiments."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Division by zero in MOD",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT MOD(10, 0);`,
                                explanations: [
                                    "Raises division by zero error."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT MOD(10, NULLIF(0,0)); -- returns NULL, or handle with CASE`,
                                explanations: [
                                    "Use NULLIF to turn zero into NULL, resulting in NULL instead of error."
                                ]
                            }
                        ],
                        explanations: [
                            "Always guard against zero divisor."
                        ]
                    },
                    {
                        description: "Assuming RAND returns different values for each row in same statement",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT id, RAND() AS rand_val FROM table;`,
                                explanations: [
                                    "In SQL Server, RAND() may return the same value for all rows because it is evaluated once."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT id, RAND(CHECKSUM(NEWID())) AS rand_val FROM table;`,
                                explanations: [
                                    "Provide a different seed per row using NEWID() checksum."
                                ]
                            }
                        ],
                        explanations: [
                            "Understand evaluation model; use row-specific seeds if per-row randomness is needed."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "MySQL Mathematical Functions - https://dev.mysql.com/doc/refman/8.0/en/mathematical-functions.html",
                    "PostgreSQL Mathematical Functions - https://www.postgresql.org/docs/current/functions-math.html",
                    "SQL Server Mathematical Functions (Transact-SQL) - https://learn.microsoft.com/en-us/sql/t-sql/functions/mathematical-functions-transact-sql",
                    "Oracle SQL Functions - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SQL-Functions.html",
                    "SQLite Core Functions - https://www.sqlite.org/lang_corefunc.html"
                ]
            }
        ]
    }
]