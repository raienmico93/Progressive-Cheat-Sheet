import { type Components } from "../../../../components/Documentation"

export const SQLSubqueries: Components[] = [
    {
        title: 'What is SQL Subquery?', definitions: [
            'A **SQL Subquery** is a query written inside another SQL query. It is also called an *inner query* or *nested query*.',
            'A subquery is used to retrieve information that the main query (outer query) needs to perform a specific operation.',
            <ul>Subqueries allow developers to:
                <li>Retrieve data based on the results of another query.</li>
                <li>Compare values against calculated results.</li>
                <li>Filter records using conditions from another table.</li>
                <li>Find records that match or do not match specific criteria.</li>
                <li>Perform calculations using aggregate functions such as `AVG()`, `MAX()`, `MIN()`, and `COUNT()`.</li>
            </ul>,
            'A subquery is usually enclosed in parentheses `()` and can be placed inside SQL statements such as `SELECT`, `INSERT`, `UPDATE`, and `DELETE`.',
            <ul>Two main components of a subquery: 
                <li><code>Outer Query (Main Query)</code> - The query that receives or uses the result of the inner query. Uses the result</li>
                <li><code>Inner Query (Subquery)</code> - The query executed within the outer query to produce the information needed.</li>
            </ul>
        ]
    }, {
        title: 'General Syntax of SQL Subquery', example: {
            syntax: {codeSyntax: `SELECT column_name
FROM table_name
WHERE column_name operator
    (SELECT column_name
     FROM another_table
     WHERE condition);`, explanations: [
                '**`SELECT`** - Specifies the columns to retrieve.',
                '**`column_name`** - Specifies the column to display or compare.',
                '**`FROM`** - Specifies the table where the data comes from.',
                '**`table_name`** - Name of the main table.',
                '**`WHERE`** - Filters records based on a condition.',
                '**`operator`** - Compares the outer query value with the subquery result.',
                '**`(SELECT...)`** - The inner query that retrieves the required data.',
                '**`condition`** - Determines which records the subquery retrieves.'
            ]}, explanation: '**Important:** The subquery must be enclosed in parentheses. Its result must also be compatible with the context in which it is used. For example, a scalar subquery must return one column and at most one row.'
        }
    }, {
        title: 'Sample Database for Subquery Examples', definition: 'The following examples use two tables: `students` and `courses`.', example: {
            codeExamples: [
                {description: 'Table 1: students', code: `| student_id | student_name | course_id | grade |
| ---------- | ------------ | --------- | ----- |
| 1          | John         | 101       | 95    |
| 2          | Maria        | 102       | 88    |
| 3          | Peter        | 101       | 92    |
| 4          | Anna         | 103       | 85    |
| 5          | James        | 102       | 90    |
| 6          | Sarah        | 101       | 78    |`},
                {description: 'Table 2: courses', code: `| course_id | course_name |
| --------- | ----------- |
| 101       | BSIT        |
| 102       | BSCS        |
| 103       | BSIS        |`}
            ], explanation: 'These tables will be used to demonstrate the different types of SQL subqueries.'
        }
    }, {
        title: 'Types of SQL Subqueries', lists: [
            {
                title: 'A. Single-Row Subquery', definition: 'A single-row subquery is a subquery that returns only one row of data. It is commonly used with comparison operators such as `=`, `>`, `<`, `>=`, and `<=`.', example: {
                    syntax: {codeSyntax: `SELECT column_name
FROM table_name
WHERE column_name operator
    (SELECT column_name
     FROM another_table
     WHERE condition);`},
                    description: 'Find students whose grades are greater than the average grade of all students.',
                    codeExample: {code: `SELECT student_name, grade
FROM students
WHERE grade > (
    SELECT AVG(grade)
    FROM students
);`},
                    outputExample: {outputCode: `| student_name | grade |
| ------------ | ----- |
| John         | 95    |
| Maria        | 88    |
| Peter        | 92    |
| James        | 90    |`, explanations: [
                        'The inner query calculates the average grade: **SELECT AVG(grade) FROM students;**',
                        'The average is: **(95 + 88 + 92 + 85 + 90 + 78) / 6 = 88**',
                        'The outer query retrieves students whose grades are greater than 88.',
                        'Students with grades of 95, 92, and 90 are returned.'
                    ]}, explanation: '**Note:** Although this is commonly called a single-row subquery, the result of `AVG()` is a single scalar value.'
                }
            }, {
                title: 'B. Multiple-Row Subquery', definition: 'A multiple-row subquery returns more than one row of data. It is commonly used with operators such as `IN`, `ANY`, and `ALL`.', example: {
                    syntax: {description: 'Syntax using IN', codeSyntax: `SELECT column_name
FROM table_name
WHERE column_name IN (
    SELECT column_name
    FROM another_table
    WHERE condition
);`},
                    description: 'Find students enrolled in courses with course IDs 101 and 102.',
                    codeExample: {code: `SELECT student_name, course_id
FROM students
WHERE course_id IN (
    SELECT course_id
    FROM courses
    WHERE course_id IN (101, 102)
);`},
                    outputExample: {outputCode: `| student_name | course_id |
| ------------ | --------- |
| John         | 101       |
| Maria        | 102       |
| Peter        | 101       |
| James        | 102       |
| Sarah        | 101       |`, explanations: [
                        'The inner query retrieves course IDs 101 and 102.',
                        'The outer query checks which students have matching course IDs.',
                        'The `IN` operator determines whether each student\'s course ID belongs to the returned list.',
                        'Students enrolled in BSIT and BSCS are displayed.'
                    ]},
                }
            }, {
                title: 'C. Multiple-Column Subquery', definition: 'A multiple-column subquery returns more than one column from its inner query. It is useful when comparing two or more related column values.', example: {
                    syntax: {codeSyntax: `SELECT column1, column2
FROM table_name
WHERE (column1, column2) IN (
    SELECT column1, column2
    FROM another_table
    WHERE condition
);`},
                    description: 'Find students whose combination of course ID and grade matches the selected course-grade combinations.', 
                    codeExample: {code: `SELECT student_name, course_id, grade
FROM students
WHERE (course_id, grade) IN (
    SELECT course_id, grade
    FROM students
    WHERE grade >= 90
);`},
                    outputExample: {outputCode: `| student_name | course_id | grade |
| ------------ | --------- | ----- |
| John         | 101       | 95    |
| Peter        | 101       | 92    |
| James        | 102       | 90    |`, explanations: [
                        'The inner query retrieves the `course_id` and `grade` combinations of students with grades of at least 90.',
                        'The outer query compares both columns together.',
                        'Only matching combinations are returned.'
                    ]}, explanation: '**Important:** This row-comparison syntax is supported by MySQL and PostgreSQL, but exact support varies among database systems.'
                }
            }, {
                title: 'D. Scalar Subquery', definition: 'A scalar subquery is a subquery that returns exactly one column and at most one row. Its result is treated as a single value that can be used in an expression.', example: {
                    syntax: {codeSyntax: `SELECT
    column_name,
    (SELECT aggregate_function(column_name)
     FROM table_name) AS alias
FROM another_table;`},
                    description: 'Display each student\'s grade alongside the average grade of all students.', 
                    codeExample: {code: `SELECT
    student_name,
    grade,
    (SELECT AVG(grade)
     FROM students) AS average_grade
FROM students;`},
                    outputExample: {outputCode: `| student_name | grade | average_grade |
| ------------ | ----- | ------------- |
| John         | 95    | 88            |
| Maria        | 88    | 88            |
| Peter        | 92    | 88            |
| Anna         | 85    | 88            |
| James        | 90    | 88            |
| Sarah        | 78    | 88            |`}, explanations: [
                        'The inner query calculates the overall average grade.',
                        'The outer query retrieves each student\'s name and grade.',
                        'The scalar subquery supplies the average grade as an additional column.',
                        'The same average value appears for every student.'
                    ]
                }
            }, {
                title: 'E. Correlated Subquery', definition: 'A correlated subquery is a subquery that references a column from the outer query. Unlike a simple independent subquery, its result depends on the current row being processed by the outer query.', example: {
                    syntax: {codeSyntax: `SELECT column_name
FROM table_name AS outer_table
WHERE column_name operator (
    SELECT aggregate_function(column_name)
    FROM another_table AS inner_table
    WHERE inner_table.common_column =
          outer_table.common_column
);`},
                    description: 'Find the student with the highest grade in each course.',
                    codeExample: {code: `SELECT student_name, course_id, grade
FROM students AS s1
WHERE grade = (
    SELECT MAX(grade)
    FROM students AS s2
    WHERE s2.course_id = s1.course_id
);`},
                    outputExamples: [
                        {outputCode: `| student_name | course_id | grade |
| ------------ | --------- | ----- |
| John         | 101       | 95    |
| Maria        | 102       | 88    |
| Anna         | 103       | 85    |
| James        | 102       | 90    |`},
                        {description: 'Correction to the intended result:** The maximum for course 102 is 90, so Maria should not appear. The actual output is:', 
                            outputCode: `| student_name | course_id | grade |
| ------------ | --------- | ----- |
| John         | 101       | 95    |
| James        | 102       | 90    |
| Anna         | 103       | 85    |`, explanations: [
                        'The outer query examines each student.',
                        'The inner query calculates the highest grade for the student\'s course.',
                        'The condition compares the student\'s grade with that course\'s maximum grade.',
                        'Only students whose grades match their course\'s highest grade are returned.'
                    ]}], explanation: '**Key concept:** The condition `s2.course_id = s1.course_id` connects the inner query to the outer query. This makes the subquery correlated.' 
                }
            }, {
                title: 'Subquery Using EXISTS', definition: 'EXISTS` is an operator that checks whether a subquery returns at least one row. It returns TRUE when matching records exist and FALSE when no matching records exist.', example: {
                    syntax: {codeSyntax: `SELECT column_name
FROM table_name AS outer_table
WHERE EXISTS (
    SELECT column_name
    FROM another_table AS inner_table
    WHERE inner_table.common_column =
          outer_table.common_column
);`},
                    description: 'Find students who are enrolled in an existing course.',
                    codeExample: {code: `SELECT student_name, course_id
FROM students AS s
WHERE EXISTS (
    SELECT 1
    FROM courses AS c
    WHERE c.course_id = s.course_id
);`},
                    outputExample: {outputCode: `| student_name | course_id |
| ------------ | --------- |
| John         | 101       |
| Maria        | 102       |
| Peter        | 101       |
| Anna         | 103       |
| James        | 102       |
| Sarah        | 101       |`, explanations: [
                        'The outer query examines the students table.',
                        'The inner query checks whether each student\'s course ID exists in the courses table.',
                        '`EXISTS` returns TRUE when a matching course is found.',
                        'All six students are displayed because all their course IDs exist.'
                    ]}, explanation: '`SELECT 1` is commonly used with `EXISTS` because the operator checks whether a row exists, not the actual value selected.'
                }
            }, {
                title: 'G. Subquery Using NOT EXISTS', definition: '`NOT EXISTS` checks whether a subquery returns no rows. It is used to find records that do not have a matching record in another table.', example: {
                    syntax: {codeSyntax: `SELECT column_name
FROM table_name AS outer_table
WHERE NOT EXISTS (
    SELECT 1
    FROM another_table AS inner_table
    WHERE inner_table.common_column =
          outer_table.common_column
);`},
                    codeExamples: [
                        {description: 'Suppose the `courses` table also contains the following record', code: `| course_id | course_name |
| --------- | ----------- |
| 104       | BSBA        |`},
                        {description: 'Find courses that do not have any enrolled students', code: `SELECT course_id, course_name
FROM courses AS c
WHERE NOT EXISTS (
    SELECT 1
    FROM students AS s
    WHERE s.course_id = c.course_id
);`}
                    ], outputExample: {outputCode: `| course_id | course_name |
| --------- | ----------- |
| 104       | BSBA        |`, explanations: [
                        'The outer query examines each course.',
                        'The inner query checks whether students are enrolled in that course.',
                        '`NOT EXISTS` returns TRUE if no matching student record is found.',
                        'BSBA is displayed because no student is enrolled in course 104.'
                    ]}
                }
            }, {
                title: 'H. Subquery Using ANY', definition: '`ANY` compares a value with the results of a subquery. The condition becomes TRUE if the comparison is satisfied by at least one value returned by the subquery.', example: {
                    syntax: {codeSyntax: `SELECT column_name
FROM table_name
WHERE column_name operator ANY (
    SELECT column_name
    FROM another_table
    WHERE condition
);`},
                    description: 'Find students whose grades are greater than at least one grade from students enrolled in course 102.',
                    codeExample: {code: `SELECT student_name, grade
FROM students
WHERE grade > ANY (
    SELECT grade
    FROM students
    WHERE course_id = 102
);`},
                    outputExamples: [
                        {description: 'The inner query returns', outputCode: `88\n90`}, 
                        {outputCode: `| student_name | grade |
| ------------ | ----- |
| John         | 95    |
| Peter        | 92    |
| James        | 90    |`, explanations: [
                        'The inner query retrieves grades from course 102.',
                        'The `ANY` operator compares each student\'s grade against the returned values.',
                        'The condition is TRUE if a student\'s grade is greater than at least one of those values.',
                        'Grades greater than 88 are displayed.'
                    ]}]
                }
            }, {
                title: 'I. Subquery Using ALL', definition: '`ALL` compares a value with every value returned by a subquery. The condition becomes TRUE only when the comparison is satisfied by all returned values.', example: {
                    syntax: {codeSyntax: `SELECT column_name
FROM table_name
WHERE column_name operator ALL (
    SELECT column_name
    FROM another_table
    WHERE condition
);`},
                    description: 'Find students whose grades are greater than all grades from students enrolled in course 102.',
                    codeExample: {code: `SELECT student_name, grade
FROM students
WHERE grade > ALL (
    SELECT grade
    FROM students
    WHERE course_id = 102
);`},
                    outputExamples: [
                        {description: 'The inner query returns', outputCode: `88\n90`}, 
                        {outputCode: `| student_name | grade |
| ------------ | ----- |
| John         | 95    |
| Peter        | 92    |`, explanations: [
                        'The inner query retrieves grades 88 and 90.',
                        '`ALL` requires a student\'s grade to be greater than both values.',
                        'John and Peter satisfy the condition.',
                        'James, whose grade is 90, is excluded because 90 is not greater than 90.'
                    ]}]
                }, table: {
                    caption: 'Difference between ANY and ALL', equalWidth: true, rowHeaders: true, 
                    th: ['Operator', 'Meaning'], td: [
                        ['`ANY`', 'At least one comparison must be TRUE.'],
                        ['`ALL`', 'Every comparison must be TRUE.']
                    ]
                }
            }, {
                title: 'J. Subquery in the FROM Clause (Derived Table)', definition: 'A subquery in the `FROM` clause is called a *derived table*. It creates a temporary result set that the outer query can treat like a regular table.', example: {
                    syntax: {codeSyntax: `SELECT column_name
FROM (
    SELECT column_name
    FROM table_name
    WHERE condition
) AS alias;`},
                    description: 'Calculate the average grade for each course, then display the results.',
                    codeExample: {code: `SELECT
    course_id,
    average_grade
FROM (
    SELECT
        course_id,
        AVG(grade) AS average_grade
    FROM students
    GROUP BY course_id
) AS course_summary;`},
                    outputExample: {outputCode: `| course_id | average_grade |
| --------- | ------------- |
| 101       | 88.33         |
| 102       | 89.00         |
| 103       | 85.00         |`, explanations: [
                        'The inner query groups students according to their course IDs.',
                        '`AVG(grade)` calculates the average grade for each course.',
                        '`GROUP BY course_id` creates a separate group for each course.',
                        'The inner query produces a derived table named `course_summary`.',
                        'The outer query retrieves the course IDs and average grades.'
                    ]}, explanation: '**Important:** A derived table must have a table alias in MySQL. In this example, the alias is `course_summary`.'
                }
            }, {
                title: 'K. Subquery in the HAVING Clause', definition: 'A subquery in the `HAVING` clause is used to filter grouped records based on a condition involving the result of another query.', example: {
                    syntax: {codeSyntax: `SELECT column_name, aggregate_function(column_name)
FROM table_name
GROUP BY column_name
HAVING aggregate_function(column_name) operator (
    SELECT aggregate_function(column_name)
    FROM another_table
);`},
                    description: 'Find courses whose average grade is greater than the overall average grade of all students.',
                    codeExample: {code: `SELECT
    course_id,
    AVG(grade) AS average_grade
FROM students
GROUP BY course_id
HAVING AVG(grade) > (
    SELECT AVG(grade)
    FROM students
);`},
                    outputExample: {outputCode: `| course_id | average_grade |
| --------- | ------------- |
| 101       | 88.33         |
| 102       | 89.00         |`, explanations: [
                        'The inner query calculates the overall average grade, which is 88.',
                        'The outer query groups students by course.',
                        '`AVG(grade)` calculates the average grade of each course.',
                        '`HAVING` filters the grouped results.',
                        'Only courses with averages greater than 88 are displayed.'
                    ]}
                }
            }
        ]
    }, {
        title: 'Other Places Where Subqueries Can Be Used', definition: 'Subqueries are not limited to the `WHERE` clause. They can also be used in different parts of SQL statements.', table: {
            th: ['SQL clause', 'Purpose', 'Example'], td: [
                ['`SELECT`', 'Retrieves a calculated value from a subquery.', '`(SELECT AVG(grade) FROM students)`'],
                ['`FROM`', 'Creates a derived table.', '`FROM (SELECT ...) AS temp`'],
                ['`WHERE`', 'Filters records using subquery results.', '`WHERE grade > (SELECT AVG(grade)...)`'],
                ['`HAVING`', 'Filters grouped results.', '`HAVING AVG(grade) > (SELECT AVG(...))`'],
                ['`INSERT`', 'Inserts records retrieved from another query.', '`INSERT INTO ... SELECT ...`'],
                ['`UPDATE`', 'Updates records using a subquery condition or value.', '`UPDATE ... SET ... WHERE ...`'],
                ['`DELETE`', 'Deletes records based on a subquery condition.', '`DELETE FROM ... WHERE ...`']
            ]
        }
    }, {
        title: 'Important SQL Operators Used with Subqueries', table: {
            th: ['Operator', 'Definition', 'Example'], td: [
                ['`=`', 'Equal to', '`grade = (SELECT MAX(grade)...)`'],
                ['`>`', 'Greater than', '`grade > (SELECT AVG(grade)...)`'],
                ['`<`', 'Less than', '`grade < (SELECT AVG(grade)...)`'],
                ['`>=`', 'Greater than or equal to', '`grade >= (SELECT AVG(grade)...)`'],
                ['`<=`', 'Less than or equal to', '`grade <= (SELECT AVG(grade)...)`'],
                ['`IN`', 'Matches any value in a returned list.', '`course_id IN (SELECT course_id...)`'],
                ['`NOT IN`', 'Does not match any value in a returned list.', '`course_id NOT IN (SELECT course_id...)`'],
                ['`EXISTS`', 'Checks whether matching records exist.', '`WHERE EXISTS (SELECT 1...)`'],
                ['`NOT EXISTS`', 'Checks whether matching records do not exist.', '`WHERE NOT EXISTS (SELECT 1...)`'],
                ['`ANY`', 'Comparison must be true for at least one value.', '`grade > ANY (SELECT grade...)`'],
                ['`ALL`', 'Comparison must be true for every value.', '`grade > ALL (SELECT grade...)`']
            ]
        }
    }, {
        title: 'Rules and Important Reminders When Using Subqueries', definitionsOrderly: [
            '**Use parentheses:** A subquery must be enclosed in parentheses.',
            '**Check the returned values:** Make sure the number of columns returned is appropriate for the operator.',
            '**Single-value comparisons:** Operators such as `=`, `>`, and `<` generally require a scalar subquery that returns no more than one row.',
            '**Multiple-row results:** Use `IN`, `ANY`, or `ALL` when comparing against multiple values.',
            '**Column compatibility:** The columns being compared should have compatible data types.',
            '**Use aliases:** Derived tables in the `FROM` clause need an alias.',
            '**Understand correlated queries:** A correlated subquery references columns from its outer query.',
            '**Consider NULL values:** `NOT IN` can produce unexpected results when its subquery returns NULL. `NOT EXISTS` is often a safer alternative for finding unmatched records.',
            '**Consider performance:** Some subqueries may be less efficient than equivalent joins, depending on the database engine, indexes, and execution plan.'
        ]
    }, {
        title: 'Comparison of SQL Subquery Types', definition: 'This table summarizes the different subquery types discussed in this research.', table: {
            th: ['Type', 'Main purpose', 'Common operator or location'], td: [
                ['Single-row', 'Returns one row', '`=`, `>`, `<`'],
                ['Multiple-row', 'Returns multiple rows', '`IN`, `ANY`, `ALL`'],
                ['Multiple-column', 'Returns multiple columns', 'Row comparison'],
                ['Scalar', 'Returns one value', '`SELECT`, `WHERE`'],
                ['Correlated', 'References the outer query', '`WHERE`, `EXISTS`'],
                ['EXISTS', 'Checks whether records exist', '`EXISTS`'],
                ['NOT EXISTS', 'Checks whether records do not exist', '`NOT EXISTS`'],
                ['ANY', 'Compares against at least one value', '`ANY`'],
                ['ALL', 'Compares against every value', '`ALL`'],
                ['Derived table', 'Creates a temporary result set', '`FROM`']
            ], explanation: '*Note:* These categories overlap. For example, a scalar subquery can also be correlated, and an `EXISTS` subquery can be correlated.'
        }
    }, {
        title: 'Advantages and Disadvantages of SQL Subqueries', lists: [
            {title: 'Advantages', definitions: [
                'Simplifies complex SQL statements by separating operations into smaller queries.',
                'Makes it easier to retrieve data based on another query\'s results.',
                'Allows filtering using aggregate calculations.',
                'Helps identify matching and unmatched records.',
                'Can provide an alternative to complex joins.'
            ]}, {title: 'Disadvantages', definitions: [
                'Deeply nested queries can become difficult to read.',
                'Some correlated subqueries can be expensive when processing large datasets.',
                'Incorrect subquery results can cause comparison errors.',
                'NULL values can affect the behavior of certain operators.',
                'Some queries may be easier to optimize using joins or other SQL techniques.'
            ]}
        ]
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'A SQL subquery is a query inside another query.',
            'The inner query is called the subquery, while the outer query is called the main query.',
            'Subqueries are generally enclosed in parentheses.',
            'Single-row subqueries return one row.',
            'Multiple-row subqueries return multiple rows.',
            'Scalar subqueries return a single value.',
            'Correlated subqueries reference columns from the outer query.',
            '`IN` checks whether a value matches one of the returned values.',
            '`EXISTS` checks whether a subquery returns at least one row.',
            '`NOT EXISTS` checks whether a subquery returns no rows.',
            '`ANY` requires at least one comparison to be TRUE.',
            '`ALL` requires every comparison to be TRUE.',
            'Derived tables allow subqueries to be used in the `FROM` clause.',
            'Subqueries can be used in `SELECT`, `FROM`, `WHERE`, `HAVING`, and data manipulation statements.'
        ]
    }, {
        title: 'References', references: [
            '[MySQL 8.4 – Subqueries](https://dev.mysql.com/doc/refman/8.4/en/subqueries.html?utm_source=chatgpt.com) – Covers scalar, multiple-row, correlated, `IN`, `ANY`, `ALL`, `EXISTS`, and derived-table subqueries.',
            '[PostgreSQL – Subquery Expressions](https://www.postgresql.org/docs/current/functions-subquery.html?utm_source=chatgpt.com) – Explains `EXISTS`, `IN`, `NOT IN`, `ANY`, and `ALL`.',
            '[PostgreSQL – Scalar Subqueries](https://www.postgresql.org/docs/current/sql-expressions.html?utm_source=chatgpt.com) – Explains scalar subqueries and their restrictions.',
            '[MySQL – Correlated Subqueries](https://dev.mysql.com/doc/refman/8.4/en/correlated-subqueries.html?utm_source=chatgpt.com) – Explains how inner queries reference outer-query columns.'
        ]
    }
]

/*
Research note: The examples use MySQL-compatible SQL syntax. Some syntax and behavior may vary across MySQL, PostgreSQL, SQL Server, and SQLite.
**Recommended next topic:** SQL Joins – INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN, including definitions, syntax, components, sample tables, outputs, and explanations. Understanding joins alongside subqueries will help you write more advanced database queries.
*/