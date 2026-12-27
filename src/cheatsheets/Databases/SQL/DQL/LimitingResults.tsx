import { type Components } from "../../../../components/Documentation"

export const SQLLimitingResults: Components[] = [
    {
        title: 'What are SQL Limiting Results?', definitions: [
            '**SQL Limiting Results** refers to the process of restricting the number of rows returned by an SQL query. ',
            'It allows users to retrieve only a specific number of records instead of displaying every record stored in a database table.',
            <ul>SQL limiting is commonly used when:
                <li>Displaying only the first few records from a table.</li>
                <li>Showing the top-ranking students or employees.</li>
                <li>Creating pagination for websites and applications.</li>
                <li>Retrieving a specific portion of a large dataset.</li>
                <li>Reducing unnecessary data returned by a query.</li>
            </ul>,
            <ul>The most commonly used SQL clauses for limiting results are:
                <li>`LIMIT` – Specifies the maximum number of rows to return.</li>
                <li>`OFFSET` – Specifies the number of rows to skip before returning results.</li>
                <li>`TOP` – Limits the number of rows returned in SQL Server.</li>
                <li>`FETCH FIRST` – Provides a standard SQL approach to limiting rows.</li>
            </ul>,
            '**Important:** SQL syntax for limiting results varies depending on the database management system (DBMS). This research primarily uses MySQL syntax, with comparisons to other database systems.'
        ]
    }, {
        title: 'Basic SQL LIMIT Syntax', definition: 'The `LIMIT` clause restricts the maximum number of rows returned by a `SELECT` statement.', example: {
            syntax: {
                codeSyntax: `SELECT column_name\nFROM table_name\nLIMIT number_of_rows;`,
                explanations: [
                    '**`column_name`** - Specifies the column to display.',
                    '**`FROM`** - Identifies the table containing the data.',
                    '**`table_name`** - Specifies the database table.',
                    '**`LIMIT`** - Restricts the number of returned rows.',
                    '**`number_of_rows`** - Specifies the maximum number of rows to retrieve.',
                    '**`;`** - Marks the end of the SQL statement.'
                ]
            }
        }
    }, {
        title: 'SQL LIMIT Examples', definition: 'For the following examples, assume that we have a database table named `students`.', examples: [
            {
                codeExample: {description: 'Sample table: students', code: `| student_id | name  | age | course |
| ---------- | ----- | --- | ------ |\n| 1          | John  | 20  | BSIT   |\n| 2          | Mary  | 21  | BSCS   |\n| 3          | Alex  | 19  | BSIT   |\n| 4          | Sarah | 22  | BSBA   |
| 5          | David | 20  | BSCS   |\n| 6          | Anna  | 21  | BSIT   |\n| 7          | Mark  | 23  | BSBA   |\n| 8          | Lisa  | 19  | BSCS   |`}, 
            }, {
                description: 'Limit the Results to 3 Rows',
                codeExample: {description: 'Retrieves only the first three rows from the query result.', 
                    code: `SELECT *\nFROM students\nLIMIT 3;`, explanations: [
                    '`SELECT *` retrieves all columns.',
                    '`FROM students` identifies the students table.',
                    '`LIMIT 3` restricts the result to a maximum of three rows.'
                ]}, outputExample: {outputCode: `| student_id | name | age | course |\n| ---------- | ---- | --- | ------ |
| 1          | John | 20  | BSIT   |\n| 2          | Mary | 21  | BSCS   |\n| 3          | Alex | 19  | BSIT   |`},
                explanation: 'Instead of displaying all eight student records, SQL returns only three.'
            }, {
                description: 'Example 2: Limit Results Using Specific Columns',
                codeExample: {description: 'Retrieves a limited number of rows while displaying only selected columns.', 
                    code: `SELECT name, course\nFROM students\nLIMIT 5;`, explanations: [
                    '`SELECT name, course` retrieves only the name and course columns.',
                    '`FROM students` identifies the source table.',
                    '`LIMIT 5` restricts the output to five rows.'
                ]}, outputExample: {outputCode: `| name  | course |\n| ----- | ------ |\n| John  | BSIT   |\n| Mary  | BSCS   |
| Alex  | BSIT   |\n| Sarah | BSBA   |\n| David | BSCS   |`},
                explanation: 'The query does not display the `student_id` and `age` columns because they were not included in the `SELECT` statement.'
            }, {
                description: 'Limit Results Using ORDER BY',
                codeExample: {description: 'Combines `ORDER BY` and `LIMIT` to retrieve a specified number of rows arranged according to a particular sorting order.', 
                    code: `SELECT *
FROM students
ORDER BY age ASC
LIMIT 3;`, explanations: [
                    '`ORDER BY age` sorts the records according to age.',
                    '`ASC` arranges the ages from lowest to highest.',
                    '`LIMIT 3` returns only the first three records after sorting.'
                ]}, outputExample: {outputCode: `| student_id | name | age | course |\n| ---------- | ---- | --- | ------ |
| 3          | Alex | 19  | BSIT   |\n| 8          | Lisa | 19  | BSCS   |\n| 1          | John | 20  | BSIT   |`},
                explanations: [
                    'This example demonstrates how SQL can retrieve the three youngest students.',
                    '**Note:** When values are tied, adding another column to `ORDER BY` makes the result more predictable. For example, `ORDER BY age ASC, student_id ASC`.'
                ]
            }, {
                description: 'Limit Results Using DESCENDING Order',
                codeExample: {description: 'Retrieves a specified number of rows arranged from highest to lowest using `DESC`.', 
                    code: `SELECT *\nFROM students\nORDER BY age DESC\nLIMIT 3;`, explanations: [
                    '`ORDER BY age` sorts the students according to age.',
                    '`DESC` arranges the ages from highest to lowest.',
                    '`LIMIT 3` returns only the first three records after sorting.'
                ]}, outputExample: {outputCode: `| student_id | name  | age | course |\n| ---------- | ----- | --- | ------ |
| 7          | Mark  | 23  | BSBA   |\n| 4          | Sarah | 22  | BSBA   |\n| 2          | Mary  | 21  | BSCS   |`},
                explanation: 'The query retrieves the three oldest students.'
            }, {
                description: 'Limit Results Using WHERE',
                codeExample: {description: 'Combines `WHERE` and `LIMIT` to retrieve a restricted number of records that satisfy a specific condition.', 
                    code: `SELECT *\nFROM students\nWHERE course = 'BSIT'\nLIMIT 2;`, explanations: [
                    '`WHERE course = \'BSIT\'` filters the records and retrieves only students enrolled in BSIT.',
                    '`LIMIT 2` restricts the result to two matching records.'
                ]}, outputExample: {outputCode: `| student_id | name | age | course |\n| ---------- | ---- | --- | ------ |
| 1          | John | 20  | BSIT   |\n| 3          | Alex | 19  | BSIT   |`},
                explanation: 'The query first filters the records according to the condition and then limits the number of returned rows.'
            }, {
                description: 'Limit Results Using OFFSET',
                codeExample: {description: 'The `OFFSET` clause skips a specified number of rows before returning the remaining rows allowed by the `LIMIT` clause.', 
                    code: `SELECT *\nFROM students\nLIMIT 3 OFFSET 2;`, explanations: [
                    '`LIMIT 3` specifies that a maximum of three rows should be returned.',
                    '`OFFSET 2` skips the first two rows.',
                    'SQL returns the next three rows after skipping the first two.'
                ]}, outputExample: {outputCode: `| student_id | name  | age | course |\n| ---------- | ----- | --- | ------ |
| 3          | Alex  | 19  | BSIT   |\n| 4          | Sarah | 22  | BSBA   |\n| 5          | David | 20  | BSCS   |`},
                explanations: [
                    'In this example, John and Mary are skipped, and the next three student records are displayed.',
                    '**Important:** `OFFSET` counts from zero. An offset of 2 means skipping two records, not starting at record number 2.'
                ]
            }, {
                description: 'Limit Results Using LIMIT with OFFSET for Pagination',
                codeExample: {description: 'Pagination is the process of dividing database records into smaller groups or pages. SQL uses `LIMIT` and `OFFSET` to retrieve the records belonging to a particular page.', 
                    code: `SELECT *\nFROM students\nORDER BY student_id ASC\nLIMIT 3 OFFSET 3;`}, 
                    outputExamples: [{
                        outputCode: `| student_id | name  | age | course |\n| ---------- | ----- | --- | ------ |
| 4          | Sarah | 22  | BSBA   |\n| 5          | David | 20  | BSCS   |\n| 6          | Anna  | 21  | BSIT   |`,
                        explanation: 'Suppose the application displays three students per page.'
                    }, {
                        outputCode: `| Page   | LIMIT | OFFSET | Records displayed |
| ------ | ----- | ------ | ----------------- |
| Page 1 | 3     | 0      | Students 1–3      |
| Page 2 | 3     | 3      | Students 4–6      |
| Page 3 | 3     | 6      | Students 7–8      |`,
                        explanation: <ul>For Page 2:<li>`LIMIT 3` retrieves three records.</li>
                        <li>`OFFSET 3` skips the first three records.</li>
                        <li>The query returns students 4, 5, and 6.</li></ul>
                    }],
                explanation: 'This technique is commonly used in websites, administrative dashboards, and database-driven applications.'
            }, {
                description: 'Limit Results Using MySQL Comma Syntax',
                syntax: {codeSyntax: `SELECT *\nFROM students\nLIMIT offset_value, row_count;`},
                codeExamples: [{description: 'MySQL also supports an alternative syntax for combining `LIMIT` and `OFFSET`. The first number specifies the number of rows to skip, while the second specifies the maximum number of rows to return.', 
                    code: `SELECT *\nFROM students\nLIMIT 2, 3;`, explanations: [
                    '`2` means skip the first two rows.',
                    '`3` means retrieve the next three rows.'
                ]}, {
                    description: 'The result is equivalent to', code: `SELECT *\nFROM students\nLIMIT 3 OFFSET 2;`
                }], outputExample: {outputCode: `| student_id | name  | age | course |\n| ---------- | ----- | --- | ------ |
| 3          | Alex  | 19  | BSIT   |\n| 4          | Sarah | 22  | BSBA   |\n| 5          | David | 20  | BSCS   |`},
                explanation: '**Reminder:** The comma syntax is supported by MySQL and SQLite, but it is less clear than explicitly writing `OFFSET`.'
            }, 
        ]
    }, {
        title: 'SQL FETCH FIRST Syntax', definition: '`FETCH FIRST` is a SQL syntax used to retrieve a limited number of rows from a query result. It is an alternative to `LIMIT` in database systems that support the SQL standard syntax.', example: {
            syntax: {codeSyntax: `SELECT column_name
FROM table_name
ORDER BY column_name
FETCH FIRST number_of_rows ROWS ONLY;`, explanations: [
                '**`SELECT`** - Specifies the columns to retrieve.',
                '**`FROM`** - Specifies the source table.',
                '**`ORDER BY`** - Arranges the records.',
                '**`FETCH FIRST`** - Specifies that only the first specified number of rows should be returned.',
                '**`number_of_rows`** - Specifies the maximum number of rows.',
                '**`ROWS ONLY`** - Indicates that only the specified number of rows should be returned.'
            ]},
            codeExample: {
                description: 'Retrieve the First 3 Students Using FETCH FIRST', 
                code: `SELECT *\nFROM students\nORDER BY student_id ASC\nFETCH FIRST 3 ROWS ONLY;`,
                explanations: [
                    '`ORDER BY student_id ASC` sorts the records according to student ID.',
                    '`FETCH FIRST 3 ROWS ONLY` retrieves only the first three records.'
                ]
            },
            outputExample: {outputCode: `| student_id | name | age | course |\n| ---------- | ---- | --- | ------ |
| 1          | John | 20  | BSIT   |\n| 2          | Mary | 21  | BSCS   |\n| 3          | Alex | 19  | BSIT   |`},
            explanation: 'This syntax is supported by PostgreSQL and several other DBMS platforms.'
        }
    }, {
        title: 'SQL TOP Syntax', definitions: [
            '`TOP` is used in Microsoft SQL Server to restrict the number or percentage of rows returned by a `SELECT` statement.',
            'Unlike MySQL, which commonly uses `LIMIT`, SQL Server uses `TOP`.'
        ], examples: [
            {
                codeExample: {code: `SELECT TOP number_of_rows column_name\nFROM table_name\nORDER BY column_name;`, explanations: [
                    '**`SELECT`** - Specifies the data to retrieve.',
                    '**`TOP`** - Limits the number of returned rows.',
                    '**`number_of_rows`** - Specifies how many rows to retrieve.',
                    '**`column_name`** - Specifies the selected column.',
                    '**`FROM`** - Identifies the source table.',
                    '**`ORDER BY`** - Determines the sorting order.'
                ]}
            }, {
                description: 'Retrieve the First 3 Students Using TOP',
                codeExample: {code: `SELECT TOP 3 *\nFROM students\nORDER BY student_id ASC;`, explanations: [
                    '`TOP 3` restricts the result to three records.',
                    '`ORDER BY student_id ASC` arranges the students by ascending student ID.',
                    'The query returns the first three student records.'
                ]},
                outputExample: {outputCode: `| student_id | name | age | course |\n| ---------- | ---- | --- | ------ |
| 1          | John | 20  | BSIT   |\n| 2          | Mary | 21  | BSCS   |\n| 3          | Alex | 19  | BSIT   |`},
                explanation: '**Note:** `TOP` is primarily associated with Microsoft SQL Server. It should not be substituted for MySQL\'s `LIMIT` syntax.'
            }
        ]
    }, {
        title: 'Comparison of SQL Limiting Clauses', definition: 'Different database management systems use different syntax to limit query results.', table: {
            th: ['Database', 'Limiting syntax', 'Example'], td: [
                ['MySQL', '`LIMIT`', '`LIMIT 5`'],
                ['PostgreSQL', '`LIMIT`', '`LIMIT 5`'],
                ['SQLite', '`LIMIT`', '`LIMIT 5`'],
                ['Microsoft SQL Server', '`TOP`', '`TOP 5`'],
                ['Oracle', '`FETCH FIRST`', '`FETCH FIRST 5 ROWS ONLY`'],
            ], explanations: [
                '`LIMIT` is commonly used in MySQL, PostgreSQL, and SQLite.',
                '`TOP` is commonly used in Microsoft SQL Server.',
                '`FETCH FIRST` is a standard SQL approach supported by several database systems.'
            ]
        }
    }, {
        title: 'SQL Limiting Results Cheat Sheet', definition: 'This table summarizes the most important syntax covered in this research.', table: {
            th: ['Operation', 'SQL syntax', 'Purpose'], td: [
                ['Basic limiting', '`LIMIT 3`', 'Returns up to 3 rows.'],
                ['Ascending order', '`ORDER BY age ASC LIMIT 3`', 'Returns 3 rows with the lowest ages.'],
                ['Descending order', '`ORDER BY age DESC LIMIT 3`', 'Returns 3 rows with the highest ages.'],
                ['Conditional limiting', "`WHERE course='BSIT' LIMIT 2`", 'Returns up to 2 matching rows.'],
                ['Skip rows', '`LIMIT 3 OFFSET 2`', 'Skips 2 rows and returns the next 3.'],
                ['Pagination', '`LIMIT 3 OFFSET 3`', 'Retrieves the second page of 3 records.'],
                ['MySQL comma syntax', '`LIMIT 2, 3`', 'Skips 2 rows and returns 3.'],
                ['Standard SQL alternative', '`FETCH FIRST 3 ROWS ONLY`', 'Returns up to 3 rows.'],
                ['SQL Server alternative', '`TOP 3`', 'Returns up to 3 rows.'],
            ]
        }
    }, {
        title: 'Important Reminders When Using SQL LIMIT', definitionsOrderly: [
            '**LIMIT does not delete records.** It only restricts the rows displayed in the query result.',
            '**LIMIT does not change the original table.** The database records remain unchanged.',
            '**ORDER BY is recommended.** Without it, SQL does not guarantee which rows will be returned.',
            '**OFFSET skips records.** It determines how many rows to skip before retrieving the requested number.',
            '**LIMIT and OFFSET are useful for pagination.** They allow applications to display records in smaller groups.',
            '**Syntax depends on the DBMS.** Always check whether your database supports `LIMIT`, `TOP`, or `FETCH FIRST`.',
            'PostgreSQL\'s official documentation specifically warns that using `LIMIT` without a predictable `ORDER BY` can produce inconsistent subsets of records.'
        ]
    }, {
        title: 'References', references: [
            '[MySQL 8.0 – SELECT Statement](https://dev.mysql.com/doc/refman/8.0/en/select.html?ff=nopfpls\&utm_source=chatgpt.com) – Official MySQL documentation explaining `LIMIT` and its syntax.',
            '[PostgreSQL 18 – SELECT Statement](https://www.postgresql.org/docs/current/sql-select.html?utm_source=chatgpt.com) – Official PostgreSQL documentation covering `LIMIT`, `OFFSET`, and `FETCH`.',
            '[SQLite – SELECT Statement](https://www.sqlite.org/lang_select.html?utm_source=chatgpt.com) – Official SQLite documentation explaining result limiting.',
            '[PostgreSQL – LIMIT and OFFSET](https://www.postgresql.org/docs/16/queries-limit.html?utm_source=chatgpt.com) – Explanation of limiting results and skipping rows.'
        ]
    }
]

/*
## **9. Conclusion**

SQL Limiting Results is an important database operation that controls how many records are retrieved from a database query.
The `LIMIT` clause is commonly used to restrict the number of returned rows, while `OFFSET` skips a specified number of records. Together, they are useful for displaying selected records, retrieving top results, and implementing pagination.
Other database systems provide equivalent functionality through `TOP` and `FETCH FIRST`.
Understanding these SQL clauses helps developers retrieve database information efficiently and organize query results according to application requirements.
*/