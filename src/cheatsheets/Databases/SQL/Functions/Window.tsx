import { type Components } from "../../../../components/Documentation"

export const SQLWindowFunc: Components[] = [
    {
        title: 'What are the SQL Window Functions?', definitions: [
            'A **SQL Window Function** is a function that performs calculations across a set of related rows in a database table while preserving the individual rows in the query result.',
            'It allows users to perform calculations such as ranking, numbering, totaling, averaging, and comparing records without combining them into a single row.',
            <ul>Window functions are commonly used for:
                <li>Ranking employees according to salary.</li>
                <li>Calculating running totals of sales.</li>
                <li>Finding the average salary per department.</li>
                <li>Comparing current values with previous or next values.</li>
                <li>Identifying the highest and lowest values in a group.</li>
                <li>Calculating percentages and cumulative distributions.</li>
            </ul>,
            '**Main purpose:** SQL Window Functions allow you to analyze relationships between rows while retaining the original records.',
            'According to PostgreSQL documentation, window functions differ from ordinary aggregate functions because they do not collapse multiple rows into a single result row.'
        ]
    }, {
        title: 'Basic SQL Window Function Syntax', example: {
            syntax: {codeSyntax: `SELECT
    column1,
    column2,
    window_function() OVER (
        PARTITION BY column_name
        ORDER BY column_name
    ) AS result_name
FROM table_name;`, explanations: [
                '**`SELECT`** - Specifies the columns and calculations to retrieve.',
                '**`column1, column2`** - Columns to display in the result.',
                '**`window_function()`** - Function that performs calculations across related rows.',
                '**`OVER`** - Defines the window of rows used by the function.',
                '**`PARTITION BY`** - Divides records into separate groups or partitions.',
                '**`ORDER BY`** - Specifies the order in which rows are processed within the window.',
                '**`AS`** - Assigns an alias or temporary name to the calculated column.',
                '**`FROM`** - Specifies the table containing the records.'
            ]}
        }
    }, {
        title: 'Understanding the three important components', lists: [
            {
                title: 'A. `OVER()`', definition: 'Defines the window of rows that the function uses for its calculation.', example: {
                    codeExample: {code: `SELECT
    name,
    salary,
    AVG(salary) OVER() AS average_salary
FROM employees;`},
                    explanation: 'This calculates the average salary across all employees and displays the result beside every employee.'
                }
            }, {
                title: 'B. `PARTITION BY`', definition: 'Divides the records into groups based on a specified column.', example: {
                    codeExample: {code: `SELECT
    name,
    department,
    salary,
    AVG(salary) OVER(
        PARTITION BY department
    ) AS department_average
FROM employees;`},
                    explanation: 'This calculates a separate average salary for each department.'
                }
            }, {
                title: 'C. `ORDER BY`', definition: 'Determines the order in which records are evaluated within the window.', example: {
                    codeExample: {code: `SELECT
    name,
    salary,
    ROW_NUMBER() OVER(
        ORDER BY salary DESC
    ) AS row_num
FROM employees;`},
                    explanation: 'This numbers employees according to their salary, starting with the highest salary.'
                }
            }
        ]
    }, {
        title: 'Types of SQL Window Functions', definition: 'SQL Window Functions can be organized into four major categories:', definitions: [
            <ul>1. Ranking Functions - Assign rankings or numbers to records.
                <li>`ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, `NTILE()`</li>
            </ul>,
            <ul>2. Aggregate Window Functions - Calculate totals, averages, minimums, and maximums.
                <li>`SUM()`, `AVG()`, `COUNT()`, `MIN()`, `MAX()`</li>
            </ul>,
            <ul>3. Value Functions - Retrieve values from specific rows within a window.
                <li>`LAG()`, `LEAD()`, `FIRST_VALUE()`, `LAST_VALUE()`, `NTH_VALUE()`</li>
            </ul>,
            <ul>4. Distribution Functions - Calculate relative ranking and cumulative distribution.
                <li>`PERCENT_RANK()`, `CUME_DIST()`</li>
            </ul>,
            'The following sections explain each function with its syntax, components, examples, outputs, and explanations.'
        ]
    }, {
        title: 'Ranking Window Functions', definition: 'Ranking functions assign a number or position to each row based on a specified order.', lists: [
            {
                title: 'A. `ROW_NUMBER()` – Assign a Unique Row Number', definition: 'Assigns a unique sequential number to every row within a window, starting from 1.', example: {
                    syntax: {codeSyntax: `ROW_NUMBER() OVER (
    PARTITION BY column_name
    ORDER BY column_name ASC
)`},
                    codeExample: {code: `SELECT
    name,
    department,
    salary,
    ROW_NUMBER() OVER(
        PARTITION BY department
        ORDER BY salary DESC, name ASC
    ) AS row_num
FROM employees;`},
                    outputExample: {outputCode: `| name | department | salary | row_num |
| ---- | ---------- | ------ | ------- |
| Ana  | IT         | 60000  | 1       |
| Ben  | IT         | 50000  | 2       |
| Cara | IT         | 50000  | 3       |
| Ella | HR         | 55000  | 1       |
| Dan  | HR         | 45000  | 2       |`}, 
                    explanations: [
                        '`ROW_NUMBER()` assigns a unique number to each employee.',
                        '`PARTITION BY department` separates employees into IT and HR groups.',
                        '`ORDER BY salary DESC` places the highest salary first.',
                        '`name ASC` provides a consistent order when salaries are tied.',
                        'Numbering restarts at 1 for every department.',
                        '**Use:** Assigning unique row numbers, identifying records, and selecting the top records in each group.'
                    ]
                }
            }, {
                title: 'B. `RANK()` – Assign a Ranking with Gaps', definition: 'Assigns a ranking to each row based on its value. Rows with equal values receive the same rank, and the next rank is skipped.', example: {
                    syntax: {codeSyntax: `RANK() OVER (
    PARTITION BY column_name
    ORDER BY column_name DESC
)`},
                    codeExample: {code: `SELECT
    name,
    department,
    salary,
    RANK() OVER(
        PARTITION BY department
        ORDER BY salary DESC
    ) AS salary_rank
FROM employees;`},
                    outputExample: {outputCode: `| name | department | salary | salary_rank |
| ---- | ---------- | ------ | ----------- |
| Ana  | IT         | 60000  | 1           |
| Ben  | IT         | 50000  | 2           |
| Cara | IT         | 50000  | 2           |
| Ella | HR         | 55000  | 1           |
| Dan  | HR         | 45000  | 2           |`}, 
                    explanations: [
                        'Ana receives rank 1 because she has the highest IT salary.',
                        'Ben and Cara both receive rank 2 because their salaries are equal.',
                        'In this example, there is no rank 3 in IT because the next rank after two tied second-place records would be 4 if another record existed.',
                        '**Use:** Ranking employees, students, products, or sales with ties receiving equal positions.'
                    ]
                }
            }, {
                title: 'C. `DENSE_RANK()` – Assign a Ranking Without Gaps', definition: 'Assigns rankings to rows based on their values. Rows with equal values receive the same rank, but the next ranking number is not skipped.', 
                examples: [{
                    syntax: {codeSyntax: `DENSE_RANK() OVER (
    PARTITION BY column_name
    ORDER BY column_name DESC
)`},
                    codeExample: {code: `SELECT
    name,
    department,
    salary,
    DENSE_RANK() OVER(
        PARTITION BY department
        ORDER BY salary DESC
    ) AS dense_salary_rank
FROM employees;`},
                    outputExample: {outputCode: `| name | department | salary | dense_salary_rank |
| ---- | ---------- | ------ | ----------------- |
| Ana  | IT         | 60000  | 1                 |
| Ben  | IT         | 50000  | 2                 |
| Cara | IT         | 50000  | 2                 |
| Ella | HR         | 55000  | 1                 |
| Dan  | HR         | 45000  | 2                 |`}, 
                    explanation: 'The function gives equal rankings to employees with equal salaries. Unlike `RANK()`, the next ranking after tied values is not skipped.'
                }, {
                    description: 'For a clearer comparison, consider the following salary values',
                    codeExample: {code: `| Salary | RANK() | DENSE_RANK() |
| ------ | ------ | ------------ |
| 60000  | 1      | 1            |
| 50000  | 2      | 2            |
| 50000  | 2      | 2            |
| 45000  | 4      | 3            |`},
                    explanation: '**Use:** Ranking students, employees, and other records when tied positions should not create gaps.'
                }]
            }, {
                title: 'D. `NTILE()` – Divide Rows into Groups', definition: 'Divides an ordered set of rows into a specified number of approximately equal groups or buckets.', example: {
                    syntax: {codeSyntax: `NTILE(number_of_groups) OVER (
    PARTITION BY column_name
    ORDER BY column_name DESC
)`},
                    codeExample: {code: `SELECT
    name,
    salary,
    NTILE(2) OVER(
        ORDER BY salary DESC, name ASC
    ) AS salary_group
FROM employees;`},
                    outputExample: {outputCode: `| name | salary | salary_group |
| ---- | ------ | ------------ |
| Ana  | 60000  | 1            |
| Ella | 55000  | 1            |
| Ben  | 50000  | 1            |
| Cara | 50000  | 2            |
| Dan  | 45000  | 2            |`}, 
                    explanations: [
                        '`NTILE(2)` divides the records into two groups.',
                        '`ORDER BY salary DESC` arranges employees from highest to lowest salary.',
                        'The first three records belong to group 1.',
                        'The remaining two records belong to group 2.',
                        '**Use:** Dividing records into performance groups, salary categories, or data segments.'
                    ]
                }
            }, 
        ]
    }
]
/*
{
                title: '', definition: '', example: {
                    syntax: {codeSyntax: ``},
                    codeExample: {code: ``},
                    outputExample: {outputCode: ``}, 
                    explanations: [
                        '',
                        '',
                        '',
                        '',
                        ''
                    ]
                }
            }, 
## **5. Aggregate Window Functions**

Aggregate window functions perform calculations across related rows while retaining the original records.

Unlike ordinary aggregate queries, they do not reduce the entire group into one row.

### **A. `SUM()` – Calculate the Total**

**Definition:** Calculates the sum of values within a specified window.

**Syntax:**

```
SUM(column_name) OVER (
    PARTITION BY column_name
)
```

**Example:**

```
SELECT
    name,
    department,
    salary,
    SUM(salary) OVER(
        PARTITION BY department
    ) AS department_total
FROM employees;
```

**Expected output:**

| name | department | salary | department_total |
| ---- | ---------- | ------ | ---------------- |
| Ana  | IT         | 60000  | 160000           |
| Ben  | IT         | 50000  | 160000           |
| Cara | IT         | 50000  | 160000           |
| Dan  | HR         | 45000  | 100000           |
| Ella | HR         | 55000  | 100000           |

**Explanation:**

- `SUM(salary)` calculates the total salary.
- `PARTITION BY department` separates the employees by department.
- Each employee receives the total salary of their respective department.

**Use:** Calculating total sales per category, total expenses per department, or total salaries per group.

### **B. `AVG()` – Calculate the Average**

**Definition:** Calculates the average of values within a specified window.

**Syntax:**

```
AVG(column_name) OVER (
    PARTITION BY column_name
)
```

**Example:**

```
SELECT
    name,
    department,
    salary,
    AVG(salary) OVER(
        PARTITION BY department
    ) AS department_average
FROM employees;
```

**Expected output:**

| name | department | salary | department_average |
| ---- | ---------- | ------ | ------------------ |
| Ana  | IT         | 60000  | 53333.33           |
| Ben  | IT         | 50000  | 53333.33           |
| Cara | IT         | 50000  | 53333.33           |
| Dan  | HR         | 45000  | 50000.00           |
| Ella | HR         | 55000  | 50000.00           |

**Explanation:**

- The IT average is `(60000 + 50000 + 50000) / 3 = 53333.33`.
- The HR average is `(45000 + 55000) / 2 = 50000`.
- The average is displayed beside every employee in the same department.

**Use:** Comparing individual values with their department or category averages.

### **C. `COUNT()` – Count the Number of Rows**

**Definition:** Counts the number of non-NULL values in a specified column within a window. `COUNT(*)` counts rows.

**Syntax:**

```
COUNT(*) OVER (
    PARTITION BY column_name
)
```

**Example:**

```
SELECT
    name,
    department,
    COUNT(*) OVER(
        PARTITION BY department
    ) AS employee_count
FROM employees;
```

**Expected output:**

| name | department | employee_count |
| ---- | ---------- | -------------- |
| Ana  | IT         | 3              |
| Ben  | IT         | 3              |
| Cara | IT         | 3              |
| Dan  | HR         | 2              |
| Ella | HR         | 2              |

**Explanation:**

The function counts the employees in each department and displays the count on every corresponding row.

**Use:** Counting employees per department, transactions per customer, or products per category.

### **D. `MIN()` – Find the Minimum Value**

**Definition:** Returns the smallest value within a specified window.

**Syntax:**

```
MIN(column_name) OVER (
    PARTITION BY column_name
)
```

**Example:**

```
SELECT
    name,
    department,
    salary,
    MIN(salary) OVER(
        PARTITION BY department
    ) AS lowest_salary
FROM employees;
```

**Expected output:**

| name | department | salary | lowest_salary |
| ---- | ---------- | ------ | ------------- |
| Ana  | IT         | 60000  | 50000         |
| Ben  | IT         | 50000  | 50000         |
| Cara | IT         | 50000  | 50000         |
| Dan  | HR         | 45000  | 45000         |
| Ella | HR         | 55000  | 45000         |

**Explanation:**

- The lowest IT salary is 50000.
- The lowest HR salary is 45000.
- Each employee displays the minimum salary of their department.

**Use:** Finding the lowest price, minimum score, or smallest transaction value per group.

### **E. `MAX()` – Find the Maximum Value**

**Definition:** Returns the largest value within a specified window.

**Syntax:**

```
MAX(column_name) OVER (
    PARTITION BY column_name
)
```

**Example:**

```
SELECT
    name,
    department,
    salary,
    MAX(salary) OVER(
        PARTITION BY department
    ) AS highest_salary
FROM employees;
```

**Expected output:**

| name | department | salary | highest_salary |
| ---- | ---------- | ------ | -------------- |
| Ana  | IT         | 60000  | 60000          |
| Ben  | IT         | 50000  | 60000          |
| Cara | IT         | 50000  | 60000          |
| Dan  | HR         | 45000  | 55000          |
| Ella | HR         | 55000  | 55000          |

**Explanation:**

The function identifies the highest salary in each department and displays it for every employee in that department.

**Use:** Finding the highest sales, maximum score, or most expensive product per group.

## **6. Value Window Functions**

Value window functions retrieve values from other rows within the same window.

### **A. `LAG()` – Retrieve the Previous Row's Value**

**Definition:** Retrieves a value from a previous row within the specified window.

**Syntax:**

```
LAG(column_name, offset, default_value) OVER (
    PARTITION BY column_name
    ORDER BY column_name
)
```

**Components:**

- `column_name` – The value to retrieve.
- `offset` – Number of rows to look backward; defaults to 1.
- `default_value` – Value returned when no preceding row exists; defaults to `NULL`.
- `PARTITION BY` – Separates the rows into groups.
- `ORDER BY` – Determines which row is considered previous.

**Example:**

```
SELECT
    name,
    salary,
    LAG(salary) OVER(
        ORDER BY id
    ) AS previous_salary
FROM employees;
```

**Expected output:**

| name | salary | previous_salary |
| ---- | ------ | --------------- |
| Ana  | 60000  | NULL            |
| Ben  | 50000  | 60000           |
| Cara | 50000  | 50000           |
| Dan  | 45000  | 50000           |
| Ella | 55000  | 45000           |

**Explanation:**

- Ana has no previous employee, so the result is `NULL`.
- Ben retrieves Ana's salary.
- Cara retrieves Ben's salary.
- Dan retrieves Cara's salary.
- Ella retrieves Dan's salary.

**Use:** Comparing current and previous sales, monthly revenue, or employee salary records.

### **B. `LEAD()` – Retrieve the Next Row's Value**

**Definition:** Retrieves a value from a following row within the specified window.

**Syntax:**

```
LEAD(column_name, offset, default_value) OVER (
    PARTITION BY column_name
    ORDER BY column_name
)
```

**Example:**

```
SELECT
    name,
    salary,
    LEAD(salary) OVER(
        ORDER BY id
    ) AS next_salary
FROM employees;
```

**Expected output:**

| name | salary | next_salary |
| ---- | ------ | ----------- |
| Ana  | 60000  | 50000       |
| Ben  | 50000  | 50000       |
| Cara | 50000  | 45000       |
| Dan  | 45000  | 55000       |
| Ella | 55000  | NULL        |

**Explanation:**

- Ana retrieves Ben's salary.
- Ben retrieves Cara's salary.
- Cara retrieves Dan's salary.
- Dan retrieves Ella's salary.
- Ella has no following employee, so the result is `NULL`.

**Use:** Comparing current records with upcoming records, such as future sales or scheduled events.

### **C. `FIRST_VALUE()` – Retrieve the First Value**

**Definition:** Returns the first value within the specified window frame.

**Syntax:**

```
FIRST_VALUE(column_name) OVER (
    PARTITION BY column_name
    ORDER BY column_name
)
```

**Example:**

```
SELECT
    name,
    department,
    salary,
    FIRST_VALUE(name) OVER(
        PARTITION BY department
        ORDER BY salary DESC, name ASC
    ) AS highest_paid_employee
FROM employees;
```

**Expected output:**

| name | department | salary | highest_paid_employee |
| ---- | ---------- | ------ | --------------------- |
| Ana  | IT         | 60000  | Ana                   |
| Ben  | IT         | 50000  | Ana                   |
| Cara | IT         | 50000  | Ana                   |
| Ella | HR         | 55000  | Ella                  |
| Dan  | HR         | 45000  | Ella                  |

**Explanation:**

The function retrieves the first employee's name after sorting salaries from highest to lowest within each department.

**Use:** Identifying the highest-paid employee or first transaction within a group.

### **D. `LAST_VALUE()` – Retrieve the Last Value**

**Definition:** Returns the last value within the current window frame.

**Syntax:**

```
LAST_VALUE(column_name) OVER (
    PARTITION BY column_name
    ORDER BY column_name
    ROWS BETWEEN UNBOUNDED PRECEDING
    AND UNBOUNDED FOLLOWING
)
```

**Example:**

```
SELECT
    name,
    department,
    salary,
    LAST_VALUE(name) OVER(
        PARTITION BY department
        ORDER BY salary DESC, name ASC
        ROWS BETWEEN UNBOUNDED PRECEDING
        AND UNBOUNDED FOLLOWING
    ) AS lowest_paid_employee
FROM employees;
```

**Expected output:**

| name | department | salary | lowest_paid_employee |
| ---- | ---------- | ------ | -------------------- |
| Ana  | IT         | 60000  | Cara                 |
| Ben  | IT         | 50000  | Cara                 |
| Cara | IT         | 50000  | Cara                 |
| Ella | HR         | 55000  | Dan                  |
| Dan  | HR         | 45000  | Dan                  |

**Explanation:**

- `UNBOUNDED PRECEDING` starts the window frame at the first row.
- `UNBOUNDED FOLLOWING` extends it to the last row.
- Because the rows are ordered by descending salary, the last employee is the lowest-paid employee in each department.

**Important:** `LAST_VALUE()` can produce unexpected results if you omit the window frame. The default frame may end at the current row's last peer rather than the last row in the entire partition.

[image](https://www.google.com/s2/favicons?domain=https://www.postgresql.org\&sz=32)

PostgreSQL+1



### **E. `NTH_VALUE()` – Retrieve a Specific Position's Value**

**Definition:** Retrieves the value at a specified position within the current window frame.

**Syntax:**

```
NTH_VALUE(column_name, position) OVER (
    PARTITION BY column_name
    ORDER BY column_name
    ROWS BETWEEN UNBOUNDED PRECEDING
    AND UNBOUNDED FOLLOWING
)
```

**Example:**

```
SELECT
    name,
    department,
    salary,
    NTH_VALUE(name, 2) OVER(
        PARTITION BY department
        ORDER BY salary DESC, name ASC
        ROWS BETWEEN UNBOUNDED PRECEDING
        AND UNBOUNDED FOLLOWING
    ) AS second_highest_employee
FROM employees;
```

**Expected output:**

| name | department | salary | second_highest_employee |
| ---- | ---------- | ------ | ----------------------- |
| Ana  | IT         | 60000  | Ben                     |
| Ben  | IT         | 50000  | Ben                     |
| Cara | IT         | 50000  | Ben                     |
| Ella | HR         | 55000  | Dan                     |
| Dan  | HR         | 45000  | Dan                     |

**Explanation:**

`NTH_VALUE(name, 2)` retrieves the second employee's name after sorting employees by salary in descending order.

The window frame ensures that the function can access the entire department.

**Use:** Retrieving the second-highest record, third transaction, or another specific position within a group.

## **7. Distribution Window Functions**

Distribution functions calculate the relative position of a row within a group or the entire result set.

### **A. `PERCENT_RANK()` – Calculate Relative Ranking**

**Definition:** Calculates the relative rank of a row as a value between 0 and 1.

**Syntax:**

```
PERCENT_RANK() OVER (
    PARTITION BY column_name
    ORDER BY column_name DESC
)
```

**Formula:**

\\[ \text{PERCENT\\\_RANK}=\frac{RANK-1}{N-1} \\]

Where:

- `RANK` = Ranking of the current row.
- `N` = Total number of rows in the partition.

**Example:**

```
SELECT
    name,
    salary,
    PERCENT_RANK() OVER(
        ORDER BY salary DESC
    ) AS percentage_rank
FROM employees;
```

**Expected output:**

| name | salary | percentage_rank |
| ---- | ------ | --------------- |
| Ana  | 60000  | 0.00            |
| Ella | 55000  | 0.25            |
| Ben  | 50000  | 0.50            |
| Cara | 50000  | 0.50            |
| Dan  | 45000  | 1.00            |

**Explanation:**

There are five employees. The relative rank is calculated using the ranking and total number of rows.

For example, Ben and Cara receive rank 3 because their salaries are equal:

\\[ \frac{3-1}{5-1}=0.50 \\]

**Use:** Analyzing employee performance, student rankings, and relative positions within datasets.

### **B. `CUME_DIST()` – Calculate Cumulative Distribution**

**Definition:** Calculates the cumulative distribution of a row based on the number of rows preceding or equal to the current row in the specified ordering.

**Syntax:**

```
CUME_DIST() OVER (
    PARTITION BY column_name
    ORDER BY column_name DESC
)
```

**Formula:**

\\[ \text{CUME\\\_DIST}= \frac{\text{Rows preceding or equal to current row}} {\text{Total rows in partition}} \\]

**Example:**

```
SELECT
    name,
    salary,
    CUME_DIST() OVER(
        ORDER BY salary DESC
    ) AS cumulative_distribution
FROM employees;
```

**Expected output:**

| name | salary | cumulative_distribution |
| ---- | ------ | ----------------------- |
| Ana  | 60000  | 0.20                    |
| Ella | 55000  | 0.40                    |
| Ben  | 50000  | 0.80                    |
| Cara | 50000  | 0.80                    |
| Dan  | 45000  | 1.00                    |

**Explanation:**

- Ana is the first employee, so the result is 1/5 = 0.20.
- Ella is the second employee, so the result is 2/5 = 0.40.
- Ben and Cara have equal salaries, so both receive 4/5 = 0.80.
- Dan is the last employee, so the result is 5/5 = 1.00.

**Use:** Analyzing cumulative rankings and determining the relative distribution of records.

[image](https://www.google.com/s2/favicons?domain=https://www.postgresql.org\&sz=32)

PostgreSQL+1

## **8. Window Frames in SQL**

**Definition:** A window frame specifies which rows within a window are included in a calculation for the current row.

Window frames are especially useful when calculating running totals, moving averages, and values from specific positions.

### **General syntax**

```
function_name(column_name) OVER (
    PARTITION BY column_name
    ORDER BY column_name
    ROWS BETWEEN frame_start AND frame_end
)
```

### **Important frame components**

| Component             | Definition                                                                            |
| --------------------- | ------------------------------------------------------------------------------------- |
| `ROWS`                | Defines the frame using physical row positions.                                       |
| `RANGE`               | Defines the frame using ordering values and peer groups.                              |
| `GROUPS`              | Defines the frame using groups of peer rows.                                          |
| `UNBOUNDED PRECEDING` | Starts at the first row of the partition.                                             |
| `CURRENT ROW`         | Refers to the current row or its peer group, depending on the frame type.             |
| `UNBOUNDED FOLLOWING` | Extends to the last row of the partition.                                             |
| `n PRECEDING`         | Includes a specified number of preceding rows or groups, depending on the frame type. |
| `n FOLLOWING`         | Includes a specified number of following rows or groups.                              |

### **Common window frame examples**

**A. Running total**

```
SUM(salary) OVER(
    ORDER BY id
    ROWS BETWEEN UNBOUNDED PRECEDING
    AND CURRENT ROW
) AS running_total
```

**B. Current row and previous row**

```
SUM(salary) OVER(
    ORDER BY id
    ROWS BETWEEN 1 PRECEDING
    AND CURRENT ROW
) AS current_and_previous_total
```

**C. Entire partition**

```
SUM(salary) OVER(
    PARTITION BY department
    ROWS BETWEEN UNBOUNDED PRECEDING
    AND UNBOUNDED FOLLOWING
) AS department_total
```

### **Example: Running Total**

```
SELECT
    name,
    salary,
    SUM(salary) OVER(
        ORDER BY id
        ROWS BETWEEN UNBOUNDED PRECEDING
        AND CURRENT ROW
    ) AS running_total
FROM employees;
```

**Expected output:**

| name | salary | running_total |
| ---- | ------ | ------------- |
| Ana  | 60000  | 60000         |
| Ben  | 50000  | 110000        |
| Cara | 50000  | 160000        |
| Dan  | 45000  | 205000        |
| Ella | 55000  | 260000        |

**Explanation:**

The running total adds the current employee's salary to all preceding employees' salaries.

For example:

- Ana: 60000
- Ben: 60000 + 50000 = 110000
- Cara: 110000 + 50000 = 160000
- Dan: 160000 + 45000 = 205000
- Ella: 205000 + 55000 = 260000

The calculation continues as the query processes each row.

## **9. Difference Between Window Functions and Aggregate Functions**

Window functions and aggregate functions both perform calculations on multiple records, but their output differs.

### **Example 1: Ordinary Aggregate Function**

```
SELECT
    department,
    AVG(salary) AS average_salary
FROM employees
GROUP BY department;
```

**Output:**

| department | average_salary |
| ---------- | -------------- |
| HR         | 50000          |
| IT         | 53333.33       |

**Explanation:**

`GROUP BY` combines employees into department groups. The query returns only one row per department.

### **Example 2: Aggregate Window Function**

```
SELECT
    name,
    department,
    salary,
    AVG(salary) OVER(
        PARTITION BY department
    ) AS average_salary
FROM employees;
```

**Output:**

| name | department | salary | average_salary |
| ---- | ---------- | ------ | -------------- |
| Ana  | IT         | 60000  | 53333.33       |
| Ben  | IT         | 50000  | 53333.33       |
| Cara | IT         | 50000  | 53333.33       |
| Dan  | HR         | 45000  | 50000          |
| Ella | HR         | 55000  | 50000          |

**Explanation:**

The window function calculates the department average but keeps every employee's original record.

### **Comparison table**

| Feature                   | Aggregate Function with `GROUP BY` | Window Function        |
| ------------------------- | ---------------------------------- | ---------------------- |
| Combines rows             | Yes                                | No                     |
| Preserves original rows   | No, generally                      | Yes                    |
| Supports ranking          | No, not directly                   | Yes                    |
| Supports partitioning     | Through `GROUP BY`                 | Through `PARTITION BY` |
| Calculates running totals | Not directly                       | Yes                    |
| Common use                | Summarizing records                | Analyzing records      |

[image](https://www.google.com/s2/favicons?domain=https://www.postgresql.org\&sz=32)

PostgreSQL+1

## **10. Filtering Results Using Window Functions**

Window functions cannot generally be placed directly in the `WHERE` clause at the same query level because they are evaluated after the `WHERE` filtering stage.

To filter their results, use a subquery or a Common Table Expression (CTE).

### **Example: Find the Highest-Paid Employee in Each Department**

```
SELECT *
FROM (
    SELECT
        name,
        department,
        salary,
        ROW_NUMBER() OVER(
            PARTITION BY department
            ORDER BY salary DESC, name ASC
        ) AS row_num
    FROM employees
) AS ranked_employees
WHERE row_num = 1;
```

**Expected output:**

| name | department | salary | row_num |
| ---- | ---------- | ------ | ------- |
| Ana  | IT         | 60000  | 1       |
| Ella | HR         | 55000  | 1       |

**Explanation:**

1. The inner query assigns a row number to each employee within their department.
2. The outer query filters the results.
3. `WHERE row_num = 1` selects the highest-paid employee from each department.
4. The final output contains two records.

**Alternative using a CTE:**

```
WITH ranked_employees AS (
    SELECT
        name,
        department,
        salary,
        ROW_NUMBER() OVER(
            PARTITION BY department
            ORDER BY salary DESC, name ASC
        ) AS row_num
    FROM employees
)
SELECT *
FROM ranked_employees
WHERE row_num = 1;
```

A CTE makes the query easier to read by assigning a name to the intermediate result.

[image](https://www.google.com/s2/favicons?domain=https://www.postgresql.org\&sz=32)

PostgreSQL+1

## **11. SQL Window Functions Cheat Sheet**

This section summarizes the most important functions and their syntax for quick reference.

| Function         | Syntax                                | Purpose                                    |
| ---------------- | ------------------------------------- | ------------------------------------------ |
| `ROW_NUMBER()`   | `ROW_NUMBER() OVER(ORDER BY col)`     | Assigns unique row numbers.                |
| `RANK()`         | `RANK() OVER(ORDER BY col)`           | Assigns rankings with gaps.                |
| `DENSE_RANK()`   | `DENSE_RANK() OVER(ORDER BY col)`     | Assigns rankings without gaps.             |
| `NTILE(n)`       | `NTILE(n) OVER(ORDER BY col)`         | Divides rows into groups.                  |
| `SUM()`          | `SUM(col) OVER()`                     | Calculates a total.                        |
| `AVG()`          | `AVG(col) OVER()`                     | Calculates an average.                     |
| `COUNT()`        | `COUNT(*) OVER()`                     | Counts rows.                               |
| `MIN()`          | `MIN(col) OVER()`                     | Finds the minimum value.                   |
| `MAX()`          | `MAX(col) OVER()`                     | Finds the maximum value.                   |
| `LAG()`          | `LAG(col) OVER(ORDER BY col)`         | Retrieves a previous row's value.          |
| `LEAD()`         | `LEAD(col) OVER(ORDER BY col)`        | Retrieves a next row's value.              |
| `FIRST_VALUE()`  | `FIRST_VALUE(col) OVER(ORDER BY col)` | Retrieves the first value.                 |
| `LAST_VALUE()`   | `LAST_VALUE(col) OVER(ORDER BY col)`  | Retrieves the last value in the frame.     |
| `NTH_VALUE()`    | `NTH_VALUE(col,n) OVER(ORDER BY col)` | Retrieves a value at a specified position. |
| `PERCENT_RANK()` | `PERCENT_RANK() OVER(ORDER BY col)`   | Calculates relative ranking.               |
| `CUME_DIST()`    | `CUME_DIST() OVER(ORDER BY col)`      | Calculates cumulative distribution.        |

## **12. Important Differences Between Ranking Functions**

These three functions are frequently confused, so it is important to understand their differences.

Consider these sample scores:

| Student | Score |
| ------- | ----- |
| John    | 100   |
| Mary    | 90    |
| Peter   | 90    |
| Anna    | 80    |

**SQL query:**

```
SELECT
    student,
    score,
    ROW_NUMBER() OVER(
        ORDER BY score DESC, student ASC
    ) AS row_num,

    RANK() OVER(
        ORDER BY score DESC
    ) AS ranking,

    DENSE_RANK() OVER(
        ORDER BY score DESC
    ) AS dense_ranking

FROM students;
```

**Expected output:**

| Student | Score | ROW_NUMBER | RANK | DENSE_RANK |
| ------- | ----- | ---------- | ---- | ---------- |
| John    | 100   | 1          | 1    | 1          |
| Mary    | 90    | 2          | 2    | 2          |
| Peter   | 90    | 3          | 2    | 2          |
| Anna    | 80    | 4          | 4    | 3          |

**Key differences:**

- `ROW_NUMBER()` gives every row a unique number.
- `RANK()` gives equal values the same rank and skips the next rank.
- `DENSE_RANK()` gives equal values the same rank without skipping the next rank.

## **13. Advantages of SQL Window Functions**

1. **Preserves individual records:** Calculates information without combining rows into a single record.
2. **Simplifies complex queries:** Reduces the need for complicated subqueries and self-joins.
3. **Supports ranking:** Makes it easier to rank records based on specific criteria.
4. **Enables data comparison:** Allows comparisons between current, previous, and next records.
5. **Supports analytical calculations:** Useful for averages, totals, distributions, and running calculations.
6. **Improves data analysis:** Helps identify patterns and relationships within datasets.

## **14. Common Applications of SQL Window Functions**

| Application                             | Recommended function |
| --------------------------------------- | -------------------- |
| Ranking students by grades              | `RANK()`             |
| Assigning unique row numbers            | `ROW_NUMBER()`       |
| Ranking without gaps                    | `DENSE_RANK()`       |
| Dividing employees into groups          | `NTILE()`            |
| Calculating total sales per department  | `SUM()`              |
| Calculating average student scores      | `AVG()`              |
| Counting employees per department       | `COUNT()`            |
| Finding the highest salary              | `MAX()`              |
| Finding the lowest product price        | `MIN()`              |
| Comparing current and previous sales    | `LAG()`              |
| Comparing current and next sales        | `LEAD()`             |
| Retrieving the highest value in a group | `FIRST_VALUE()`      |
| Retrieving the lowest value in a group  | `LAST_VALUE()`       |
| Retrieving the second-ranked record     | `NTH_VALUE()`        |
| Calculating relative rankings           | `PERCENT_RANK()`     |
| Calculating cumulative percentages      | `CUME_DIST()`        |

## **15. Key Takeaways**

1. SQL Window Functions perform calculations across related rows.
2. The `OVER()` clause is required for a window function.
3. `PARTITION BY` divides rows into groups.
4. `ORDER BY` determines the processing order within the window.
5. `ROW_NUMBER()`, `RANK()`, and `DENSE_RANK()` are ranking functions.
6. `SUM()`, `AVG()`, `COUNT()`, `MIN()`, and `MAX()` are aggregate functions that can be used as window functions.
7. `LAG()` retrieves previous row values, while `LEAD()` retrieves following row values.
8. `FIRST_VALUE()`, `LAST_VALUE()`, and `NTH_VALUE()` retrieve values from particular positions within a window frame.
9. `PERCENT_RANK()` and `CUME_DIST()` calculate distribution-related values.
10. Window functions preserve individual rows, unlike ordinary aggregate queries using `GROUP BY`.
11. Window frames control which rows participate in a calculation.
12. Subqueries and CTEs can be used to filter the results of window functions.

## **16. References and Further Reading**

The following official documentation provides additional technical information and examples.

1. [PostgreSQL – Window Functions Tutorial](https://www.postgresql.org/docs/current/tutorial-window.html?utm_source=chatgpt.com) — Introduction, syntax, partitioning, and examples.
2. [PostgreSQL – Window Functions Reference](https://www.postgresql.org/docs/current/functions-window.html?utm_source=chatgpt.com) — Ranking, value, and distribution functions.
3. [PostgreSQL – Window Function Calls](https://www.postgresql.org/docs/17/sql-expressions.html?utm_source=chatgpt.com) — Detailed syntax and window frame specifications.
4. [PostgreSQL – Window Function Processing and Filtering](https://www.postgresql.org/docs/current/tutorial-window.htm?utm_source=chatgpt.com) — Query processing and filtering window function results.

Technical note: The examples use PostgreSQL-compatible SQL syntax. Most functions are also available in MySQL 8.0+, SQL Server, Oracle, and other modern relational database systems, although some syntax and behavior differ by database.

**Recommended next study topic:** Practice SQL Window Functions using a sample database, focusing on `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, `PARTITION BY`, `LAG()`, and `LEAD()`. These concepts provide a strong foundation for more advanced SQL queries.
*/