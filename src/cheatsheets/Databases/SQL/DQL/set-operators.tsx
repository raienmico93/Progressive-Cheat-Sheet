import { type Components } from "../../../../components/Documentation"

const table1 = {description: 'Table 1: `students_2025`', code: `| student_name |
| ------------ |
| John         |
| Mary         |
| Peter        |
| Anna         |`}

const table2 = {description: 'Table 2: `students_2026`', code: `| student_name |
| ------------ |
| Mary         |
| James        |
| Anna         |
| David        |`}

export const SQLSetOperators: Components[] = [
    {
        title: 'What is SQL Set Operators?', definitions: [
            '**SQL Set Operators** are special SQL operators used to combine the results of two or more `SELECT` statements into a single result set.',
            'They allow users to retrieve, combine, compare, and filter records from multiple queries without necessarily using joins.',
            <ul>Set operators are based on mathematical set theory, which includes:
                <li><strong>Union</strong> – Combines elements from multiple sets.</li>
                <li><strong>Intersection</strong> – Identifies elements common to multiple sets.</li>
                <li><strong>Difference</strong> – Identifies elements found in one set but not another.</li>
            </ul>,
            <ul>In SQL, the four commonly studied set operators are:
                <li>UNION</li>
                <li>UNION ALL</li>
                <li>INTERSECT</li>
                <li>EXCEPT (also called `MINUS` in Oracle)</li>
            </ul>
        ]
    }, {
        title: 'General Syntax of SQL Set Operators', example: {
            syntax: {codeSyntax: `SELECT column1, column2
FROM table1\n
SET_OPERATOR\n
SELECT column1, column2
FROM table2;`, explanations: [
                '**`SELECT`** - Retrieves data from a database table.',
                '**`column1, column2`** - Specifies the columns to retrieve.',
                '**`FROM`** - Identifies the source table.',
                '**`table1`** - First table or query source.',
                '**`SET_OPERATOR`** - Specifies how the query results will be combined.',
                '**Second `SELECT`** - Retrieves records from another table or query source.',
                '**`;`** - Marks the end of the SQL statement.'
            ]}
        }, lists: [{
            header: 'Important rules when using set operators', definition: 'Before using set operators, remember these requirements:', definitionsOrderly: [
                'Both `SELECT` statements must return the same number of columns.',
                'Corresponding columns must have compatible data types.',
                'Columns should appear in the same logical order.',
                'The column names in the final result are generally taken from the first `SELECT` statement.',
                'The result order is not guaranteed unless `ORDER BY` is used.',
                '`ORDER BY` is generally applied at the end of the combined query.',
            ]
        }]
    }, {
        title: 'Types of SQL Set Operators', lists: [
            {
                title: 'A. UNION Operator - Combines unique records', definition: 'The `UNION` operator combines the results of two or more `SELECT` statements into one result set. It automatically removes duplicate rows from the combined results.', example: {
                    syntax: {codeSyntax: `SELECT column_name
FROM table1

UNION

SELECT column_name
FROM table2;`},
                    description: 'Suppose we have two tables containing student names.', 
                    codeExamples: [
                        table1, table2,
                        {description: 'SQL query', code: `SELECT student_name
FROM students_2025

UNION

SELECT student_name
FROM students_2026;`}
                    ], outputExample: {outputCode: `| student_name |
| ------------ |
| Anna         |
| David        |
| James        |
| John         |
| Mary         |
| Peter        |`},
                    explanations: [
                        'The `UNION` operator combines all student names from both tables.',
                        'However, Mary and Anna appear in both tables. Since `UNION` automatically removes duplicate rows, each name appears only once in the final result.',
                        '**Key point:** Use `UNION` when you want to combine records without displaying duplicate rows.'
                    ]
                }
            }, {
                title: 'B. UNION ALL Operator - Combines all records', definitions: [
                    'The `UNION ALL` operator combines the results of two or more `SELECT` statements without removing duplicate rows.',
                    'Unlike `UNION`, it preserves all records, including repeated values.'
                ], example: {
                    syntax: {codeSyntax: `SELECT column_name
FROM table1

UNION ALL

SELECT column_name
FROM table2;`},
                    codeExamples: [
                        table1, table2,
                        {description: 'SQL query', code: `SELECT student_name
FROM students_2025

UNION ALL

SELECT student_name
FROM students_2026;`}
                    ], outputExample: {outputCode: `| student_name |
| ------------ |
| John         |
| Mary         |
| Peter        |
| Anna         |
| Mary         |
| James        |
| Anna         |
| David        |`},
                    explanations: [
                        'The `UNION ALL` operator combines every record from both tables.',
                        'Mary and Anna appear twice because they exist in both tables. Unlike `UNION`, this operator does not eliminate duplicate rows.',
                        '**Key point:** Use `UNION ALL` when you want to retain every record from the combined query results.'
                    ]
                }
            }, {
                title: 'C. INTERSECT Operator - Returns common records', definitions: [
                    'The `INTERSECT` operator combines the results of two `SELECT` statements and returns only the rows that exist in both result sets.',
                    'It automatically removes duplicate rows unless `INTERSECT ALL` is supported and specified.'
                ], example: {
                    syntax: {codeSyntax: `SELECT column_name
FROM table1

INTERSECT

SELECT column_name
FROM table2;`},
                    codeExamples: [
                        table1, table2,
                        {description: 'SQL query', code: `SELECT student_name
FROM students_2025

INTERSECT

SELECT student_name
FROM students_2026;`}
                    ], outputExample: {outputCode: `| student_name |
| ------------ |
| Anna         |
| Mary         |`},
                    explanations: [
                        <ul>The `INTERSECT` operator compares the results of both queries and retrieves only the student names found in both tables.
                            <li>Mary exists in both tables.</li>
                            <li>Anna exists in both tables.</li>
                            <li>John, Peter, James, and David are excluded because they do not appear in both tables.</li>
                        </ul>,
                        '**Key point:** Use `INTERSECT` when you want to identify common records between two query results.'
                    ]
                }
            }, {
                title: 'D. EXCEPT Operator - Returns records found only in the first query', definitions: [
                    'The `EXCEPT` operator returns records from the first `SELECT` statement that do not exist in the result of the second `SELECT` statement.',
                    'It is also known as the **set difference operator**.'
                ], example: {
                    syntax: {codeSyntax: `SELECT column_name
FROM table1

EXCEPT

SELECT column_name
FROM table2;`},
                    codeExamples: [
                        table1, table2,
                        {description: 'SQL query', code: `SELECT student_name
FROM students_2025

EXCEPT

SELECT student_name
FROM students_2026;`}
                    ], outputExample: {outputCode: `| student_name |
| ------------ |
| John         |
| Peter        |`},
                    explanations: [
                        <ul>The `EXCEPT` operator retrieves student names found in the first table but not in the second table.
                            <li>John exists in the first table but not the second.</li>
                            <li>Peter exists in the first table but not the second.</li>
                            <li>Mary and Anna are excluded because they appear in both tables.</li>
                        </ul>,
                        '**Key point:** Use `EXCEPT` when you want to identify records that exist in the first query but are missing from the second query.',
                        '**Important:** The order of the queries matters. Reversing the two `SELECT` statements produces a different result.'
                    ]
                }
            }
        ]
    }, {
        title: 'MINUS Operator (Oracle SQL)', definitions: [
            'The `MINUS` operator is used in Oracle Database to return distinct records from the first query that are not present in the second query.',
            'It performs the same basic set-difference operation as `EXCEPT`.'
        ], example: {
            syntax: {codeSyntax: `SELECT column_name
FROM table1

MINUS

SELECT column_name
FROM table2;`},
            codeExample: {code: `SELECT student_name
FROM students_2025

MINUS

SELECT student_name
FROM students_2026;`},
            outputExample: {outputCode: `| student_name |
| ------------ |
| John         |
| Peter        |`},
            explanations: [
                'The query returns John and Peter because they exist in `students_2025` but not in `students_2026`.',
                <ul>Important distinction:
                    <li>PostgreSQL and MySQL support `EXCEPT` in their newer versions.</li>
                    <li>Oracle traditionally uses `MINUS` for this operation.</li>
                    <li>SQL Server supports `EXCEPT`.</li>
                </ul>,
                'Oracle\'s newer documentation also recognizes `EXCEPT` as a synonym for `MINUS`.'
            ]
        }
    }, {
        title: 'Comparison of SQL Set Operators', definition: 'The following table summarizes the four commonly studied set operators.', table: {
            th: ['Operator', 'Purpose', 'Removes duplicates?'], td: [
                ['`UNION`', 'Combines records from both queries.', 'Yes'],
                ['`UNION ALL`', 'Combines all records from both queries.', 'No'],
                ['`INTERSECT`', 'Returns records common to both queries.', 'Yes'],
                ['`EXCEPT`', 'Returns records in the first query but not the second.', 'Yes']
            ]
        }, lists: [{
            header: 'Visual representation', definitions: [
                <ul>Suppose:
                    <li>Set A = {'`{John, Mary, Peter, Anna}`'}</li>
                    <li>Set B = {'`{Mary, James, Anna, David}`'}</li>
                </ul>
            ], table: {
                caption: 'Set operator results', equalWidth: true, rowHeaders: true, 
                th: ['Operator', 'Description', 'Result'], td: [
                    ['UNION – A combined with B', 'All unique elements from both sets.', 'John, Mary, Peter, Anna, James, David'],
                    ['UNION ALL – A combined with B, duplicates retained', 'All elements, including repeated values.', 'John, Mary, Peter, Anna, Mary, James, Anna, David'],
                    ['INTERSECT – A and B', 'Only common elements.', 'Mary, Anna'],
                    ['EXCEPT – A minus B', 'Elements found in A but not in B.', 'John, Peter'],
                ], explanation: 'Note: The order of rows in actual SQL query results is not guaranteed without `ORDER BY`.'
            }
        }]
    }, {
        title: 'SQL Set Operators with Multiple Columns', definition: 'Set operators can also combine queries that retrieve multiple columns.', example: {
            description: 'Suppose there are two tables containing student information.', codeExamples: [
                {description: 'Table 1: `students_2025`', code: `| student_id | student_name |
| ---------- | ------------ |
| 101        | John         |
| 102        | Mary         |
| 103        | Peter        |`},
                {description: 'Table 2: `students_2026`', code: `| student_id | student_name |
| ---------- | ------------ |
| 102        | Mary         |
| 104        | James        |
| 105        | Anna         |`},
                {description: 'SQL query', code: `SELECT student_id, student_name
FROM students_2025

UNION

SELECT student_id, student_name
FROM students_2026;`},
            ], outputExample: {outputCode: `| student_id | student_name |
| ---------- | ------------ |
| 101        | John         |
| 102        | Mary         |
| 103        | Peter        |
| 104        | James        |
| 105        | Anna         |`},
            explanations: [
                'The query combines both columns from the two tables.',
                'Mary appears only once because both selected column values match in the two result sets.',
                '**Important:** SQL checks duplicates using the entire selected row, not just one column. For example, `(102, Mary)` and `(102, Maria)` are considered different rows.'
            ]
        }
    }, {
        title: 'Using ORDER BY with Set Operators', definition: 'The `ORDER BY` clause sorts the final result of a set operation.', example: {
            syntax: {codeSyntax: `SELECT column_name
FROM table1

UNION

SELECT column_name
FROM table2

ORDER BY column_name ASC;`},
            codeExample: {code: `SELECT student_name
FROM students_2025

UNION

SELECT student_name
FROM students_2026

ORDER BY student_name ASC;`},
            outputExample: {outputCode: `| student_name |
| ------------ |
| Anna         |
| David        |
| James        |
| John         |
| Mary         |
| Peter        |`},
            explanation: 'The query first combines the student names and removes duplicates using `UNION`. Then, `ORDER BY student_name ASC` arranges the resulting names alphabetically.'
        }
    }, {
        title: 'Important Rules and Restrictions', definition: 'When working with SQL set operators, remember the following:', table: {
            th: ['Rule', 'Explanation'], td: [
                ['Equal number of columns', 'Both queries must return the same number of columns.'],
                ['Compatible data types', 'Corresponding columns must have compatible data types.'],
                ['Same column order', 'Corresponding columns should represent the same type of information.'],
                ['Duplicate handling', '`UNION`, `INTERSECT`, and `EXCEPT` remove duplicate result rows by default.'],
                ['Query order', '`EXCEPT` depends on which query comes first.'],
                ['Sorting', 'Use `ORDER BY` to arrange the final result.'],
                ['Multiple queries', 'Set operators can combine more than two `SELECT` statements.'],
                ['Parentheses', 'Parentheses can control the order in which combined operations are evaluated.']
            ]
        }, lists: [{
            example: {
                codeExamples: [
                    {description: 'Invalid query', code: `SELECT student_id, student_name
FROM students_2025\n
UNION\n
SELECT student_name
FROM students_2026;`, explanation: 'This query produces an error because the first `SELECT` returns two columns while the second returns only one.'},
                    {description: 'Corrected query', code: `SELECT student_id, student_name
FROM students_2025\n
UNION\n
SELECT student_id, student_name
FROM students_2026;`, explanation: 'The corrected query returns two columns in both `SELECT` statements.'}
                ]
            }
        }]
    }, {
        title: 'Performance Considerations', definition: 'SQL set operators can have different performance characteristics.', table: {
            th: ['Operator', 'Performance consideration'], td: [
                ['`UNION`', 'May require additional processing to identify and eliminate duplicates.'],
                ['`UNION ALL`', 'Usually faster because it does not eliminate duplicates.'],
                ['`INTERSECT`', 'Must identify rows common to both result sets.'],
                ['`EXCEPT`', 'Must identify rows in the first result that are absent from the second.']
            ]
        }
    }, {
        title: 'Database Compatibility', definition: 'Not every database system supports all set operators in the same way.', table: {
            th: ['Database system', 'UNION', 'UNION ALL', 'INTERSECT', 'EXCEPT', 'MINUS'], td: [
                ['MySQL 8.0.31+', 'Yes', 'Yes', 'Yes', 'Yes', 'No'],
                ['PostgreSQL', 'Yes', 'Yes', 'Yes', 'Yes', 'No'],
                ['SQL Server', 'Yes', 'Yes', 'Yes', 'Yes', 'No'],
                ['Oracle', 'Yes', 'Yes', 'Yes', 'Yes*', 'Yes']
            ], explanation: 'Oracle\'s current documentation supports EXCEPT as a synonym for MINUS. Check the documentation for your particular database version.'
        }
    }, {
        title: 'References', references: [
            '[PostgreSQL – SELECT and Set Operations](https://www.postgresql.org/docs/current/sql-select.htm?utm_source=chatgpt.com)',
            '[PostgreSQL – Combining Queries (UNION, INTERSECT, EXCEPT)](https://www.postgresql.org/docs/18/queries-union.html?utm_source=chatgpt.com)',
            '[MySQL – Set Operations with UNION, INTERSECT, and EXCEPT](https://dev.mysql.com/doc/refman/8.0/en/set-operations.html?utm_source=chatgpt.com)',
            '[Oracle – The UNION, INTERSECT, and MINUS Operators](https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/The-UNION-ALL-INTERSECT-MINUS-Operators.html?utm_source=chatgpt.com)'
        ]
    }
]
/*
## **13. Summary**

The four commonly studied SQL set operators have different purposes:

- **UNION:** Combines query results and removes duplicates.
- **UNION ALL:** Combines query results and retains duplicates.
- **INTERSECT:** Returns common records from both queries.
- **EXCEPT:** Returns records from the first query that are not in the second query.
- **MINUS:** Oracle's traditional equivalent of EXCEPT.

**Remember this simple concept:**

| Operator       | Easy way to remember |
| -------------- | -------------------- |
| UNION          | Combine              |
| UNION ALL      | Combine everything   |
| INTERSECT      | Find common records  |
| EXCEPT / MINUS | Find differences     |

These operators are especially useful when combining information from multiple tables, comparing datasets, and identifying records that are shared or missing.

**Suggested next topic:** SQL Joins (INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN), including definitions, syntax, components, examples, outputs, and explanations.
*/