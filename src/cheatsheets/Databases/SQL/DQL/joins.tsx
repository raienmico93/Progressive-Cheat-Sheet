import { type Components } from "../../../../components/Documentation"
import { links } from "../../../../components/Reusable"

export const SQLJoins: Components[] = [{
    title: 'What is SQL JOINS?', definitions: [
        'A **SQL JOIN** is an SQL operation used to combine rows from two or more tables based on a related column or a specified condition.',
        'It allows users to retrieve related information stored in different database tables without having to store all the information in a single table.',
        <ul>For example, a school database might have two tables:
            <li>`students` – contains student information.</li>
            <li>`courses` – contains course information.</li>
        </ul>,
        'A JOIN can combine these tables to display students together with their corresponding courses.',
        <ul>Main purpose of SQL JOIN:
            <li>Combine related information from multiple tables.</li>
            <li>Retrieve data using common columns.</li>
            <li>Reduce unnecessary duplication of data.</li>
            <li>Generate meaningful reports from relational databases.</li>
        </ul>
    ]
}, {
    title: 'Basic SQL JOIN Syntax', example: {
        syntax: {codeSyntax: `SELECT column_name(s)
FROM table1
JOIN table2
ON table1.common_column = table2.common_column;`, explanations: [
            '**`SELECT`** - Specifies the columns to retrieve.', '**`column_name(s)`** - Identifies the columns to display.', '**`FROM`** - Specifies the first table.',
            '**`table1`** - The first table involved in the JOIN.', '**`JOIN`** - Combines rows from another table.', '**`table2`** - The second table involved in the JOIN.',
            '**`ON`** - Specifies the condition used to match rows.', '**`common_column`** - A related column used to connect the tables.', '**`=`** - Checks whether the values of the specified columns are equal.'
        ]}, explanation: '**Important:** A JOIN condition commonly uses a primary key and a foreign key to establish a relationship between tables.'
    }
}, {
    title: 'Types of SQL JOIN', definitions: [
        <ol>The major SQL JOIN types are:
            <li>INNER JOIN</li><li>LEFT JOIN (LEFT OUTER JOIN)</li><li>RIGHT JOIN (RIGHT OUTER JOIN)</li>
            <li>FULL OUTER JOIN</li><li>CROSS JOIN</li><li>SELF JOIN</li>
        </ol>,
        'Each JOIN type produces a different result depending on which matching and non-matching rows it includes.',
        'For the following examples, we will use two sample tables.'
    ]
}, {
    title: 'Sample Database Tables', example: {
        codeExamples: [
            {description: 'Table 1: `students`', code: `| student_id | student_name | course_id |
| ---------- | ------------ | --------- |
| 1          | John         | 101       |
| 2          | Mary         | 102       |
| 3          | James        | 103       |
| 4          | Anna         | NULL      |`},
                {description: 'Table 2: `courses`', code: `| course_id | course_name |
| --------- | ----------- |
| 101       | BSIT        |
| 102       | BSCS        |
| 104       | BSBA        |`}
        ], explanations: [
            '`student_id` is the primary key of the `students` table.',
            '`course_id` is the primary key of the `courses` table.',
            '`course_id` in the `students` table is a foreign key referencing `courses.course_id`.',
            'John and Mary have matching courses.',
            'James has a course ID that does not exist in the courses table.',
            'Anna does not have an assigned course.',
            'BSBA does not have an associated student.',
            'These sample records will help demonstrate how each JOIN works.'
        ]
    }
}, {
    title: 'INNER JOIN - Matching records only', definitions: [
        'An **INNER JOIN** combines two tables and returns only the rows that have matching values in both tables based on the specified JOIN condition.',
        'If a record does not have a matching record in the other table, it will not appear in the result.'
    ], example: {
        syntax: {codeSyntax: `SELECT column_name(s)
FROM table1
INNER JOIN table2
ON table1.common_column = table2.common_column;`},
            codeExample: {code: `SELECT
    students.student_name,
    courses.course_name
FROM students
INNER JOIN courses
ON students.course_id = courses.course_id;`},
            outputExample: {outputCode: `| student_name | course_name |
| ------------ | ----------- |
| John         | BSIT        |
| Mary         | BSCS        |`},
        explanations: [
            'Only matching records are returned.',
            <ul>Why are James and Anna excluded?
                <li>James has course ID `103`, which does not exist in the courses table.</li>
                <li>Anna has a `NULL` course ID, so there is no matching course.</li>
                <li>BSBA is excluded because it has no matching student.</li>
            </ul>,
            '**Key point:** INNER JOIN returns matching records only.'
        ]
    }
}, {
    title: '6. LEFT JOIN (LEFT OUTER JOIN) - All records from the left table', definitions: [
        'A **LEFT JOIN** combines two tables and returns all records from the left table, including records that do not have matching values in the right table.',
        'When there is no matching record in the right table, SQL displays `NULL` for the columns belonging to the right table.'
    ], example: {
        syntax: {codeSyntax: `SELECT column_name(s)
FROM table1
LEFT JOIN table2
ON table1.common_column = table2.common_column;`},
        codeExample: {code: `SELECT
    students.student_name,
    courses.course_name
FROM students
LEFT JOIN courses
ON students.course_id = courses.course_id;`},
            outputExample: {outputCode: `| student_name | course_name |
| ------------ | ----------- |
| John         | BSIT        |
| Mary         | BSCS        |
| James        | NULL        |
| Anna         | NULL        |`},
        explanations: [
            'All students are included, whether they have matching courses or not.',
            'Students without matching courses receive `NULL` in the `course_name` column.',
            <ul>Why are James and Anna included?
                <li>James is included because LEFT JOIN preserves every record from the left table, even without a matching course.</li>
                <li>Anna is also included because LEFT JOIN preserves her record despite having a NULL course ID.</li>
            </ul>,
            '**Key point:** LEFT JOIN returns all records from the left table and matching records from the right table.'
        ]
    }
}, {
    title: 'RIGHT JOIN (RIGHT OUTER JOIN) - All records from the right table', definitions: [
        'A **RIGHT JOIN** combines two tables and returns all records from the right table, including records that do not have matching values in the left table.',
        'When there is no matching record in the left table, SQL displays `NULL` for the columns belonging to the left table.'
    ], example: {
        syntax: {codeSyntax: `SELECT column_name(s)
FROM table1
RIGHT JOIN table2
ON table1.common_column = table2.common_column;`},
            codeExample: {code: `SELECT
    students.student_name,
    courses.course_name
FROM students
RIGHT JOIN courses
ON students.course_id = courses.course_id;`},
            outputExample: {outputCode: `| student_name | course_name |
| ------------ | ----------- |
| John         | BSIT        |
| Mary         | BSCS        |
| NULL         | BSBA        |`},
        explanations: [
            'All courses are included, even when no student is enrolled.',
            'BSBA appears with a `NULL` student name because no matching student exists.',
            '**Why are James and Anna excluded?**',
            'RIGHT JOIN preserves all records from the right table, not all records from the left table. Therefore, unmatched students are excluded.',
            '**Key point:** RIGHT JOIN returns all records from the right table and matching records from the left table.'
        ]
    }
}, {
    title: 'FULL OUTER JOIN - All matching and non-matching records', definitions: [
        'A **FULL OUTER JOIN** combines two tables and returns all records from both tables.',
        <ul>It includes:
            <li>Records that match in both tables.</li>
            <li>Records that exist only in the left table.</li>
            <li>Records that exist only in the right table.</li>
        </ul>,
        'When a record has no match, the missing table\'s columns contain `NULL`.'
    ], example: {
        syntax: {codeSyntax: `SELECT column_name(s)
FROM table1
FULL OUTER JOIN table2
ON table1.common_column = table2.common_column;`},
        codeExample: {code: `SELECT
    students.student_name,
    courses.course_name
FROM students
FULL OUTER JOIN courses
ON students.course_id = courses.course_id;`},
        outputExample: {outputCode: `| student_name | course_name |
| ------------ | ----------- |
| John         | BSIT        |
| Mary         | BSCS        |
| James        | NULL        |
| Anna         | NULL        |
| NULL         | BSBA        |`},
        explanations: [
            'Matching records are combined.',
            'Unmatched students are displayed with NULL course names.',
            'Unmatched courses are displayed with NULL student names.',
            '**Key point:** FULL OUTER JOIN returns all records from both tables, regardless of whether they match.',
            'Database compatibility: PostgreSQL supports FULL OUTER JOIN. MySQL does not support this syntax directly; it can be emulated using LEFT JOIN and RIGHT JOIN with UNION.'
        ]
    }
}, {
    title: 'CROSS JOIN - All possible combinations', definitions: [
        'A **CROSS JOIN** combines every row from the first table with every row from the second table.',
        'It produces a result called a **Cartesian product**, where each record in the first table is paired with every record in the second table.',
        'Unlike other JOIN types, CROSS JOIN does not require an `ON` condition.'
    ], example: {
        syntax: {codeSyntax: `SELECT column_name(s)
FROM table1
CROSS JOIN table2;`},
            codeExample: {code: `SELECT
    students.student_name,
    courses.course_name
FROM students
CROSS JOIN courses;`},
            outputExample: {outputCode: `| student_name | course_name |
| ------------ | ----------- |
| John         | BSIT        |
| John         | BSCS        |
| John         | BSBA        |
| Mary         | BSIT        |
| Mary         | BSCS        |
| Mary         | BSBA        |
| James        | BSIT        |
| James        | BSCS        |
| James        | BSBA        |
| Anna         | BSIT        |
| Anna         | BSCS        |
| Anna         | BSBA        |`, explanation: 'Output ordering is illustrative; without ORDER BY, SQL does not guarantee row order.'},
        explanations: [
            'No matching condition is required.',
            'Each of the four students is paired with each of the three courses.',
            'The result contains 12 rows.',
            '**Calculation:** 4 * 3 = 12 rows',
            '**Key point:** CROSS JOIN returns every possible combination of rows from both tables.'
        ]
    }
}, {
    title: 'SELF JOIN - A table joined with itself', definitions: [
        'A **SELF JOIN** is a JOIN operation in which a table is joined with itself.',
        'It is useful when records within the same table are related to other records in that table.',
        'For example, an employee table might contain an `employee_id` and a `manager_id`. Both columns refer to employees in the same table.'
    ], example: {
        syntaxes: [
            {description: 'Sample table: `employees`', codeSyntax: `| employee_id | employee_name | manager_id |
| ----------- | ------------- | ---------- |
| 1           | David         | NULL       |
| 2           | John          | 1          |
| 3           | Mary          | 1          |
| 4           | James         | 2          |`},
            {description: 'Syntax', codeSyntax: `SELECT
    A.column_name,
    B.column_name
FROM table_name A
JOIN table_name B
ON A.common_column = B.common_column;`, explanations: [
                '`A` – Alias representing the first instance of the table.',
                '`B` – Alias representing the second instance of the same table.',
                '`ON` – Defines the relationship between the two instances.'
            ]}
        ], codeExample: {description: 'Display each employee together with their manager.', code: `SELECT
    E.employee_name AS Employee,
    M.employee_name AS Manager
FROM employees E
LEFT JOIN employees M
ON E.manager_id = M.employee_id;`},
            outputExample: {outputCode: `| Employee | Manager |
| -------- | ------- |
| David    | NULL    |
| John     | David   |
| Mary     | David   |
| James    | John    |`},
        explanations: [
            'For example, John has a `manager_id` of `1`. Employee number `1` is David, so David appears as John\'s manager.',
            '**Key point:** SELF JOIN connects related records within the same table.'
        ]
    }
}, {
    title: 'SQL JOIN Comparison Table', definition: 'The following table summarizes the differences between the six major JOIN types.', table: {
        th: ['JOIN type', 'Records returned'], td: [
            ['INNER JOIN', 'Matching records only'],
            ['LEFT JOIN', 'All left records and matching right records'],
            ['RIGHT JOIN', 'All right records and matching left records'],
            ['FULL OUTER JOIN', 'All records from both tables'],
            ['CROSS JOIN', 'Every possible combination'],
            ['SELF JOIN', 'Related records from the same table']
        ]/*
        ### **Visual comparison**

[SQL JOIN - Logicmojo](https://images.openai.com/static-rsc-4/jjrBfHgZ6qfNVLWox6YeS_Qsf4pCjDkwLTbt6NeUDs3bKA3-ANC5Jn-DYSCeBqJb7R8Ux-t6gkIsRVRG6lP3nfFL5SAsk6L6b6GZ2iQ6JALHLOpXrtugi2AV0q-AUdmJyRu3jyAABF5uQ0ZUtJzVjNYTXQBJCWOPQ7tDWH-xSmA?purpose=inline)
**INNER JOIN - Only the intersection.**

[Joining movie ratings with customer data | SQL](https://images.openai.com/static-rsc-4/mIfiLwn2YXuzZa95ik0gW5d2CNz1Uwsg_7HF5sLza6OAQ54AmFJSwLEH1RJtMqPMizKd2Mh56Z2sFun5GwAa5BczPfyOLGX3dSxry7bPJtbUmHgJdKiuDb1u0pcrhWlF_XDBCoXairhQNLLe6Y8k-i5MQZsqCSK0mpdnIASyMQI?purpose=inline)
**LEFT JOIN - Entire left circle.**

[SQL JOIN - Logicmojo](https://images.openai.com/static-rsc-4/wbcHVqfsLqRPwx8lHfKYg1AuWo9D8mIK_OSGfuuV4nn0FRO45TqYs-9glfqoBuN-pwL5QoA6gXiHCHsEadebxoS_68XwzolouMLgA5KZORlozb6-AYL08mD2Qj9MI5Aj9k1cL2nu_5ORkZAjQPnUpIVhSOv8WGjfEP_GcSXmYUY?purpose=inline)
**RIGHT JOIN - Entire right circle.**

[SQL JOIN - Logicmojo](https://images.openai.com/static-rsc-4/dzakXTsjk-pLT-VExZmT9ZVGmzm4QcjNZjo_ECgDocx3BNgHp3Fe8KQwt_GBjWSimSiF4ttrbvHDWBTu3RQuHjRBEnkmqoFfWaBKj0JaPBsQdBYJeqy6mru4M2NChmkNr0zowQOMIanCI3VfsVHLxlR7WWUaN2RcBvxYnn-y2GU?purpose=inline)
**FULL OUTER JOIN - Both entire circles.**
        */
    }
}, {
    title: 'Additional SQL JOIN Syntax and Components', definition: 'Aside from the major JOIN types, SQL provides additional syntax for specifying relationships between tables.', lists: [
        {
            title: 'A. JOIN using `ON`', definition: 'The `ON` clause specifies the condition that determines which records from two tables should match.', example: {
                syntax: {codeSyntax: `SELECT columns\nFROM table1\nJOIN table2\nON table1.column = table2.column;`},
                codeExample: {code: `SELECT *\nFROM students\nINNER JOIN courses\nON students.course_id = courses.course_id;`},
                explanation: 'The `ON` clause compares the course IDs of the two tables. Records with matching course IDs are combined.'
            }
        }, {
            title: 'B. JOIN using `USING`', definition: 'The `USING` clause is a shorter alternative to `ON` when both tables have a column with the same name.', example: {
                syntax: {codeSyntax: `SELECT columns\nFROM table1\nJOIN table2\nUSING (common_column);`},
                codeExample: {code: `SELECT *\nFROM students\nINNER JOIN courses\nUSING (course_id);`},
                explanations: [
                    '`USING (course_id)` specifies the common column.',
                    'SQL automatically matches the values of `students.course_id` and `courses.course_id`.',
                    'Unlike `ON`, `USING` returns only one copy of the common joining column.',
                    'This syntax is supported by PostgreSQL and MySQL.'
                ]
            }
        }, {
            title: 'C. JOIN using Table Aliases', definition: 'A table alias is an alternative name assigned to a table to make SQL queries shorter and easier to read.', example: {
                syntax: {codeSyntax: `SELECT columns
FROM table1 AS A
JOIN table2 AS B
ON A.common_column = B.common_column;`},
                    codeExample: {code: `SELECT
    s.student_name,
    c.course_name
FROM students AS s
INNER JOIN courses AS c
ON s.course_id = c.course_id;`},
                outputExample: {
                    outputCode: `| student_name | course_name |\n| ------------ | ----------- |\n| John         | BSIT        |\n| Mary         | BSCS        |`
                }, explanations: [
                    '`s` represents the students table.',
                    '`c` represents the courses table.',
                    'he aliases make it easier to identify which table each column belongs to.'
                ]
            }
        }
    ]
}, {
    title: 'Joining More Than Two Tables', definitions: [
        'SQL JOIN can also combine three or more tables in one query.',
        'ultiple JOINs allow information from several related tables to be retrieved in a single SQL statement.'
    ], examples: [
        {
            description: 'Sample tables', codeExamples: [
                {description: 'students', code: `| student_id | student_name |
| ---------- | ------------ |
| 1          | John         |
| 2          | Mary         |`},
                    {description: 'enrollments', code: `| enrollment_id | student_id | course_id |
| ------------- | ---------- | --------- |
| 1             | 1          | 101       |
| 2             | 2          | 102       |`},
                    {description: 'courses', code: `| course_id | course_name |
| --------- | ----------- |
| 101       | BSIT        |
| 102       | BSCS        |`}
                ]
            }, {
                syntax: {codeSyntax: `SELECT columns
FROM table1
JOIN table2 ON condition1
JOIN table3 ON condition2;`}, 
                codeExample: {code: `SELECT
    students.student_name,
    courses.course_name
FROM students
INNER JOIN enrollments
ON students.student_id = enrollments.student_id
INNER JOIN courses
ON enrollments.course_id = courses.course_id;`},
            outputExample: {outputCode: `| student_name | course_name |\n| ------------ | ----------- |\n| John         | BSIT        |\n| Mary         | BSCS        |`},
            explanations: [
                'The first JOIN connects students with their enrollments using `student_id`.',
                'The second JOIN connects enrollments with courses using `course_id`.',
                'The SELECT statement displays the student names and corresponding course names.',
                '**Key point:** Multiple JOINs allow you to retrieve related information from several tables through their relationships.'
            ]
        }
    ]
}, {
    title: 'Common SQL JOIN Mistakes', table: {
        th: ['Common mistake', 'Explanation'], td: [
            ['Incorrect JOIN condition', 'Using unrelated columns can produce incorrect results.'],
            ['Missing JOIN condition', 'An unintended Cartesian product may occur with certain JOIN syntax.'],
            ['Confusing LEFT and RIGHT JOIN', 'These preserve different tables.'],
            ['Ignoring NULL values', 'Unmatched records in outer joins contain NULL values.'],
            ['Duplicate column names', 'Selecting columns without table names can cause ambiguity.'],
            ['Forgetting table relationships', 'The wrong primary key or foreign key can produce incorrect results.']
        ], explanation: '**Important reminder:** Always identify the primary key and foreign key relationships before writing a JOIN query.'
    }
}, {
    title: 'SQL JOIN Quick Reference Cheat Sheet', table: {
        th: ['Type', 'Description', 'Basic syntax'], td: [
            ['INNER JOIN', 'Only matching records.', '`FROM A INNER JOIN B ON A.id = B.id`'],
            ['LEFT JOIN', 'Everything from the left table.', '`FROM A LEFT JOIN B ON A.id = B.id`'],
            ['RIGHT JOIN', 'Everything from the right table.', '`FROM A RIGHT JOIN B ON A.id = B.id`'],
            ['FULL OUTER JOIN', 'Everything from both tables.', '`FROM A FULL OUTER JOIN B ON A.id = B.id`'],
            ['CROSS JOIN', 'Every possible combination.', '`FROM A CROSS JOIN B`'],
            ['SELF JOIN', 'A table joined with itself.', '`FROM A X JOIN A Y ON X.id = Y.id`']
        ]
    }
}, links([
    '[PostgreSQL – Table Expressions and JOIN Operations](https://www.postgresql.org/docs/current/queries-table-expressions.html?utm_source=chatgpt.com)',
    '[PostgreSQL – SELECT Statement and JOIN Syntax](https://www.postgresql.org/docs/current/sql-select.html?utm_source=chatgpt.com)',
    '[Snowflake – SQL JOIN Documentation](https://docs.snowflake.com/en/en/sql-reference/constructs/join?utm_source=chatgpt.com)',
    '[PostgreSQL – Joined Tables and JOIN Types](https://www.postgresql.org/docs/15/queries-table-expressions.html?utm_source=chatgpt.com)'
])]
/*
## **16. Conclusion**

SQL JOIN is an important SQL operation used in relational database management systems to combine information from multiple tables.
The different JOIN types provide different ways of retrieving related records depending on the requirements of a query.
INNER JOIN retrieves matching records, LEFT JOIN preserves all records from the left table, RIGHT JOIN preserves all records from the right table, FULL OUTER JOIN retrieves records from both tables, CROSS JOIN generates every possible combination, and SELF JOIN connects related records within the same table.
Understanding SQL JOIN is essential when working with relational databases because information is commonly distributed across multiple interconnected tables.

Note: SQL syntax and feature support can vary between MySQL, PostgreSQL, SQL Server, SQLite, and other database systems. The examples above use broadly familiar SQL syntax, with FULL OUTER JOIN compatibility noted separately.
**Recommended next topic:** SQL Aggregate Functions (`COUNT()`, `SUM()`, `AVG()`, `MIN()`, and `MAX()`) with definitions, syntax, sample tables, outputs, and explanations. These functions are particularly useful when combined with SQL JOIN and GROUP BY.
*/