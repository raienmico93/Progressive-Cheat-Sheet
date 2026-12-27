import { type Components } from "../../../../components/Documentation"

export const SQLExpressions: Components[] = [
    {
        title: 'What is SQL Expressions?', definitions: [
            'An **SQL Expression** is a combination of values, column names, operators, and functions that SQL evaluates to produce a result.',
            'SQL expressions are used to perform calculations, compare values, manipulate data, evaluate conditions, and generate computed results when executing SQL statements.',
            <ul>Expressions can be used in different parts of SQL statements, including:
                <li>`SELECT` – to calculate or display computed values.</li>
                <li>`WHERE` – to filter records based on conditions.</li>
                <li>`ORDER BY` – to sort records using expressions.</li>
                <li>`HAVING` – to filter grouped results.</li>
                <li>`UPDATE` – to calculate new column values.</li>
                <li>`SET` – to assign values to variables.</li>
            </ul>
        ], example: {
            codeExample: {code: `SELECT price * quantity AS total\nFROM orders;`}, explanations: [
                'In this example, `price * quantity` is an SQL expression that multiplies the price by the quantity to calculate the total.',
                'According to the MySQL documentation, expressions can contain literals, identifiers, variables, functions, operators, and other expressions.'
            ]
        }
    }, {
        title: 'Components of SQL Expressions', definition: 'An SQL expression consists of different components that work together to produce a result.', table: {
            th: ['Component', 'Definition', 'Example'], td: [
                ['Literal', 'A fixed value written directly in SQL.', '`100`, `\'John\'`'],
                ['Identifier', 'A name referring to a database object, such as a column.', '`price`, `student_name`'],
                ['Operator', 'A symbol or keyword that performs an operation.', '`+`, `-`, `=`, `AND`'],
                ['Function', 'A predefined operation that processes values.', '`SUM()`, `UPPER()`'],
                ['Parentheses', 'Group expressions and control evaluation order.', '`(10 + 5) * 2`'],
                ['Keyword', 'A reserved SQL word used to define an operation or condition.', '`CASE`, `WHEN`, `THEN`']
            ]
        }, lists: [{example: {
            syntax: {codeSyntax: `SELECT (price * quantity) + tax AS final_total\nFROM orders;`, explanations: [
                '`price`, `quantity`, and `tax` – identifiers.',
                '`*` and `+` – arithmetic operators.',
                '`( )` – parentheses.',
                '`final_total` – column alias.',
                '`SELECT` and `FROM` – SQL keywords.'
            ]}
        }}]
    }, {
        title: 'Types of SQL Expressions', definition: 'The following are common categories of SQL expressions, using MySQL syntax for the examples.', lists: [
            {
                title: 'A. Arithmetic Expressions', definitions: [
                    'Arithmetic expressions perform mathematical calculations using numeric values or numeric columns.',
                    <ul>Common arithmetic operators:
                        <li><strong>+</strong> (Addition) - Adds two values.</li>
                        <li><strong>-</strong> (Subtraction) - Subtracts one value from another.</li>
                        <li><strong>*</strong> (Multiplication) - Multiplies two values.</li>
                        <li><strong>/</strong> (Division) - Divides one value by another.</li>
                        <li><strong>%</strong> (Modulus) - Returns the remainder of division.</li>
                        <li><strong>DIV</strong> (Integer division) - Returns the integer quotient.</li>
                    </ul>
                ], examples: [
                    {
                        syntax: {codeSyntax: `SELECT expression AS alias\nFROM table_name;`},
                        codeExample: {code: `SELECT 20 + 10 AS addition;`},
                        outputExample: {outputCode: `| addition |\n| -------- |\n| 30       |`},
                        explanation: 'The `+` operator adds 20 and 10, producing 30.'
                    }, {
                        codeExample: {code: `SELECT
    100 - 25 AS subtraction,
    10 * 5 AS multiplication,
    20 / 4 AS division,
    10 % 3 AS remainder;`},
                        outputExample: {outputCode: `| subtraction | multiplication | division | remainder |
| ----------- | -------------- | -------- | --------- |
| 75          | 50             | 5.0000   | 1         |`},
                        explanations: [
                            '`100 - 25` produces 75.',
                            '`10 * 5` produces 50.',
                            '`20 / 4` produces 5.',
                            '`10 % 3` produces 1 because 3 goes into 10 three times with a remainder of 1.'
                        ]
                    }
                ]
            }, {
                title: 'B. Comparison Expressions', definitions: [
                    'Comparison expressions compare two values and produce a logical result, generally TRUE, FALSE, or UNKNOWN (when NULL is involved).',
                    <ul>Common comparison operators:
                        <li><strong>=</strong>= - Equal to</li>
                        <li><strong>!=</strong>!= - Not equal to</li>
                        <li><strong>{'<>'}</strong> - Not equal to</li>
                        <li><strong>{'>'}</strong>  - Greater than</li>
                        <li><strong>{'<'}</strong>  - Less than</li>
                        <li><strong>{'>='}</strong> - Greater than or equal to</li>
                        <li><strong>{'<='}</strong> - Less than or equal to</li>
                    </ul>
                ], 
                examples: [
                    {
                        syntax: {codeSyntax: `SELECT expression1 comparison_operator expression2 AS result;`},
                        codeExample: {code: `SELECT
    50 > 30 AS greater_than,
    20 < 10 AS less_than,
    100 = 100 AS equal_to,
    50 != 50 AS not_equal;`},
                        outputExample: {outputCode: `| greater_than | less_than | equal_to | not_equal |
| ------------ | --------- | -------- | --------- |
| 1            | 0         | 1        | 0         |`, explanations: [
                            '`50 > 30` is TRUE, represented by 1.',
                            '`20 < 10` is FALSE, represented by 0.',
                            '`100 = 100` is TRUE, represented by 1.',
                            '`50 != 50` is FALSE, represented by 0.'
                        ]}, explanation: 'MySQL commonly represents Boolean results as 1 for TRUE and 0 for FALSE.'
                    }
                ]
            }, {
                title: 'Logical Expressions', definitions: [
                    'Logical expressions combine multiple conditions or reverse a condition to determine whether a record meets specified requirements.',
                    <ul>Common logical operators:
                        <li><strong>AND</strong> - TRUE when both conditions are TRUE.</li>
                        <li><strong>OR</strong>  - TRUE when at least one condition is TRUE.</li>
                        <li><strong>NOT</strong> - Reverses a logical condition.</li>
                        <li><strong>XOR</strong> - TRUE when exactly one condition is TRUE.</li>
                    </ul>
                ], 
                examples: [
                    {
                        syntax: {codeSyntax: `SELECT *
FROM table_name
WHERE condition1 AND condition2;`},
                        codeExample: {code: `SELECT
    (10 > 5 AND 20 > 10) AS and_result,
    (10 > 5 OR 20 < 10) AS or_result,
    NOT (10 > 5) AS not_result;`},
                        outputExample: {outputCode: `| and_result | or_result | not_result |
| ---------- | --------- | ---------- |
| 1          | 1         | 0          |`},
                        explanations: [
                            '`AND` returns TRUE because both conditions are TRUE.',
                            '`OR` returns TRUE because at least one condition is TRUE.',
                            '`NOT` reverses TRUE into FALSE.'
                        ]
                    }
                ]
            }, {
                title: 'D. String Expressions', definitions: [
                    'String expressions manipulate, combine, or process text values using string operators and functions.',
                    <ul>Common string functions:
                        <li><strong>CONCAT()</strong> - Combines strings.</li>
                        <li><strong>UPPER()</strong> - Converts text to uppercase.</li>
                        <li><strong>LOWER()</strong> - Converts text to lowercase.</li>
                        <li><strong>LENGTH()</strong> - Returns the string length in bytes.</li>
                        <li><strong>SUBSTRING()</strong> - Extracts part of a string.</li>
                        <li><strong>TRIM()</strong> - Removes leading and trailing spaces.</li>
                    </ul>
                ], examples: [
                    {
                        syntax: {codeSyntax: `SELECT FUNCTION_NAME(value) AS alias;`},
                        codeExample: {code: `SELECT
    CONCAT('John', ' ', 'Smith') AS fullname,
    UPPER('hello') AS uppercase_text,
    LOWER('WORLD') AS lowercase_text,
    LENGTH('Hello') AS text_length,
    SUBSTRING('Programming', 1, 7) AS extracted_text;`},
                        outputExample: {outputCode: `| fullname   | uppercase_text | lowercase_text | text_length | extracted_text |
| ---------- | -------------- | -------------- | ----------- | -------------- |
| John Smith | HELLO          | world          | 5           | Program        |`},
                        explanations: [
                            '`CONCAT()` combines three strings.',
                            '`UPPER()` converts letters to uppercase.',
                            '`LOWER()` converts letters to lowercase.',
                            '`LENGTH()` counts the bytes in the string. Here, each character uses one byte.',
                            '`SUBSTRING()` extracts seven characters starting from position 1.'
                        ]
                    }
                ]
            }, {
                title: 'E. Aggregate Expressions', definitions: [
                    'Aggregate expressions use aggregate functions to calculate a single result from multiple rows or records.',
                    <ul>Common aggregate functions:
                        <li><strong>SUM()</strong> - Calculates the total.</li>
                        <li><strong>AVG()</strong> - Calculates the average.</li>
                        <li><strong>COUNT()</strong> - Counts records or non-NULL values, depending on its argument.</li>
                        <li><strong>MAX()</strong> - Retrieves the highest value.</li>
                        <li><strong>MIN()</strong> - Retrieves the lowest value.</li>
                    </ul>
                ], 
                examples: [
                    {
                        syntax: {codeSyntax: `SELECT\n    AGGREGATE_FUNCTION(column_name)\nFROM table_name;`},
                        codeExamples: [
                            {description: 'Example table: `students`', code: `| id | name  | grade |
| -- | ----- | ----- |
| 1  | John  | 90    |
| 2  | Mary  | 85    |
| 3  | Alex  | 95    |
| 4  | Sarah | 80    |`},
                            {description: 'SQL expression', code: `SELECT
    SUM(grade)   AS total_grade,
    AVG(grade)   AS average_grade,
    COUNT(grade) AS total_students,
    MAX(grade)   AS highest_grade,
    MIN(grade)   AS lowest_grade
FROM students;`}
                        ],
                        outputExample: {outputCode: `| total_grade | average_grade | total_students | highest_grade | lowest_grade |
| ----------- | ------------- | -------------- | ------------- | ------------ |
| 350         | 87.5          | 4              | 95            | 80           |`},
                        explanations: [
                            '`SUM(grade)` adds all grades.',
                            '`AVG(grade)` calculates the average grade.',
                            '`COUNT(grade)` counts the non-NULL grade values.',
                            '`MAX(grade)` retrieves the highest grade.',
                            '`MIN(grade)` retrieves the lowest grade.'
                        ]
                    }
                ]
            }, {
                title: 'F. Conditional Expressions (**`CASE`**)', definitions: [
                    'A CASE expression evaluates conditions and returns a corresponding value depending on which condition is TRUE.',
                    'It works similarly to an if-else structure in programming.'
                ], 
                examples: [
                    {
                        syntax: {codeSyntax: `CASE
    WHEN condition1 THEN result1
    WHEN condition2 THEN result2
    ELSE default_result
END`, explanations: [
                            '**`CASE`** - Starts the conditional expression.',
                            '**`WHEN`** - Specifies a condition to evaluate.',
                            '**`THEN`** - Specifies the result if the condition is TRUE.',
                            '**`ELSE`** - Specifies the default result if no condition is TRUE.',
                            '**`END`** - Ends the CASE expression.'
                        ]}, codeExample: {code: `SELECT
    name,
    grade,
    CASE
        WHEN grade >= 90 THEN 'Excellent'
        WHEN grade >= 85 THEN 'Very Good'
        WHEN grade >= 80 THEN 'Good'
        ELSE 'Needs Improvement'
    END AS remarks
FROM students;`},
                        outputExample: {outputCode: `| name  | grade | remarks   |
| ----- | ----- | --------- |
| John  | 90    | Excellent |
| Mary  | 85    | Very Good |
| Alex  | 95    | Excellent |
| Sarah | 80    | Good      |`, explanations: [
                                'Grades of 90 or higher receive `Excellent`.',
                                'Grades of 85 or higher receive `Very Good` if the first condition is not met.',
                                'Grades of 80 or higher receive `Good` if the earlier conditions are not met.',
                                'Other grades receive `Needs Improvement`.'
                            ]},
                        explanation: 'SQL evaluates CASE conditions in order and returns the result of the first matching condition.'
                    }
                ]
            }, {
                title: 'G. NULL Expressions', definitions: [
                    'NULL expressions check whether a column or value contains NULL, which represents missing, unknown, or unavailable information.',
                    <ul>The main operators are:
                        <li>`IS NULL` – Checks whether a value is NULL.</li>
                        <li>`IS NOT NULL` – Checks whether a value is not NULL.</li>
                    </ul>
                ], 
                examples: [
                    {
                        syntax: {codeSyntax: `SELECT *\nFROM table_name\nWHERE column_name IS NULL;`},
                        codeExamples: [
                            {description: 'Example table: `students`', code: `| id | name  | email           |
| -- | ----- | --------------- |
| 1  | John  | john\@gmail.com |
| 2  | Mary  | NULL            |
| 3  | Alex  | alex\@gmail.com |
| 4  | Sarah | NULL            |`},
                            {description: 'SQL expression', code: `SELECT name, email
FROM students
WHERE email IS NULL;`}
                        ], outputExample: {outputCode: `| name  | email |
| ----- | ----- |
| Mary  | NULL  |
| Sarah | NULL  |`},
                        explanation: 'The `IS NULL` operator selects only students whose email field contains NULL.'
                    }, {
                        description: 'To retrieve students with available email addresses, use',
                        codeExample: {code: `SELECT name, email\nFROM students\nWHERE email IS NOT NULL;`},
                        outputExample: {outputCode: `| name | email           |
| ---- | --------------- |
| John | john\@gmail.com |
| Alex | alex\@gmail.com |`},
                        explanation: '**Important:** Do not use `= NULL` to check for NULL values. Use `IS NULL` or `IS NOT NULL`.'
                    }
                ]
            }, {
                title: 'H. BETWEEN Expressions', definition: 'The BETWEEN expression checks whether a value falls within a specified range. The range includes both its minimum and maximum values.', 
                examples: [
                    {
                        syntax: {codeSyntax: `SELECT *
FROM table_name
WHERE column_name BETWEEN value1 AND value2;`},
                        codeExample: {code: `SELECT name, grade
FROM students
WHERE grade BETWEEN 85 AND 95;`},
                        outputExample: {outputCode: `| name | grade |
| ---- | ----- |
| John | 90    |
| Mary | 85    |
| Alex | 95    |`},
                        explanation: 'The `BETWEEN 85 AND 95` expression retrieves students whose grades are between 85 and 95, including 85 and 95.'
                    }
                ]
            }, {
                title: 'I. IN Expressions', definition: 'The IN expression checks whether a value matches any value in a specified list or returned set of values.', 
                examples: [
                    {
                        syntax: {codeSyntax: `SELECT *
FROM table_name
WHERE column_name IN (value1, value2, value3);`},
                        codeExample: {code: `SELECT name, grade
FROM students
WHERE grade IN (90, 95);`},
                        outputExample: {outputCode: `| name | grade |
| ---- | ----- |
| John | 90    |
| Alex | 95    |`},
                        explanation: 'The IN expression retrieves students whose grades match either 90 or 95.'
                    }, {
                        description: 'Additional syntax',
                        codeExample: {code: `WHERE grade NOT IN (90, 95);`, explanation: 'This retrieves records whose grades are not 90 or 95.'}
                    }
                ]
            }, {
                title: 'J. LIKE Expressions', definitions: [
                    'The LIKE expression searches for text values that match a specified pattern. It is commonly used for searching records based on partial text.',
                    <ul>Common wildcard characters:
                        <li><strong><code>%</code></strong> - Matches zero or more characters. (`'J%'` )</li>
                        <li><strong><code>_</code></strong> - Matches exactly one character.   (`'J_n'`)</li>
                    </ul>
                ], 
                examples: [
                    {
                        syntax: {codeSyntax: `SELECT *
FROM table_name
WHERE column_name LIKE 'pattern';`},
                        codeExample: {code: `SELECT name
FROM students
WHERE name LIKE 'J%';`},
                        outputExample: {outputCode: `| name |\n| ---- |\n| John |`},
                        explanation: 'The `\'J%\'` pattern retrieves names that begin with the letter J, followed by zero or more characters.'
                    }, {
                        codeExample: {code: `SELECT name
FROM students
WHERE name LIKE '%a';`},
                        outputExample: {outputCode: `| name  |\n| ----- |\n| Sarah |`},
                        explanation: 'This retrieves names that end with the letter `a`.'
                    }
                ]
            }, {
                title: 'K. Date and Time Expressions', definitions: [
                    'Date and time expressions perform operations involving dates, times, and intervals. They are useful for calculating dates, retrieving current dates, and determining time differences.',
                    <ul>Common date and time functions:
                        <li><strong>CURDATE()</strong> - Returns the current date.</li>
                        <li><strong>NOW()</strong> - Returns the current date and time.</li>
                        <li><strong>YEAR()</strong> - Extracts the year. </li>
                        <li><strong>MONTH()</strong> - Extracts the month.</li>
                        <li><strong>DAY()</strong> - Extracts the day of the month. </li>
                        <li><strong>DATE_ADD()</strong> - Adds a time interval to a date.</li>
                        <li><strong>DATE_SUB()</strong> - Subtracts a time interval from a date.</li>
                        <li><strong>DATEDIFF()</strong> - Calculates the difference between two dates in days.</li>
                    </ul>
                ], 
                examples: [
                    {
                        syntax: {codeSyntax: `SELECT DATE_FUNCTION(date_value);`},
                        description: 'Extract the year',
                        codeExample: {code: `SELECT YEAR('2026-12-17') AS year;`},
                        outputExample: {outputCode: `| year |\n| ---- |\n| 2026 |`},
                        explanation: 'The `YEAR()` function extracts the year portion of the given date.'
                    }, {
                        description: 'Add days to a date',
                        codeExample: {code: `SELECT DATE_ADD(
    '2026-12-17',
    INTERVAL 5 DAY
) AS new_date;`},
                        outputExample: {outputCode: `| new_date   |\n| ---------- |\n| 2026-12-22 |`},
                        explanation: 'The `DATE_ADD()` function adds five days to December 17, 2026.'
                    }, {
                        description: 'Calculate the difference between dates',
                        codeExample: {code: `SELECT DATEDIFF(
    '2026-12-17',
    '2026-12-10'
) AS days_difference;`},
                        outputExample: {outputCode: `| days_difference |\n| --------------- |\n| 7               |`},
                        explanation: 'The `DATEDIFF()` function calculates the number of days between the two dates.'
                    }
                ]
            }, {
                title: 'L. Subquery Expressions', definition: 'A subquery expression is an SQL query placed inside another SQL statement. It allows the result of one query to be used by another query.', 
                examples: [
                    {
                        syntax: {codeSyntax: `SELECT column_name
FROM table_name
WHERE column_name comparison_operator (
    SELECT column_name
    FROM another_table
    WHERE condition
);`},
                        codeExamples: [
                            {description: 'Example tables: `students`', code: `| id | name  | grade |
| -- | ----- | ----- |
| 1  | John  | 90    |
| 2  | Mary  | 85    |
| 3  | Alex  | 95    |
| 4  | Sarah | 80    |`},
                            {description: 'SQL expression', code: `SELECT name, grade
FROM students
WHERE grade > (
    SELECT AVG(grade)
    FROM students
);`}
                        ], outputExample: {outputCode: `| name | grade |\n| ---- | ----- |\n| John | 90    |\n| Alex | 95    |`},
                        explanations: [
                            'The inner query calculates the average grade, which is 87.5.',
                            'The outer query compares every student\'s grade with 87.5.',
                            'Only students with grades greater than 87.5 are displayed.'
                        ]
                    }
                ]
            }, {
                title: 'M. CAST Expressions', definitions: [
                    'A CAST expression converts a value from one data type into another data type.',
                    'It is useful when performing calculations or comparisons involving different data types.'
                ], 
                examples: [
                    {
                        syntax: {codeSyntax: `CAST(expression AS data_type)`, explanations: [
                            '`CAST` – Conversion function.',
                            '`expression` – Value to convert.',
                            '`AS` – Specifies the target data type.',
                            '`data_type` – Desired data type.'
                        ]}, codeExample: {code: `SELECT CAST('100' AS UNSIGNED) + 50 AS total;`},
                        outputExample: {outputCode: `| total |\n| ----- |\n| 150   |`},
                        explanations: [
                            '`\'100\'` is initially a string.',
                            '`CAST(\'100\' AS UNSIGNED)` converts it into an unsigned integer.',
                            'The addition operator adds 50.',
                            'The final result is 150.'
                        ]
                    }
                ]
            }
        ]
    }, {
        title: 'SQL Expressions Used in Different SQL Clauses', definition: 'SQL expressions are not limited to mathematical calculations. They can also be placed in different clauses to retrieve and manipulate database information.', 
        lists: [
            {
                title: 'A. Expression in SELECT', definition: 'Displays calculated or processed values in query results.', example: {
                    codeExample: {code: `SELECT
    name,
    grade,
    grade + 5 AS adjusted_grade
FROM students;`},
                    outputExample: {outputCode: `| name  | grade | adjusted_grade |
| ----- | ----- | -------------- |
| John  | 90    | 95             |
| Mary  | 85    | 90             |
| Alex  | 95    | 100            |
| Sarah | 80    | 85             |`}, 
                    explanation: 'The expression `grade + 5` adds five points to every student\'s grade in the displayed result. It does not update the original database values.'
                }
            }, {
                title: 'B. Expression in WHERE', definition: 'Filters records according to a specified condition.', example: {
                    codeExample: {code: `SELECT *
FROM students
WHERE grade >= 85;`},
                    outputExample: {outputCode: `| id | name | grade |
| -- | ---- | ----- |
| 1  | John | 90    |
| 2  | Mary | 85    |
| 3  | Alex | 95    |`}, 
                    explanation: 'Only students with grades greater than or equal to 85 are displayed.'
                }
            }, {
                title: 'C. Expression in ORDER BY', definition: 'Sorts records using a column or calculated expression.', example: {
                    codeExample: {code: `SELECT name, grade
FROM students
ORDER BY grade DESC;`},
                    outputExample: {outputCode: `| name  | grade |
| ----- | ----- |
| Alex  | 95    |
| John  | 90    |
| Mary  | 85    |
| Sarah | 80    |`}, 
                    explanation: 'The `DESC` keyword sorts grades from highest to lowest.'
                }
            }, {
                title: 'D. Expression in HAVING', definition: 'Filters grouped records using a condition involving aggregate results.', example: {
                    codeExamples: [
                        {description: 'Example table: `enrollments`', code: `| id | course | student |
| -- | ------ | ------- |
| 1  | BSIT   | John    |
| 2  | BSIT   | Mary    |
| 3  | BSCS   | Alex    |
| 4  | BSIT   | Sarah   |
| 5  | BSCS   | Mark    |`},
                        {description: 'SQL expression', code: `SELECT
    course,
    COUNT(*) AS total_students
FROM enrollments
GROUP BY course
HAVING COUNT(*) >= 3;`}
                    ],
                    outputExample: {outputCode: `| course | total_students |\n| ------ | -------------- |\n| BSIT   | 3              |`}, 
                    explanations: [
                        '`GROUP BY course` groups students according to their courses.',
                        '`COUNT(*)` counts the students in each course.',
                        '`HAVING COUNT(*) >= 3` displays only courses with at least three students.'
                    ]
                }
            }, {
                title: 'E. Expression in UPDATE', definition: 'Uses an expression to calculate and assign a new value to an existing column.', example: {
                    codeExample: {code: `UPDATE students
SET grade = grade + 5
WHERE name = 'Mary';`},
                    outputExample: {description: 'Output after executing the statement', outputCode: `| id | name  | grade |
| -- | ----- | ----- |
| 1  | John  | 90    |
| 2  | Mary  | 90    |
| 3  | Alex  | 95    |
| 4  | Sarah | 80    |`}, 
                    explanations: [
                        '`UPDATE students` specifies the table to modify.',
                        '`SET grade = grade + 5` adds five to the existing grade.',
                        '`WHERE name = \'Mary\'` ensures that only Mary\'s record is updated.',
                        'Unlike a SELECT expression, this statement changes the stored database value.'
                    ]
                }
            }
        ]
    }, {
        title: 'SQL Expression Syntax Summary / Cheat Sheet', definition: 'The following table summarizes the common SQL expressions, their syntax, and their purposes.', table: {
            th: ['Type', 'Syntax / Example', 'Purpose'], td: [
                ['Arithmetic', '`price * quantity`', 'Performs calculations.'],
                ['Comparison', '`age >= 18`', 'Compares values.'],
                ['Logical', '`age >= 18 AND status = \'Active\'`', 'Combines conditions.'],
                ['String', '`CONCAT(first_name, last_name)`', 'Combines text.'],
                ['Aggregate', '`SUM(price)`', 'Calculates totals.'],
                ['Conditional', '`CASE WHEN grade >= 90 THEN \'Excellent\' END`', 'Evaluates conditions.'],
                ['NULL', '`email IS NULL`', 'Checks missing values.'],
                ['BETWEEN', '`grade BETWEEN 80 AND 100`', 'Checks a range.'],
                ['IN', '`course IN (\'BSIT\', \'BSCS\')`', 'Checks multiple possible values.'],
                ['LIKE', '`name LIKE \'J%\'`', 'Searches text patterns.'],
                ['Date and Time', '`DATE_ADD(date, INTERVAL 5 DAY)`', 'Performs date calculations.'],
                ['Subquery', '`grade > (SELECT AVG(grade) FROM students)`', 'Uses another query\'s result.'],
                ['CAST', '`CAST(\'100\' AS UNSIGNED)`', 'Converts data types.']
            ]
        }
    }, {
        title: 'Important Differences Between SQL Expressions', table: {
            th: ['SQL expression', 'Main difference'], td: [
                ['Arithmetic vs. Comparison', 'Arithmetic calculates numeric results; comparison evaluates relationships between values.'],
                ['Comparison vs. Logical', 'Comparison evaluates individual conditions; logical expressions combine conditions.'],
                ['WHERE vs. HAVING', 'WHERE filters individual records; HAVING filters grouped results.'],
                ['SUM() vs. COUNT()', 'SUM() calculates a numeric total; COUNT() counts records or non-NULL values.'],
                ['BETWEEN vs. IN', 'BETWEEN checks a continuous range; IN checks membership in a specified list.'],
                ['LIKE vs. IN', 'LIKE searches text patterns; IN checks exact membership.'],
                ['IS NULL vs. = NULL', 'IS NULL correctly checks for NULL; = NULL does not perform a valid NULL check.'],
                ['CASE vs. IF()', 'CASE supports multiple conditions; IF() evaluates one condition with two possible results in MySQL.'],
                ['SELECT expression vs. UPDATE expression', 'SELECT displays calculated results; UPDATE modifies stored data.']
            ]
        }
    }, {
        title: 'Operator Precedence in SQL Expressions', definition: 'Operator precedence determines the order in which SQL evaluates operators within an expression.', examples: [
            {
                codeExample: {code: `SELECT 10 + 5 * 2 AS result;`},
                outputExample: {outputCode: `| result |\n| ------ |\n| 20     |`},
                explanation: <ul>Multiplication has higher precedence than addition.
                    <li>`5 * 2 = 10`</li>
                    <li>`10 + 10 = 20`</li>
                </ul>
            }, {
                description: 'To change the evaluation order, use parentheses.',
                codeExample: {code: `SELECT (10 + 5) * 2 AS result;`},
                outputExample: {outputCode: `| result |\n| ------ |\n| 30     |`},
                explanations: ['`10 + 5 = 15`','`15 * 2 = 30`']
            }
        ], lists: [
            {title: 'General MySQL operator precedence', definitions: [
                <ol>From higher to lower precedence:
                    <li>Parenthesized expressions and unary operators.</li>
                    <li>Multiplication, division, and modulus.</li>
                    <li>Addition and subtraction.</li>
                    <li>Comparison operators.</li>
                    <li>`NOT`</li>
                    <li>`AND`</li>
                    <li>`XOR`</li>
                    <li>`OR`</li>
                </ol>,
                'The exact precedence rules include additional operators and depend on SQL mode in some cases.'
            ]}
        ]
    }, {
        title: 'Complete SQL Expression Example', definition: '**Scenario:** A school wants to generate a student report containing each student\'s name, grade, calculated bonus, and performance remarks.', lists: [
            {
                header: 'Step 1. Create the table', example: {
                    codeExample: {code: `CREATE TABLE students (
    id INT PRIMARY KEY,
    name VARCHAR(100),
    grade DECIMAL(5,2)
);`}
                }
            }, {
                header: 'Step 2. Insert sample records', example: {
                    codeExample: {code: `INSERT INTO students 
    (id, name, grade)
VALUES
    (1, 'John', 90),
    (2, 'Mary', 85),
    (3, 'Alex', 95),
    (4, 'Sarah', 80),
    (5, 'Mark', 75);`}
                }
            }, {
                header: 'Step 3. Execute SQL expressions', example: {
                    codeExample: {code: `SELECT
    name,
    grade,
    grade + 5 AS bonus_grade,
    CASE
        WHEN grade >= 90 THEN 'Excellent'
        WHEN grade >= 85 THEN 'Very Good'
        WHEN grade >= 80 THEN 'Good'
        ELSE 'Needs Improvement'
    END AS remarks
FROM students
WHERE grade >= 80
ORDER BY grade DESC;`}
                }
            }, {
                header: 'Step 4. Expected output', example: {
                    outputExample: {outputCode: `Query executed successfully\n
| name  | grade | bonus_grade | remarks   |
| ----- | ----- | ----------- | --------- |
| Alex  | 95    | 100         | Excellent |
| John  | 90    | 95          | Excellent |
| Mary  | 85    | 90          | Very Good |
| Sarah | 80    | 85          | Good      |`, explanations: [
                        '**`grade + 5`** - Arithmetic expression that adds five points to the grade.',
                        '**`CASE WHEN`** - Conditional expression that determines the student\'s remarks.',
                        '**`WHERE grade >= 80`** - Comparison expression that filters students with grades of at least 80.',
                        '**`ORDER BY grade DESC`** - Sorts the students from highest to lowest grade.',
                        '**`AS bonus_grade`** - Gives the calculated column a descriptive alias.',
                        '**`AS remarks`** - Gives the conditional result a descriptive alias.'
                    ]}, explanation: '**Overall explanation:** This query combines arithmetic, conditional, comparison, and sorting expressions to produce a student performance report. It displays only students with grades of at least 80 and arranges their records from highest to lowest grade.'
                }
            }
        ]
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'SQL expressions are combinations of values, operators, identifiers, and functions that produce results.',
            'Arithmetic expressions perform mathematical calculations.',
            'Comparison expressions compare two values.',
            'Logical expressions combine multiple conditions.',
            'String expressions manipulate text values.',
            'Aggregate expressions summarize multiple records.',
            'CASE expressions evaluate conditions and return corresponding results.',
            'NULL expressions check for missing or unknown values.',
            'BETWEEN and IN expressions filter records based on ranges or specified values.',
            'LIKE expressions search for text patterns.',
            'Date and time expressions perform date-related calculations.',
            'Subquery expressions use the results of another SQL query.',
            'CAST expressions convert values from one data type to another.',
            'SQL expressions can be used in SELECT, WHERE, ORDER BY, HAVING, and UPDATE statements.'
        ]
    }, {
        title: 'References', references: [
            '[MySQL – Expressions](https://dev.mysql.com/doc/refman/26.7/en/expressions.html?utm_source=chatgpt.com) — Expression definitions, syntax, and components.',
            '[MySQL – Functions and Operators](https://dev.mysql.com/doc/refman/26.7/en/functions.html?utm_source=chatgpt.com) — Arithmetic, comparison, logical, string, and other operators.',
            '[MySQL – Flow Control Functions](https://dev.mysql.com/doc/refman/26.7/en/flow-control-functions.html?ff=nopfpls\&utm_source=chatgpt.com) — CASE and conditional expressions.',
            '[MySQL – Operator Precedence](https://dev.mysql.com/doc/refman/8.0/en/operator-precedence.html?utm_source=chatgpt.com) — Rules for evaluating expressions.'
        ]
    }
]
/*
Technical note: This research uses MySQL syntax. Some functions, operators, and data type names may differ in PostgreSQL, SQL Server, Oracle, and SQLite.
**Recommended next topic:** SQL Operators — definitions, classifications, syntax, components, examples, and outputs. This will help you understand the operators that form the foundation of SQL expressions.
*/