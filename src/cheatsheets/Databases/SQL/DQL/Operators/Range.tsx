import { type Components } from "../../../../../components/Documentation"

export const SQLRange: Components[] = [
    {
        title: "SQL Range Operators",
        definitions: [
            "SQL range operators are used to test whether a value falls within a specified range of values, typically using the BETWEEN operator, and to test for overlapping intervals using the OVERLAPS operator (where supported).",
            "According to the SQL standard (ISO/IEC 9075), range predicates include BETWEEN (with optional SYMMETRIC/ASYMMETRIC) and OVERLAPS. BETWEEN tests if an expression is within an inclusive range defined by two boundary expressions. OVERLAPS tests if two date/time intervals overlap. Implementation varies; most DBMS provide BETWEEN but not OVERLAPS.",
            "Think of range operators as a way to ask 'Is this number between 10 and 20?' or 'Do these two date ranges overlap?'. The most common one is BETWEEN, which checks if something is inside a lower and upper limit."
        ]
    },
    {
        title: "BETWEEN Operator",
        definitions: [
            "BETWEEN is a SQL operator that checks if a value lies within an inclusive range specified by a lower and upper bound.",
            "The BETWEEN predicate, defined by ISO/IEC 9075, has the syntax: expression [NOT] BETWEEN low_expression AND high_expression. It is equivalent to expression >= low_expression AND expression <= high_expression (for ASYMMETRIC, the default). The SYMMETRIC variant (not widely supported) treats the boundaries as unordered. NULL handling follows three-valued logic: if any operand is NULL, the result is UNKNOWN.",
            "BETWEEN is a convenient shorthand: instead of writing 'value >= 10 AND value <= 20', you write 'value BETWEEN 10 AND 20'. It includes both endpoints."
        ],
        lists: [
            {
                title: "Numeric BETWEEN",
                definitions: [
                    "Tests if a numeric value is within an inclusive numeric range.",
                    "For numeric types, BETWEEN compares using the natural ordering of numbers. The expression must be of a numeric type (INTEGER, DECIMAL, FLOAT, etc.). The comparison is inclusive, meaning both low and high bounds are included.",
                    "If you want to know if a price is between $10 and $20, you can use price BETWEEN 10 AND 20."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `SELECT columns FROM table WHERE numeric_column BETWEEN low_value AND high_value;`,
                            explanations: [
                                "low_value and high_value are numeric literals or expressions.",
                                "Both boundaries are inclusive.",
                                "Equivalent to: numeric_column >= low_value AND numeric_column <= high_value."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Select products with price between 10 and 20",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT product_name, price\nFROM products\nWHERE price BETWEEN 10 AND 20;`,
                                explanations: [
                                    "Returns products whose price is at least 10 and at most 20.",
                                    "Both 10 and 20 are included."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `product_name | price\n-------------|-------\nPen          | 10.00\nNotebook     | 15.50\nEraser       | 20.00`,
                            explanations: [
                                "Products with price 10 and 20 are included."
                            ]
                        },
                        explanations: [
                            "Common for price range filters."
                        ]
                    },
                    {
                        description: "BETWEEN with expressions",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT order_id, total_amount\nFROM orders\nWHERE total_amount BETWEEN 100 * 1.1 AND 100 * 1.5;`,
                                explanations: [
                                    "Uses arithmetic expressions as boundaries.",
                                    "Finds orders between 110 and 150."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `order_id | total_amount\n---------|--------------\n5        | 120.00\n7        | 145.00`,
                            explanations: [
                                "Orders within calculated range."
                            ]
                        },
                        explanations: [
                            "Boundaries can be any numeric expressions."
                        ]
                    }
                ],
                commonCases: [
                    "Filtering by age group (e.g., age BETWEEN 18 AND 25).",
                    "Selecting products by price band.",
                    "Finding measurements within tolerance limits."
                ]
            },
            {
                title: "Date/Time BETWEEN",
                definitions: [
                    "Tests if a date or timestamp value falls within an inclusive date/time range.",
                    "For date/time types, BETWEEN compares chronologically. The lower and upper bounds must be of compatible date/time types. The range includes the start and end dates/times.",
                    "If you want to find orders placed in January 2023, you can use order_date BETWEEN '2023-01-01' AND '2023-01-31'."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `SELECT columns FROM table WHERE date_column BETWEEN 'start_date' AND 'end_date';`,
                            explanations: [
                                "Date literals should be in the appropriate format (e.g., 'YYYY-MM-DD').",
                                "For timestamps, include time if needed.",
                                "Both endpoints are inclusive."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Orders in Q1 2023",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT order_id, order_date\nFROM orders\nWHERE order_date BETWEEN '2023-01-01' AND '2023-03-31';`,
                                explanations: [
                                    "Includes all orders from January 1 through March 31.",
                                    "Assumes order_date is DATE type; if TIMESTAMP, orders on March 31 after midnight may be excluded because '2023-03-31' is interpreted as midnight."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `order_id | order_date\n---------|------------\n1        | 2023-01-15\n2        | 2023-03-31\n3        | 2023-02-10`,
                            explanations: [
                                "Rows with dates in range."
                            ]
                        },
                        explanations: [
                            "Common for financial reporting."
                        ]
                    },
                    {
                        description: "Timestamp range with explicit time",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT event_id, event_time\nFROM events\nWHERE event_time BETWEEN '2023-01-01 00:00:00' AND '2023-01-01 23:59:59';`,
                                explanations: [
                                    "To capture all events on a single day, specify the full day range.",
                                    "The end time is inclusive."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `event_id | event_time\n---------|-------------------\n100      | 2023-01-01 08:30:00\n101      | 2023-01-01 23:59:59`,
                            explanations: [
                                "Events throughout the day are included."
                            ]
                        },
                        explanations: [
                            "Necessary for timestamp columns."
                        ]
                    }
                ],
                commonCases: [
                    "Sales report for a specific month or quarter.",
                    "Analyzing user activity within a date window.",
                    "Finding records between two events."
                ]
            },
            {
                title: "String BETWEEN",
                definitions: [
                    "Tests if a string value falls within an inclusive lexicographic (alphabetical) range.",
                    "For character strings, BETWEEN compares using the collation's sort order. It is equivalent to string >= low_string AND string <= high_string. The comparison is case-sensitive depending on collation.",
                    "If you have names and want to find those between 'A' and 'M', you can write name BETWEEN 'A' AND 'M'. The order follows the alphabet (or database's rules)."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `SELECT columns FROM table WHERE string_column BETWEEN 'lower_bound' AND 'upper_bound';`,
                            explanations: [
                                "The strings are compared character by character using collation order.",
                                "Both bounds are inclusive."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Find last names between 'A' and 'M'",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT customer_id, last_name\nFROM customers\nWHERE last_name BETWEEN 'A' AND 'M';`,
                                explanations: [
                                    "Returns last names starting with letters from A through L (since 'M' is the upper bound but 'M' itself may be included if exact).",
                                    "The actual set may vary based on collation."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `customer_id | last_name\n------------|-----------\n1           | Anderson\n2           | Brown\n3           | Lee`,
                            explanations: [
                                "Names alphabetically before or equal to 'M'."
                            ]
                        },
                        explanations: [
                            "Used for alphabetical segmentation."
                        ]
                    }
                ],
                commonCases: [
                    "Listing customers by surname range.",
                    "Filtering product codes that fall between two prefixes.",
                    "Grouping strings into alphabetical buckets."
                ]
            },
            {
                title: "NOT BETWEEN",
                definitions: [
                    "NOT BETWEEN is the negation of BETWEEN; it returns TRUE if the value is outside the inclusive range.",
                    "Syntax: expression NOT BETWEEN low AND high. It is equivalent to expression < low OR expression > high. NULL handling: if any operand is NULL, result is UNKNOWN.",
                    "If you want to find values that are not in a range, use NOT BETWEEN. For example, salaries outside 30000 to 50000."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `SELECT columns FROM table WHERE column NOT BETWEEN low_value AND high_value;`,
                            explanations: [
                                "Returns rows where column is less than low_value or greater than high_value.",
                                "Both bounds are exclusive in the negation (i.e., values equal to bounds are excluded)."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Find employees with salary outside 30000-50000",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT name, salary\nFROM employees\nWHERE salary NOT BETWEEN 30000 AND 50000;`,
                                explanations: [
                                    "Returns employees earning less than 30000 or more than 50000."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `name  | salary\n------|--------\nAlice | 25000\nBob   | 55000`,
                            explanations: [
                                "Salaries outside the range."
                            ]
                        },
                        explanations: [
                            "Useful for identifying outliers."
                        ]
                    }
                ],
                commonCases: [
                    "Filtering out a specific range.",
                    "Finding values that violate business rules."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Assuming BETWEEN works with unordered bounds",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM t WHERE col BETWEEN 20 AND 10; -- returns no rows`,
                                explanations: [
                                    "BETWEEN requires low <= high; if reversed, no rows are returned (unless SYMMETRIC is supported and used)."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT * FROM t WHERE col BETWEEN 10 AND 20; -- correct order\n-- or use SYMMETRIC if available: col BETWEEN SYMMETRIC 20 AND 10;`,
                                explanations: [
                                    "Always ensure low <= high, or use SYMMETRIC where supported (PostgreSQL, SQL Server 2022+)."
                                ]
                            }
                        ],
                        explanations: [
                            "Check the order of bounds."
                        ]
                    },
                    {
                        description: "BETWEEN with NULL values",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM t WHERE col BETWEEN 10 AND 20; -- rows with col=NULL are excluded, but user expected them?`,
                                explanations: [
                                    "If col is NULL, the condition evaluates to UNKNOWN, so the row is not returned. This may surprise users who think NULL is within range."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT * FROM t WHERE col BETWEEN 10 AND 20 OR col IS NULL; -- explicitly include NULLs`,
                                explanations: [
                                    "Add OR col IS NULL to include rows with NULL."
                                ]
                            }
                        ],
                        explanations: [
                            "Remember three-valued logic; NULLs are not automatically included in ranges."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PostgreSQL BETWEEN - https://www.postgresql.org/docs/current/functions-comparison.html#FUNCTIONS-COMPARISON",
                    "MySQL BETWEEN - https://dev.mysql.com/doc/refman/8.0/en/comparison-operators.html#operator_between",
                    "SQL Server BETWEEN - https://learn.microsoft.com/en-us/sql/t-sql/language-elements/between-transact-sql",
                    "Oracle BETWEEN - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/BETWEEN-Condition.html"
                ]
            }
        ]
    },
    {
        title: "OVERLAPS Operator",
        definitions: [
            "OVERLAPS is a SQL operator that tests if two date/time intervals overlap.",
            "Defined by SQL standard, syntax: (start1, end1) OVERLAPS (start2, end2) or interval1 OVERLAPS interval2. It returns TRUE if the intervals intersect. If any date is NULL, result is UNKNOWN. Support is limited: PostgreSQL supports it; SQL Server, MySQL, Oracle do not.",
            "If you have two date ranges, like a project schedule and a vacation period, OVERLAPS tells you if they have any common days."
        ],
        lists: [
            {
                title: "Basic OVERLAPS Usage",
                definitions: [
                    "Tests whether two date/time intervals have any common points.",
                    "The intervals can be specified as two date expressions (start and end) each, or as a single interval type (if DBMS supports interval). The operator returns TRUE if the intervals overlap; FALSE otherwise.",
                    "It's like checking if two events scheduled on the same calendar overlap."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax (PostgreSQL)",
                            code: `(start1, end1) OVERLAPS (start2, end2)`,
                            explanations: [
                                "start1, end1: First interval's start and end dates.",
                                "start2, end2: Second interval's start and end dates.",
                                "The intervals are inclusive? Actually OVERLAPS treats endpoints as inclusive.",
                                "Returns TRUE if intervals overlap."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Check if project schedule overlaps with holiday",
                        codeExamples: [
                            {
                                description: "SQL code (PostgreSQL)",
                                code: `SELECT project_name,\n       (start_date, end_date) OVERLAPS (DATE '2023-12-20', DATE '2024-01-05') AS overlaps_holiday\nFROM projects;`,
                                explanations: [
                                    "For each project, checks if its date range overlaps the specified holiday period.",
                                    "Returns TRUE or FALSE."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `project_name | overlaps_holiday\n-------------|------------------\nProject A    | true\nProject B    | false`,
                            explanations: [
                                "Project A's dates intersect the holiday range."
                            ]
                        },
                        explanations: [
                            "Scheduling conflict detection."
                        ]
                    }
                ],
                commonCases: [
                    "Scheduling resources to avoid double-booking.",
                    "Checking if a promotion period overlaps with another.",
                    "Finding overlapping events in a calendar application."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Trying to use OVERLAPS in unsupported DBMS",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `-- In SQL Server\nSELECT * FROM t WHERE (start1, end1) OVERLAPS (start2, end2);`,
                                explanations: [
                                    "SQL Server does not support OVERLAPS; syntax error."
                                ]
                            },
                            {
                                description: "Correct (SQL Server workaround)",
                                code: `SELECT * FROM t WHERE start1 <= end2 AND end1 >= start2;`,
                                explanations: [
                                    "Use explicit comparison logic to test overlap."
                                ]
                            }
                        ],
                        explanations: [
                            "Check your DBMS documentation; often need manual conditions."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PostgreSQL OVERLAPS - https://www.postgresql.org/docs/current/functions-datetime.html#FUNCTIONS-DATETIME-TABLE",
                    "ISO/IEC 9075 SQL Standard - https://www.iso.org/standard/63555.html"
                ]
            }
        ]
    },
    {
        title: "Range Conditions with Comparison Operators",
        definitions: [
            "An alternative to BETWEEN is to use explicit comparison operators (>=, <=, >, <) combined with AND to define a range.",
            "This approach is more flexible because you can easily create inclusive or exclusive boundaries. It is often preferred for timestamp ranges to avoid the end-of-day issue, or when you need non-inclusive bounds.",
            "Instead of BETWEEN, you write two conditions: value >= low AND value < high. This gives you control over whether endpoints are included."
        ],
        lists: [
            {
                title: "Inclusive and Exclusive Ranges",
                definitions: [
                    "Using >= and <= for inclusive, or > and < for exclusive, or a combination for half-open intervals.",
                    "A range condition like col >= 10 AND col < 20 defines a half-open interval [10, 20) which includes 10 but excludes 20. This is common in programming and avoids issues with floating-point or timestamp boundaries.",
                    "You can decide exactly which endpoints to include by choosing the right comparison operator."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax for half-open range",
                            code: `SELECT columns FROM table WHERE column >= low_value AND column < high_value;`,
                            explanations: [
                                "This includes low_value but excludes high_value.",
                                "Common for date ranges: WHERE date >= '2023-01-01' AND date < '2023-02-01' to capture all of January."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Get all events on January 1, 2023 using half-open interval",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT event_id, event_time\nFROM events\nWHERE event_time >= '2023-01-01' AND event_time < '2023-01-02';`,
                                explanations: [
                                    "Includes all timestamps from midnight Jan 1 up to but not including midnight Jan 2.",
                                    "Avoids missing events after 23:59:59 on Jan 1."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `event_id | event_time\n---------|-------------------\n100      | 2023-01-01 08:30:00\n101      | 2023-01-01 23:59:59`,
                            explanations: [
                                "Both times are included because they are < Jan 2."
                            ]
                        },
                        explanations: [
                            "Best practice for date range filters."
                        ]
                    },
                    {
                        description: "Non-inclusive numeric range",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT product_id, price\nFROM products\nWHERE price > 10 AND price < 20;`,
                                explanations: [
                                    "Includes products with price strictly greater than 10 and strictly less than 20 (excludes 10 and 20)."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `product_id | price\n-----------|-------\n2          | 12.50\n3          | 15.00`,
                            explanations: [
                                "Products with price exactly 10 or 20 are excluded."
                            ]
                        },
                        explanations: [
                            "Useful for strict ranges."
                        ]
                    }
                ],
                commonCases: [
                    "Date range queries for daily, monthly, or yearly reports.",
                    "Filtering measurements within strict tolerance limits.",
                    "Creating pagination with OFFSET and LIMIT."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using BETWEEN for timestamp range without considering time component",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM events WHERE event_time BETWEEN '2023-01-01' AND '2023-01-01'; -- only returns midnight of Jan 1 if timestamp`,
                                explanations: [
                                    "If event_time is a timestamp, the upper bound '2023-01-01' is midnight, so only events exactly at midnight are returned."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT * FROM events WHERE event_time >= '2023-01-01' AND event_time < '2023-01-02';`,
                                explanations: [
                                    "Use half-open interval to capture the whole day."
                                ]
                            }
                        ],
                        explanations: [
                            "For timestamp columns, use explicit range with < next day."
                        ]
                    },
                    {
                        description: "Using exclusive bounds when inclusive was intended",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM products WHERE price > 10 AND price < 20; -- excludes prices exactly 10 or 20 if they exist`,
                                explanations: [
                                    "If business rule says 'between 10 and 20 inclusive', using > and < is wrong."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT * FROM products WHERE price >= 10 AND price <= 20; -- or price BETWEEN 10 AND 20`,
                                explanations: [
                                    "Use >= and <= for inclusive."
                                ]
                            }
                        ],
                        explanations: [
                            "Choose operators based on desired inclusivity."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Use the index, Luke! (Range queries) - https://use-the-index-luke.com/sql/where-clause/obfuscation/range",
                    "PostgreSQL Indexing - https://www.postgresql.org/docs/current/indexes-types.html"
                ]
            }
        ]
    }
]