import { type Components } from "../../../../components/Documentation"

export const SQLStringFunc: Components[] = [
  {
    title: "SQL String Functions",
    definitions: [
      "SQL string functions are built-in functions that perform operations on string (character) data, such as concatenation, extraction, replacement, case conversion, trimming, length calculation, and pattern matching.",
      "String functions are a category of scalar functions defined by the SQL standard and extended by various database management systems (DBMS). They accept string inputs and return string or numeric outputs. They operate on character data types (CHAR, VARCHAR, TEXT, etc.) and are essential for data cleaning, transformation, and formatting within SQL queries.",
      "Think of string functions like tools in a text editor: you can combine text, cut parts of it, replace words, change uppercase to lowercase, remove extra spaces, and find where a word appears. SQL string functions do the same for data stored in a database."
    ],
    lists: [
      {
        title: "Concatenation Functions",
        definitions: [
          "Functions that combine two or more strings into a single string.",
          "Concatenation functions, such as CONCAT, CONCAT_WS, and the || operator, join multiple string values end-to-end. They handle NULL values differently depending on the function and DBMS, and may be used to build full names, addresses, or dynamic messages.",
          "Concatenation is like gluing pieces of text together. For example, joining a first name and last name to form a full name."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic CONCAT function (SQL standard).",
                  code: `CONCAT(string1, string2, ..., stringN)`,
                  explanations: [
                    "Returns the concatenation of all arguments in order.",
                    "Arguments can be columns, literals, or expressions.",
                    "Most DBMS ignore NULL arguments (treat as empty string)."
                  ]
                },
                {
                  description: "CONCAT_WS (with separator).",
                  code: `CONCAT_WS(separator, string1, string2, ..., stringN)`,
                  explanations: [
                    "The first argument is the separator.",
                    "Concatenates non-NULL arguments with the separator between them.",
                    "If an argument is NULL, it is skipped (no separator added for it)."
                  ]
                },
                {
                  description: "Concatenation operator in PostgreSQL.",
                  code: `string1 || string2 || ...`,
                  explanations: [
                    "The || operator concatenates strings.",
                    "If any operand is NULL, the result is NULL (unless using CONCAT).",
                    "Also supports array concatenation in some contexts."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Combine first and last name using CONCAT.",
                codeExample: {
                  code: `SELECT CONCAT(first_name, ' ', last_name) AS full_name\nFROM employees;`,
                  explanations: [
                    "CONCAT combines first_name, a space, and last_name.",
                    "The result is aliased as full_name.",
                    "If either first_name or last_name is NULL, some DBMS may return NULL or empty string depending on function behavior."
                  ]
                },
                outputExample: {
                  outputCode: `full_name\n-------------\nJohn Smith\nAlice Johnson\n...`,
                  explanations: [
                    "Each row produces a full name string.",
                    "The space is included as a literal."
                  ]
                }
              },
              {
                description: "Build a CSV line using CONCAT_WS.",
                codeExample: {
                  code: `SELECT CONCAT_WS(',', customer_id, name, city, country) AS csv_line\nFROM customers;`,
                  explanations: [
                    "CONCAT_WS uses comma as separator.",
                    "If any column is NULL, it is skipped and no extra comma is added.",
                    "The result is a comma-separated string."
                  ]
                },
                outputExample: {
                  outputCode: `csv_line\n-------------------\n1,John Doe,New York,USA\n2,Jane Smith,London,UK\n...`,
                  explanations: [
                    "Each field separated by commas.",
                    "Missing values would not cause double commas."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Generating full names for email signatures.",
              "Building address lines for mailing labels.",
              "Creating composite keys by concatenating multiple columns.",
              "Producing dynamic SQL statements within stored procedures."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using + operator in SQL Server and getting NULL when one column is NULL.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT first_name + ' ' + last_name AS full_name FROM employees;`,
                    explanation: "If first_name or last_name is NULL, the entire expression returns NULL."
                  },
                  {
                    description: "Correct",
                    code: `SELECT CONCAT(first_name, ' ', last_name) AS full_name FROM employees;`,
                    explanation: "CONCAT ignores NULLs, treating them as empty strings."
                  }
                ]
              },
              {
                description: "Assuming CONCAT_WS treats empty strings as NULL.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT CONCAT_WS(',', col1, col2) FROM table WHERE col2 = '';`,
                    explanation: "Empty string is not NULL; it is included in the output, producing a separator for it."
                  },
                  {
                    description: "Correct",
                    code: `SELECT CONCAT_WS(',', col1, NULLIF(col2, '')) FROM table;`,
                    explanation: "Use NULLIF to convert empty strings to NULL so they are skipped."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - CONCAT (Transact-SQL) - https://learn.microsoft.com/en-us/sql/t-sql/functions/concat-transact-sql",
              "PostgreSQL Documentation - String Functions and Operators - https://www.postgresql.org/docs/current/functions-string.html",
              "MySQL 8.0 Reference Manual - String Functions - https://dev.mysql.com/doc/refman/8.0/en/string-functions.html",
              "Oracle Database SQL Language Reference - String Functions - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/String-Functions.html"
            ]
          }
        ]
      },
      {
        title: "Substring Extraction Functions",
        definitions: [
          "Functions that extract a portion of a string based on start position and length.",
          "Substring functions such as SUBSTRING, SUBSTR, and MID return a contiguous sequence of characters from a larger string. They accept a source string, a starting position (1-based or 0-based depending on DBMS), and an optional length. If length is omitted, the rest of the string is returned.",
          "Substring is like cutting a piece out of a longer text. For example, taking the first three letters of a word or extracting the year from a date string."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "SQL standard SUBSTRING syntax.",
                  code: `SUBSTRING(string FROM start [FOR length])`,
                  explanations: [
                    "string is the source string.",
                    "start is the starting position (1-based).",
                    "length is optional; if omitted, returns the rest.",
                    "Example: SUBSTRING('Hello' FROM 2 FOR 3) returns 'ell'."
                  ]
                },
                {
                  description: "Simplified syntax (SQL Server, PostgreSQL, MySQL).",
                  code: `SUBSTRING(string, start, length)`,
                  explanations: [
                    "Comma-separated arguments.",
                    "length is required in SQL Server, optional in MySQL/PostgreSQL.",
                    "Returns the substring."
                  ]
                },
                {
                  description: "Oracle SUBSTR syntax.",
                  code: `SUBSTR(string, start [, length])`,
                  explanations: [
                    "Function name is SUBSTR.",
                    "start can be negative to count from end.",
                    "length optional."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Extract first three characters of a product code.",
                codeExample: {
                  code: `SELECT product_code, SUBSTRING(product_code, 1, 3) AS category_code\nFROM products;`,
                  explanations: [
                    "SUBSTRING returns first 3 characters.",
                    "Assumes start position 1.",
                    "If product_code is shorter than 3, returns the entire string."
                  ]
                },
                outputExample: {
                  outputCode: `product_code | category_code\n-------------|--------------\nABC123       | ABC\nXYZ789       | XYZ\n...`,
                  explanations: [
                    "Category code is extracted from the first three characters."
                  ]
                }
              },
              {
                description: "Extract domain from email address.",
                codeExample: {
                  code: `SELECT email, SUBSTRING(email, INSTR(email, '@') + 1) AS domain\nFROM users;`,
                  explanations: [
                    "Uses INSTR to find '@' position.",
                    "SUBSTRING from after '@' to end.",
                    "This syntax works in MySQL/Oracle; for SQL Server use CHARINDEX."
                  ]
                },
                outputExample: {
                  outputCode: `email             | domain\n------------------|---------\njohn@example.com  | example.com\njane@test.org     | test.org`,
                  explanations: [
                    "Domain part is extracted."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Parsing product codes into category and item numbers.",
              "Extracting year from a date string (e.g., '2023-05-15').",
              "Truncating long descriptions for summary views.",
              "Splitting full name into first and last name when delimiter is known."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Assuming 0-based indexing like many programming languages.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT SUBSTRING('Hello', 0, 2);`,
                    explanation: "In SQL, start position is 1-based. This will return an empty string or unexpected result depending on DBMS."
                  },
                  {
                    description: "Correct",
                    code: `SELECT SUBSTRING('Hello', 1, 2); -- returns 'He'`,
                    explanation: "Use 1 as the first character position."
                  }
                ]
              },
              {
                description: "Providing a negative length.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT SUBSTRING('Hello', 2, -1);`,
                    explanation: "Negative length is not allowed in most DBMS and will raise an error."
                  },
                  {
                    description: "Correct",
                    code: `SELECT SUBSTRING('Hello', 2); -- returns 'ello'`,
                    explanation: "Omit length to get the rest of the string."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - SUBSTRING (Transact-SQL) - https://learn.microsoft.com/en-us/sql/t-sql/functions/substring-transact-sql",
              "PostgreSQL Documentation - String Functions - SUBSTRING - https://www.postgresql.org/docs/current/functions-string.html#FUNCTIONS-STRING-SQL",
              "MySQL 8.0 Reference Manual - SUBSTRING - https://dev.mysql.com/doc/refman/8.0/en/string-functions.html#function_substring",
              "Oracle Database SQL Language Reference - SUBSTR - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/SUBSTR.html"
            ]
          }
        ]
      },
      {
        title: "String Replacement Functions",
        definitions: [
          "Functions that replace occurrences of a substring within a string with another substring.",
          "Replacement functions, such as REPLACE and TRANSLATE, substitute specified characters or substrings in a string. REPLACE changes all occurrences of a search string to a replacement string. TRANSLATE performs character-by-character substitution based on mapping sets. These functions are essential for data cleaning and standardization.",
          "Replacement is like using find-and-replace in a word processor: you tell it what to find and what to replace it with, and it changes all instances."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "REPLACE function.",
                  code: `REPLACE(source_string, search_string, replacement_string)`,
                  explanations: [
                    "source_string is the original text.",
                    "search_string is the substring to find.",
                    "replacement_string is what to substitute.",
                    "All occurrences are replaced."
                  ]
                },
                {
                  description: "TRANSLATE function (Oracle, PostgreSQL).",
                  code: `TRANSLATE(string, from_characters, to_characters)`,
                  explanations: [
                    "Maps each character in from_characters to the corresponding character in to_characters.",
                    "If from_characters longer than to_characters, extra characters are removed.",
                    "Useful for removing specific characters (e.g., digits, punctuation)."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Remove all hyphens from phone numbers.",
                codeExample: {
                  code: `SELECT phone, REPLACE(phone, '-', '') AS clean_phone\nFROM customers;`,
                  explanations: [
                    "Replaces '-' with empty string.",
                    "Effectively removes hyphens.",
                    "Works across DBMS."
                  ]
                },
                outputExample: {
                  outputCode: `phone         | clean_phone\n--------------|------------\n555-123-4567  | 5551234567\n...`,
                  explanations: [
                    "Hyphens are removed."
                  ]
                }
              },
              {
                description: "Replace multiple characters using TRANSLATE (Oracle).",
                codeExample: {
                  code: `SELECT TRANSLATE(phone, '()- ', '') AS digits_only FROM customers;`,
                  explanations: [
                    "Removes parentheses, hyphens, and spaces.",
                    "TRANSLATE maps each character in the first string to corresponding in second; since second is empty, all those characters are removed."
                  ]
                },
                outputExample: {
                  outputCode: `digits_only\n-----------\n5551234567`,
                  explanations: [
                    "Only digits remain."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Cleaning phone numbers by removing formatting characters.",
              "Masking credit card numbers by replacing digits with X except last four.",
              "Standardizing country codes by replacing abbreviations.",
              "Converting newline characters to spaces in imported text."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Assuming REPLACE is case-insensitive.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT REPLACE('Hello World', 'hello', 'Hi');`,
                    explanation: "REPLACE is case-sensitive, so no replacement occurs; result is 'Hello World'."
                  },
                  {
                    description: "Correct",
                    code: `SELECT REPLACE(LOWER('Hello World'), 'hello', 'Hi');`,
                    explanation: "Use LOWER to make case-insensitive, but this changes the entire case. Alternatively use regex with case-insensitive flag if available."
                  }
                ]
              },
              {
                description: "Using TRANSLATE in MySQL where it is not supported.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT TRANSLATE(phone, '()- ', '') FROM customers;`,
                    explanation: "MySQL does not have TRANSLATE function; it will cause a syntax error."
                  },
                  {
                    description: "Correct",
                    code: `SELECT REPLACE(REPLACE(REPLACE(phone, '(', ''), ')', ''), '-', '') FROM customers;`,
                    explanation: "Use nested REPLACE or REGEXP_REPLACE in MySQL 8+."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - REPLACE (Transact-SQL) - https://learn.microsoft.com/en-us/sql/t-sql/functions/replace-transact-sql",
              "PostgreSQL Documentation - String Functions - REPLACE, TRANSLATE - https://www.postgresql.org/docs/current/functions-string.html",
              "MySQL 8.0 Reference Manual - REPLACE, REGEXP_REPLACE - https://dev.mysql.com/doc/refman/8.0/en/string-functions.html#function_replace",
              "Oracle Database SQL Language Reference - REPLACE, TRANSLATE - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/REPLACE.html"
            ]
          }
        ]
      },
      {
        title: "Trimming and Padding Functions",
        definitions: [
          "Functions that remove or add characters (usually spaces) to the beginning, end, or both sides of a string.",
          "Trimming functions (TRIM, LTRIM, RTRIM) remove specified characters from the edges of a string. Padding functions (LPAD, RPAD) add characters to the left or right to reach a desired length. These are used for data cleanup and formatting.",
          "Trimming is like cutting off extra blank spaces around a word; padding is like adding spaces or zeros to make a string a certain length."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "TRIM function (SQL standard).",
                  code: `TRIM([LEADING | TRAILING | BOTH] [trim_character] FROM string)`,
                  explanations: [
                    "Default removes spaces from both ends.",
                    "You can specify LEADING, TRAILING, or BOTH.",
                    "trim_character is optional; defaults to space.",
                    "Example: TRIM('   hello   ') returns 'hello'."
                  ]
                },
                {
                  description: "LTRIM and RTRIM.",
                  code: `LTRIM(string, [trim_characters])\nRTRIM(string, [trim_characters])`,
                  explanations: [
                    "LTRIM removes leading characters; RTRIM trailing.",
                    "Optional second argument specifies characters to remove.",
                    "In MySQL, LTRIM/RTRIM only remove spaces."
                  ]
                },
                {
                  description: "LPAD and RPAD (Oracle, PostgreSQL, MySQL).",
                  code: `LPAD(string, target_length, [pad_string])\nRPAD(string, target_length, [pad_string])`,
                  explanations: [
                    "Pads string to target_length using pad_string (default space).",
                    "If string is longer than target_length, it may be truncated (Oracle) or returned unchanged (PostgreSQL, MySQL).",
                    "Example: LPAD('123', 5, '0') returns '00123'."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Remove leading zeros from an account number.",
                codeExample: {
                  code: `SELECT LTRIM(account_number, '0') AS cleaned_acct\nFROM accounts;`,
                  explanations: [
                    "LTRIM removes leading '0' characters.",
                    "The second argument specifies '0'.",
                    "Works in Oracle, PostgreSQL; MySQL would require different approach."
                  ]
                },
                outputExample: {
                  outputCode: `cleaned_acct\n------------\n12345\n67890`,
                  explanations: [
                    "Leading zeros are stripped."
                  ]
                }
              },
              {
                description: "Pad employee IDs to 5 digits with leading zeros.",
                codeExample: {
                  code: `SELECT LPAD(employee_id, 5, '0') AS padded_id\nFROM employees;`,
                  explanations: [
                    "LPAD ensures employee_id is at least 5 characters.",
                    "If employee_id is 123, result is '00123'.",
                    "If employee_id is 12345, result is '12345'."
                  ]
                },
                outputExample: {
                  outputCode: `padded_id\n---------\n00001\n00002\n...\n12345`,
                  explanations: [
                    "IDs are formatted with leading zeros."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Cleaning user input by trimming whitespace before storing.",
              "Formatting invoice numbers with leading zeros.",
              "Preparing fixed-width export files.",
              "Removing trailing punctuation from strings."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using TRIM to remove multiple different characters in SQL Server.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT TRIM('., ' FROM name) FROM users;`,
                    explanation: "SQL Server's TRIM only removes spaces and does not support a character list. This syntax is invalid."
                  },
                  {
                    description: "Correct",
                    code: `-- SQL Server 2017+ supports TRIM with characters but syntax is different:\nSELECT TRIM('., ' FROM name) -- Actually this is PostgreSQL syntax. In SQL Server, you can use REPLACE or a combination.`,
                    explanation: "Use REPLACE or a user-defined function for multiple characters in SQL Server."
                  }
                ]
              },
              {
                description: "Expecting LPAD to truncate when string is too long.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT LPAD('abcdef', 3) FROM dual;`,
                    explanation: "In Oracle, LPAD truncates to 3 characters, resulting in 'abc'. But in PostgreSQL, it returns the original string 'abcdef' because no truncation occurs."
                  },
                  {
                    description: "Correct",
                    code: `-- Be aware of DBMS behavior. Use SUBSTRING if truncation is needed explicitly.\nSELECT SUBSTRING('abcdef', 1, 3);`,
                    explanation: "Explicitly truncate using SUBSTRING."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - TRIM (Transact-SQL) - https://learn.microsoft.com/en-us/sql/t-sql/functions/trim-transact-sql",
              "PostgreSQL Documentation - String Functions - TRIM, LPAD, RPAD - https://www.postgresql.org/docs/current/functions-string.html",
              "MySQL 8.0 Reference Manual - String Functions - TRIM, LPAD, RPAD - https://dev.mysql.com/doc/refman/8.0/en/string-functions.html",
              "Oracle Database SQL Language Reference - TRIM, LPAD, RPAD - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/TRIM.html"
            ]
          }
        ]
      },
      {
        title: "Case Conversion Functions",
        definitions: [
          "Functions that convert the case of alphabetic characters in a string.",
          "Case conversion functions such as UPPER, LOWER, and INITCAP change the letter case of a string. UPPER converts all letters to uppercase, LOWER to lowercase, and INITCAP capitalizes the first letter of each word. These are essential for case-insensitive comparisons and consistent formatting.",
          "Case conversion is like toggling the Caps Lock on your keyboard: UPPER makes everything capital, LOWER makes everything small, and INITCAP makes each word start with a capital letter."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "UPPER and LOWER.",
                  code: `UPPER(string)\nLOWER(string)`,
                  explanations: [
                    "Return the string with all letters in uppercase/lowercase.",
                    "Non-alphabetic characters are unchanged.",
                    "Example: UPPER('Hello World') -> 'HELLO WORLD'."
                  ]
                },
                {
                  description: "INITCAP (Oracle, PostgreSQL).",
                  code: `INITCAP(string)`,
                  explanations: [
                    "Capitalizes the first letter of each word.",
                    "Other letters become lowercase.",
                    "Example: INITCAP('hello world') -> 'Hello World'."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Make email addresses case-insensitive for login.",
                codeExample: {
                  code: `SELECT user_id, email\nFROM users\nWHERE LOWER(email) = LOWER('John@Example.com');`,
                  explanations: [
                    "LOWER is applied to both column and input.",
                    "This ensures case-insensitive match.",
                    "May not use index if email column is case-sensitive; consider functional index."
                  ]
                },
                outputExample: {
                  outputCode: `user_id | email\n--------|------------------\n1       | john@example.com`,
                  explanations: [
                    "Row with lowercase email is returned."
                  ]
                }
              },
              {
                description: "Format names with INITCAP (Oracle).",
                codeExample: {
                  code: `SELECT INITCAP(first_name || ' ' || last_name) AS full_name FROM employees;`,
                  explanations: [
                    "Concatenates first and last name, then applies INITCAP.",
                    "Result: 'John Smith' even if input was 'JOHN SMITH'."
                  ]
                },
                outputExample: {
                  outputCode: `full_name\n-----------\nJohn Smith\nAlice Johnson`,
                  explanations: [
                    "Each word starts with capital letter."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Normalizing email addresses to lowercase before storage.",
              "Displaying names in title case on reports.",
              "Performing case-insensitive search on product names.",
              "Cleaning inconsistent capitalization in imported data."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Assuming UPPER makes the string case-insensitive for all operations.",
                codeExamples: [
                  {
                    description: "Incorrect", code: `SELECT * FROM users WHERE UPPER(email) = 'JOHN@EXAMPLE.COM';`,
                    explanation: "This does perform case-insensitive comparison, but it prevents the use of a normal index on email. Better to use a case-insensitive collation or functional index."
                  },
                  {
                    description: "Correct", code: `-- If the column has a case-insensitive collation, you can write:\nSELECT * FROM users WHERE email = 'John@Example.com';`,
                    explanation: "Use appropriate collation for the column to avoid function on column."
                  }
                ]
              },
              {
                description: "Using INITCAP in MySQL where it is not available.",
                codeExamples: [
                  {
                    description: "Incorrect", code: `SELECT INITCAP(name) FROM users;`,
                    explanation: "MySQL does not have INITCAP; this will cause a syntax error."
                  },
                  {
                    description: "Correct", code: `-- Emulate INITCAP in MySQL:\nSELECT CONCAT(UPPER(SUBSTRING(name,1,1)), LOWER(SUBSTRING(name,2))) FROM users;`,
                    explanation: "Build custom title case logic using other string functions."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - UPPER, LOWER - https://learn.microsoft.com/en-us/sql/t-sql/functions/upper-transact-sql",
              "PostgreSQL Documentation - String Functions - UPPER, LOWER, INITCAP - https://www.postgresql.org/docs/current/functions-string.html",
              "MySQL 8.0 Reference Manual - String Functions - UPPER, LOWER - https://dev.mysql.com/doc/refman/8.0/en/string-functions.html#function_upper",
              "Oracle Database SQL Language Reference - UPPER, LOWER, INITCAP - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/UPPER.html"
            ]
          }
        ]
      },
      {
        title: "String Length Functions",
        definitions: [
          "Functions that return the length of a string in characters or bytes.",
          "Length functions such as LENGTH, CHAR_LENGTH, CHARACTER_LENGTH, and OCTET_LENGTH return the number of characters or bytes in a string. The exact behavior depends on the DBMS and character set. These are useful for validation, truncation, and data quality checks.",
          "Length functions are like a ruler: they tell you how many characters (or bytes) are in a piece of text."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "SQL standard CHARACTER_LENGTH.",
                  code: `CHARACTER_LENGTH(string)`,
                  explanations: [
                    "Returns number of characters.",
                    "Same as CHAR_LENGTH."
                  ]
                },
                {
                  description: "LENGTH function (most DBMS).",
                  code: `LENGTH(string)`,
                  explanations: [
                    "Returns length in characters (Oracle, PostgreSQL, SQL Server) or bytes (MySQL).",
                    "In MySQL, use CHAR_LENGTH for characters."
                  ]
                },
                {
                  description: "OCTET_LENGTH.",
                  code: `OCTET_LENGTH(string)`,
                  explanations: [
                    "Returns length in bytes.",
                    "Useful for determining storage size."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Check if a product code has the correct length.",
                codeExample: {
                  code: `SELECT product_code, LENGTH(product_code) AS code_length\nFROM products\nWHERE LENGTH(product_code) != 10;`,
                  explanations: [
                    "LENGTH returns the number of characters.",
                    "Query finds codes not equal to 10 characters."
                  ]
                },
                outputExample: {
                  outputCode: `product_code | code_length\n-------------|------------\nABC123       | 6\nXYZ          | 3`,
                  explanations: [
                    "Products with incorrect code length are listed."
                  ]
                }
              },
              {
                description: "Compare character vs byte length for UTF-8 string.",
                codeExample: {
                  code: `SELECT CHAR_LENGTH('café') AS chars, OCTET_LENGTH('café') AS bytes;`,
                  explanations: [
                    "The string has 4 characters, but 'é' may take 2 bytes in UTF-8.",
                    "CHAR_LENGTH returns 4, OCTET_LENGTH returns 5 (or more depending on encoding)."
                  ]
                },
                outputExample: {
                  outputCode: `chars | bytes\n------|------\n4     | 5`,
                  explanations: [
                    "Shows the difference between character count and byte count."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Validating input lengths before inserting.",
              "Truncating strings to fit column width.",
              "Detecting multibyte characters in data.",
              "Estimating storage requirements."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Assuming LENGTH returns characters in MySQL.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT LENGTH('café'); -- returns 5 if UTF-8, but user expects 4`,
                    explanation: "MySQL's LENGTH returns bytes, not characters. This may cause confusion with multibyte strings."
                  },
                  {
                    description: "Correct",
                    code: `SELECT CHAR_LENGTH('café'); -- returns 4`,
                    explanation: "Use CHAR_LENGTH for character count in MySQL."
                  }
                ]
              },
              {
                description: "Using LEN in SQL Server and expecting trailing spaces to be counted.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT LEN('Hello   ') AS len; -- returns 5`,
                    explanation: "LEN excludes trailing spaces; user may expect 8."
                  },
                  {
                    description: "Correct",
                    code: `SELECT DATALENGTH('Hello   ') AS byte_len; -- returns 8`,
                    explanation: "Use DATALENGTH to include trailing spaces (but returns bytes)."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - LEN (Transact-SQL) - https://learn.microsoft.com/en-us/sql/t-sql/functions/len-transact-sql",
              "PostgreSQL Documentation - String Functions - LENGTH, CHAR_LENGTH - https://www.postgresql.org/docs/current/functions-string.html",
              "MySQL 8.0 Reference Manual - String Functions - CHAR_LENGTH, LENGTH - https://dev.mysql.com/doc/refman/8.0/en/string-functions.html#function_char-length",
              "Oracle Database SQL Language Reference - LENGTH - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/LENGTH.html"
            ]
          }
        ]
      },
      {
        title: "Search and Position Functions",
        definitions: [
          "Functions that return the position of a substring within a string.",
          "Search functions such as INSTR, POSITION, CHARINDEX, and LOCATE find the location of a substring within a larger string and return its 1-based starting position. They are essential for parsing strings and validating content.",
          "Search functions are like the 'Find' feature in a text editor: they tell you where a word or phrase appears within the text."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "POSITION (SQL standard).",
                  code: `POSITION(substring IN string)`,
                  explanations: [
                    "Returns the 1-based position of the first occurrence of substring.",
                    "If not found, returns 0 (PostgreSQL) or error? Standard says 0."
                  ]
                },
                {
                  description: "INSTR (Oracle, MySQL).",
                  code: `INSTR(string, substring [, start_position [, occurrence]])`,
                  explanations: [
                    "Returns position of the nth occurrence starting from start_position.",
                    "Default start_position=1, occurrence=1.",
                    "Returns 0 if not found."
                  ]
                },
                {
                  description: "CHARINDEX (SQL Server).",
                  code: `CHARINDEX(substring, string [, start_position])`,
                  explanations: [
                    "Returns position of substring within string.",
                    "If not found, returns 0.",
                    "Start position optional."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Find position of '@' in email to validate.",
                codeExample: {
                  code: `SELECT email, CHARINDEX('@', email) AS at_pos\nFROM users\nWHERE CHARINDEX('@', email) = 0;`,
                  explanations: [
                    "CHARINDEX returns 0 if '@' not found.",
                    "This query finds invalid emails lacking '@'."
                  ]
                },
                outputExample: {
                  outputCode: `email          | at_pos\n---------------|-------\njohnexample.com| 0\n...`,
                  explanations: [
                    "Invalid emails are shown with at_pos=0."
                  ]
                }
              },
              {
                description: "Extract first word from a full name using INSTR.",
                codeExample: {
                  code: `SELECT full_name, SUBSTR(full_name, 1, INSTR(full_name, ' ') - 1) AS first_name\nFROM people;`,
                  explanations: [
                    "INSTR finds the first space.",
                    "SUBSTR extracts from start to before space.",
                    "If no space, INSTR returns 0, SUBSTR(...,1,-1) may cause issue; handle with CASE."
                  ]
                },
                outputExample: {
                  outputCode: `full_name    | first_name\n-------------|-----------\nJohn Smith   | John\nAlice Johnson| Alice`,
                  explanations: [
                    "First word extracted."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Validating email addresses contain '@'.",
              "Parsing file paths to get filename.",
              "Splitting strings on delimiters.",
              "Checking if a product code contains a certain prefix."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Assuming INSTR and CHARINDEX have same argument order.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT INSTR('@', email) FROM users; -- wrong order`,
                    explanation: "INSTR expects string first, then substring. This will not work as intended."
                  },
                  {
                    description: "Correct",
                    code: `SELECT INSTR(email, '@') FROM users;`,
                    explanation: "String first, substring second."
                  }
                ]
              },
              {
                description: "Not handling 0 return when substring not found.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT SUBSTR(full_name, 1, INSTR(full_name, ' ')-1) FROM people;`,
                    explanation: "If there is no space, INSTR returns 0, so length becomes -1, causing error or unexpected behavior."
                  },
                  {
                    description: "Correct",
                    code: `SELECT CASE WHEN INSTR(full_name, ' ') > 0 THEN SUBSTR(full_name, 1, INSTR(full_name, ' ')-1) ELSE full_name END AS first_name FROM people;`,
                    explanation: "Use CASE to handle no delimiter."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - CHARINDEX (Transact-SQL) - https://learn.microsoft.com/en-us/sql/t-sql/functions/charindex-transact-sql",
              "PostgreSQL Documentation - String Functions - POSITION - https://www.postgresql.org/docs/current/functions-string.html#FUNCTIONS-STRING-SQL",
              "MySQL 8.0 Reference Manual - INSTR, LOCATE, POSITION - https://dev.mysql.com/doc/refman/8.0/en/string-functions.html#function_instr",
              "Oracle Database SQL Language Reference - INSTR - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/INSTR.html"
            ]
          }
        ]
      },
      {
        title: "Regular Expression Functions",
        definitions: [
          "Functions that use regular expressions to search, extract, replace, or validate string patterns.",
          "Regular expression functions such as REGEXP_LIKE, REGEXP_SUBSTR, REGEXP_INSTR, and REGEXP_REPLACE provide advanced pattern matching and transformation using regular expressions. They are available in PostgreSQL, Oracle, MySQL 8+, and SQL Server via CLR or built-in functions. These functions are powerful for complex text processing.",
          "Regular expressions are like wildcards on steroids. They let you define complex patterns, such as 'find all email addresses' or 'replace all numbers with X', using a special syntax."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "PostgreSQL regex functions.",
                  code: `REGEXP_MATCHES(string, pattern [, flags])\nREGEXP_REPLACE(string, pattern, replacement [, flags])\nREGEXP_SUBSTR(string, pattern [, position [, occurrence]])`,
                  explanations: [
                    "REGEXP_MATCHES returns array of matches.",
                    "REGEXP_REPLACE substitutes matches.",
                    "REGEXP_SUBSTR extracts a substring.",
                    "Flags like 'g' for global, 'i' for case-insensitive."
                  ]
                },
                {
                  description: "Oracle regex functions.",
                  code: `REGEXP_LIKE(string, pattern [, match_parameter])\nREGEXP_SUBSTR(string, pattern [, position [, occurrence [, match_parameter]]])\nREGEXP_REPLACE(string, pattern [, replacement [, position [, occurrence [, match_parameter]]]])`,
                  explanations: [
                    "Oracle uses POSIX regex.",
                    "match_parameter can include 'i' (case-insensitive), 'c' (case-sensitive), 'n' (dot matches newline), etc.",
                    "Functions return NULL if no match."
                  ]
                },
                {
                  description: "MySQL 8+ regex functions.",
                  code: `REGEXP_LIKE(expr, pat [, match_type])\nREGEXP_REPLACE(expr, pat, repl [, pos [, occurrence [, match_type]]])\nREGEXP_SUBSTR(expr, pat [, pos [, occurrence [, match_type]]])`,
                  explanations: [
                    "Uses ICU regex.",
                    "match_type can include 'i' for case-insensitive, 'c' for case-sensitive, etc."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Validate email format using REGEXP_LIKE (Oracle).",
                codeExample: {
                  code: `SELECT email\nFROM users\nWHERE REGEXP_LIKE(email, '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');`,
                  explanations: [
                    "Pattern matches typical email format.",
                    "Only rows with valid email format are returned.",
                    "Regex is case-sensitive by default; use 'i' flag for case-insensitive."
                  ]
                },
                outputExample: {
                  outputCode: `email\n------------------\njohn@example.com\njane@test.org`,
                  explanations: [
                    "Valid emails only."
                  ]
                }
              },
              {
                description: "Extract first word using REGEXP_SUBSTR (PostgreSQL).",
                codeExample: {
                  code: `SELECT REGEXP_SUBSTR(full_name, '^[^ ]+') AS first_word FROM people;`,
                  explanations: [
                    "Pattern '^[^ ]+' matches the first word before a space.",
                    "Returns the matched substring."
                  ]
                },
                outputExample: {
                  outputCode: `first_word\n-----------\nJohn\nAlice`,
                  explanations: [
                    "First word extracted using regex."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Validating email, phone, and postal codes during data import.",
              "Extracting hashtags or mentions from social media text.",
              "Redacting sensitive data like credit card numbers using REGEXP_REPLACE.",
              "Splitting strings on multiple delimiters."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Incorrect escaping of backslashes in regex pattern.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT REGEXP_REPLACE(text, '\d', 'X') FROM table;`,
                    explanation: "In many SQL string literals, backslash is an escape character; you may need to double it or use proper escaping."
                  },
                  {
                    description: "Correct",
                    code: `SELECT REGEXP_REPLACE(text, '\\d', 'X') FROM table; -- In PostgreSQL, use E'\\d'`,
                    explanation: "Use double backslashes or E'' syntax for regex escape sequences."
                  }
                ]
              },
              {
                description: "Using regex in DBMS that does not support it (SQL Server without CLR).",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT REGEXP_LIKE(email, '...') FROM users;`,
                    explanation: "SQL Server does not have built-in regex; this will cause an error."
                  },
                  {
                    description: "Correct",
                    code: `-- Use LIKE with limited patterns or implement CLR function.`,
                    explanation: "For simple patterns, use LIKE or PATINDEX."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "PostgreSQL Documentation - Pattern Matching with Regular Expressions - https://www.postgresql.org/docs/current/functions-matching.html#FUNCTIONS-POSIX-REGEXP",
              "Oracle Database SQL Language Reference - Regular Expression Functions - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/Regular-Expression-Functions.html",
              "MySQL 8.0 Reference Manual - Regular Expression Functions - https://dev.mysql.com/doc/refman/8.0/en/regexp.html",
              "Microsoft SQL Server Documentation - CLR Integration (for custom regex) - https://learn.microsoft.com/en-us/sql/relational-databases/clr-integration/common-language-runtime-clr-integration-programming-concepts"
            ]
          }
        ]
      }
    ]
  }
]