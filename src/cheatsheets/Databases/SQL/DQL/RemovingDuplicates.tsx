import { type Components } from "../../../../components/Documentation"

export const SQLRemovingDuplicates: Components[] = [
    {
        title: 'What are SQL Removing Duplicates?', definitions: [
            '**SQL Removing Duplicates**, also known as *SQL Deduplication*, is the process of identifying and eliminating repeated records from a database query result or database table.',
            'Duplicate records occur when two or more rows contain the same values in the column or combination of columns being examined.',
            <ul>Removing duplicates helps:
                <li>Maintain data accuracy and consistency.</li>
                <li>Prevent repeated information.</li>
                <li>Improve the quality of query results.</li>
                <li>Reduce unnecessary records in database tables.</li>
                <li>Support reliable data analysis and reporting.</li>
            </ul>,
            <ol><code>Important distinction</code>: SQL provides two ways to handle duplicates:
                <li><code>Removing duplicates from query results</code>** – Displays unique records without permanently changing the original table.</li>
                <li><code>Deleting duplicate records from a table</code>** – Permanently removes extra records while retaining one copy.</li>
            </ol>,
            'The `DISTINCT` keyword is commonly used for the first operation, while `ROW_NUMBER()` combined with `DELETE` is a common approach for the second.'
        ]
    }, {
        title: 'Understanding Duplicate Records', definition: 'Consider a database table named `students`.', example: {
            codeExamples: [
                {description: 'Original table: STUDENTS', code: `| student_id | name  | course |\n| ---------- | ----- | ------ |\n| 1          | John  | BSIT   |
| 2          | Mary  | BSCS   |\n| 3          | John  | BSIT   |\n| 4          | Peter | BSIT   |\n| 5          | Mary  | BSCS   |`, explanations: [
                    'John appears twice with the same course.',
                    'Mary appears twice with the same course.',
                    'Peter appears only once.',
                    'The repeated records are duplicates based on the combination of `name` and `course`.'
                ]},
                {description: 'Expected result after removing duplicates', code: `| student_id | name  | course |
| ---------- | ----- | ------ |
| 1          | John  | BSIT   |
| 2          | Mary  | BSCS   |
| 4          | Peter | BSIT   |`, explanations: [
                    'Only one record for each unique name-and-course combination remains.',
                    'Note that `student_id` is not part of the duplicate definition in this example.'
                ]}
            ]
        }
    }, {
        title: 'SQL Methods for Removing Duplicates', lists: [
            {
                title: 'A. DISTINCT Keyword', definitions: [
                    '`DISTINCT` is an SQL keyword used to eliminate duplicate rows from the results of a `SELECT` statement.',
                    'It returns only unique combinations of the selected columns. It does not permanently delete records from the original table.'
                ], examples: [{
                    syntax: {codeSyntax: `SELECT DISTINCT column_name\nFROM table_name;`, explanations: [
                        '**`SELECT`** - Retrieves data from a table.',
                        '**`DISTINCT`** - Removes duplicate result rows.',
                        '**`column_name`** - Specifies the column to retrieve.',
                        '**`FROM table_name`** - Identifies the source table and specifies the database table,',
                    ]},
                }, {
                    description: 'Remove duplicate student names',
                    codeExample: {code: `SELECT DISTINCT name\nFROM students;`},
                    outputExample: {outputCode: `| name  |\n| ----- |\n| John  |\n| Mary  |\n| Peter |`},
                    explanation: 'Even though John and Mary appear twice in the original table, each appears only once in the query result.'
                }, {
                    description: 'Remove duplicates based on multiple columns',
                    codeExample: {code: `SELECT DISTINCT name, course\nFROM students;`},
                    outputExample: {
                        outputCode: `| name  | course |\n| ----- | ------ |\n| John  | BSIT   |\n| Mary  | BSCS   |\n| Peter | BSIT   |`,
                        explanations: [
                            'John + BSIT is one unique combination.',
                            'Mary + BSCS is one unique combination.',
                            'Peter + BSIT is one unique combination.',
                            '**Important:** `DISTINCT` compares all selected columns, not just the first column.'
                        ]
                    }, explanation: 'When multiple columns are specified, SQL compares the entire combination of selected column values.'
                }]
            }, {
                title: 'B. GROUP BY Clause', definitions: [
                    '`GROUP BY` is an SQL clause that groups rows with matching values in specified columns.',
                    'It can be used to display unique combinations of values and is especially useful when combined with aggregate functions such as `COUNT()`, `SUM()`, and `AVG()`.'
                ], examples: [{
                    syntax: {
                        codeSyntax: `SELECT column_name\nFROM table_name\nGROUP BY column_name;`, explanations: [
                            '**`SELECT`** - Specifies the columns to retrieve.',
                            '**`column_name`** - Identifies the column being grouped.',
                            '**`FROM`** - Specifies the source table.',
                            '**`GROUP BY`** - Combines rows with matching values.'
                        ]
                    }
                }, {
                    description: 'Display unique student names',
                    codeExample: {code: `SELECT name\nFROM students\nGROUP BY name;`},
                    outputExample: {outputCode: `| name  |\n| ----- |\n| John  |\n| Mary  |\n| Peter |`},
                    explanation: 'The `GROUP BY name` clause combines records with identical names into groups. Therefore, each name appears only once in the result.'
                }, {
                    description: 'Count duplicate records',
                    codeExample: {code: `SELECT name, COUNT(*) AS total\nFROM students\nGROUP BY name;`, explanations: [
                        '`COUNT(*)` counts the number of records in each group.',
                        '`AS total` assigns an alias to the calculated column.',
                        '`GROUP BY name` groups records based on their names.'
                    ]},
                    outputExample: {outputCode: `| name  | total |\n| ----- | ----- |\n| John  | 2     |\n| Mary  | 2     |\n| Peter | 1     |`},
                    explanation: 'This example does not remove records. Instead, it identifies how many times each name appears.'
                }]
            }, {
                title: 'HAVING Clause', definition: '`HAVING` filters grouped records based on a condition. It is commonly used with `GROUP BY` and aggregate functions to identify duplicate records.', 
                examples: [{
                    syntax: {codeSyntax: `SELECT column_name, COUNT(*)\nFROM table_name\nGROUP BY column_name\nHAVING COUNT(*) > 1;`, explanations: [
                        '**`SELECT`** - Retrieves the selected columns.',
                        '**`COUNT(*)`** - Counts records in each group.',
                        '**`FROM`** - Identifies the source table.',
                        '**`GROUP BY`** - Groups records with matching values.',
                        '**`HAVING`** - Filters the resulting groups.',
                        '**`COUNT(*) > 1`** - Selects groups containing more than one record.'
                    ]}
                }, {
                    description: 'Find duplicate student names',
                    codeExample: {code: `SELECT name, COUNT(*) AS total\nFROM students\nGROUP BY name\nHAVING COUNT(*) > 1;`},
                    outputExample: {outputCode: `| name | total |\n| ---- | ----- |\n| John | 2     |\n| Mary | 2     |`},
                    explanations: [
                        'SQL groups students according to their names.',
                        '`COUNT(*)` counts how many records belong to each group.',
                        '`HAVING COUNT(*) > 1` displays only groups containing duplicates.',
                        'Peter is excluded because his name appears only once.',
                        'This method identifies duplicates but does not delete them.'
                    ]
                }]
            }, {
                title: 'ROW_NUMBER() Function', definitions: [
                    '`ROW_NUMBER()` is a SQL window function that assigns a sequential number to each row within a result set or group of rows.',
                    'It is commonly used to identify duplicate records by assigning a number to each record with matching values. Extra records can then be identified using their row numbers.'
                ], examples: [{
                    syntax: {codeSyntax: `SELECT
    column_name,
    ROW_NUMBER() OVER (
        PARTITION BY column_name
        ORDER BY id
    ) AS row_num
FROM table_name;`, explanations: [
                        '**`SELECT`** - Retrieves records.',
                        '**`ROW_NUMBER()`** - Assigns a sequential number to each row.',
                        '**`OVER()`** - Defines how the window function operates.',
                        '**`PARTITION BY`** - Divides records into groups based on matching values.',
                        '**`ORDER BY`** - Determines the order in which row numbers are assigned.',
                        '**`AS row_num`** - Gives the generated column an alias.',
                        '**`FROM`** - Specifies the source table.'
                    ]}
                }, {
                    description: 'Identify duplicate student records',
                    codeExample: {code: `SELECT\n    student_id,\n    name,\n    course,
    ROW_NUMBER() OVER (\n        PARTITION BY name, course\n        ORDER BY student_id\n    ) AS row_num\nFROM students;`, explanations: [
                        '`PARTITION BY name, course` groups records with the same name and course.',
                        '`ORDER BY student_id` determines which record receives the first number.',
                        '`ROW_NUMBER()` assigns `1` to the first record, `2` to the second, and so on.'
                    ]}, outputExample: {outputCode: `| student_id | name  | course | row_num |\n| ---------- | ----- | ------ | ------- |
| 1          | John  | BSIT   | 1       |\n| 3          | John  | BSIT   | 2       |
| 2          | Mary  | BSCS   | 1       |\n| 5          | Mary  | BSCS   | 2       |
| 4          | Peter | BSIT   | 1       |`},
                    explanations: [
                        'The records with `row_num = 1` are the records we want to retain.',
                        'The records with `row_num` greater than `1` are considered extra copies.'
                    ]
                }, {
                    description: 'Display only unique records using ROW_NUMBER()',
                    codeExample: {code: `SELECT student_id, name, course
FROM (
    SELECT
        student_id,
        name,
        course,
        ROW_NUMBER() OVER (
            PARTITION BY name, course
            ORDER BY student_id
        ) AS row_num
    FROM students
) AS ranked_students
WHERE row_num = 1;`},
                    outputExample: {outputCode: `| student_id | name  | course |
| ---------- | ----- | ------ |
| 1          | John  | BSIT   |
| 2          | Mary  | BSCS   |
| 4          | Peter | BSIT   |`},
                    explanations: [
                        'The inner query assigns row numbers to duplicate records. The outer query uses `WHERE row_num = 1` to retrieve only the first record from each group.',
                        'This displays unique records without permanently deleting anything from the original table.'
                    ]
                }]
            }, {
                title: 'E. DELETE Statement with ROW_NUMBER()', definitions: [
                    'The `DELETE` statement removes records from a database table. When combined with `ROW_NUMBER()`, it can permanently remove duplicate records while retaining one record from each duplicate group.',
                    'This is useful when the goal is to clean the actual database table rather than simply display unique query results.'
                ]
            }
        ]
    }
]

/*
**General syntax (SQL Server):**

```
DELETE FROM table_name
WHERE id IN (
    SELECT id
    FROM (
        SELECT
            id,
            ROW_NUMBER() OVER (
                PARTITION BY column_name
                ORDER BY id
            ) AS row_num
        FROM table_name
    ) AS duplicate_records
    WHERE row_num > 1
);
```

**Syntax components:**

| Component      | Description                                             |
| -------------- | ------------------------------------------------------- |
| `DELETE FROM`  | Specifies the table from which records will be deleted. |
| `WHERE`        | Specifies the condition for deletion.                   |
| `id`           | Identifies the records to delete.                       |
| `ROW_NUMBER()` | Assigns sequential numbers to records.                  |
| `PARTITION BY` | Groups records based on duplicate values.               |
| `ORDER BY`     | Determines which record is retained.                    |
| `row_num > 1`  | Identifies extra duplicate records.                     |
| `IN`           | Checks whether an ID belongs to the selected IDs.       |

**Example: Permanently remove duplicate student records**

```
DELETE FROM students
WHERE student_id IN (
    SELECT student_id
    FROM (
        SELECT
            student_id,
            ROW_NUMBER() OVER (
                PARTITION BY name, course
                ORDER BY student_id
            ) AS row_num
        FROM students
    ) AS duplicate_records
    WHERE row_num > 1
);
```

**Original table:**

| student_id | name  | course |
| ---------- | ----- | ------ |
| 1          | John  | BSIT   |
| 2          | Mary  | BSCS   |
| 3          | John  | BSIT   |
| 4          | Peter | BSIT   |
| 5          | Mary  | BSCS   |

**Output after executing the DELETE statement:**

Duplicates removed

| student_id | name  | course |
| ---------- | ----- | ------ |
| 1          | John  | BSIT   |
| 2          | Mary  | BSCS   |
| 4          | Peter | BSIT   |

**Explanation:**

1. SQL groups records based on `name` and `course`.
2. `ROW_NUMBER()` assigns a number to each record.
3. `WHERE row_num > 1` identifies the extra copies.
4. `DELETE FROM students` removes the corresponding student IDs.
5. One record from each group remains.

**Important:** Unlike `DISTINCT`, this operation changes the original database table. Always back up important data and preview the records to be deleted before executing it.


### **F. UNION Operator**

**Definition:** `UNION` combines the results of two or more `SELECT` statements and eliminates duplicate rows from the combined result.

It is useful when combining records from different tables or queries.

**Syntax:**

```
SELECT column_name
FROM table1

UNION

SELECT column_name
FROM table2;
```

**Syntax components:**

| Component       | Description                                 |
| --------------- | ------------------------------------------- |
| First `SELECT`  | Retrieves records from the first table.     |
| `UNION`         | Combines results and eliminates duplicates. |
| Second `SELECT` | Retrieves records from the second table.    |
| `FROM`          | Specifies the source tables.                |

**Example:**

Suppose there are two tables.

**Table 1: current_students**

| name |
| ---- |
| John |
| Mary |

**Table 2: former_students**

| name  |
| ----- |
| Mary  |
| Peter |

SQL statement:

```
SELECT name
FROM current_students

UNION

SELECT name
FROM former_students;
```

**Output:**

| name  |
| ----- |
| John  |
| Mary  |
| Peter |

**Explanation:**

- The first `SELECT` retrieves current students.
- The second `SELECT` retrieves former students.
- `UNION` combines the two results.
- The duplicate name Mary appears only once.

**Important:** Both queries must return the same number of columns, with compatible data types.

Unlike `UNION`, `UNION ALL` retains duplicate rows.


## **4. SQL Removing Duplicates Cheat Sheet**

The following table summarizes the methods discussed.

| SQL method                | Main purpose                       | Permanently deletes data? |
| ------------------------- | ---------------------------------- | ------------------------- |
| `DISTINCT`                | Display unique records             | No                        |
| `GROUP BY`                | Group matching records             | No                        |
| `HAVING`                  | Find groups containing duplicates  | No                        |
| `ROW_NUMBER()`            | Identify and rank duplicates       | No, by itself             |
| `DELETE` + `ROW_NUMBER()` | Delete extra duplicate records     | Yes                       |
| `UNION`                   | Combine results without duplicates | No                        |

## **5. Important Differences Between SQL Methods**

| Method                        | Explanation                                                                                                  |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `DISTINCT` vs. `GROUP BY`     | Both can display unique combinations, but `GROUP BY` is especially useful for aggregate calculations.        |
| `GROUP BY` vs. `HAVING`       | `GROUP BY` creates groups; `HAVING` filters those groups.                                                    |
| `DISTINCT` vs. `ROW_NUMBER()` | `DISTINCT` removes repeated result combinations; `ROW_NUMBER()` identifies individual records within groups. |
| `ROW_NUMBER()` vs. `DELETE`   | `ROW_NUMBER()` assigns rankings; `DELETE` actually removes records.                                          |
| `UNION` vs. `UNION ALL`       | `UNION` eliminates duplicate result rows; `UNION ALL` keeps them.                                            |

## **6. Important Reminders When Removing Duplicates**

1. **Identify duplicate columns first.** Determine which columns define a duplicate record.
2. **Check the records before deleting.** Use `SELECT` queries to inspect duplicate records.
3. **Retain one record.** Decide which record should remain, such as the oldest or newest record.
4. **Use a unique identifier.** A primary key, such as `student_id`, helps identify individual records.
5. **Create a backup.** Deleting records permanently can result in data loss.
6. **Use transactions when supported.** Transactions allow you to review changes before committing them.
7. **Prevent future duplicates.** Use a `UNIQUE` constraint or unique index when duplicate values are not allowed.

## **7. Preventing Duplicate Records Using UNIQUE Constraint**

**Definition:** A `UNIQUE` constraint ensures that a column or combination of columns cannot contain duplicate values.

Unlike the previous methods, this does not remove existing duplicates automatically. Instead, it prevents new duplicate values from being inserted.

**Syntax:**

```
CREATE TABLE students (
    student_id INT PRIMARY KEY,
    email VARCHAR(100) UNIQUE,
    name VARCHAR(100)
);
```

**Components:**

| Component      | Description                                     |
| -------------- | ----------------------------------------------- |
| `CREATE TABLE` | Creates a new table.                            |
| `students`     | Specifies the table name.                       |
| `student_id`   | Defines the student identifier.                 |
| `PRIMARY KEY`  | Ensures each student ID is unique and not NULL. |
| `email`        | Defines the email column.                       |
| `UNIQUE`       | Prevents duplicate email values.                |

**Example:**

```
INSERT INTO students
VALUES (1, 'john@gmail.com', 'John');
```

**Output:**

```
1 row inserted successfully.
```

If another record attempts to use the same email address:

```
INSERT INTO students
VALUES (2, 'john@gmail.com', 'Peter');
```

**Expected output:**

```
Error: Duplicate entry violates UNIQUE constraint.
```

**Explanation:**

The database rejects the second record because the email address already exists.

This method helps maintain data integrity and prevent duplicate entries.

## **8. Practical SQL Removing Duplicates Example**

Consider this complete exercise using the `students` table.

**Original data:**

| student_id | name  | course |
| ---------- | ----- | ------ |
| 1          | John  | BSIT   |
| 2          | Mary  | BSCS   |
| 3          | John  | BSIT   |
| 4          | Peter | BSIT   |
| 5          | Mary  | BSCS   |
| 6          | Anna  | BSCS   |

**Task 1: Display unique student records.**

```
SELECT DISTINCT name, course
FROM students;
```

**Expected output:**

| name  | course |
| ----- | ------ |
| John  | BSIT   |
| Mary  | BSCS   |
| Peter | BSIT   |
| Anna  | BSCS   |

**Task 2: Identify students with duplicate records.**

```
SELECT name, course, COUNT(*) AS total
FROM students
GROUP BY name, course
HAVING COUNT(*) > 1;
```

**Expected output:**

| name | course | total |
| ---- | ------ | ----- |
| John | BSIT   | 2     |
| Mary | BSCS   | 2     |

**Task 3: Display only one record per student name and course.**

```
SELECT *
FROM (
    SELECT *,
        ROW_NUMBER() OVER (
            PARTITION BY name, course
            ORDER BY student_id
        ) AS row_num
    FROM students
) AS temp
WHERE row_num = 1;
```

**Expected output:**

| student_id | name  | course | row_num |
| ---------- | ----- | ------ | ------- |
| 1          | John  | BSIT   | 1       |
| 2          | Mary  | BSCS   | 1       |
| 4          | Peter | BSIT   | 1       |
| 6          | Anna  | BSCS   | 1       |

**Task 4: Permanently delete duplicate records.**

Using SQL Server syntax:

```
DELETE FROM students
WHERE student_id IN (
    SELECT student_id
    FROM (
        SELECT student_id,
            ROW_NUMBER() OVER (
                PARTITION BY name, course
                ORDER BY student_id
            ) AS row_num
        FROM students
    ) AS temp
    WHERE row_num > 1
);
```

**Expected final table:**

| student_id | name  | course |
| ---------- | ----- | ------ |
| 1          | John  | BSIT   |
| 2          | Mary  | BSCS   |
| 4          | Peter | BSIT   |
| 6          | Anna  | BSCS   |

**Overall explanation:** The exercise demonstrates the difference between displaying unique records, identifying duplicate records, and permanently deleting extra records.

## **9. References and Further Reading**

These references provide additional information about SQL duplicate removal:

1. [PostgreSQL – SELECT and DISTINCT Documentation](https://www.postgresql.org/docs/15/sql-select.html?utm_source=chatgpt.com) – Explains how `DISTINCT` eliminates duplicate rows.
2. [Microsoft Learn – Remove Duplicate Rows from a SQL Server Table](https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/development/remove-duplicate-rows-sql-server-tab?utm_source=chatgpt.com) – Explains how to remove duplicates using `ROW_NUMBER()` and `DELETE`.
3. [PostgreSQL – SELECT Documentation](https://www.postgresql.org/docs/current/sql-select.htm?utm_source=chatgpt.com) – Explains `GROUP BY`, `DISTINCT`, and `UNION`.
4. [PostgreSQL Wiki – Deleting Duplicates](https://wiki.postgresql.org/wiki/Deleting_duplicates?utm_source=chatgpt.com) – Provides examples of identifying and deleting duplicate records.
5. [DataCamp – SQL Remove Duplicates](https://www.datacamp.com/tutorial/sql-remove-duplicates?utm_source=chatgpt.com) – Discusses different SQL deduplication methods.

Compatibility note: The examples use broadly familiar SQL syntax, but some deletion techniques differ between MySQL, PostgreSQL, and SQL Server. The DELETE example in Section 3E is specifically written for SQL Server. Always check the documentation for your database system.

## **10. Key Takeaways**

- SQL Removing Duplicates is the process of identifying and handling repeated records.
- `DISTINCT` displays unique records without changing the original table.
- `GROUP BY` groups records with matching values.
- `HAVING` identifies groups that contain duplicates.
- `ROW_NUMBER()` assigns sequential numbers to records within groups.
- `DELETE` removes unwanted records permanently.
- `UNION` combines query results while eliminating duplicates.
- `UNIQUE` constraints help prevent duplicate values from being inserted.

**Most important concept to remember:**

`DISTINCT` is used to display unique records, while `DELETE` with `ROW_NUMBER()` can permanently remove duplicate records from a table.
*/