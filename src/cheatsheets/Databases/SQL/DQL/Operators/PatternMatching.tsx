import { type Components } from "../../../../../components/Documentation"

export const SQLPattern: Components[] = [
    {
        title: "SQL Pattern Matching Operators",
        definitions: [
            "SQL pattern matching operators allow you to search for strings that match a specified pattern. They are used in WHERE clauses and other conditional expressions to filter data based on string content.",
            "Pattern matching operators in SQL include LIKE, ILIKE, SIMILAR TO, and regular expression operators (REGEXP, RLIKE, POSIX ~). They operate on character strings and return boolean results. The SQL standard defines LIKE and SIMILAR TO; many databases extend with additional operators and functions.",
            "These operators help you find rows that contain certain text, like names starting with 'A' or email addresses ending with '@gmail.com'. They are like wildcard searches in file systems."
        ]
    },
    {
        title: "LIKE Operator",
        definitions: [
            "LIKE is a SQL operator used to search for a specified pattern in a column.",
            "The LIKE operator compares a character string to a pattern using wildcard characters: '%' matches any sequence of zero or more characters, and '_' matches exactly one character. It is case-insensitive in some databases (e.g., MySQL, SQL Server depending on collation) and case-sensitive in others (PostgreSQL).",
            "Think of LIKE as a simple search with two jokers: '%' means 'anything goes here', and '_' means 'exactly one character'."
        ],
        lists: [
            {
                title: "% Wildcard",
                definitions: [
                    "The '%' wildcard matches any sequence of zero or more characters.",
                    "In a LIKE pattern, '%' represents zero, one, or multiple characters of any kind. It can be used at the beginning, middle, or end of a pattern.",
                    "It's like an asterisk in many file search tools: 'A%' finds all strings starting with A."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `column_name LIKE '%pattern%'`,
                            explanations: [
                                "The pattern can include % wildcard.",
                                "If pattern starts with %, it matches any leading characters.",
                                "If pattern ends with %, it matches any trailing characters."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Find all names starting with 'A'",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT name FROM customers WHERE name LIKE 'A%';`,
                                explanations: [
                                    "Matches any name beginning with capital A.",
                                    "The % allows any characters after A."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `name\n-----\nAlice\nAndrew\nAmy`,
                            explanations: [
                                "Names that start with A are returned."
                            ]
                        },
                        explanations: [
                            "Common for autocomplete or filtering."
                        ]
                    },
                    {
                        description: "Find emails ending with '@gmail.com'",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT email FROM users WHERE email LIKE '%@gmail.com';`,
                                explanations: [
                                    "% matches any sequence before '@gmail.com'."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `email\n---------------\njohn@gmail.com\njane@gmail.com`,
                            explanations: [
                                "Returns only Gmail addresses."
                            ]
                        },
                        explanations: [
                            "Useful for domain-based filtering."
                        ]
                    }
                ],
                commonCases: [
                    "Searching for products by partial name.",
                    "Filtering log entries by message prefix.",
                    "Extracting records with specific substring."
                ]
            },
            {
                title: "_ Wildcard",
                definitions: [
                    "The '_' wildcard matches exactly one character.",
                    "In a LIKE pattern, '_' represents a single character placeholder. It can be used multiple times to match a fixed number of characters.",
                    "It's like a blank space in a word puzzle: 'c_t' matches 'cat', 'cot', 'cut', but not 'cart'."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `column_name LIKE '_at'`,
                            explanations: [
                                "Matches any 3-character string ending with 'at'.",
                                "First character is any single character."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Find 3-letter words ending in 'at'",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT word FROM dictionary WHERE word LIKE '_at';`,
                                explanations: [
                                    "Matches 'cat', 'bat', 'rat', etc., but not 'at' or 'chat'."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `word\n-----\ncat\nbat\nrat`,
                            explanations: [
                                "Only exactly three letters."
                            ]
                        },
                        explanations: [
                            "Useful for word games or validation."
                        ]
                    },
                    {
                        description: "Phone number pattern with dashes",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT phone FROM contacts WHERE phone LIKE '___-___-____';`,
                                explanations: [
                                    "Matches pattern like 123-456-7890.",
                                    "Each _ is one digit (or any character, but typically digits)."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `phone\n-------------\n123-456-7890\n555-123-4567`,
                            explanations: [
                                "Returns numbers matching the exact format."
                            ]
                        },
                        explanations: [
                            "For checking fixed-length formatted strings."
                        ]
                    }
                ],
                commonCases: [
                    "Checking fixed-length codes (e.g., product SKUs).",
                    "Validating date formats like '____-__-__'.",
                    "Matching words of a specific length."
                ]
            },
            {
                title: "ESCAPE Clause",
                definitions: [
                    "The ESCAPE clause allows you to search for literal occurrences of wildcard characters (% and _) in strings.",
                    "In LIKE patterns, the wildcard characters have special meaning. To match them literally, you can define an escape character using ESCAPE. The escape character precedes a wildcard to treat it as a normal character.",
                    "If you want to find a string that contains '%' or '_' literally, you need to tell the database to treat them as normal characters by escaping them."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `column_name LIKE '100%\\%' ESCAPE '\\'`,
                            explanations: [
                                "The backslash is the escape character.",
                                "The pattern '100%\\%' matches strings starting with '100%'.",
                                "The first % is wildcard, the second % (escaped) is literal."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Find values containing a literal underscore",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT code FROM products WHERE code LIKE '%\\_%' ESCAPE '\\';`,
                                explanations: [
                                    "Matches any code with an underscore.",
                                    "The underscore is escaped to be literal."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `code\n-----\nA_B_C\nX_YZ`,
                            explanations: [
                                "Codes with underscores are returned."
                            ]
                        },
                        explanations: [
                            "Common when data includes special characters."
                        ]
                    },
                    {
                        description: "Search for percentage sign in text",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT comment FROM reviews WHERE comment LIKE '%\\%%' ESCAPE '\\';`,
                                explanations: [
                                    "Matches any comment containing a % character.",
                                    "First and last % are wildcards, the middle \\% is literal."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `comment\n---------\nDiscount 10% off\n50% increase`,
                            explanations: [
                                "Comments with % are shown."
                            ]
                        },
                        explanations: [
                            "Useful when handling user input with special characters."
                        ]
                    }
                ],
                commonCases: [
                    "Parsing strings that contain SQL wildcard characters.",
                    "Validating input that includes underscores or percent signs.",
                    "Migrating data with special characters."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using '%' or '_' unintentionally as wildcard",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM products WHERE name LIKE '100%';`,
                                explanations: [
                                    "This matches names that start with '100', not names that are exactly '100%'.",
                                    "The % is interpreted as wildcard."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT * FROM products WHERE name LIKE '100\\%' ESCAPE '\\';`,
                                explanations: [
                                    "Use ESCAPE to treat % as literal."
                                ]
                            }
                        ],
                        explanations: [
                            "Always consider whether you need to escape wildcard characters."
                        ]
                    },
                    {
                        description: "Forgetting that LIKE is case-sensitive in PostgreSQL",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM users WHERE name LIKE 'alice%'; -- in PostgreSQL, this won't match 'Alice'`,
                                explanations: [
                                    "PostgreSQL LIKE is case-sensitive unless using ILIKE."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT * FROM users WHERE name ILIKE 'alice%';`,
                                explanations: [
                                    "Use ILIKE for case-insensitive matching in PostgreSQL."
                                ]
                            }
                        ],
                        explanations: [
                            "Know your database's default case sensitivity."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PostgreSQL LIKE - https://www.postgresql.org/docs/current/functions-matching.html#FUNCTIONS-LIKE",
                    "MySQL LIKE - https://dev.mysql.com/doc/refman/8.0/en/pattern-matching.html",
                    "SQL Server LIKE - https://learn.microsoft.com/en-us/sql/t-sql/language-elements/like-transact-sql",
                    "Oracle LIKE - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Pattern-matching-Conditions.html"
                ]
            }
        ]
    },
    {
        title: "ILIKE Operator",
        definitions: [
            "ILIKE is a case-insensitive version of LIKE, available primarily in PostgreSQL.",
            "The ILIKE operator performs the same pattern matching as LIKE but ignores case differences between the pattern and the string. It is equivalent to lower(column) LIKE lower(pattern) but more efficient.",
            "It's like LIKE, but it doesn't care whether letters are uppercase or lowercase. So 'A%' matches 'alice' as well as 'Alice'."
        ],
        lists: [
            {
                title: "ILIKE Syntax and Usage",
                definitions: [
                    "ILIKE is used exactly like LIKE but with case-insensitive matching.",
                    "Syntax: string ILIKE pattern [ESCAPE escape_char]. It returns TRUE if the pattern matches the string ignoring case. The wildcards % and _ work the same as in LIKE.",
                    "If you want to search for 'apple' and don't care if it's 'Apple', 'APPLE', or 'aPpLe', ILIKE is your friend."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `column_name ILIKE 'pattern' [ESCAPE 'char']`,
                            explanations: [
                                "Pattern uses same wildcards as LIKE.",
                                "Optional ESCAPE clause to escape wildcard characters.",
                                "Returns TRUE, FALSE, or UNKNOWN (if operand is NULL)."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Case-insensitive search for 'john'",
                        codeExamples: [
                            {
                                description: "SQL code (PostgreSQL)",
                                code: `SELECT username FROM users WHERE username ILIKE 'john%';`,
                                explanations: [
                                    "Matches 'John', 'JOHN', 'johnny', etc.",
                                    "Case differences are ignored."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `username\n---------\nJohn\njohn_doe\nJOHNNY`,
                            explanations: [
                                "All variants are returned."
                            ]
                        },
                        explanations: [
                            "Useful when user input case is unknown."
                        ]
                    },
                    {
                        description: "Case-insensitive email domain search",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT email FROM users WHERE email ILIKE '%@GMAIL.COM';`,
                                explanations: [
                                    "Matches gmail.com, GMAIL.COM, Gmail.com, etc."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `email\n---------------\njohn@gmail.com\nJANE@GMAIL.COM`,
                            explanations: [
                                "Domain case is not important."
                            ]
                        },
                        explanations: [
                            "Common for email filtering."
                        ]
                    }
                ],
                commonCases: [
                    "User authentication where username case may be inconsistent.",
                    "Search functionality that should not be case-sensitive.",
                    "Data cleaning where case standardization is needed."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using ILIKE in non-PostgreSQL database",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM users WHERE name ILIKE 'a%'; -- MySQL error`,
                                explanations: [
                                    "MySQL does not have ILIKE; it uses LIKE which is case-insensitive by default (depending on collation)."
                                ]
                            },
                            {
                                description: "Correct (MySQL)",
                                code: `SELECT * FROM users WHERE name LIKE 'a%'; -- already case-insensitive with default collation`,
                                explanations: [
                                    "In MySQL, LIKE is often case-insensitive depending on collation."
                                ]
                            }
                        ],
                        explanations: [
                            "Check database-specific operators."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PostgreSQL ILIKE - https://www.postgresql.org/docs/current/functions-matching.html#FUNCTIONS-LIKE",
                    "PostgreSQL Pattern Matching - https://www.postgresql.org/docs/current/functions-matching.html"
                ]
            }
        ]
    },
    {
        title: "SIMILAR TO Operator",
        definitions: [
            "SIMILAR TO is a SQL standard operator that matches strings using a pattern that combines LIKE-style wildcards and regular expression-like syntax.",
            "The SIMILAR TO operator compares a string to a pattern. It supports the wildcards % and _, as well as regular expression alternation (|), repetition (*, +, ?), and grouping (parentheses). The pattern must match the entire string (like regular expressions) unless wildcards are used.",
            "It's like a hybrid between LIKE and regular expressions. You can use simple wildcards or more advanced patterns with repetition and alternatives."
        ],
        lists: [
            {
                title: "SIMILAR TO Syntax and Patterns",
                definitions: [
                    "SIMILAR TO pattern uses a mix of wildcards and regex-like metacharacters.",
                    "Pattern elements: % matches any sequence, _ matches one character, | denotes alternation, * repeats zero or more, + one or more, ? zero or one, and parentheses group subpatterns. The pattern must match the entire string, so you often need % at ends.",
                    "If you want to match strings that look like 'abc' or 'def', you can write 'abc|def' with SIMILAR TO. It's more powerful than LIKE but less standard than full regex."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `column_name SIMILAR TO 'pattern'`,
                            explanations: [
                                "Pattern must match the whole string.",
                                "Can use % and _ as in LIKE.",
                                "Can use |, *, +, ?, parentheses as in regex."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Match names that start with either 'A' or 'B'",
                        codeExamples: [
                            {
                                description: "SQL code (PostgreSQL)",
                                code: `SELECT name FROM people WHERE name SIMILAR TO '(A|B)%';`,
                                explanations: [
                                    "Pattern: either A or B at start, followed by anything.",
                                    "The % acts like regex .*"
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `name\n-----\nAlice\nBob\nBrenda`,
                            explanations: [
                                "Names starting with A or B."
                            ]
                        },
                        explanations: [
                            "Alternation is useful for multiple prefixes."
                        ]
                    },
                    {
                        description: "Match phone formats like (123) 456-7890 or 123-456-7890",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT phone FROM contacts WHERE phone SIMILAR TO '(___) %-____|___-___-____';`,
                                explanations: [
                                    "First alternative: (###) ###-####, second: ###-###-####.",
                                    "Each _ is one character."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `phone\n--------------\n(123) 456-7890\n555-123-4567`,
                            explanations: [
                                "Both formats are matched."
                            ]
                        },
                        explanations: [
                            "Useful for format validation."
                        ]
                    }
                ],
                commonCases: [
                    "Validating input formats with multiple allowed patterns.",
                    "Pattern matching when a simple LIKE is insufficient but regex is overkill.",
                    "Writing standard SQL that is portable (if databases support it)."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Forgetting that SIMILAR TO requires full string match",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM t WHERE col SIMILAR TO 'abc'; -- only matches exactly 'abc', not 'abc123'`,
                                explanations: [
                                    "Without leading/trailing %, the pattern must match entire string."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT * FROM t WHERE col SIMILAR TO '%abc%';`,
                                explanations: [
                                    "Use % to allow surrounding characters."
                                ]
                            }
                        ],
                        explanations: [
                            "Unlike LIKE, SIMILAR TO anchors the pattern by default."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PostgreSQL SIMILAR TO - https://www.postgresql.org/docs/current/functions-matching.html#FUNCTIONS-SIMILARTO-REGEXP",
                    "SQL Server LIKE and SIMILAR TO - https://learn.microsoft.com/en-us/sql/t-sql/language-elements/like-transact-sql"
                ]
            }
        ]
    },
    {
        title: "Regular Expression Operators",
        definitions: [
            "Regular expression operators allow pattern matching using full regular expressions. They provide powerful and flexible string matching beyond simple wildcards.",
            "Databases offer various regex operators: PostgreSQL has ~ (case-sensitive), ~* (case-insensitive), !~ and !~* for negation. MySQL uses REGEXP or RLIKE (case-insensitive by default). Oracle has REGEXP_LIKE function. SQL Server has limited support via LIKE or CLR integration, but no native regex operator.",
            "Regular expressions are like a mini language for describing patterns. They can match digits, letters, repetitions, alternatives, and much more, making them ideal for complex validation and extraction."
        ],
        lists: [
            {
                title: "POSIX Regular Expressions in PostgreSQL",
                definitions: [
                    "PostgreSQL uses POSIX regular expression operators: ~ (matches), ~* (case-insensitive), !~ (does not match), !~* (case-insensitive does not match).",
                    "The operator ~ compares a string to a POSIX regular expression. It returns TRUE if the regex matches anywhere in the string (unlike SIMILAR TO which requires full match). It supports a rich regex syntax including character classes, quantifiers, anchors, and groups.",
                    "In PostgreSQL, you can write something like 'col ~ '^[A-Z][a-z]+$' to match capitalized words. The tilde is the regex match operator."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `column_name ~ 'regex_pattern'\ncolumn_name ~* 'regex_pattern'   -- case-insensitive\ncolumn_name !~ 'regex_pattern'   -- negation\ncolumn_name !~* 'regex_pattern'  -- case-insensitive negation`,
                            explanations: [
                                "The regex pattern follows POSIX ERE syntax.",
                                "The pattern is not anchored; to match whole string use ^ and $."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Find emails with valid format",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT email FROM users WHERE email ~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$';`,
                                explanations: [
                                    "Regex validates email structure.",
                                    "Character classes, quantifiers, and anchors are used."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `email\n----------------\njon@example.com\nsara@mail.co`,
                            explanations: [
                                "Returns emails that look valid."
                            ]
                        },
                        explanations: [
                            "Data validation is a prime use case."
                        ]
                    },
                    {
                        description: "Case-insensitive search for 'error' in log messages",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT message FROM logs WHERE message ~* 'error';`,
                                explanations: [
                                    "Matches 'Error', 'ERROR', 'error', etc."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `message\n----------------\nERROR: disk full\nError: timeout`,
                            explanations: [
                                "Both uppercase and lowercase matches."
                            ]
                        },
                        explanations: [
                            "Log analysis often requires case-insensitive search."
                        ]
                    }
                ],
                commonCases: [
                    "Validating email, phone, and postal codes.",
                    "Searching for specific patterns in text fields.",
                    "Extracting substrings using regex functions."
                ]
            },
            {
                title: "MySQL REGEXP/RLIKE",
                definitions: [
                    "MySQL provides the REGEXP (or RLIKE) operator for regular expression matching. It uses a POSIX extended regular expression syntax (with some differences from PostgreSQL).",
                    "In MySQL, column REGEXP pattern returns 1 if the pattern matches anywhere in the column value, 0 otherwise. It is case-insensitive by default, but can be made case-sensitive using binary collation or BINARY keyword. REGEXP_LIKE() function is also available in MySQL 8.0+.",
                    "If you're using MySQL, you can write WHERE name REGEXP '^a' to find names starting with 'a' (case-insensitive)."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `column_name REGEXP 'pattern'\ncolumn_name RLIKE 'pattern'   -- synonym\n-- Or function form:\nREGEXP_LIKE(column_name, 'pattern', 'i')  -- MySQL 8.0+`,
                            explanations: [
                                "Returns 1 if match, 0 if not.",
                                "Pattern is not anchored; use ^ and $ as needed."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Find product codes starting with 'A' or 'B'",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT code FROM products WHERE code REGEXP '^(A|B)';`,
                                explanations: [
                                    "Matches codes beginning with A or B."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `code\n-----\nA123\nB456`,
                            explanations: [
                                "Only A and B prefixed codes."
                            ]
                        },
                        explanations: [
                            "Alternation at start."
                        ]
                    },
                    {
                        description: "Case-insensitive search for 'apple'",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT name FROM fruits WHERE name REGEXP 'apple';`,
                                explanations: [
                                    "Matches 'apple', 'Apple', 'APPLE', etc., by default."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `name\n------\nApple\nGreen apple\nAPPLE`,
                            explanations: [
                                "Case-insensitive matching."
                            ]
                        },
                        explanations: [
                            "Default case-insensitivity is convenient."
                        ]
                    }
                ],
                commonCases: [
                    "Validating input formats.",
                    "Searching for patterns in text.",
                    "Filtering with flexible criteria."
                ]
            },
            {
                title: "Oracle REGEXP_LIKE",
                definitions: [
                    "Oracle uses the REGEXP_LIKE function to perform regular expression matching in WHERE clauses.",
                    "REGEXP_LIKE(source_string, pattern [, match_parameter]) returns TRUE if the pattern matches the source string. Match parameters can control case sensitivity ('i'), multiline ('m'), etc. The pattern follows POSIX ERE with some extensions.",
                    "In Oracle, instead of an operator, you call a function. For example, WHERE REGEXP_LIKE(name, '^A', 'i') to find names starting with A (case-insensitive)."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `REGEXP_LIKE(column_name, 'pattern', 'match_parameters')`,
                            explanations: [
                                "Returns TRUE, FALSE, or NULL.",
                                "match_parameters is optional; 'i' = case-insensitive, 'c' = case-sensitive, 'n' = dot matches newline, 'm' = multiline, 'x' = ignore whitespace."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Case-insensitive search for 'manager' in job titles",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT employee_name, job_title FROM employees WHERE REGEXP_LIKE(job_title, 'manager', 'i');`,
                                explanations: [
                                    "'i' makes it case-insensitive.",
                                    "Matches 'Manager', 'MANAGER', etc."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `employee_name | job_title\n--------------|-----------\nJohn          | Sales Manager\nMary          | Project MANAGER`,
                            explanations: [
                                "Case variations found."
                            ]
                        },
                        explanations: [
                            "Common for text search."
                        ]
                    }
                ],
                commonCases: [
                    "Searching for patterns in logs or text fields.",
                    "Validating data formats.",
                    "Filtering based on regex criteria."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Assuming regex operators are portable across databases",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `-- Writing PostgreSQL regex in MySQL\nSELECT * FROM t WHERE col ~ 'pattern';`,
                                explanations: [
                                    "MySQL does not support ~; it uses REGEXP."
                                ]
                            },
                            {
                                description: "Correct (MySQL)",
                                code: `SELECT * FROM t WHERE col REGEXP 'pattern';`,
                                explanations: [
                                    "Use MySQL syntax."
                                ]
                            }
                        ],
                        explanations: [
                            "Know your database's regex syntax."
                        ]
                    },
                    {
                        description: "Forgetting to escape backslashes in regex patterns within SQL strings",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM t WHERE col ~ '\d+'; -- PostgreSQL: \d is not a digit class in POSIX`,
                                explanations: [
                                    "POSIX uses [[:digit:]] instead of \d.",
                                    "Backslash may need escaping depending on database."
                                ]
                            },
                            {
                                description: "Correct (PostgreSQL)",
                                code: `SELECT * FROM t WHERE col ~ '[[:digit:]]+';`,
                                explanations: [
                                    "Use POSIX character class."
                                ]
                            }
                        ],
                        explanations: [
                            "Understand the regex flavor and string literal escaping."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PostgreSQL Regular Expressions - https://www.postgresql.org/docs/current/functions-matching.html#FUNCTIONS-POSIX-REGEXP",
                    "MySQL Regular Expressions - https://dev.mysql.com/doc/refman/8.0/en/regexp.html",
                    "Oracle REGEXP_LIKE - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/REGEXP_LIKE.html",
                    "SQL Server Pattern Matching - https://learn.microsoft.com/en-us/sql/t-sql/language-elements/like-transact-sql"
                ]
            }
        ]
    }
]