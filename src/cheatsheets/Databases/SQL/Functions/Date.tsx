import { type Components } from "../../../../components/Documentation"

export const SQLDateFunc: Components[] = [
  {
    title: "SQL Date Functions",
    definitions: [
      "SQL date functions are built-in functions that operate on date and time values to perform tasks like arithmetic, extraction, formatting, parsing, and conversion.",
      "Date functions are a category of scalar functions defined by SQL standards and extended by various DBMS. They accept date/time data types (DATE, TIME, TIMESTAMP, DATETIME) and return date/time values or numeric/string results. They handle complexities like leap years, time zones, and calendar arithmetic.",
      "Think of date functions as tools for working with calendars and clocks in your database. You can add days to a date, find out what day of the week it is, format a date as a string, or convert a string into a date."
    ],
    lists: [
      {
        title: "Date Arithmetic and Interval Operations",
        definitions: [
          "Functions and operators that add or subtract intervals (days, months, years, etc.) to date values or calculate the difference between two dates.",
          "Date arithmetic is performed using functions like DATEADD, DATEDIFF, DATE_ADD, DATE_SUB, or the +/- operators with INTERVAL. These operations account for calendar rules (e.g., month lengths, leap years) when adding intervals like MONTH or YEAR.",
          "Think of it like a calendar where you can jump forward or backward by a certain number of days, weeks, or months, and also measure the distance between two dates."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Generic SQL standard: date + INTERVAL.",
                  code: `date_value + INTERVAL 'n' unit\ndate_value - INTERVAL 'n' unit`,
                  explanations: [
                    "The INTERVAL keyword specifies a quantity and a unit (e.g., DAY, MONTH, YEAR).",
                    "n is a numeric literal or expression.",
                    "Adding or subtracting intervals returns a new date/time value."
                  ]
                },
                {
                  description: "SQL Server: DATEADD and DATEDIFF.",
                  code: `DATEADD(unit, number, date)\nDATEDIFF(unit, start_date, end_date)`,
                  explanations: [
                    "DATEADD adds the specified number of units to a date.",
                    "DATEDIFF returns the count of unit boundaries crossed between two dates.",
                    "Common units: year, quarter, month, day, week, hour, minute, second."
                  ]
                },
                {
                  description: "MySQL: DATE_ADD and DATEDIFF.",
                  code: `DATE_ADD(date, INTERVAL expr unit)\nDATE_SUB(date, INTERVAL expr unit)\nDATEDIFF(end_date, start_date)`,
                  explanations: [
                    "DATE_ADD adds an interval; DATE_SUB subtracts.",
                    "DATEDIFF returns difference in days.",
                    "Unit examples: DAY, MONTH, YEAR, HOUR, MINUTE."
                  ]
                },
                {
                  description: "PostgreSQL: + and - with INTERVAL.",
                  code: `date + INTERVAL '1 day'\ndate - INTERVAL '1 month'\ndate1 - date2  -- returns integer days`,
                  explanations: [
                    "PostgreSQL uses + and - operators with INTERVAL.",
                    "Subtracting two dates yields an integer number of days.",
                    "Can use AGE(date1, date2) for more detailed interval."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Calculate due date 30 days after order date.",
                codeExample: {
                  code: `SELECT order_id, order_date,\n       DATEADD(day, 30, order_date) AS due_date\nFROM orders;`,
                  explanations: [
                    "DATEADD adds 30 days to order_date.",
                    "Result is a date 30 days in the future.",
                    "Works in SQL Server; for MySQL use DATE_ADD(order_date, INTERVAL 30 DAY)."
                  ]
                },
                outputExample: {
                  outputCode: `order_id | order_date | due_date\n---------|------------|----------\n1        | 2023-01-15 | 2023-02-14\n2        | 2023-02-20 | 2023-03-22`,
                  explanations: [
                    "Due dates are computed by adding 30 days."
                  ]
                }
              },
              {
                description: "Calculate age in years using DATEDIFF.",
                codeExample: {
                  code: `SELECT employee_id, birth_date,\n       DATEDIFF(year, birth_date, GETDATE()) AS age\nFROM employees;`,
                  explanations: [
                    "DATEDIFF with year unit returns number of year boundaries crossed.",
                    "May not be exact age if birthday hasn't occurred yet this year.",
                    "For exact age, use a more precise method (e.g., FLOOR(DATEDIFF(day, birth_date, GETDATE()) / 365.25))."
                  ]
                },
                outputExample: {
                  outputCode: `employee_id | birth_date | age\n------------|------------|----\n1           | 1990-05-20 | 33\n2           | 1985-11-02 | 38`,
                  explanations: [
                    "Age is approximate based on year boundaries."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Calculating subscription expiration dates.",
              "Computing employee tenure from hire date.",
              "Scheduling follow-up reminders (e.g., 7 days after signup).",
              "Generating date ranges for reporting periods."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using the wrong unit keyword (e.g., 'days' instead of 'day').",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT DATEADD(days, 30, order_date) FROM orders; -- SQL Server expects 'day'`,
                    explanation: "SQL Server expects singular 'day', not plural."
                  },
                  {
                    description: "Correct",
                    code: `SELECT DATEADD(day, 30, order_date) FROM orders;`,
                    explanation: "Use the correct unit keyword as per DBMS documentation."
                  }
                ]
              },
              {
                description: "Adding months to a date that is the 31st and expecting exact same day next month.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT DATE_ADD('2023-01-31', INTERVAL 1 MONTH) AS result;`,
                    explanation: "This may return '2023-02-28' because February has 28 days, not 31.",
                  },
                  {
                    description: "Correct",
                    code: `-- If you want last day of next month, use LAST_DAY(DATE_ADD('2023-01-31', INTERVAL 1 MONTH)) or adjust logic.`,
                    explanation: "Be aware of month-end clamping."
                  }
                ]
              },
              {
                description: "Using DATEDIFF to compute exact age.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT DATEDIFF(year, birth_date, GETDATE()) AS age FROM employees;`,
                    explanation: "This counts year boundaries, not completed years. A person born in December 2023 will be age 1 in January 2024, though not yet 1 year old."
                  },
                  {
                    description: "Correct",
                    code: `SELECT FLOOR(DATEDIFF(day, birth_date, GETDATE()) / 365.25) AS age FROM employees;`,
                    explanation: "Use day difference and divide by 365.25 for approximate exact age."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - DATEADD (Transact-SQL) - https://learn.microsoft.com/en-us/sql/t-sql/functions/dateadd-transact-sql",
              "PostgreSQL Documentation - Date/Time Functions and Operators - https://www.postgresql.org/docs/current/functions-datetime.html",
              "MySQL 8.0 Reference Manual - Date and Time Functions - https://dev.mysql.com/doc/refman/8.0/en/date-and-time-functions.html",
              "Oracle Database SQL Language Reference - Datetime Functions - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/Datetime-Functions.html"
            ]
          }
        ]
      },
      {
        title: "Date/Time Extraction Functions",
        definitions: [
          "Functions that return a specific component (year, month, day, hour, etc.) from a date/time value.",
          "Extraction functions include EXTRACT, YEAR, MONTH, DAY, HOUR, MINUTE, SECOND, and variants like DAYOFWEEK, DAYNAME, MONTHNAME. They allow you to isolate parts of a date for filtering, grouping, or further computation.",
          "Extraction is like pulling out a single piece of information from a date, such as just the year from a full date, or the day of the week."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "SQL standard EXTRACT.",
                  code: `EXTRACT(part FROM date_expression)`,
                  explanations: [
                    "part is a keyword like YEAR, MONTH, DAY, HOUR, MINUTE, SECOND.",
                    "date_expression is a date, timestamp, or interval.",
                    "Returns the specified component as a number."
                  ]
                },
                {
                  description: "MySQL/PostgreSQL shorthand functions.",
                  code: `YEAR(date)\nMONTH(date)\nDAY(date)\nHOUR(time)\nMINUTE(time)\nSECOND(time)`,
                  explanations: [
                    "Each function returns the specific part as an integer.",
                    "For DATETIME, HOUR, MINUTE, SECOND extract time parts."
                  ]
                },
                {
                  description: "SQL Server DATEPART.",
                  code: `DATEPART(part, date)`,
                  explanations: [
                    "Similar to EXTRACT but uses DATEPART.",
                    "Common parts: year, quarter, month, dayofyear, day, week, weekday, hour, minute, second."
                  ]
                },
                {
                  description: "Oracle EXTRACT.",
                  code: `EXTRACT(YEAR FROM date_column)`,
                  explanations: [
                    "Oracle supports EXTRACT with YEAR, MONTH, DAY, HOUR, MINUTE, SECOND.",
                    "Also supports TIMEZONE_HOUR, TIMEZONE_MINUTE, etc."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Group sales by month using EXTRACT.",
                codeExample: {
                  code: `SELECT EXTRACT(YEAR FROM sale_date) AS year,\n       EXTRACT(MONTH FROM sale_date) AS month,\n       SUM(amount) AS total_sales\nFROM sales\nGROUP BY EXTRACT(YEAR FROM sale_date), EXTRACT(MONTH FROM sale_date)\nORDER BY year, month;`,
                  explanations: [
                    "EXTRACT pulls year and month from sale_date.",
                    "GROUP BY these components aggregates sales.",
                    "Result shows total sales per month."
                  ]
                },
                outputExample: {
                  outputCode: `year | month | total_sales\n-----|-------|------------\n2023 | 1     | 15000\n2023 | 2     | 17500\n...`,
                  explanations: [
                    "Sales aggregated by year and month."
                  ]
                }
              },
              {
                description: "Find orders placed on weekends using DAYOFWEEK (MySQL).",
                codeExample: {
                  code: `SELECT order_id, order_date\nFROM orders\nWHERE DAYOFWEEK(order_date) IN (1,7); -- 1=Sunday, 7=Saturday`,
                  explanations: [
                    "DAYOFWEEK returns 1 for Sunday, 7 for Saturday.",
                    "Filtering for 1 or 7 selects weekend orders."
                  ]
                },
                outputExample: {
                  outputCode: `order_id | order_date\n---------|------------\n101      | 2023-05-06 (Saturday)\n102      | 2023-05-07 (Sunday)`,
                  explanations: [
                    "Only weekend orders are shown."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Generating monthly sales reports.",
              "Analyzing user activity by hour of day.",
              "Fiscal year calculations based on custom start month.",
              "Identifying records from a specific quarter."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using EXTRACT with an invalid part keyword.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT EXTRACT(DAYS FROM order_date) FROM orders;`,
                    explanation: "DAYS is not a valid part; should be DAY (singular)."
                  },
                  {
                    description: "Correct",
                    code: `SELECT EXTRACT(DAY FROM order_date) FROM orders;`,
                    explanation: "Use DAY (singular) for day of month."
                  }
                ]
              },
              {
                description: "Assuming DAYOFWEEK in MySQL returns Monday as 1.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT DAYOFWEEK('2023-01-02'); -- Expects 1 for Monday, but returns 2 because Sunday=1`,
                    explanation: "MySQL's DAYOFWEEK returns 1 for Sunday, 2 for Monday, ..., 7 for Saturday."
                  },
                  {
                    description: "Correct",
                    code: `-- Use WEEKDAY() for Monday=0, Sunday=6 in MySQL.\nSELECT WEEKDAY('2023-01-02'); -- Returns 0 for Monday`,
                    explanation: "Check the function's convention."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - DATEPART (Transact-SQL) - https://learn.microsoft.com/en-us/sql/t-sql/functions/datepart-transact-sql",
              "PostgreSQL Documentation - Date/Time Functions - EXTRACT - https://www.postgresql.org/docs/current/functions-datetime.html#FUNCTIONS-DATETIME-EXTRACT",
              "MySQL 8.0 Reference Manual - Date and Time Functions - https://dev.mysql.com/doc/refman/8.0/en/date-and-time-functions.html#function_year",
              "Oracle Database SQL Language Reference - EXTRACT - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/EXTRACT.html"
            ]
          }
        ]
      },
      {
        title: "Date Formatting and Parsing",
        definitions: [
          "Functions that convert date values to formatted strings (formatting) and parse strings into date values (parsing).",
          "Formatting functions like DATE_FORMAT (MySQL), TO_CHAR (Oracle, PostgreSQL), and FORMAT (SQL Server) use format specifiers to produce a string representation of a date. Parsing functions like STR_TO_DATE (MySQL), TO_DATE (Oracle, PostgreSQL), and CONVERT (SQL Server) interpret a string according to a format and return a date value.",
          "Formatting is like choosing how to display a date (e.g., 'January 1, 2023' vs '01/01/2023'). Parsing is the reverse: converting a text date like '2023-01-01' into a real date that the database understands."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "MySQL DATE_FORMAT and STR_TO_DATE.",
                  code: `DATE_FORMAT(date, format_string)\nSTR_TO_DATE(str, format_string)`,
                  explanations: [
                    "format_string uses % specifiers: %Y = 4-digit year, %m = month (01-12), %d = day (01-31), etc.",
                    "DATE_FORMAT converts date to string.",
                    "STR_TO_DATE parses string to date."
                  ]
                },
                {
                  description: "PostgreSQL TO_CHAR and TO_DATE.",
                  code: `TO_CHAR(date, format_string)\nTO_DATE(string, format_string)`,
                  explanations: [
                    "format_string uses patterns like YYYY (year), MM (month), DD (day), HH24 (hour), MI (minute), SS (second).",
                    "TO_CHAR formats date; TO_DATE parses string."
                  ]
                },
                {
                  description: "Oracle TO_CHAR and TO_DATE.",
                  code: `TO_CHAR(date, 'format_model')\nTO_DATE(string, 'format_model')`,
                  explanations: [
                    "Format models: YYYY, MM, DD, HH24, MI, SS, etc.",
                    "Can include literals like 'Month DD, YYYY'."
                  ]
                },
                {
                  description: "SQL Server FORMAT and CONVERT.",
                  code: `FORMAT(date, format_string)\nCONVERT(data_type, string, style)  -- style for date conversion`,
                  explanations: [
                    "FORMAT uses .NET format strings (e.g., 'yyyy-MM-dd').",
                    "CONVERT with style codes for common date formats (e.g., 101 = mm/dd/yyyy)."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Format a date as 'Month DD, YYYY' (MySQL).",
                codeExample: {
                  code: `SELECT DATE_FORMAT(order_date, '%M %d, %Y') AS formatted_date\nFROM orders;`,
                  explanations: [
                    "%M = full month name, %d = day of month, %Y = 4-digit year.",
                    "Result: 'January 15, 2023'."
                  ]
                },
                outputExample: {
                  outputCode: `formatted_date\n-----------------\nJanuary 15, 2023\nFebruary 20, 2023`,
                  explanations: [
                    "Dates displayed in a friendly format."
                  ]
                }
              },
              {
                description: "Parse a string into a date (PostgreSQL).",
                codeExample: {
                  code: `SELECT TO_DATE('2023-05-15', 'YYYY-MM-DD') AS parsed_date;`,
                  explanations: [
                    "The format string 'YYYY-MM-DD' matches the input.",
                    "Returns a DATE value."
                  ]
                },
                outputExample: {
                  outputCode: `parsed_date\n------------\n2023-05-15`,
                  explanations: [
                    "The string is converted to a DATE."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Displaying dates in reports according to user locale.",
              "Importing data from CSV files where dates are strings.",
              "Generating file names with current date (e.g., report_20230101.csv).",
              "Converting legacy date formats to standard ones."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using wrong format specifier (e.g., %Y vs %y).",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT DATE_FORMAT(order_date, '%y-%m-%d') FROM orders;`,
                    explanation: "%y gives 2-digit year (e.g., 23) instead of 4-digit. Could be ambiguous."
                  },
                  {
                    description: "Correct",
                    code: `SELECT DATE_FORMAT(order_date, '%Y-%m-%d') FROM orders;`,
                    explanation: "Use %Y for 4-digit year."
                  }
                ]
              },
              {
                description: "Parsing a string with mismatched format causing error.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT STR_TO_DATE('2023/05/15', '%Y-%m-%d');`,
                    explanation: "The string uses '/' while format uses '-'; parsing may fail or return NULL.",
                  },
                  {
                    description: "Correct",
                    code: `SELECT STR_TO_DATE('2023/05/15', '%Y/%m/%d');`,
                    explanation: "Match the format separator exactly."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MySQL 8.0 Reference Manual - DATE_FORMAT - https://dev.mysql.com/doc/refman/8.0/en/date-and-time-functions.html#function_date-format",
              "PostgreSQL Documentation - Data Type Formatting Functions - https://www.postgresql.org/docs/current/functions-formatting.html",
              "Microsoft SQL Server Documentation - FORMAT (Transact-SQL) - https://learn.microsoft.com/en-us/sql/t-sql/functions/format-transact-sql",
              "Oracle Database SQL Language Reference - TO_CHAR, TO_DATE - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/TO_CHAR-datetime.html"
            ]
          }
        ]
      },
      {
        title: "Current Date/Time Retrieval",
        definitions: [
          "Functions that return the current date and/or time from the database system or session.",
          "Current date/time functions include CURRENT_DATE, CURRENT_TIME, CURRENT_TIMESTAMP, NOW(), SYSDATE, GETDATE(), and LOCALTIMESTAMP. They provide the system date/time at the moment of execution, often used for default values, logging, and timestamping rows.",
          "These functions are like looking at a clock: they tell you the current moment. You can use them to automatically record when a row was created or updated."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "SQL standard functions.",
                  code: `CURRENT_DATE\nCURRENT_TIME [ (precision) ]\nCURRENT_TIMESTAMP [ (precision) ]`,
                  explanations: [
                    "CURRENT_DATE returns date only.",
                    "CURRENT_TIME returns time with optional precision (fractional seconds).",
                    "CURRENT_TIMESTAMP returns date and time."
                  ]
                },
                {
                  description: "MySQL/PostgreSQL NOW().",
                  code: `NOW()`,
                  explanations: [
                    "Returns the current date and time as a timestamp.",
                    "Often used as a default value for columns."
                  ]
                },
                {
                  description: "SQL Server GETDATE() and SYSDATETIME().",
                  code: `GETDATE()\nSYSDATETIME()`,
                  explanations: [
                    "GETDATE returns datetime (rounded to 3.33ms).",
                    "SYSDATETIME returns datetime2 with higher precision."
                  ]
                },
                {
                  description: "Oracle SYSDATE and SYSTIMESTAMP.",
                  code: `SYSDATE\nSYSTIMESTAMP`,
                  explanations: [
                    "SYSDATE returns current date and time in server time zone.",
                    "SYSTIMESTAMP includes time zone information."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Insert a row with current timestamp (MySQL).",
                codeExample: {
                  code: `INSERT INTO logs (message, created_at)\nVALUES ('User logged in', NOW());`,
                  explanations: [
                    "NOW() provides the current date and time.",
                    "The created_at column will store the timestamp of insertion."
                  ]
                },
                outputExample: {
                  outputCode: `Query OK, 1 row affected.`,
                  explanations: [
                    "The row is inserted with the current time."
                  ]
                }
              },
              {
                description: "Select records from the last 7 days (SQL Server).",
                codeExample: {
                  code: `SELECT * FROM orders\nWHERE order_date >= DATEADD(day, -7, GETDATE());`,
                  explanations: [
                    "GETDATE() returns current datetime.",
                    "DATEADD subtracts 7 days.",
                    "Filters orders within the last week."
                  ]
                },
                outputExample: {
                  outputCode: `(Rows from the last 7 days are returned)`,
                  explanations: [
                    "The query uses current time to compute the cutoff."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Audit tables that record when a row was created or modified.",
              "Scheduled jobs that compare record timestamps against current time.",
              "Generating reports for 'today' or 'this month'.",
              "Calculating session timeouts based on last activity."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using NOW() in SQL Server where it is not defined.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT NOW();`,
                    explanation: "SQL Server does not have NOW(); use GETDATE() or SYSDATETIME()."
                  },
                  {
                    description: "Correct",
                    code: `SELECT GETDATE();`,
                    explanation: "Use the correct function for the DBMS."
                  }
                ]
              },
              {
                description: "Assuming CURRENT_TIMESTAMP returns date only.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT CURRENT_TIMESTAMP; -- returns '2023-05-15 14:30:00'`,
                    explanation: "It includes both date and time."
                  },
                  {
                    description: "Correct",
                    code: `SELECT CURRENT_DATE; -- returns '2023-05-15'`,
                    explanation: "Use CURRENT_DATE for date only."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - GETDATE (Transact-SQL) - https://learn.microsoft.com/en-us/sql/t-sql/functions/getdate-transact-sql",
              "PostgreSQL Documentation - Date/Time Functions - CURRENT_DATE, NOW - https://www.postgresql.org/docs/current/functions-datetime.html#FUNCTIONS-DATETIME-CURRENT",
              "MySQL 8.0 Reference Manual - Date and Time Functions - NOW - https://dev.mysql.com/doc/refman/8.0/en/date-and-time-functions.html#function_now",
              "Oracle Database SQL Language Reference - SYSDATE, SYSTIMESTAMP - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/SYSDATE.html"
            ]
          }
        ]
      },
      {
        title: "Date Conversion and Casting",
        definitions: [
          "Functions and operators that convert between different date/time data types or between strings and dates.",
          "Casting functions like CAST and CONVERT allow explicit conversion between DATE, TIME, TIMESTAMP, DATETIME, and string types. Some DBMS provide shorthand functions like DATE(), TIME(), and TO_DATE. Conversion ensures compatibility for comparisons, arithmetic, and storage.",
          "Conversion is like translating between languages: you can turn a text '2023-01-01' into a date, or change a datetime into just a date, discarding the time part."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "CAST (standard).",
                  code: `CAST(expression AS target_data_type)`,
                  explanations: [
                    "expression can be a column, literal, or value.",
                    "target_data_type is DATE, TIME, TIMESTAMP, DATETIME, etc.",
                    "Example: CAST('2023-01-01' AS DATE)."
                  ]
                },
                {
                  description: "CONVERT (SQL Server).",
                  code: `CONVERT(data_type, expression [, style])`,
                  explanations: [
                    "style is optional and defines the string format for conversion (e.g., 101 for mm/dd/yyyy).",
                    "Commonly used for date conversions."
                  ]
                },
                {
                  description: "Shorthand functions.",
                  code: `DATE(expression)   -- MySQL: extract date part\nTIME(expression)   -- MySQL: extract time part`,
                  explanations: [
                    "MySQL provides DATE() and TIME() to extract components from DATETIME or string."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Convert a string to date using CAST.",
                codeExample: {
                  code: `SELECT CAST('2023-05-15' AS DATE) AS converted_date;`,
                  explanations: [
                    "The string is parsed as a DATE.",
                    "Result is a date value."
                  ]
                },
                outputExample: {
                  outputCode: `converted_date\n---------------\n2023-05-15`,
                  explanations: [
                    "String converted to DATE."
                  ]
                }
              },
              {
                description: "Extract date part from a DATETIME using DATE() (MySQL).",
                codeExample: {
                  code: `SELECT order_datetime, DATE(order_datetime) AS order_date\nFROM orders;`,
                  explanations: [
                    "DATE() extracts only the date portion, discarding time.",
                    "Useful for grouping by day."
                  ]
                },
                outputExample: {
                  outputCode: `order_datetime       | order_date\n---------------------|------------\n2023-05-15 14:30:00  | 2023-05-15`,
                  explanations: [
                    "Time part removed."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Converting legacy string dates to DATE type during migration.",
              "Truncating timestamps to date for daily aggregation.",
              "Changing time precision for reporting.",
              "Handling date inputs from web forms as strings."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Casting a string with wrong format to DATE.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT CAST('15/05/2023' AS DATE);`,
                    explanation: "The string format may not be recognized; depending on locale, it could fail or misinterpret."
                  },
                  {
                    description: "Correct",
                    code: `SELECT CAST('2023-05-15' AS DATE);`,
                    explanation: "Use ISO standard format for reliable conversion."
                  }
                ]
              },
              {
                description: "Using CONVERT without style and expecting a specific format.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT CONVERT(DATE, '05/15/2023'); -- SQL Server may misinterpret day and month`,
                    explanation: "Without style, SQL Server uses default language date format, which may be ambiguous."
                  },
                  {
                    description: "Correct",
                    code: `SELECT CONVERT(DATE, '05/15/2023', 101); -- 101 specifies mm/dd/yyyy`,
                    explanation: "Use style code to explicitly define format."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - CAST and CONVERT (Transact-SQL) - https://learn.microsoft.com/en-us/sql/t-sql/functions/cast-and-convert-transact-sql",
              "PostgreSQL Documentation - Type Conversion - https://www.postgresql.org/docs/current/typeconv.html",
              "MySQL 8.0 Reference Manual - Cast Functions and Operators - https://dev.mysql.com/doc/refman/8.0/en/cast-functions.html",
              "Oracle Database SQL Language Reference - CAST - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/CAST.html"
            ]
          }
        ]
      },
      {
        title: "Date Comparison and Range Queries",
        definitions: [
          "Techniques for comparing date values using operators (>, <, =, BETWEEN) and handling date boundaries, time components, and inclusive/exclusive ranges.",
          "Date comparison involves using standard comparison operators on date/time data types. Queries often filter rows within a date range. The presence of a time component in DATETIME/TIMESTAMP requires careful handling to avoid missing rows at the boundaries. Functions like DATE() or casting to DATE can truncate time for simpler comparisons.",
          "Comparing dates is like asking 'is this date after another?' or 'does it fall between two dates?'. You need to be careful about whether the range includes the endpoints and whether times are involved."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic comparison operators.",
                  code: `date1 = date2\ndate1 > date2\ndate1 BETWEEN start_date AND end_date`,
                  explanations: [
                    "Standard SQL operators work with date types.",
                    "BETWEEN is inclusive: start_date <= value <= end_date."
                  ]
                },
                {
                  description: "Half-open interval pattern.",
                  code: `WHERE event_date >= '2023-01-01' AND event_date < '2023-02-01'`,
                  explanations: [
                    "Includes all rows from Jan 1 up to (but not including) Feb 1.",
                    "Works regardless of time component if event_date is DATE.",
                    "If event_date is DATETIME, this includes all times on Jan 31 but not Feb 1 00:00."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Select orders placed in January 2023 using half-open interval.",
                codeExample: {
                  code: `SELECT order_id, order_date\nFROM orders\nWHERE order_date >= '2023-01-01' AND order_date < '2023-02-01';`,
                  explanations: [
                    "The start of range is inclusive, end is exclusive.",
                    "Works for DATE or DATETIME; if DATETIME, includes all times on Jan 31 up to midnight Feb 1.",
                    "Using < instead of <= avoids missing rows with time after midnight."
                  ]
                },
                outputExample: {
                  outputCode: `order_id | order_date\n---------|------------\n1        | 2023-01-05\n2        | 2023-01-31 23:59:59`,
                  explanations: [
                    "All January orders are returned."
                  ]
                }
              },
              {
                description: "Compare dates to find overdue tasks.",
                codeExample: {
                  code: `SELECT task_id, task_name\nFROM tasks\nWHERE due_date < CURRENT_DATE;`,
                  explanations: [
                    "due_date is compared with today's date.",
                    "Tasks with due_date before today are considered overdue.",
                    "If due_date has no time, comparison is at midnight."
                  ]
                },
                outputExample: {
                  outputCode: `task_id | task_name\n--------|--------------\n5       | Submit report\n7       | Pay invoice`,
                  explanations: [
                    "Overdue tasks listed."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Reporting sales for a specific month or quarter.",
              "Finding expired subscriptions.",
              "Scheduling maintenance windows based on start/end times.",
              "Analyzing user activity between two timestamps."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using BETWEEN with DATETIME and missing rows at the end of the day.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT * FROM events\nWHERE event_time BETWEEN '2023-01-01' AND '2023-01-31';`,
                    explanation: "This includes only up to '2023-01-31 00:00:00', excluding all events on Jan 31 after midnight."
                  },
                  {
                    description: "Correct",
                    code: `SELECT * FROM events\nWHERE event_time >= '2023-01-01' AND event_time < '2023-02-01';`,
                    explanation: "The half-open interval includes all times on Jan 31."
                  }
                ]
              },
              {
                description: "Comparing a date string in a non-sortable format.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT * FROM orders WHERE order_date > '01/02/2023';`,
                    explanation: "The string format may be interpreted as Jan 2 or Feb 1 depending on locale; also string comparison may not be chronological."
                  },
                  {
                    description: "Correct",
                    code: `SELECT * FROM orders WHERE order_date > '2023-01-02';`,
                    explanation: "Use ISO format to avoid ambiguity."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "SQL Date Comparison - General Concepts - https://www.w3schools.com/sql/sql_dates.asp",
              "Microsoft SQL Server Documentation - Date and Time Data Types and Functions - https://learn.microsoft.com/en-us/sql/t-sql/functions/date-and-time-data-types-and-functions-transact-sql",
              "PostgreSQL Documentation - Date/Time Types - https://www.postgresql.org/docs/current/datatype-datetime.html",
              "MySQL 8.0 Reference Manual - Date and Time Types - https://dev.mysql.com/doc/refman/8.0/en/date-and-time-types.html"
            ]
          }
        ]
      }
    ]
  }
]