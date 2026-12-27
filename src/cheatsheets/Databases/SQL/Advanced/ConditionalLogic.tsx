import { type Components } from "../../../../components/Documentation"

export const SQLConditionalLogic: Components[] = [
    {
        title: 'What is SQL Conditional Logic?', definitions: [
            '**SQL Conditional Logic** refers to the use of conditions, logical operators, and conditional expressions in SQL (Structured Query Language) to control how data is evaluated, retrieved, displayed, or modified based on specified criteria.',
            'It allows a database system to make decisions depending on whether particular conditions are satisfied.',
            <ul>SQL conditional logic is commonly used to:
                <li>Categorize records based on specific conditions.</li>
                <li>Display different results depending on column values.</li>
                <li>Filter records that meet certain requirements.</li>
                <li>Handle missing or NULL values.</li>
                <li>Evaluate multiple conditions.</li>
                <li>Assign labels such as `Passed`, `Failed`, `Active`, or `Inactive`.</li>
            </ul>,
            <ul>Example of a real-world application: A school database can use conditional logic to determine whether a student passed or failed based on their grade.
                <li>Grade of 75 or higher: Passed.</li>
                <li>Grade below 75: Failed.</li>
            </ul>,
            'Instead of manually checking each student\'s grade, SQL evaluates the condition automatically.'
        ]
    }, {
        title: 'Main Types of SQL Conditional Logic', definitions: [
            <ol>The major SQL conditional expressions and constructs include:
                <li>`CASE WHEN`</li>
                <li>Simple `CASE`</li>
                <li>`IF()` – MySQL-specific conditional function.</li>
                <li>`COALESCE()`</li>
                <li>`NULLIF()`</li>
                <li>`AND`, `OR`, and `NOT` – Logical operators.</li>
                <li>`IS NULL` and `IS NOT NULL` – NULL comparison conditions.</li>
                <li>`EXISTS` – Tests whether a subquery returns rows.</li>
            </ol>,
            '**Important distinction:** `CASE` and `IF()` produce conditional values, while logical operators and predicates evaluate conditions that can be used in statements such as `WHERE`, `HAVING`, and `JOIN`.', 
            'The examples below primarily use standard SQL syntax, with MySQL-specific features identified separately.'
        ]
    }, {
        title: 'CASE WHEN Statement', definitions: [
            'The `CASE WHEN` expression is used to evaluate one or more conditions and return a corresponding result when a condition is satisfied.',
            'It works similarly to the `if-else` statements found in programming languages.',
            'It is one of the most commonly used forms of SQL conditional logic.'
        ], examples: [{
            syntax: {
                codeSyntax: `CASE\n    WHEN condition1 THEN result1\n    WHEN condition2 THEN result2\n    WHEN condition3 THEN result3\n    ELSE default_result\nEND`, explanations: [
                    '**`CASE`** - Begins the conditional expression.',
                    '**`WHEN`** - Specifies a condition to evaluate.',
                    '**`condition`** - An expression that determines whether a condition is true.',
                    '**`THEN`** - Introduces the result returned when the condition is true.',
                    '**`result`** - The value returned when the condition is satisfied.',
                    '**`ELSE`** - Specifies the default result when no condition matches.',
                    '**`END`** - Terminates the CASE expression.'
                ]
            }, description: 'Determine Student Results', codeExamples: [
                {description: 'Sample table: `students`', code: `| student_id | name  | grade |\n| ---------- | ----- | ----- |\n| 1          | John  | 95    |
| 2          | Mary  | 80    |\n| 3          | Alex  | 70    |\n| 4          | Sarah | 60    |`},
                {description: 'SQL query', code: `SELECT\n    name,\n    grade,\n    CASE
        WHEN grade >= 75 THEN 'Passed'\n        ELSE 'Failed'\n    END AS result\nFROM students;`, explanations: [
                    '`SELECT` retrieves the student\'s name and grade.',
                    '`CASE` begins the conditional evaluation.',
                    '`WHEN grade >= 75` checks whether the grade is at least 75.',
                    '`THEN \'Passed\'` returns Passed if the condition is true.',
                    '`ELSE \'Failed\'` returns Failed if the condition is false.',
                    '`END` finishes the expression.',
                    '`AS result` gives the generated column the name `result`.'
                ]}
            ], outputExample: {
                outputCode: `| name  | grade | result |\n| ----- | ----- | ------ |\n| John  | 95    | Passed |
| Mary  | 80    | Passed |\n| Alex  | 70    | Failed |\n| Sarah | 60    | Failed |`
            }, explanation: 'The query evaluates every student\'s grade and automatically assigns a result.'
        }, {
            description: 'Multiple Conditions', codeExample: {
                code: `SELECT
    name,
    grade,
    CASE
        WHEN grade >= 90 THEN 'Excellent'
        WHEN grade >= 80 THEN 'Very Good'
        WHEN grade >= 75 THEN 'Good'
        ELSE 'Failed'
    END AS remarks
FROM students;`
            }, outputExample: {
                outputCode: `| name  | grade | remarks   |
| ----- | ----- | --------- |
| John  | 95    | Excellent |
| Mary  | 80    | Very Good |
| Alex  | 70    | Failed    |
| Sarah | 60    | Failed    |`
            }, explanations: [<ul>The SQL statement evaluates multiple conditions in order.
                <li>Grade 90 or higher receives `Excellent`.</li>
                <li>Grade 80–89 receives `Very Good`.</li>
                <li>Grade 75–79 receives `Good`.</li>
                <li>Grade below 75 receives `Failed`.</li>
            </ul>, 'The first matching condition determines the returned result. Therefore, the order of the conditions matters.']
        }]
    }, {
        title: 'Simple CASE Expression', definitions: [
            'A Simple CASE expression compares one expression against multiple specified values and returns a corresponding result when a match is found.',
            'Unlike searched CASE, which evaluates conditions, Simple CASE checks for equality against specified values.'
        ], example: {
            syntax: {
                codeSyntax: `CASE expression\n    WHEN value1 THEN result1\n    WHEN value2 THEN result2\n    WHEN value3 THEN result3\n    ELSE default_result\nEND`, explanations: [
                    '**`CASE`** - Begins the conditional expression.',
                    '**`WHEN`** - Specifies a condition to evaluate.',
                    '**`condition`** - An expression that determines whether a condition is true.',
                    '**`THEN`** - Introduces the result returned when the condition is true.',
                    '**`result`** - The value returned when the condition is satisfied.',
                    '**`ELSE`** - Specifies the default result when no condition matches.',
                    '**`END`** - Terminates the CASE expression.'
                ]
            },
            description: 'Identify Product Categories', codeExamples: [
                {description: 'Sample table: `products`', code: `| product_id | product_name | category_code |
| ---------- | ------------ | ------------- |
| 1          | Laptop       | A             |
| 2          | Mouse        | B             |
| 3          | Keyboard     | C             |
| 4          | Monitor      | A             |`},
                {description: 'SQL query', code: `SELECT
    product_name,
    category_code,
    CASE category_code
        WHEN 'A' THEN 'Electronics'
        WHEN 'B' THEN 'Accessories'
        WHEN 'C' THEN 'Computer Parts'
        ELSE 'Unknown'
    END AS category
FROM products;`}
            ], outputExample: {
                outputCode: `| product_name | category_code | category       |
| ------------ | ------------- | -------------- |
| Laptop       | A             | Electronics    |
| Mouse        | B             | Accessories    |
| Keyboard     | C             | Computer Parts |
| Monitor      | A             | Electronics    |`
            }, explanation: <ul>The expression `CASE category_code` tells SQL to examine the `category_code` column.
                <li>If its value is `A`, SQL returns `Electronics`.</li>
                <li>If its value is `B`, SQL returns `Accessories`.</li>
                <li>If its value is `C`, SQL returns `Computer Parts`.</li>
                <li>If none of the values match, SQL returns `Unknown`.</li>
            </ul>
        }, lists: [{
            definition: 'Difference between CASE WHEN and Simple CASE:', table: {
                th: ['CASE WHEN', 'Simple CASE'], td: [
                    ['Evaluates conditions.', 'Compares values for equality.'],
                    ['Supports comparison operators such as `>=` and `<=`.', 'Uses matching values.'],
                    ['Can evaluate complex conditions.', 'Useful for matching specific values.']
                ]
            }
        }]
    }, {
        title: 'IF() Function (MySQL-specific)', definitions: [
            'The `IF()` function evaluates a condition and returns one value if the condition is true and another value if it is false.',
            'It is a shorter alternative to a simple conditional expression when only two possible outcomes are needed.'
        ], example: {
            syntax: {codeSyntax: `IF(condition, value_if_true, value_if_false)`, explanations: [
                '**`IF()`** - Begins the conditional function.',
                '**`condition`** - The condition being evaluated.',
                '**`value_if_true`** - Value returned when the condition is true.',
                '**`value_if_false`** - Value returned when the condition is false.'
            ]}, codeExample: {
                description: 'Check Student Grades',
                code: `SELECT\n    name,\n    grade,\n    IF(grade >= 75, 'Passed', 'Failed') AS result\nFROM students;`,
                explanations: [
                    '`IF()` evaluates the student\'s grade.',
                    '`grade >= 75` checks whether the grade meets the passing requirement.',
                    '`\'Passed\'` is returned when the condition is true.',
                    '`\'Failed\'` is returned when the condition is false.',
                    '`AS result` names the generated column.'
                ]
            }, outputExample: {outputCode: `| name  | grade | result |\n| ----- | ----- | ------ |\n| John  | 95    | Passed |
| Mary  | 80    | Passed |\n| Alex  | 70    | Failed |\n| Sarah | 60    | Failed |`},
            explanation: '**Important:** `IF()` is available in MySQL and should not be confused with the standard SQL `CASE` expression. For database portability, prefer `CASE`.'
        }
    }, {
        title: 'COALESCE() Function', definitions: [
            'The `COALESCE()` function returns the first non-NULL value from a list of expressions.',
            'It is commonly used to replace missing or NULL values with a default value.'
        ], example: {
            syntax: {
                codeSyntax: `COALESCE(value1, value2, value3, ..., default_value)`, explanations: [
                    '**`COALESCE()`** - Begins the function.',
                    '**`value1`** - First value to check.',
                    '**`value2`** - Second value to check if the first is NULL.',
                    '**`value3`** - Third value to check if the previous values are NULL.',
                    '**`default_value`** - Final fallback value.'
                ]
            }, description: 'Display Student Contact Information', codeExamples: [
                {description: 'Sample table: `students`', code: `| student_id | name  | phone       |
| ---------- | ----- | ----------- |
| 1          | John  | 09123456789 |
| 2          | Mary  | NULL        |
| 3          | Alex  | 09987654321 |
| 4          | Sarah | NULL        |`},
                {description: 'SQL query', code: `SELECT\n    name,\n    COALESCE(phone, 'No Contact Number') AS contact\nFROM students;`, explanations: [
                    '`COALESCE(phone, \'No Contact Number\')` checks the phone column.',
                    'If the phone number is available, SQL returns that number.',
                    'If the phone number is NULL, SQL returns `No Contact Number`.',
                    '`AS contact` assigns a name to the output column.'
                ]}
            ], outputExample: {
                outputCode: `| name  | contact           |\n| ----- | ----------------- |\n| John  | 09123456789       |\n| Mary  | No Contact Number |\n| Alex  | 09987654321       |\n| Sarah | No Contact Number |`
            }, explanation: 'The function prevents NULL values from appearing in the displayed contact information.'
        }
    }, {
        title: 'NULLIF() Function', definitions: [
            'The `NULLIF()` function compares two expressions and returns NULL if they are equal. Otherwise, it returns the first expression.',
            'It is commonly used to handle special values and prevent certain calculation errors, such as division by zero.'
        ], examples: [{
            syntax: {
                codeSyntax: `NULLIF(expression1, expression2)`, explanations: [
                    '**`NULLIF()`** - Begins the function.',
                    '**`expression1`** - First value being compared.',
                    '**`expression2`** - Second value being compared.',
                    '**`NULL`** - Returned when both expressions are equal.'
                ]
            }, description: 'Handle Zero Values', 
                codeExample: {code: `SELECT\n    NULLIF(0, 0) AS result;`, explanations: [
                    '`NULLIF(0, 0)` compares the two values.',
                    'Since both values are equal, SQL returns NULL.'
                ]}, outputExample: {outputCode: `| result |\n| ------ |\n| NULL   |`
            }
        }, {
            description: 'Another Example',
            codeExample: {code: `SELECT\n    NULLIF(100, 50) AS result;`},
            outputExample: {outputCode: `| result |\n| ------ |\n| 100    |`},
            explanation: 'Since 100 and 50 are not equal, SQL returns the first value, which is 100.'
        }, {
            description: 'Practical Example: Avoid Division by Zero',
            codeExample: {code: `SELECT\n    total_sales / NULLIF(quantity, 0) AS average_price\nFROM sales;`},
            explanation: 'If `quantity` is zero, `NULLIF(quantity, 0)` returns NULL instead of zero. Dividing by NULL produces NULL rather than a division-by-zero error.'
        }]
    }
]

/*
## **8. AND Operator**

### **Definition**

The `AND` operator combines two or more conditions. All specified conditions must be true for the entire expression to evaluate to true.

### **Syntax**

```
SELECT column_name
FROM table_name
WHERE condition1 AND condition2;
```

### **Example: Find Qualified Students**

**SQL query:**

```
SELECT *
FROM students
WHERE grade >= 75
AND age >= 18;
```

**Sample table:**

| name  | grade | age |
| ----- | ----- | --- |
| John  | 95    | 20  |
| Mary  | 80    | 17  |
| Alex  | 70    | 19  |
| Sarah | 90    | 21  |

**Output:**

| name  | grade | age |
| ----- | ----- | --- |
| John  | 95    | 20  |
| Sarah | 90    | 21  |

**Explanation:**

The query checks two conditions:

1. The student's grade must be at least 75.
2. The student's age must be at least 18.

Only John and Sarah satisfy both conditions.

## **9. OR Operator**

### **Definition**

The `OR` operator combines multiple conditions. At least one condition must be true for the entire expression to evaluate to true.

### **Syntax**

```
SELECT column_name
FROM table_name
WHERE condition1 OR condition2;
```

### **Example: Find Students with High Grades or Age**

**SQL query:**

```
SELECT *
FROM students
WHERE grade >= 90
OR age >= 20;
```

**Sample table:**

| name  | grade | age |
| ----- | ----- | --- |
| John  | 95    | 20  |
| Mary  | 80    | 17  |
| Alex  | 70    | 19  |
| Sarah | 90    | 21  |

**Output:**

| name  | grade | age |
| ----- | ----- | --- |
| John  | 95    | 20  |
| Sarah | 90    | 21  |

**Explanation:**

The query retrieves students who satisfy at least one of these conditions:

- Grade is 90 or higher.
- Age is 20 or higher.

John and Sarah satisfy both conditions, so they are included.

## **10. NOT Operator**

### **Definition**

The `NOT` operator reverses the result of a condition. If the condition is true, `NOT` makes it false; if it is false, `NOT` makes it true.

### **Syntax**

```
SELECT column_name
FROM table_name
WHERE NOT condition;
```

### **Example: Find Students Who Did Not Pass**

**SQL query:**

```
SELECT *
FROM students
WHERE NOT (grade >= 75);
```

**Output:**

| name | grade | age |
| ---- | ----- | --- |
| Alex | 70    | 19  |

**Explanation:**

- `grade >= 75` identifies passing students.
- `NOT` reverses the condition.
- Therefore, the query retrieves students whose grades are below 75.

## **11. IS NULL Operator**

### **Definition**

The `IS NULL` operator checks whether a column contains a NULL value.

A NULL value represents missing or unknown information. It is not the same as zero, an empty string, or a regular text value.

### **Syntax**

```
SELECT column_name
FROM table_name
WHERE column_name IS NULL;
```

### **Example: Find Students Without Contact Numbers**

**SQL query:**

```
SELECT *
FROM students
WHERE phone IS NULL;
```

**Sample table:**

| student_id | name  | phone       |
| ---------- | ----- | ----------- |
| 1          | John  | 09123456789 |
| 2          | Mary  | NULL        |
| 3          | Alex  | 09987654321 |
| 4          | Sarah | NULL        |

**Output:**

| student_id | name  | phone |
| ---------- | ----- | ----- |
| 2          | Mary  | NULL  |
| 4          | Sarah | NULL  |

**Explanation:**

The `IS NULL` condition identifies students whose phone column has no stored value.

**Important:** Do not use `phone = NULL`. Use `phone IS NULL` because NULL requires special comparison syntax.

## **12. IS NOT NULL Operator**

### **Definition**

The `IS NOT NULL` operator checks whether a column contains a value that is not NULL.

It is commonly used to retrieve records with available or populated information.

### **Syntax**

```
SELECT column_name
FROM table_name
WHERE column_name IS NOT NULL;
```

### **Example: Find Students with Contact Numbers**

**SQL query:**

```
SELECT *
FROM students
WHERE phone IS NOT NULL;
```

**Output:**

| student_id | name | phone       |
| ---------- | ---- | ----------- |
| 1          | John | 09123456789 |
| 3          | Alex | 09987654321 |

**Explanation:**

The query retrieves only students who have an existing phone number. Students whose phone values are NULL are excluded.

## **13. Comparison Operators in SQL Conditional Logic**

### **Definition**

Comparison operators are symbols used to compare two values or expressions. They are commonly used in conditional statements such as `WHERE`, `HAVING`, and `CASE WHEN`.

### **Common Comparison Operators**

| Operator | Meaning                         | Example       |
| -------- | ------------------------------- | ------------- |
| `=`      | Equal to                        | `grade = 90`  |
| `<>`     | Not equal to                    | `grade <> 90` |
| `!=`     | Not equal to (widely supported) | `grade != 90` |
| `>`      | Greater than                    | `grade > 75`  |
| `<`      | Less than                       | `grade < 75`  |
| `>=`     | Greater than or equal to        | `grade >= 75` |
| `<=`     | Less than or equal to           | `grade <= 75` |

### **Example: Find Students with Grades Above 80**

```
SELECT *
FROM students
WHERE grade > 80;
```

**Sample table:**

| name  | grade |
| ----- | ----- |
| John  | 95    |
| Mary  | 80    |
| Alex  | 70    |
| Sarah | 90    |

**Output:**

| name  | grade |
| ----- | ----- |
| John  | 95    |
| Sarah | 90    |

**Explanation:**

The `>` operator checks whether each student's grade is greater than 80. Students with grades equal to or below 80 are excluded.

## **14. IN Operator**

### **Definition**

The `IN` operator checks whether a value matches any value in a specified list.

It provides a shorter alternative to writing multiple `OR` conditions.

### **Syntax**

```
SELECT column_name
FROM table_name
WHERE column_name IN (value1, value2, value3);
```

### **Components**

| Component        | Definition                              |
| ---------------- | --------------------------------------- |
| `IN`             | Checks for a matching value in a list.  |
| `column_name`    | Column being evaluated.                 |
| `value1, value2` | Values being compared.                  |
| `WHERE`          | Filters records based on the condition. |

### **Example: Find Selected Students**

Suppose the `students` table contains:

| student_id | name  | grade |
| ---------- | ----- | ----- |
| 1          | John  | 95    |
| 2          | Mary  | 80    |
| 3          | Alex  | 70    |
| 4          | Sarah | 90    |

**SQL query:**

```
SELECT *
FROM students
WHERE name IN ('John', 'Sarah');
```

**Output:**

| student_id | name  | grade |
| ---------- | ----- | ----- |
| 1          | John  | 95    |
| 4          | Sarah | 90    |

**Explanation:**

The query checks whether the student's name matches either `John` or `Sarah`. Only matching records are returned.

## **15. BETWEEN Operator**

### **Definition**

The `BETWEEN` operator checks whether a value falls within a specified range. The starting and ending values are included in the range.

### **Syntax**

```
SELECT column_name
FROM table_name
WHERE column_name BETWEEN lower_value AND upper_value;
```

### **Components**

| Component     | Definition                                   |
| ------------- | -------------------------------------------- |
| `BETWEEN`     | Checks whether a value falls within a range. |
| `lower_value` | Starting value of the range.                 |
| `AND`         | Separates the lower and upper limits.        |
| `upper_value` | Ending value of the range.                   |

### **Example: Find Students with Grades Between 75 and 90**

**SQL query:**

```
SELECT *
FROM students
WHERE grade BETWEEN 75 AND 90;
```

**Output:**

| student_id | name  | grade |
| ---------- | ----- | ----- |
| 2          | Mary  | 80    |
| 4          | Sarah | 90    |

**Explanation:**

The query retrieves students whose grades are between 75 and 90, including both 75 and 90.

## **16. EXISTS Operator**

Standard SQL

### **Definition**

The `EXISTS` operator checks whether a subquery returns at least one row.

It is commonly used when a query needs to determine whether related records exist in another table.

### **Syntax**

```
SELECT column_name
FROM table_name
WHERE EXISTS (
    SELECT column_name
    FROM another_table
    WHERE condition
);
```

### **Components**

| Component | Definition                                    |
| --------- | --------------------------------------------- |
| `EXISTS`  | Checks whether the subquery returns any rows. |
| Subquery  | A query executed inside another query.        |
| `WHERE`   | Defines the relationship or condition.        |
| `SELECT`  | Retrieves the columns from the main table.    |

### **Example: Find Students with Enrolled Courses**

Suppose there are two tables:

**Table: `students`

| student_id | name |
| ---------- | ---- |
| 1          | John |
| 2          | Mary |
| 3          | Alex |

**Table: `enrollments`

| enrollment_id | student_id | course      |
| ------------- | ---------- | ----------- |
| 1             | 1          | Database    |
| 2             | 2          | Programming |

**SQL query:**

```
SELECT *
FROM students s
WHERE EXISTS (
    SELECT 1
    FROM enrollments e
    WHERE e.student_id = s.student_id
);
```

**Output:**

| student_id | name |
| ---------- | ---- |
| 1          | John |
| 2          | Mary |

**Explanation:**

1. SQL examines each student.
2. The subquery checks whether that student has a matching record in `enrollments`.
3. If a matching record exists, `EXISTS` evaluates to true.
4. If no matching record exists, the student is excluded.

Alex is excluded because there is no enrollment record for student ID 3.

## **17. SQL Conditional Logic Summary Table**

This table provides a consolidated reference of the concepts discussed.

| SQL construct        | Main purpose                              | Standard SQL?  |
| -------------------- | ----------------------------------------- | -------------- |
| `CASE WHEN`          | Evaluate multiple conditions              | Yes            |
| Simple `CASE`        | Match specific values                     | Yes            |
| `IF()`               | Evaluate a true/false condition           | MySQL-specific |
| `COALESCE()`         | Return first non-NULL value               | Yes            |
| `NULLIF()`           | Return NULL when two values are equal     | Yes            |
| `AND`                | Require all conditions to be true         | Yes            |
| `OR`                 | Require at least one condition to be true | Yes            |
| `NOT`                | Reverse a condition                       | Yes            |
| `IS NULL`            | Find NULL values                          | Yes            |
| `IS NOT NULL`        | Find non-NULL values                      | Yes            |
| Comparison operators | Compare values                            | Yes            |
| `IN`                 | Match values in a list                    | Yes            |
| `BETWEEN`            | Check a value within a range              | Yes            |
| `EXISTS`             | Check whether a subquery returns rows     | Yes            |

## **18. Truth Tables for Logical Operators**

A truth table shows how logical operators evaluate conditions.

### **AND Operator**

Both conditions must be true.

| Condition A | Condition B | A AND B |
| ----------- | ----------- | ------- |
| TRUE        | TRUE        | TRUE    |
| TRUE        | FALSE       | FALSE   |
| FALSE       | TRUE        | FALSE   |
| FALSE       | FALSE       | FALSE   |

### **OR Operator**

At least one condition must be true.

| Condition A | Condition B | A OR B |
| ----------- | ----------- | ------ |
| TRUE        | TRUE        | TRUE   |
| TRUE        | FALSE       | TRUE   |
| FALSE       | TRUE        | TRUE   |
| FALSE       | FALSE       | FALSE  |

### **NOT Operator**

Reverses the condition.

| Condition A | NOT A |
| ----------- | ----- |
| TRUE        | FALSE |
| FALSE       | TRUE  |

**Important SQL concept:** SQL also uses a third logical state called `UNKNOWN`, which occurs when a condition involves NULL. Therefore, SQL's complete logical evaluation uses TRUE, FALSE, and UNKNOWN. For example, `NULL = 5` does not evaluate to TRUE or FALSE; it evaluates to UNKNOWN.

## **19. Complete Practical Example: Student Grading System**

This example combines several SQL conditional logic concepts in one query.

**Sample table: `students`

| student_id | name  | grade | attendance |
| ---------- | ----- | ----- | ---------- |
| 1          | John  | 95    | 95         |
| 2          | Mary  | 85    | 80         |
| 3          | Alex  | 70    | 90         |
| 4          | Sarah | 75    | 65         |
| 5          | David | 60    | 50         |

### **SQL Query**

```
SELECT
    student_id,
    name,
    grade,
    attendance,

    CASE
        WHEN grade >= 90 THEN 'Excellent'
        WHEN grade >= 80 THEN 'Very Good'
        WHEN grade >= 75 THEN 'Passed'
        ELSE 'Failed'
    END AS remarks,

    CASE
        WHEN grade >= 75 AND attendance >= 75
        THEN 'Qualified'
        ELSE 'Not Qualified'
    END AS eligibility

FROM students;
```

### **Expected Output**

| name  | grade | attendance | remarks   | eligibility   |
| ----- | ----- | ---------- | --------- | ------------- |
| John  | 95    | 95         | Excellent | Qualified     |
| Mary  | 85    | 80         | Very Good | Qualified     |
| Alex  | 70    | 90         | Failed    | Not Qualified |
| Sarah | 75    | 65         | Passed    | Not Qualified |
| David | 60    | 50         | Failed    | Not Qualified |

### **Explanation**

The query uses two CASE expressions.

**First CASE – Remarks**

- 90 or higher: Excellent.
- 80–89: Very Good.
- 75–79: Passed.
- Below 75: Failed.

**Second CASE – Eligibility**

- `grade >= 75` checks the student's grade.
- `attendance >= 75` checks the student's attendance.
- `AND` requires both conditions to be true.
- If both conditions are satisfied, the student is Qualified.
- Otherwise, the student is Not Qualified.

This example demonstrates how SQL conditional logic can evaluate multiple criteria and generate meaningful results from stored database information.

## **20. Important Reminders and Common Mistakes**

| Common mistake                                   | Correct approach                                       |
| ------------------------------------------------ | ------------------------------------------------------ |
| Using `= NULL`                                   | Use `IS NULL`.                                         |
| Forgetting `END` in CASE                         | Always terminate CASE with `END`.                      |
| Forgetting `ELSE` when a default is needed       | Add an `ELSE` clause.                                  |
| Incorrect condition order                        | Put more specific or higher-priority conditions first. |
| Using `AND` when either condition should qualify | Use `OR`.                                              |
| Assuming `BETWEEN` excludes its boundaries       | Remember that both boundaries are included.            |
| Assuming `IF()` works in every database          | Check the database system or use `CASE`.               |
| Using incompatible result types in CASE          | Use compatible result data types.                      |

## **21. References and Further Reading**

These official documentation sources provide additional information about SQL conditional expressions and logical operations.

[PostgreSQL – Conditional Expressions](https://www.postgresql.org/docs/current/functions-conditional.html?utm_source=chatgpt.com) – Explains CASE, COALESCE, NULLIF, GREATEST, and LEAST.
[PostgreSQL 16 – Conditional Expressions](https://www.postgresql.org/docs/16/functions-conditional.html?utm_source=chatgpt.com) – Provides additional CASE examples and explanations.
[MySQL – Flow Control Functions](https://dev.mysql.com/doc/refman/8.4/en/flow-control-functions.html?utm_source=chatgpt.com) – Covers MySQL conditional functions, including IF and CASE.
[MySQL – Logical Operators](https://dev.mysql.com/doc/refman/8.4/en/logical-operators.html?utm_source=chatgpt.com) – Explains AND, OR, and NOT.

Note: SQL syntax and available functions can vary among MySQL, PostgreSQL, SQL Server, and SQLite. The examples identify MySQL-specific syntax where applicable. Test queries against the database system you are using.

## **22. Conclusion**

SQL Conditional Logic is an important SQL concept that allows database systems to evaluate conditions and produce results based on specific criteria.

The most important concepts to understand are:

1. **CASE WHEN** – Evaluates multiple conditions and returns corresponding results.
2. **Simple CASE** – Compares a column or expression against specific values.
3. **IF()** – Returns different values depending on whether a condition is true or false.
4. **COALESCE()** – Returns the first non-NULL value.
5. **NULLIF()** – Returns NULL when two expressions are equal.
6. **AND, OR, NOT** – Combine or reverse logical conditions.
7. **IS NULL and IS NOT NULL** – Check missing or available values.
8. **Comparison operators** – Compare values using symbols such as `=`, `>`, and `<=`.
9. **IN and BETWEEN** – Check membership in a list or range.
10. **EXISTS** – Determines whether a subquery returns records.

These constructs are useful for database filtering, data classification, report generation, validation, and data analysis.

**Recommended next step:** Practice these concepts using a sample `students` database. Start with `CASE WHEN`, then combine it with `AND`, `OR`, and `BETWEEN` to create more advanced conditional queries.
*/