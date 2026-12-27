import { type Components } from "../../../../components/Documentation"

export const SQLNullHandling: Components[] = [
    {
        title: 'What is SQL NULL Handling?', definitions: [
            '**SQL NULL Handling** refers to the process of identifying, retrieving, managing, replacing, and evaluating `NULL` values in a database.',
            'In SQL, `NULL` represents a missing, unknown, or unavailable value in a database column.',
            'It indicates that a value is not currently known or has not been provided.'
        ], example: {
            description: 'Consider a student database where a student\'s middle name is not provided. The `middle_name` column may contain `NULL`.',
            codeExample: {code: `| student_id | first_name | middle_name | age |
| ---------- | ---------- | ----------- | --- |
| 1          | John       | NULL        | 20  |
| 2          | Mary       | Anne        | 21  |
| 3          | James      | NULL        | 19  |`, explanations: [
                'John has no recorded middle name.',
                'Mary has a recorded middle name, Anne.',
                'James has no recorded middle name.'
            ]}, explanation: 'SQL provides special operators and functions for handling these values.'
        }
    }, {
        title: 'Important Characteristics of NULL', definition: 'Before learning the SQL NULL handling commands, it is important to understand these characteristics.', lists: [
            {
                title: 'A. NULL is not Zero', definition: '`NULL` and `0` have different meanings.', example: {
                    codeExample: {code: `SELECT
    NULL AS unknown_value,
    0 AS zero_value;`},
                    outputExample: {outputCode: `| unknown_value | zero_value |
| ------------- | ---------- |
| NULL          | 0          |`},
                    explanations: [
                        '`NULL` means the value is unknown or missing.',
                        '`0` is an actual numeric value.'
                    ]
                }
            }, {
                title: 'B. NULL is not an Empty String', definition: 'An empty string (`\'\'`) is different from `NULL`.', example: {
                    codeExample: {code: `SELECT
    NULL AS null_value,
    '' AS empty_value;`},
                    outputExample: {outputCode: `| null_value | empty_value    |
| ---------- | -------------- |
| NULL       | (empty string) |`},
                    explanations: [
                        '`NULL` means there is no known value.',
                        '`\'\'` means the value is a string containing zero characters.',
                        'MySQL explicitly distinguishes these two values in its documentation.'
                    ]
                }
            }, {
                title: 'C. NULL Does Not Behave Like an Ordinary Value in Comparisons', definition: 'You cannot reliably check a NULL value using the ordinary equality operator (`=`).', example: {
                    codeExample: {code: `SELECT NULL = NULL AS result;`},
                    outputExample: {outputCode: `| result  |
| ------- |
| UNKNOWN |`},
                    explanations: [
                        <ol>SQL uses three-valued logic when dealing with NULL:
                            <li>TRUE – The condition is true.</li>
                            <li>FALSE – The condition is false.</li>
                            <li>UNKNOWN – The condition cannot be determined because of NULL.</li>
                        </ol>,
                        'This is why SQL provides `IS NULL` and `IS NOT NULL` instead of using `= NULL`.'
                    ]
                }
            }
        ]
    }, {
        title: 'SQL NULL Handling Operators and Functions', lists: [
            {
                title: 'A. IS NULL', definition: 'The `IS NULL` operator checks whether a column or expression contains a NULL value.', example: {
                    syntax: {codeSyntax: `SELECT column_name
FROM table_name
WHERE column_name IS NULL;`},
                    codeExamples: [
                        {description: 'Suppose we have a `students` table', code: `| student_id | name  | middle_name |
| ---------- | ----- | ----------- |
| 1          | John  | NULL        |
| 2          | Mary  | Anne        |
| 3          | James | NULL        |
| 4          | Sarah | Rose        |`},
                        {description: 'SQL query', code: `SELECT *
FROM students
WHERE middle_name IS NULL;`}
                    ], outputExample: {outputCode: `| student_id | name  | middle_name |
| ---------- | ----- | ----------- |
| 1          | John  | NULL        |
| 3          | James | NULL        |`},
                    explanations: [
                        'The query retrieves students whose `middle_name` column contains NULL.',
                        'Only John and James appear because their middle names are missing.'
                    ]
                }
            }, {
                title: 'B. IS NOT NULL', definition: 'The `IS NOT NULL` operator checks whether a column contains a value other than NULL.', example: {
                    syntax: {codeSyntax: `SELECT column_name
FROM table_name
WHERE column_name IS NOT NULL;`},
                    codeExample: {code: `SELECT *
FROM students
WHERE middle_name IS NOT NULL;`},
                    outputExample: {outputCode: `| student_id | name  | middle_name |
| ---------- | ----- | ----------- |
| 2          | Mary  | Anne        |
| 4          | Sarah | Rose        |`},
                    explanations: [
                        'The query retrieves students whose middle names have recorded values.',
                        'Mary and Sarah appear because their `middle_name` values are not NULL.'
                    ]
                }
            }, {
                title: 'C. COALESCE()', definitions: [
                    '`COALESCE()` returns the first non-NULL value from a list of expressions.',
                    'It is commonly used to replace NULL values with a default value.'
                ], examples: [{
                    syntax: {codeSyntax: `COALESCE(value1, value2, value3, ...);`},
                    codeExample: {code: `SELECT COALESCE(NULL, NULL, 'Hello', 'World')
AS result;`},
                    outputExample: {outputCode: `| result |
| ------ |
| Hello  |`},
                    explanations: [
                        'The first value is NULL.',
                        'The second value is NULL.',
                        'The third value is `Hello`, which is not NULL.',
                        'SQL returns `Hello` without needing the fourth value.'
                    ]
                }, {
                    description: 'Suppose the `students` table contains', codeExamples: [
                        {code: `| student_id | name  | middle_name |
| ---------- | ----- | ----------- |
| 1          | John  | NULL        |
| 2          | Mary  | Anne        |
| 3          | James | NULL        |`},
                        {description: 'SQL query', code: `SELECT
    name,
    COALESCE(middle_name, 'No Middle Name')
    AS middle_name
FROM students;`}
                    ], outputExample: {
                        outputCode: `| name  | middle_name    |
| ----- | -------------- |
| John  | No Middle Name |
| Mary  | Anne           |
| James | No Middle Name |`
                    }, explanations: [
                        <ul>The query checks the `middle_name` column.
                            <li>If the value is NULL, it displays `No Middle Name`.</li>
                            <li>If the value is not NULL, it displays the original middle name.</li>
                        </ul>,
                        'The original table data is not changed. Only the displayed query result is modified.'
                    ]
                }]
            }, {
                title: 'D. IFNULL()', definitions: [
                    '`IFNULL()` checks whether an expression is NULL. If it is NULL, it returns a specified replacement value. Otherwise, it returns the original value.',
                    'This function is supported by MySQL and SQLite.'
                ], example: {
                    syntax: {codeSyntax: `IFNULL(expression, replacement_value);`},
                    description: 'Suppose we have an `employees` table', 
                    codeExamples: [
                        {code: `| employee_id | name  | salary |
| ----------- | ----- | ------ |
| 1           | John  | 25000  |
| 2           | Mary  | NULL   |
| 3           | James | 30000  |`},
                        {description: 'SQL query', code: `SELECT
    name,
    IFNULL(salary, 0) AS salary
FROM employees;`}
                    ], outputExample: {outputCode: `| name  | salary |
| ----- | ------ |
| John  | 25000  |
| Mary  | 0      |
| James | 30000  |`},
                    explanations: [
                        'John has a salary of 25000, so the original value is displayed.',
                        'Mary has a NULL salary, so SQL displays 0 instead.',
                        'James has a salary of 30000, so the original value is displayed.',
                        '**Important:** `IFNULL()` is database-specific. For example, MySQL supports `IFNULL()`, while SQL Server uses `ISNULL()`.'
                    ]
                }
            }, {
                title: '', definitions: [
                    '',
                    ''
                ]
            }
        ]
    }
]
/*
### **E. ISNULL()**

**Definition:** `ISNULL()` is a database-specific function used to replace a NULL value with another specified value.

In Microsoft SQL Server, `ISNULL()` returns the replacement value when the first expression is NULL.

**Syntax:**

```
ISNULL(expression, replacement_value);
```

**Syntax components:**

| Component           | Description                                   |
| ------------------- | --------------------------------------------- |
| `ISNULL()`          | SQL Server function for handling NULL values. |
| `expression`        | Value or column being checked.                |
| `replacement_value` | Value returned if the expression is NULL.     |

**Example:**

```
SELECT
    name,
    ISNULL(salary, 0) AS salary
FROM employees;
```

**Output:**

| name  | salary |
| ----- | ------ |
| John  | 25000  |
| Mary  | 0      |
| James | 30000  |

**Explanation:**

The query replaces NULL salary values with zero in the result.

**Important:** Do not confuse SQL Server's `ISNULL()` function with the `IS NULL` operator. They serve different purposes.

### **F. NULLIF()**

**Definition:** `NULLIF()` compares two expressions. It returns NULL if both expressions are equal; otherwise, it returns the first expression.

It is useful for preventing division-by-zero errors when a denominator may contain zero.

**Syntax:**

```
NULLIF(expression1, expression2);
```

**Syntax components:**

| Component     | Description                                       |
| ------------- | ------------------------------------------------- |
| `NULLIF()`    | Function that compares two expressions.           |
| `expression1` | First value being compared and normally returned. |
| `expression2` | Second value being compared.                      |

**Example 1:**

```
SELECT
    NULLIF(10, 10) AS result1,
    NULLIF(20, 10) AS result2;
```

**Output:**

| result1 | result2 |
| ------- | ------- |
| NULL    | 20      |

**Explanation:**

- `NULLIF(10, 10)` returns NULL because both values are equal.
- `NULLIF(20, 10)` returns 20 because the values are different.

**Example 2: Preventing division by zero**

```
SELECT
    100 / NULLIF(0, 0) AS result;
```

**Output:**

| result |
| ------ |
| NULL   |

**Explanation:**

1. `NULLIF(0, 0)` returns NULL because the two values are equal.
2. SQL evaluates `100 / NULL`.
3. The result is NULL instead of a division-by-zero error.

This technique is useful when calculating percentages, averages, and ratios.

### **G. CASE WHEN**

**Definition:** `CASE WHEN` is a conditional expression that evaluates conditions and returns a corresponding result. It can be used to handle NULL values by assigning alternative values.

**Syntax:**

```
CASE
    WHEN condition1 THEN result1
    WHEN condition2 THEN result2
    ELSE default_result
END;
```

**Syntax components:**

| Component | Description                                           |
| --------- | ----------------------------------------------------- |
| `CASE`    | Starts the conditional expression.                    |
| `WHEN`    | Specifies a condition to evaluate.                    |
| `THEN`    | Specifies the result if the condition is true.        |
| `ELSE`    | Specifies the default result if no condition is true. |
| `END`     | Ends the conditional expression.                      |

**Example:**

```
SELECT
    name,
    CASE
        WHEN middle_name IS NULL
        THEN 'Not Provided'
        ELSE middle_name
    END AS middle_name
FROM students;
```

**Sample table:**

| student_id | name  | middle_name |
| ---------- | ----- | ----------- |
| 1          | John  | NULL        |
| 2          | Mary  | Anne        |
| 3          | James | NULL        |

**Output:**

| name  | middle_name  |
| ----- | ------------ |
| John  | Not Provided |
| Mary  | Anne         |
| James | Not Provided |

**Explanation:**

- SQL checks whether `middle_name IS NULL`.
- If true, it displays `Not Provided`.
- Otherwise, it displays the original middle name.
- `END` closes the conditional expression.

The `CASE WHEN` expression provides more flexibility because it can handle multiple conditions, not just NULL values.

### **H. COUNT() – Count Non-NULL Values**

**Definition:** `COUNT()` is an aggregate function that counts records or non-NULL values, depending on the expression used.

When a column is specified, `COUNT(column_name)` excludes NULL values.

**Syntax:**

```
SELECT COUNT(column_name)
FROM table_name;
```

**Example:**

Suppose we have a `students` table:

| student_id | name  | middle_name |
| ---------- | ----- | ----------- |
| 1          | John  | NULL        |
| 2          | Mary  | Anne        |
| 3          | James | NULL        |
| 4          | Sarah | Rose        |

SQL query:

```
SELECT COUNT(middle_name)
AS total_middle_names
FROM students;
```

**Output:**

| total_middle_names |
| ------------------ |
| 2                  |

**Explanation:**

There are four students, but only two have recorded middle names.

`COUNT(middle_name)` counts only non-NULL values.

**Additional example:**

```
SELECT COUNT(*) AS total_students
FROM students;
```

**Output:**

| total_students |
| -------------- |
| 4              |

`COUNT(*)` counts all rows, including rows containing NULL values.

### **I. AVG() – Calculate Average While Ignoring NULL**

**Definition:** `AVG()` is an aggregate function that calculates the average of numeric values. It ignores NULL values.

**Syntax:**

```
SELECT AVG(column_name)
FROM table_name;
```

**Example:**

Suppose we have an `employees` table:

| employee_id | name  | salary |
| ----------- | ----- | ------ |
| 1           | John  | 20000  |
| 2           | Mary  | 30000  |
| 3           | James | NULL   |
| 4           | Sarah | 40000  |

SQL query:

```
SELECT AVG(salary) AS average_salary
FROM employees;
```

**Output:**

| average_salary |
| -------------- |
| 30000          |

**Explanation:**

SQL calculates:

\\[ \frac{20000+30000+40000}{3}=30000 \\]

The NULL salary is excluded from the calculation.

**Important:** `AVG()` ignores NULL values, not zero values. If a salary is zero, that zero is included in the calculation.

## **4. SQL NULL Handling Quick Reference**

The following table summarizes the most commonly used SQL NULL handling operators and functions.

| Operator / Function | Purpose                                              |
| ------------------- | ---------------------------------------------------- |
| `IS NULL`           | Checks if a value is NULL.                           |
| `IS NOT NULL`       | Checks if a value is not NULL.                       |
| `COALESCE()`        | Returns the first non-NULL value.                    |
| `IFNULL()`          | Replaces NULL with a specified value (MySQL/SQLite). |
| `ISNULL()`          | Replaces NULL with a specified value (SQL Server).   |
| `NULLIF()`          | Returns NULL if two expressions are equal.           |
| `CASE WHEN`         | Handles NULL through conditional logic.              |
| `COUNT(column)`     | Counts non-NULL values.                              |
| `COUNT(*)`          | Counts all rows, including rows with NULL.           |
| `AVG()`             | Calculates the average while ignoring NULL.          |

## **5. Additional SQL NULL Handling Operations**

### **A. INSERT NULL – Insert a NULL Value**

**Definition:** The `INSERT` statement adds a new record to a table. You can insert NULL into a column if the column permits NULL values.

**Syntax:**

```
INSERT INTO table_name (column1, column2)
VALUES (value1, NULL);
```

**Example:**

```
INSERT INTO students
(student_id, name, middle_name)
VALUES
(5, 'Peter', NULL);
```

**Output:**

1 row inserted

| student_id | name  | middle_name |
| ---------- | ----- | ----------- |
| 5          | Peter | NULL        |

**Explanation:**

The query inserts a new student named Peter. His middle name is recorded as NULL because no middle name was provided.

### **B. UPDATE NULL – Update a Column to NULL**

**Definition:** The `UPDATE` statement modifies existing records. It can also change a column's value to NULL if the column allows NULL values.

**Syntax:**

```
UPDATE table_name
SET column_name = NULL
WHERE condition;
```

**Example:**

```
UPDATE students
SET middle_name = NULL
WHERE student_id = 2;
```

**Output:**

1 row affected

**Updated table:**

| student_id | name  | middle_name |
| ---------- | ----- | ----------- |
| 1          | John  | NULL        |
| 2          | Mary  | NULL        |
| 3          | James | NULL        |
| 4          | Sarah | Rose        |

**Explanation:**

The query changes Mary's middle name to NULL because her `student_id` is 2.

The `WHERE` clause ensures that only the specified student's record is updated.

### **C. NOT NULL Constraint**

**Definition:** `NOT NULL` is a database constraint that prevents a column from accepting NULL values.

It ensures that a particular column must contain a value when a record is inserted or updated.

**Syntax:**

```
CREATE TABLE table_name (
    column_name datatype NOT NULL
);
```

**Example:**

```
CREATE TABLE students (
    student_id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    middle_name VARCHAR(100)
);
```

**Sample insertion:**

```
INSERT INTO students
(student_id, name, middle_name)
VALUES
(1, NULL, 'Anne');
```

**Output:**

```
ERROR: NOT NULL constraint violation
```

Insertion rejected

**Explanation:**

- `student_id` is the primary key.
- `name` cannot contain NULL because of `NOT NULL`.
- `middle_name` can contain NULL because no `NOT NULL` constraint was specified.

The database rejects the insertion because the `name` column requires a value.

## **6. Three-Valued Logic in SQL**

**Definition:** Three-valued logic is the system SQL uses when evaluating conditions involving NULL values.

Unlike ordinary Boolean logic, SQL conditions can produce three possible results:

- TRUE
- FALSE
- UNKNOWN

### **Example**

```
SELECT
    NULL = 10 AS result1,
    NULL <> 10 AS result2,
    NULL = NULL AS result3;
```

**Conceptual output:**

| result1 | result2 | result3 |
| ------- | ------- | ------- |
| UNKNOWN | UNKNOWN | UNKNOWN |

**Explanation:**

SQL cannot determine whether NULL equals 10, differs from 10, or equals another NULL.

Therefore, all three comparisons produce UNKNOWN.

### **Truth table for NULL comparisons**

| SQL condition      | Result  |
| ------------------ | ------- |
| `NULL = 5`         | UNKNOWN |
| `NULL <> 5`        | UNKNOWN |
| `NULL = NULL`      | UNKNOWN |
| `NULL IS NULL`     | TRUE    |
| `NULL IS NOT NULL` | FALSE   |

**Important:** In a `WHERE` clause, only conditions evaluating to TRUE are selected. FALSE and UNKNOWN conditions are excluded.

## **7. Comparison of SQL NULL Handling Functions**

| Function      | MySQL | SQL Server | PostgreSQL |
| ------------- | ----- | ---------- | ---------- |
| `IS NULL`     | Yes   | Yes        | Yes        |
| `IS NOT NULL` | Yes   | Yes        | Yes        |
| `COALESCE()`  | Yes   | Yes        | Yes        |
| `IFNULL()`    | Yes   | No         | No         |
| `ISNULL()`    | No    | Yes        | No         |
| `NULLIF()`    | Yes   | Yes        | Yes        |
| `CASE WHEN`   | Yes   | Yes        | Yes        |

Note: This table covers the commonly used syntax in these three database systems. Other database products may provide additional NULL-handling functions.

## **8. Important Differences to Remember**

| Comparison                     | Difference                                                                                |
| ------------------------------ | ----------------------------------------------------------------------------------------- |
| `NULL` vs. `0`                 | NULL means unknown or missing; zero is a numeric value.                                   |
| `NULL` vs. `''`                | NULL represents missing or unknown data; an empty string contains no characters.          |
| `IS NULL` vs. `= NULL`         | `IS NULL` correctly checks for NULL; `= NULL` produces UNKNOWN.                           |
| `COALESCE()` vs. `IFNULL()`    | COALESCE accepts multiple expressions; IFNULL accepts two arguments.                      |
| `IFNULL()` vs. `ISNULL()`      | Both can replace NULL, but their availability and behavior depend on the database system. |
| `COUNT(*)` vs. `COUNT(column)` | COUNT(\*) counts all rows; COUNT(column) excludes NULL values.                            |
| `NULLIF()` vs. `COALESCE()`    | NULLIF can produce NULL; COALESCE can replace NULL with a non-NULL value.                 |

## **9. Summary and Key Takeaways**

SQL NULL Handling is important because databases sometimes contain missing, unknown, or unavailable information.

The most important concepts to remember are:

1. NULL represents missing or unknown information.
2. NULL is different from zero and an empty string.
3. `IS NULL` identifies records containing NULL values.
4. `IS NOT NULL` identifies records containing non-NULL values.
5. `COALESCE()` returns the first available non-NULL value.
6. `IFNULL()` and `ISNULL()` replace NULL values, depending on the database system.
7. `NULLIF()` returns NULL when two expressions are equal.
8. `CASE WHEN` provides conditional handling of NULL.
9. `COUNT(column)` excludes NULL values, while `COUNT(*)` counts all rows.
10. The `NOT NULL` constraint prevents missing values in specified columns.

## **10. References and Further Reading**

These official database documentation sources support the concepts discussed in this research.

[MySQL – Problems with NULL Values](https://dev.mysql.com/doc/refman/26.10/en/problems-with-null.html?utm_source=chatgpt.com) – NULL comparisons and `IFNULL()`.
[PostgreSQL – Conditional Expressions](https://www.postgresql.org/docs/15/functions-conditional.html?utm_source=chatgpt.com) – `COALESCE()`, `NULLIF()`, and conditional expressions.
[Microsoft SQL Server – COALESCE()](https://learn.microsoft.com/sql/t-sql/language-elements/coalesce-transact-sql?utm_source=chatgpt.com) – COALESCE syntax and behavior.
[Microsoft SQL Server – NULLIF()](https://learn.microsoft.com/en-us/sql/t-sql/language-elements/nullif-transact-sql?view=sql-server-2017\&utm_source=chatgpt.com) – NULLIF syntax and examples.
[Microsoft – Handling NULL Values](https://learn.microsoft.com/sql/connect/ado-net/sql/handle-null-values?view=sql-server-ver17\&utm_source=chatgpt.com) – NULL concepts and three-valued logic.

**Suggested next topic:** SQL Aggregate Functions, including `COUNT()`, `SUM()`, `AVG()`, `MIN()`, and `MAX()`, with definitions, syntax, components, examples, outputs, and explanations.
*/