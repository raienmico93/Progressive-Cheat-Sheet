import { type Components } from "../../../../components/Documentation"

export const SQLOrderBy: Components[] = [
    {
        title: 'What is SQL Sorting Data?', definitions: [
            '**SQL Sorting Data** refers to the process of arranging records retrieved from a database in a specific order based on one or more columns.',
            'SQL uses the `ORDER BY` clause** to sort data in a query result.',
            <ul>Sorting allows users to organize information in a meaningful and readable format, such as:
                <li>Arranging names alphabetically.</li>
                <li>Organizing prices from lowest to highest.</li>
                <li>Displaying grades from highest to lowest.</li>
                <li>Arranging dates from oldest to newest.</li>
                <li>Organizing employee records by department and salary.</li>
            </ul>,
            'A query does not guarantee a particular row order unless an `ORDER BY` clause is specified.'
        ], example: {
            outputExamples: [
                {description: 'An unsorted student table might look like this', outputCode: `| Student ID | Name    | Grade |
| ---------- | ------- | ----- |
| 3          | Charlie | 85    |
| 1          | Alice   | 95    |
| 2          | Bob     | 90    |`},
                {description: 'After sorting by name alphabetically', outputCode: `| Student ID | Name    | Grade |
| ---------- | ------- | ----- |
| 1          | Alice   | 95    |
| 2          | Bob     | 90    |
| 3          | Charlie | 85    |`}
            ], explanation: 'The records are rearranged alphabetically according to the `Name` column. The original table data is not changed; only the order of the query results is changed.',
        }
    }, {
        title: 'SQL ORDER BY Clause', definitions: [
            'The `ORDER BY` clause is an SQL command component used to arrange the rows returned by a `SELECT` statement according to specified columns or expressions.',
            <ol>It supports two primary sorting directions:
                <li>`ASC` – Ascending order.</li>
                <li>`DESC` – Descending order.</li>
            </ol>
        ], example: {
            syntax: {codeSyntax: `SELECT column1, column2, ...\nFROM table_name\nORDER BY column_name ASC | DESC;`, explanations: [
                '**`SELECT`** - Specifies the columns to retrieve.',
                '**`column1, column2`** - Specifies the columns to display.',
                '**`FROM`** - Specifies the source table.',
                '**`table_name`** - Name of the database table.',
                '**`ORDER BY`** - Specifies how the result should be sorted.',
                '**`column_name`** - Specifies the column used for sorting.',
                '**`ASC`** - Sorts values in ascending order.',
                '**`DESC`** - Sorts values in descending order.',
                '**`;`** - Marks the end of the SQL statement.'
            ]}, explanation: '**Important:** `ASC` is the default sorting direction. Therefore, specifying `ASC` is optional.'
        }
    }, {
        title: 'Types of SQL Sorting', lists: [
            {
                title: 'Ascending Order (ASC)', definitions: [
                    'Ascending order arranges data from the lowest value to the highest value.',
                    <ul>For different data types:
                        <li>Numbers: Smallest to largest.</li>
                        <li>Text: Alphabetical order, generally A to Z.</li>
                        <li>Dates: Earliest to latest.</li>
                    </ul>
                ], example: {
                    syntax: {codeSyntax: `SELECT column_name\nFROM table_name\nORDER BY column_name ASC;`},
                    codeExamples: [
                        {description: 'Suppose we have a `students` table', code: `| student_id | name    | grade |
| ---------- | ------- | ----- |\n| 3          | Charlie | 85    |\n| 1          | Alice   | 95    |
| 2          | Bob     | 90    |\n| 4          | David   | 80    |`},
                        {description: 'SQL query', code: `SELECT *\nFROM students\nORDER BY grade ASC;`, explanations: [
                        '`SELECT *` retrieves all columns.',
                        '`FROM students` specifies the students table.',
                        '`ORDER BY grade` specifies the grade column as the sorting basis.',
                        '`ASC` arranges grades from lowest to highest.'
                    ]}
                    ],
                    outputExample: {outputCode: `| student_id | name    | grade |
| ---------- | ------- | ----- |
| 4          | David   | 80    |
| 3          | Charlie | 85    |
| 2          | Bob     | 90    |
| 1          | Alice   | 95    |`},
                    explanation: 'The student with the lowest grade appears first, while the student with the highest grade appears last.'
                }
            }, {
                title: 'Descending Order (DESC)', definitions: [
                    'Descending order arranges data from the highest value to the lowest value.',
                    'It is a opposite version of `ASC`',
                    <ul>For different data types:
                        <li>Numbers: Largest to smallest.</li>
                        <li>Text: Reverse alphabetical order, generally Z to A.</li>
                        <li>Dates: Latest to earliest.</li>
                    </ul>
                ], example: {
                    syntax: {codeSyntax: `SELECT column_name\nFROM table_name\nORDER BY column_name DESC;`},
                    codeExample: {description: 'Using the same `students` table', code: `SELECT *\nFROM students\nORDER BY grade DESC;`, explanations: [
                        '`ORDER BY grade` identifies the column used for sorting.',
                        '`DESC` arranges the grades from highest to lowest.'
                    ]},
                    outputExample: {outputCode: `| student_id | name    | grade |
| ---------- | ------- | ----- |
| 1          | Alice   | 95    |
| 2          | Bob     | 90    |
| 3          | Charlie | 85    |
| 4          | David   | 80    |`},
                    explanation: 'The student with the highest grade appears first, while the student with the lowest grade appears last.'
                }
            }, 
        ]
    }, {
        title: 'Sorting Data Using Multiple Columns', definitions: [
            'Multiple-column sorting is the process of arranging records using two or more columns. ',
            'The first column determines the primary sorting order, while the following columns determine the order of records that have equal values in the preceding columns.',
            'For example, Sarah appears before Alice because both belong to HR, but Sarah has the higher salary.',
            '**Important:** When two records have identical values in all specified sorting columns, their relative order is not guaranteed unless another sorting column (such as a unique employee ID) is included.'
        ], example: {
            syntax: {codeSyntax: `SELECT column1, column2, ..., columnN
FROM table_name
ORDER BY column1 ASC, column2 DESC;`, explanations: [
                '**`column1`** - Primary sorting column.',
                '**`ASC`** - Sorts the primary column in ascending order.',
                '**`column2`** - Secondary sorting column.',
                '**`DESC`** - Sorts the secondary column in descending order.',
                '**`,`** - Separates multiple sorting columns.'
            ]}, codeExamples: [
                {description: 'Suppose we have an `employees` table', code: `| employee_id | name  | department | salary |
| ----------- | ----- | ---------- | ------ |
| 1           | John  | IT         | 30000  |
| 2           | Alice | HR         | 25000  |
| 3           | Mark  | IT         | 35000  |
| 4           | Sarah | HR         | 30000  |
| 5           | David | IT         | 30000  |`},
                {description: 'SQL query', code: `SELECT *
FROM employees
ORDER BY department ASC, salary DESC;`}
            ], outputExample: {
                outputCode: `| employee_id | name  | department | salary |
| ----------- | ----- | ---------- | ------ |
| 4           | Sarah | HR         | 30000  |
| 2           | Alice | HR         | 25000  |
| 3           | Mark  | IT         | 35000  |
| 1           | John  | IT         | 30000  |
| 5           | David | IT         | 30000  |`
            }, explanations: [
                '`ORDER BY department ASC` sorts employees alphabetically by department.',
                '`salary DESC` sorts employees within each department from highest to lowest salary.',
                'Employees belonging to the same department are arranged according to their salary.'
            ]
        }
    }, {
        title: 'Sorting Data Alphabetically', definition: 'Alphabetical sorting arranges text records according to their character order, typically from A to Z or Z to A.',
        examples: [{
            syntax: {codeSyntax: `SELECT *\nFROM table_name\nORDER BY text_column ASC;`},
            codeExamples: [
                {description: 'Suppose we have an `students` table', code: `| student_id | name    |\n| ---------- | ------- |
| 1          | Charlie |\n| 2          | Alice   |\n| 3          | David   |\n| 4          | Bob     |`},
                {description: 'SQL query', code: `SELECT *\nFROM students\nORDER BY name ASC;`}
            ], outputExample: {outputCode: `| student_id | name    |\n| ---------- | ------- |
| 2          | Alice   |\n| 4          | Bob     |\n| 1          | Charlie |\n| 3          | David   |`},
            explanation: 'The `ORDER BY name ASC` clause arranges student names alphabetically, starting with A and ending with Z.'
        }, {
            description: 'To reverse the alphabetical order',
            codeExample: {code: `SELECT *\nFROM students\nORDER BY name DESC;`},
            outputExample: {outputCode: `| student_id | name    |\n| ---------- | ------- |\n| 3          | David   |\n| 1          | Charlie |\n| 4          | Bob     |\n| 2          | Alice   |`},
            explanation: 'The names are arranged in reverse alphabetical order, generally from Z to A. Exact text ordering can depend on the database\'s collation settings.'
        }]
    }, {
        title: 'Sorting Data by Date', 
        definition: 'Date sorting arranges records based on their date values, either from the earliest date to the latest date or from the latest date to the earliest date.', 
        examples: [{
            syntax: {codeSyntax: `SELECT *\nFROM table_name\nORDER BY date_column ASC;`},
            codeExamples: [
                {description: 'Suppose we have an `events` table', code: `| event_id | event_name     | event_date |\n| -------- | -------------- | ---------- |
| 1        | Sports Day     | 2026-12-20 |\n| 2        | Foundation Day | 2026-12-10 |\n| 3        | Graduation     | 2026-12-25 |\n| 4        | Seminar        | 2026-12-15 |`},
                {description: 'SQL query', code: `SELECT *\nFROM events\nORDER BY event_date ASC;`},
            ],
            outputExample: {outputCode: `| event_id | event_name     | event_date |
| -------- | -------------- | ---------- |
| 2        | Foundation Day | 2026-12-10 |
| 4        | Seminar        | 2026-12-15 |
| 1        | Sports Day     | 2026-12-20 |
| 3        | Graduation     | 2026-12-25 |`},
            explanations: [
                '`ORDER BY event_date` identifies the date column.',
                '`ASC` arranges the events from the earliest date to the latest date.'
            ]
        }, {
            description: 'To display the latest dates first',
            codeExample: {code: `SELECT *\nFROM events\nORDER BY event_date DESC;`},
            outputExample: {outputCode: `| event_id | event_name     | event_date |\n| -------- | -------------- | ---------- |
| 3        | Graduation     | 2026-12-25 |\n| 1        | Sports Day     | 2026-12-20 |\n| 4        | Seminar        | 2026-12-15 |\n| 2        | Foundation Day | 2026-12-10 |`},
            explanation: 'The `DESC` keyword reverses the date order, placing the latest event first.'
        }]
    }, {
        title: 'Combining ORDER BY with WHERE', definition: 'The `WHERE` clause filters records based on specified conditions, while `ORDER BY` sorts the records that satisfy those conditions.', example: {
            syntax: {codeSyntax: `SELECT column1, column2\nFROM table_name\nWHERE condition\nORDER BY column_name ASC | DESC;`, explanations: [
                '**`SELECT`** - Retrieves the specified columns.',
                '**`FROM`** - Specifies the source table.',
                '**`WHERE`** - Filters records based on a condition.',
                '**`condition`** - Specifies which records should be included.',
                '**`ORDER BY`** - Arranges the filtered records.',
                '**`ASC` / `DESC`** - Specifies the sorting direction.'
            ]},
            codeExamples: [
                {description: 'Using the `students` table', code: `| student_id | name    | grade |\n| ---------- | ------- | ----- |
| 1          | Alice   | 95    |\n| 2          | Bob     | 90    |\n| 3          | Charlie | 85    |\n| 4          | David   | 80    |`},
                {description: 'SQL query', code: `SELECT *\nFROM students\nWHERE grade >= 85\nORDER BY grade DESC;`},
            ],
            outputExample: {outputCode: `| student_id | name    | grade |\n| ---------- | ------- | ----- |
| 1          | Alice   | 95    |\n| 2          | Bob     | 90    |\n| 3          | Charlie | 85    |`},
            explanations: [
                '`WHERE grade >= 85` selects students whose grades are at least 85.',
                '`ORDER BY grade DESC` arranges the selected students from highest grade to lowest grade.',
                'David is excluded because his grade is below 85.',
                'This combination is useful when retrieving specific records while maintaining an organized result.'
            ]
        }
    }, {
        title: 'Sorting Data Using Column Position', definition: 'SQL can sort query results using the numerical position of a column in the `SELECT` statement instead of its column name.', example: {
            syntax: {codeSyntax: `SELECT column1, column2, column3\nFROM table_name\nORDER BY column_position ASC;`},
            codeExample: {code: `SELECT student_id, name, grade\nFROM students\nORDER BY 3 DESC;`},
            outputExample: {outputCode: `| student_id | name    | grade |\n| ---------- | ------- | ----- |
| 1          | Alice   | 95    |\n| 2          | Bob     | 90    |\n| 3          | Charlie | 85    |\n| 4          | David   | 80    |`},
            explanations: [
                'The first selected column is `student_id`.',
                'The second selected column is `name`.',
                'The third selected column is `grade`.',
                '`ORDER BY 3 DESC` sorts the result using the third selected column, which is `grade`, in descending order.',
                '**Note:** Sorting by column position is supported by many SQL databases, but using explicit column names is generally clearer and easier to maintain.'
            ]
        }
    }, {
        title: 'Sorting Data with LIMIT', definition: '`LIMIT` restricts the number of records returned by a query. When combined with `ORDER BY`, it allows users to retrieve a specified number of records according to a particular sorting order.', example: {
            syntax: {codeSyntax: `SELECT *\nFROM table_name\nORDER BY column_name DESC\nLIMIT number;`},
            codeExample: {code: `SELECT *\nFROM students\nORDER BY grade DESC\nLIMIT 3;`},
            outputExample: {outputCode: `| student_id | name    | grade |\n| ---------- | ------- | ----- |
| 1          | Alice   | 95    |\n| 2          | Bob     | 90    |\n| 3          | Charlie | 85    |`},
            explanations: [
                '`ORDER BY grade DESC` sorts students from highest grade to lowest grade.',
                '`LIMIT 3` displays only the first three records.',
                'David is excluded because only three records are requested.',
                '**Note:** `LIMIT` is supported by MySQL, PostgreSQL, and SQLite. SQL Server uses alternatives such as `TOP` or `OFFSET` and `FETCH`.'
            ]
        }
    }, {
        title: 'Sorting Data Using an Alias', definition: 'An alias is an alternative name assigned to a column or expression using the `AS` keyword. SQL can use a selected column alias in the `ORDER BY` clause.', example: {
            syntax: {codeSyntax: `SELECT column_name AS alias_name\nFROM table_name\nORDER BY alias_name ASC;`},
            codeExample: {code: `SELECT name, grade AS student_grade\nFROM students\nORDER BY student_grade DESC;`, explanations: [
                '`AS student_grade` gives the `grade` column an alternative name.',
                '`ORDER BY student_grade DESC` sorts using the alias.',
                'The highest grade appears first.'
            ]},
            outputExample: {outputCode: `| name    | student_grade |\n| ------- | ------------- |\n| Alice   | 95            |
| Bob     | 90            |\n| Charlie | 85            |\n| David   | 80            |`},
            explanation: 'This makes SQL queries easier to read, especially when working with calculated columns.'
        }
    }, {
        title: 'Sorting NULL Values', definition: '`NULL` represents missing or unknown data in a database. When sorting, SQL database systems determine where NULL values appear according to their sorting rules.', example: {
            codeExamples: [
                {description: 'Example table', code: `| student_id | name    | grade |
| ---------- | ------- | ----- |
| 1          | Alice   | 95    |
| 2          | Bob     | NULL  |
| 3          | Charlie | 85    |
| 4          | David   | NULL  |`},
                {description: 'Example (PostgreSQL)', code: `SELECT *\nFROM students\nORDER BY grade ASC NULLS LAST;`, explanations: [
                    '`ASC` sorts grades from lowest to highest.',
                    '`NULLS LAST` places missing values at the end.',
                    'Students without grades appear after students with actual grades.'
                ]},
            ],
            outputExample: {outputCode: `| student_id | name    | grade |\n| ---------- | ------- | ----- |\n| 3          | Charlie | 85    |
| 1          | Alice   | 95    |\n| 2          | Bob     | NULL  |\n| 4          | David   | NULL  |`},
            explanation: '**Important:** `NULLS FIRST` and `NULLS LAST` are supported in PostgreSQL and SQLite, but syntax differs across database systems. MySQL and SQL Server have different approaches to NULL sorting.'
        }
    }, {
        title: 'SQL Sorting Data Cheat Sheet', definition: 'This table summarizes the important SQL sorting syntax.',
        table: {
            th: ['Sorting operation', 'SQL syntax', 'Purpose'], td: [
                ['Ascending', 'ORDER BY name ASC', 'A to Z, lowest to highest'],
                ['Descending', 'ORDER BY grade DESC', 'Z to A, highest to lowest'],
                ['Default sorting', 'ORDER BY name', 'Ascending by default'],
                ['Multiple columns', 'ORDER BY dept ASC, salary DESC', 'Sort using multiple columns'],
                ['Alphabetical', 'ORDER BY name ASC', 'Alphabetical arrangement'],
                ['Date sorting', 'ORDER BY date ASC', 'Oldest to newest'],
                ['Filter and sort', 'WHERE grade >= 85 ORDER BY grade DESC', 'Filter records and sort'],
                ['Column position', 'ORDER BY 3 DESC', 'Sort using the third selected column'],
                ['Limit results', 'ORDER BY grade DESC LIMIT 3', 'Return the top three records'],
                ['Alias sorting', 'ORDER BY student_grade DESC', 'Sort using a column alias'],
                ['NULL sorting', 'ORDER BY grade ASC NULLS LAST', 'Place missing values last (supported dialects)'],
            ],
        }
    }, {
        title: 'Differences Between SQL Sorting Clauses and Keywords', table: {
            th: ['SQL keyword', 'Main function'], td: [
                ['SELECT', 'Retrieves data from a table.'],
                ['FROM', 'Identifies the source table.'],
                ['WHERE', 'Filters records based on conditions.'],
                ['ORDER BY', 'Arranges the returned records.'],
                ['ASC', 'Sorts in ascending order.'],
                ['DESC', 'Sorts in descending order.'],
                ['LIMIT', 'Restricts the number of returned records in supported databases.'],
                ['AS', 'Assigns an alias to a column or expression.'],
            ], explanations: [
                '`WHERE` determines **which records** should be displayed.',
                '`ORDER BY` determines **how the displayed records** should be arranged.',
                '`LIMIT` determines **how many records** should be returned.'
            ]
        }
    }, {
        title: 'Complete SQL Sorting Example', definition: '**Scenario:** A school wants to display student records, arrange students according to their grades, and show only the top three students.', lists: [
            {
                header: 'Step 1. Create a database table', example: {codeExample: {code: `CREATE TABLE students (\n    student_id INT PRIMARY KEY,\n    name VARCHAR(50),\n    grade INT\n);`}}
            }, {
                header: 'Step 2. Insert sample records', example: {codeExample: {code: `INSERT INTO students\n    (student_id, name, grade)
VALUES\n    (1, 'Alice', 95),\n    (2, 'Bob', 90),\n    (3, 'Charlie', 85),\n    (4, 'David', 80),\n    (5, 'Emma', 98);`},
                explanation: 'The `INSERT INTO` statement adds five student records to the `students` table.'},
            }, {
                header: 'Step 3. Retrieve and sort student records', example: {
                    codeExample: {code: `SELECT *\nFROM students\nORDER BY grade DESC;`},
                    outputExample: {outputCode: `| student_id | name    | grade |
| ---------- | ------- | ----- |
| 5          | Emma    | 98    |
| 1          | Alice   | 95    |
| 2          | Bob     | 90    |
| 3          | Charlie | 85    |
| 4          | David   | 80    |`},
                    explanation: 'All student records are retrieved and arranged according to their grades, from highest to lowest.'
                }
            }, {
                header: 'Step 4. Display only the top three students', example: {
                    codeExample: {code: `SELECT *
FROM students
ORDER BY grade DESC
LIMIT 3;`},
                    outputExample: {outputCode: `| student_id | name  | grade |
| ---------- | ----- | ----- |
| 5          | Emma  | 98    |
| 1          | Alice | 95    |
| 2          | Bob   | 90    |`, explanations: [
                        '`SELECT *` retrieves all columns.',
                        '`FROM students` identifies the source table.',
                        '`ORDER BY grade DESC` sorts students by their grades in descending order.',
                        '`LIMIT 3` returns only the first three records.'
                    ]}, explanation: 'The result displays the three students with the highest grades.'
                }
            }, 
        ]
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'SQL Sorting Data organizes records in a specific order.',
            'The `ORDER BY` clause is used to sort query results.',
            '`ASC` sorts data from lowest to highest or A to Z.',
            '`DESC` sorts data from highest to lowest or Z to A.',
            'SQL can sort data using one or multiple columns.',
            'Sorting can be performed on numeric, text, and date columns.',
            '`WHERE` can be combined with `ORDER BY` to filter and sort records.',
            '`LIMIT` can be combined with sorting to retrieve a specified number of records.',
            'Column aliases and expressions can also be used for sorting.',
            'Sorting query results does not permanently rearrange the original table records.'
        ]
    }, {
        title: 'References', references: [
            '[PostgreSQL – Sorting Rows (ORDER BY)](https://www.postgresql.org/docs/current/queries-order.html?utm_source=chatgpt.com)',
            '[Microsoft SQL Server – ORDER BY Clause](https://learn.microsoft.com/en-us/sql/t-sql/queries/select-order-by-clause-transact-sql?view=sql-server-ver17\&utm_source=chatgpt.com)',
            '[SQLite – SELECT and ORDER BY Clause](https://sqlite.org/lang_select.html?utm_source=chatgpt.com)',
            '[PostgreSQL – SELECT Statement](https://www.postgresql.org/docs/current/sql-select.htm?utm_source=chatgpt.com)'
        ]
    }
]