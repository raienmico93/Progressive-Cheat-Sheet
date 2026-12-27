import { type Components } from "../../../../../components/Documentation"

export const SQLRegEx: Components[] = [
    {
        title: "SQL Regular Expression Operators",
        definitions: [
            "SQL Regular Expression Operators are specialized operators (or functions) that allow pattern matching using regular expressions within SQL queries. They provide a powerful and flexible way to search, validate, and extract string data based on complex patterns beyond simple wildcards.",
            "Regular expression operators implement regular expression matching as defined by the SQL standard (limited) or through DBMS-specific extensions. PostgreSQL uses POSIX operators (~, ~*, !~, !~*); MySQL uses REGEXP/RLIKE operators or REGEXP_LIKE function; Oracle provides REGEXP_LIKE function. These operators return boolean results (TRUE/FALSE/UNKNOWN) and are typically used in WHERE clauses. They support a rich regex syntax including character classes, quantifiers, alternation, and anchors.",
            "Think of regular expressions as a mini-language for describing text patterns. SQL regex operators let you use this mini-language inside your database queries to find rows that match very specific rules, like 'all email addresses ending with @gmail.com' or 'all phone numbers in the format (123) 456-7890'."
        ]
    },
    {
        title: "PostgreSQL Regular Expression Operators",
        definitions: [
            "PostgreSQL uses POSIX regular expression operators: ~ (match), ~* (case-insensitive match), !~ (no match), and !~* (case-insensitive no match). These operators compare a string to a regex pattern and return a boolean result.",
            "The operators follow POSIX ERE syntax. They are not anchored by default, so they match if the pattern appears anywhere in the string unless ^ and $ are used. PostgreSQL also provides regex functions like regexp_matches, regexp_replace, and regexp_split_to_table for advanced extraction and manipulation.",
            "In PostgreSQL, you can use the tilde (~) like a magic wand: 'name ~ ''^A''' finds all names starting with A. The asterisk version (~*) makes it ignore case."
        ],
        lists: [
            {
                title: "The ~ Operator (Case-Sensitive Match)",
                definitions: [
                    "The ~ operator returns TRUE if the string matches the regular expression pattern anywhere, considering case.",
                    "Syntax: string ~ pattern. The pattern is a POSIX extended regular expression. The match is not anchored; to match the entire string, use ^ and $ around the pattern.",
                    "It's like asking: does this text contain a match for my pattern? The tilde is the 'matches' operator."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `string_expression ~ 'regex_pattern'`,
                            explanations: [
                                "string_expression: Any character string, column, or expression.",
                                "regex_pattern: A POSIX regular expression.",
                                "Returns TRUE, FALSE, or NULL (if string or pattern is NULL)."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Find names starting with 'A'",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT name FROM users WHERE name ~ '^A';`,
                                explanations: [
                                    "The ^ anchor matches the beginning of the string.",
                                    "Only names beginning with capital A are returned."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `name\n-----\nAlice\nAndrew`,
                            explanations: [
                                "Case-sensitive: 'alice' would not match."
                            ]
                        },
                        explanations: [
                            "Useful for precise prefix matching."
                        ]
                    },
                    {
                        description: "Validate email format (simplified)",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT email FROM users WHERE email ~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$';`,
                                explanations: [
                                    "Regex checks for local part, @, domain, and TLD.",
                                    "Character classes define allowed characters."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `email\n----------------\njohn@example.com\nsara@mail.co`,
                            explanations: [
                                "Emails that match the pattern are returned."
                            ]
                        },
                        explanations: [
                            "Data validation is a common use case."
                        ]
                    }
                ],
                commonCases: [
                    "Searching for case-sensitive patterns in logs.",
                    "Enforcing naming conventions.",
                    "Validating codes with mixed case."
                ]
            },
            {
                title: "The ~* Operator (Case-Insensitive Match)",
                definitions: [
                    "The ~* operator works like ~ but ignores case differences between the string and the pattern.",
                    "Syntax: string ~* pattern. It is equivalent to lower(string) ~ lower(pattern) but more efficient. The pattern uses the same POSIX ERE syntax.",
                    "If you want to match 'apple' regardless of whether it's 'Apple', 'APPLE', or 'aPpLe', use ~*."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `string_expression ~* 'regex_pattern'`,
                            explanations: [
                                "Same as ~ but case-insensitive.",
                                "Returns TRUE if pattern matches ignoring case."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Find 'error' in log messages regardless of case",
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
                            "Useful for log analysis."
                        ]
                    }
                ],
                commonCases: [
                    "Searching user-entered text.",
                    "Finding patterns in text fields where case is unpredictable."
                ]
            },
            {
                title: "Negation Operators !~ and !~*",
                definitions: [
                    "The !~ operator returns TRUE if the string does NOT match the regular expression (case-sensitive). The !~* operator is the case-insensitive negation.",
                    "Syntax: string !~ pattern and string !~* pattern. They are equivalent to NOT (string ~ pattern) but can be used directly.",
                    "These are the 'does not match' operators. Use them to exclude rows that match a pattern."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `string_expression !~ 'regex_pattern'\nstring_expression !~* 'regex_pattern'`,
                            explanations: [
                                "Returns TRUE if pattern does NOT match.",
                                "Case sensitivity corresponds to the operator variant."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Find users whose email does not end with @example.com",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT email FROM users WHERE email !~ '@example\\.com$';`,
                                explanations: [
                                    "The pattern matches @example.com at the end.",
                                    "!~ selects rows that do NOT match."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `email\n----------------\njohn@gmail.com\nsara@yahoo.com`,
                            explanations: [
                                "Only non-example.com emails are shown."
                            ]
                        },
                        explanations: [
                            "Useful for excluding domains."
                        ]
                    }
                ],
                commonCases: [
                    "Excluding rows with certain codes.",
                    "Data cleaning: removing rows that match invalid patterns."
                ]
            },
            {
                title: "POSIX Regex Syntax in PostgreSQL",
                definitions: [
                    "PostgreSQL uses POSIX extended regular expressions (ERE) with some additional features like character class shorthands (e.g., [[:digit:]]).",
                    "Pattern syntax includes: . (any char), ^ (start), $ (end), * (0+), + (1+), ? (0/1), {n,m} (repetition range), | (alternation), parentheses for grouping, character classes [abc] or POSIX classes [[:alpha:]], and escapes for special characters.",
                    "It's the full toolbox of regex symbols. For example, [0-9]{3} matches exactly three digits."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Common regex elements",
                            code: `\\d  -- not supported in POSIX; use [[:digit:]] instead\n[0-9] -- digit\n[a-zA-Z] -- letter\n^abc -- starts with abc\nabc$ -- ends with abc\na{2,4} -- between 2 and 4 'a's\n(a|b) -- either a or b`,
                            explanations: [
                                "Use POSIX character classes for readability and portability.",
                                "Anchors are critical for full-string matching."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Match dates in YYYY-MM-DD format",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT date_text FROM events WHERE date_text ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$';`,
                                explanations: [
                                    "Matches exactly four digits, dash, two digits, dash, two digits."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `date_text\n-----------\n2023-12-31\n2024-01-01`,
                            explanations: [
                                "Only properly formatted dates are returned."
                            ]
                        },
                        explanations: [
                            "Strong validation."
                        ]
                    }
                ],
                commonCases: [
                    "Validating structured strings like codes, dates, phone numbers.",
                    "Extracting substrings with regexp_matches."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using PCRE-style shorthand like \\d instead of POSIX classes",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM t WHERE col ~ '\\d+';`,
                                explanations: [
                                    "PostgreSQL POSIX does not recognize \\d; it treats \\d as literal 'd' or invalid escape."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT * FROM t WHERE col ~ '[[:digit:]]+';`,
                                explanations: [
                                    "Use POSIX character class [[:digit:]]."
                                ]
                            }
                        ],
                        explanations: [
                            "Know the regex flavor of your database."
                        ]
                    },
                    {
                        description: "Forgetting to escape backslashes in SQL string literal",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM t WHERE col ~ '\\d'; -- may not behave as expected`,
                                explanations: [
                                    "SQL string may interpret backslash; need double backslash in standard strings."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT * FROM t WHERE col ~ '[[:digit:]]'; -- avoid backslash entirely`,
                                explanations: [
                                    "Use POSIX classes to avoid escaping issues."
                                ]
                            }
                        ],
                        explanations: [
                            "Be careful with string literal escapes."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PostgreSQL Regular Expressions - https://www.postgresql.org/docs/current/functions-matching.html#FUNCTIONS-POSIX-REGEXP",
                    "PostgreSQL Pattern Matching - https://www.postgresql.org/docs/current/functions-matching.html",
                    "POSIX Regular Expressions - https://pubs.opengroup.org/onlinepubs/9699919799/basedefs/V1_chap09.html"
                ]
            }
        ]
    },
    {
        title: "MySQL Regular Expression Operators",
        definitions: [
            "MySQL provides the REGEXP (or RLIKE) operator for regular expression matching. It uses a POSIX extended regular expression syntax, similar but not identical to PostgreSQL.",
            "In MySQL, column REGEXP pattern returns 1 if the pattern matches anywhere in the column value, 0 otherwise. It is case-insensitive by default for non-binary strings; to make it case-sensitive, use BINARY keyword or a binary collation. MySQL 8.0 also introduces REGEXP_LIKE() function with optional match_type argument.",
            "If you're using MySQL, you can write WHERE name REGEXP '^a' to find names starting with 'a', and it will match 'Alice' and 'alice' by default because it's case-insensitive."
        ],
        lists: [
            {
                title: "The REGEXP Operator",
                definitions: [
                    "The REGEXP operator (synonym RLIKE) performs regular expression matching on strings.",
                    "Syntax: expr REGEXP pat. Returns 1 if expr matches pat, 0 if not, NULL if either expr or pat is NULL. The match is not anchored; use ^ and $ for full string anchoring. Case sensitivity depends on collation; for binary strings it is case-sensitive.",
                    "It's the 'matches regex' operator in MySQL. It returns 1 for a match, 0 for no match, which works well in WHERE clauses."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `expr REGEXP pat\n-- or\nexpr RLIKE pat`,
                            explanations: [
                                "expr: String expression or column.",
                                "pat: Regular expression pattern.",
                                "Returns 1, 0, or NULL."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Find product codes starting with 'A' or 'B'",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT code FROM products WHERE code REGEXP '^(A|B)';`,
                                explanations: [
                                    "Pattern starts with ^ to anchor at beginning.",
                                    "Alternation (A|B) matches either A or B."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `code\n-----\nA123\nB456`,
                            explanations: [
                                "Only codes with A or B prefix."
                            ]
                        },
                        explanations: [
                            "Alternation is a common regex feature."
                        ]
                    },
                    {
                        description: "Case-insensitive search for 'apple'",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT name FROM fruits WHERE name REGEXP 'apple';`,
                                explanations: [
                                    "Matches 'apple', 'Apple', 'APPLE', etc. because default collation is case-insensitive."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `name\n------\nApple\nGreen apple\nAPPLE`,
                            explanations: [
                                "All variations are returned."
                            ]
                        },
                        explanations: [
                            "Default case-insensitivity can be convenient."
                        ]
                    }
                ],
                commonCases: [
                    "Validating input formats.",
                    "Searching for patterns in text fields.",
                    "Filtering with flexible criteria."
                ]
            },
            {
                title: "REGEXP_LIKE Function",
                definitions: [
                    "MySQL 8.0 provides the REGEXP_LIKE(expr, pat[, match_type]) function, which is similar to the REGEXP operator but allows optional match flags.",
                    "The function returns 1 if expr matches pat, 0 otherwise. The match_type string can contain characters: 'c' for case-sensitive, 'i' for case-insensitive, 'm' for multiline, 'n' for dot matches newline, 'u' for Unix-only line endings.",
                    "It's a more modern and flexible way to do regex matching in MySQL, especially when you need to control case sensitivity."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `REGEXP_LIKE(expr, pat, match_type)`,
                            explanations: [
                                "expr: String to search.",
                                "pat: Regular expression pattern.",
                                "match_type: Optional string specifying flags (e.g., 'i' for case-insensitive, 'c' for case-sensitive)."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Case-sensitive regex match",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT name FROM users WHERE REGEXP_LIKE(name, '^admin', 'c');`,
                                explanations: [
                                    "The 'c' flag makes it case-sensitive.",
                                    "Matches only 'admin' exactly at start, not 'Admin'."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `name\n-----\nadmin\nadmin2`,
                            explanations: [
                                "Only lowercase 'admin' at beginning."
                            ]
                        },
                        explanations: [
                            "Control case sensitivity explicitly."
                        ]
                    }
                ],
                commonCases: [
                    "When you need to enforce case in regex.",
                    "Modern MySQL applications."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Assuming \\d works as digit class",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM t WHERE col REGEXP '\\d+';`,
                                explanations: [
                                    "MySQL POSIX regex does not support \\d; it may be treated as literal 'd'."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT * FROM t WHERE col REGEXP '[0-9]+';`,
                                explanations: [
                                    "Use [0-9] or [[:digit:]]."
                                ]
                            }
                        ],
                        explanations: [
                            "Use POSIX character classes."
                        ]
                    },
                    {
                        description: "Forgetting that REGEXP is not anchored",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM t WHERE col REGEXP '^abc'; -- works, but if user expected whole string match?`,
                                explanations: [
                                    "Actually this is anchored at start. But if they wanted exact string 'abc' they might miss trailing characters. Need $ as well."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT * FROM t WHERE col REGEXP '^abc$';`,
                                explanations: [
                                    "Add $ to anchor at end."
                                ]
                            }
                        ],
                        explanations: [
                            "Use anchors when full-string match is required."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "MySQL Regular Expressions - https://dev.mysql.com/doc/refman/8.0/en/regexp.html",
                    "MySQL REGEXP_LIKE - https://dev.mysql.com/doc/refman/8.0/en/regexp.html#function_regexp-like",
                    "MySQL Pattern Matching - https://dev.mysql.com/doc/refman/8.0/en/pattern-matching.html"
                ]
            }
        ]
    },
    {
        title: "Oracle Regular Expression Functions",
        definitions: [
            "Oracle provides a set of regular expression functions, most notably REGEXP_LIKE for pattern matching in WHERE clauses, along with REGEXP_INSTR, REGEXP_SUBSTR, and REGEXP_REPLACE for extraction and manipulation.",
            "Oracle's regex functions use POSIX extended regular expressions with some extensions. REGEXP_LIKE(source_string, pattern [, match_param]) returns TRUE if pattern matches anywhere in source_string. Match parameters control case sensitivity ('i' for insensitive, 'c' for sensitive), multiline ('m'), etc.",
            "In Oracle, you don't use an operator; you call a function. For example, WHERE REGEXP_LIKE(name, '^A', 'i') finds names starting with A, ignoring case."
        ],
        lists: [
            {
                title: "REGEXP_LIKE Function",
                definitions: [
                    "REGEXP_LIKE is a function that returns TRUE if the source string contains a match for the regular expression pattern.",
                    "Syntax: REGEXP_LIKE(source_string, pattern [, match_parameter]). The match_parameter can be a combination of 'i' (case-insensitive), 'c' (case-sensitive), 'n' (dot matches newline), 'm' (multiline), 'x' (ignore whitespace). Returns TRUE, FALSE, or NULL.",
                    "It's like asking: does this text match my regex? The function gives a yes/no answer, perfect for WHERE clauses."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `REGEXP_LIKE(source_string, pattern, match_parameter)`,
                            explanations: [
                                "source_string: Column or expression to search.",
                                "pattern: Regular expression pattern.",
                                "match_parameter: Optional string of flags.",
                                "Returns TRUE, FALSE, or NULL."
                            ]
                        }
                    ]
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
                    },
                    {
                        description: "Validate phone format",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT phone FROM contacts WHERE REGEXP_LIKE(phone, '^[0-9]{3}-[0-9]{3}-[0-9]{4}$');`,
                                explanations: [
                                    "Matches ###-###-#### exactly."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `phone\n-------------\n123-456-7890\n555-123-4567`,
                            explanations: [
                                "Only properly formatted numbers."
                            ]
                        },
                        explanations: [
                            "Data validation."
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
                title: "Other Oracle Regex Functions (Brief)",
                definitions: [
                    "Oracle also provides REGEXP_INSTR, REGEXP_SUBSTR, REGEXP_REPLACE, and REGEXP_COUNT for more advanced regex operations beyond simple matching.",
                    "REGEXP_INSTR returns the position of a regex match; REGEXP_SUBSTR extracts the matching substring; REGEXP_REPLACE replaces matched substrings; REGEXP_COUNT counts occurrences. All accept similar match_parameter flags.",
                    "While REGEXP_LIKE is for filtering, these functions help you pull out or change parts of strings using regex patterns."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Examples of other functions",
                            code: `REGEXP_SUBSTR(email, '@[^.]+\\.')  -- extract domain\nREGEXP_REPLACE(text, '\\s+', ' ') -- replace multiple spaces with one\nREGEXP_INSTR(text, 'error')        -- position of 'error'`,
                            explanations: [
                                "These are string functions that leverage regex."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Extract domain from email",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT REGEXP_SUBSTR(email, '@[^.]+\\.') AS domain_part FROM users;`,
                                explanations: [
                                    "Matches @ followed by non-dot characters and a dot."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `domain_part\n------------\n@gmail.\n@yahoo.`,
                            explanations: [
                                "Extracts the @domain. portion."
                            ]
                        },
                        explanations: [
                            "Useful for parsing."
                        ]
                    }
                ],
                commonCases: [
                    "Data cleaning: removing unwanted characters.",
                    "Extracting parts of structured strings."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using PCRE-style shorthand like \\d in Oracle regex",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM t WHERE REGEXP_LIKE(col, '\\d+');`,
                                explanations: [
                                    "Oracle POSIX does not support \\d; use [:digit:] instead."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT * FROM t WHERE REGEXP_LIKE(col, '[[:digit:]]+');`,
                                explanations: [
                                    "Use POSIX character class."
                                ]
                            }
                        ],
                        explanations: [
                            "Know the regex flavor."
                        ]
                    },
                    {
                        description: "Forgetting to handle NULL in REGEXP_LIKE",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM t WHERE REGEXP_LIKE(col, 'pattern'); -- rows with NULL col are excluded`,
                                explanations: [
                                    "REGEXP_LIKE returns NULL for NULL input, which becomes FALSE in WHERE."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT * FROM t WHERE REGEXP_LIKE(col, 'pattern') OR col IS NULL;`,
                                explanations: [
                                    "Include NULLs if needed."
                                ]
                            }
                        ],
                        explanations: [
                            "Be mindful of NULL semantics."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle REGEXP_LIKE - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/REGEXP_LIKE.html",
                    "Oracle Regular Expression Functions - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Regular-Expressions.html",
                    "Oracle Pattern Matching - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Pattern-matching-Conditions.html"
                ]
            }
        ]
    }
]