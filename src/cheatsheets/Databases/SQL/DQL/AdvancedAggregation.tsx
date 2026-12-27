import { type Components } from "../../../../components/Documentation"

export const SQLAdvancedAggregation: Components[] = [
    {
        title: 'What is SQL Advanced Aggregation?', definitions: [
            '**Advanced Aggregation** refers to SQL techniques that extend basic aggregate functions and `GROUP BY` operations to perform more complex data analysis and summarization.',
            'It allows developers and database analysts to calculate multiple metrics, evaluate conditional data, eliminate duplicate values, calculate statistical measurements, and analyze records without necessarily combining or removing individual rows.',
            <ul>Advanced aggregation techniques are commonly used for:
                <li>Generating subtotals and grand totals in financial and sales reports.</li>
                <li>Summarizing metrics across multiple hierarchical levels (e.g., Year -{'>'} Quarter -{'>'} Month).</li>
                <li>Creating multi-dimensional cross-tabulations across every possible combination of attributes.</li>
                <li>Calculating conditional counts and sums (e.g., active vs. inactive users) within a single grouped row.</li>
                <li>Filtering aggregated results dynamically using HAVING or database-specific FILTER clauses.</li>
                <li>Building executive summary tables and data warehouse cubes efficiently.</li>
            </ul>,
            '**Main purpose**: SQL Advanced Aggregation allows you to compute multi-dimensional summaries and hierarchical rollups in a single pass over the data, replacing repetitive queries with clean, high-performance reporting logic. According to PostgreSQL documentation, advanced grouping clauses expand standard GROUP BY behavior by allowing multiple grouping sets to be evaluated simultaneously within one query.',
            'In simple terms, **basic aggregation summarizes data, while advanced aggregation provides more detailed analytical insights.**'
        ]
    }, {

    }
]
/*
Core Concepts and Features of Advanced Aggregation**

The following sections cover the ten major concepts identified in the provided learning roadmap.

### **4.1 Conditional Aggregation**

**Definition:** Conditional aggregation calculates aggregate values based on specified conditions using a `CASE` expression inside an aggregate function.

It allows multiple conditional calculations within a single SQL query.

**Purpose:**

- Count records that meet specific conditions.
- Calculate totals for different categories.
- Create pivot-style reports.
- Compare different statuses within the same group.

**Syntax:**

```
SELECT
    grouping_column,
    AGGREGATE_FUNCTION(
        CASE
            WHEN condition THEN value
            ELSE fallback
        END
    ) AS result
FROM table_name
GROUP BY grouping_column;
```

**Components:**

| Component            | Description                                               |
| -------------------- | --------------------------------------------------------- |
| `SELECT`             | Specifies the columns to retrieve.                        |
| `grouping_column`    | Column used to group records.                             |
| `AGGREGATE_FUNCTION` | Function such as `SUM()`, `COUNT()`, or `AVG()`.          |
| `CASE`               | Evaluates a condition for each record.                    |
| `WHEN`               | Specifies the condition to evaluate.                      |
| `THEN`               | Specifies the value returned when the condition is true.  |
| `ELSE`               | Specifies the fallback value when the condition is false. |
| `AS`                 | Assigns an alias to the calculated column.                |
| `GROUP BY`           | Groups records before aggregation.                        |

**Example 1: Calculate Completed and Pending Orders per Customer**

Assume an `orders` table:

| order_id | customer_id | status    | amount |
| -------- | ----------- | --------- | ------ |
| 1        | 101         | completed | 200    |
| 2        | 101         | completed | 300    |
| 3        | 101         | pending   | 200    |
| 4        | 102         | pending   | 400    |
| 5        | 102         | pending   | 350    |

SQL query:

```
SELECT
    customer_id,

    SUM(
        CASE
            WHEN status = 'completed'
            THEN amount
            ELSE 0
        END
    ) AS completed_total,

    SUM(
        CASE
            WHEN status = 'pending'
            THEN amount
            ELSE 0
        END
    ) AS pending_total,

    COUNT(
        CASE
            WHEN status = 'completed'
            THEN 1
        END
    ) AS completed_count

FROM orders
GROUP BY customer_id;
```

**Expected output:**

| customer_id | completed_total | pending_total | completed_count |
| ----------- | --------------- | ------------- | --------------- |
| 101         | 500             | 200           | 2               |
| 102         | 0               | 750           | 0               |

**Explanation:**

- `customer_id` groups orders by customer.
- The first `CASE` calculates completed order amounts.
- The second `CASE` calculates pending order amounts.
- `COUNT(CASE...)` counts only completed orders.
- `ELSE 0` ensures that orders not matching the condition contribute zero to the sum.
- The final output provides separate calculations for each customer.

**Example 2: Count Passing and Failing Students**

Assume a `students` table:

| student_id | name  | grade |
| ---------- | ----- | ----- |
| 1          | Anna  | 90    |
| 2          | Mark  | 65    |
| 3          | John  | 75    |
| 4          | Sarah | 50    |
| 5          | David | 85    |

SQL query:

```
SELECT
    COUNT(
        CASE WHEN grade >= 75 THEN 1 END
    ) AS passing_students,

    COUNT(
        CASE WHEN grade < 75 THEN 1 END
    ) AS failing_students

FROM students;
```

**Expected output:**

| passing_students | failing_students |
| ---------------- | ---------------- |
| 3                | 2                |

**Explanation:**

The first `COUNT()` counts students with grades of at least 75. The second counts students with grades below 75.

Since there is no `GROUP BY`, the query produces one summary row for the entire table.

### **4.2 Multiple Aggregates**

**Definition:** Multiple aggregation refers to calculating two or more aggregate functions within a single SQL query.

It allows different statistical measurements to be calculated for the same group of records.

**Purpose:**

- Calculate several business metrics simultaneously.
- Reduce the need for multiple separate queries.
- Create comprehensive reports.
- Compare minimum, maximum, average, and total values.

**Syntax:**

```
SELECT
    grouping_column,
    AGGREGATE_FUNCTION_1(expression_1) AS result_1,
    AGGREGATE_FUNCTION_2(expression_2) AS result_2,
    AGGREGATE_FUNCTION_3(expression_3) AS result_3
FROM table_name
GROUP BY grouping_column;
```

**Components:**

| Component              | Description                             |
| ---------------------- | --------------------------------------- |
| `grouping_column`      | Specifies how records are grouped.      |
| `AGGREGATE_FUNCTION_1` | First calculation.                      |
| `AGGREGATE_FUNCTION_2` | Second calculation.                     |
| `AGGREGATE_FUNCTION_3` | Third calculation.                      |
| `expression`           | Column or expression being aggregated.  |
| `AS`                   | Assigns a readable name to each result. |

**Example: Calculate Sales Statistics per Product Category**

Assume a `sales` table:

| sale_id | category    | amount |
| ------- | ----------- | ------ |
| 1       | Electronics | 1000   |
| 2       | Electronics | 2000   |
| 3       | Electronics | 3000   |
| 4       | Furniture   | 4000   |
| 5       | Furniture   | 6000   |

SQL query:

```
SELECT
    category,
    COUNT(*) AS total_sales,
    SUM(amount) AS total_revenue,
    AVG(amount) AS average_sale,
    MIN(amount) AS lowest_sale,
    MAX(amount) AS highest_sale
FROM sales
GROUP BY category;
```

**Expected output:**

| category    | total_sales | total_revenue | average_sale | lowest_sale | highest_sale |
| ----------- | ----------- | ------------- | ------------ | ----------- | ------------ |
| Electronics | 3           | 6000          | 2000         | 1000        | 3000         |
| Furniture   | 2           | 10000         | 5000         | 4000        | 6000         |

**Explanation:**

For Electronics:

- `COUNT(*)` counts three sales.
- `SUM(amount)` calculates 6,000.
- `AVG(amount)` calculates 2,000.
- `MIN(amount)` returns 1,000.
- `MAX(amount)` returns 3,000.

For Furniture, the same calculations are performed independently.

The query calculates five different metrics without requiring five separate SQL queries.

### **4.3 Distinct Aggregation**

**Definition:** Distinct aggregation calculates an aggregate result using only unique values, excluding duplicates before performing the calculation.

It uses the `DISTINCT` keyword inside aggregate functions.

**Purpose:**

- Count unique customers.
- Identify unique products.
- Calculate averages using unique values.
- Avoid counting repeated values more than once.

**Syntax:**

```
SELECT
    AGGREGATE_FUNCTION(DISTINCT column_name)
FROM table_name;
```

**Components:**

| Component            | Description                                      |
| -------------------- | ------------------------------------------------ |
| `AGGREGATE_FUNCTION` | Function such as `COUNT()`, `SUM()`, or `AVG()`. |
| `DISTINCT`           | Eliminates duplicate values before aggregation.  |
| `column_name`        | Column containing the values to aggregate.       |
| `FROM`               | Specifies the source table.                      |

**Example 1: Count Unique Customers per Region**

Assume an `orders` table:

| order_id | region | customer_id |
| -------- | ------ | ----------- |
| 1        | North  | 101         |
| 2        | North  | 101         |
| 3        | North  | 102         |
| 4        | North  | 103         |
| 5        | South  | 104         |
| 6        | South  | 104         |
| 7        | South  | 105         |

SQL query:

```
SELECT
    region,
    COUNT(*) AS total_orders,
    COUNT(DISTINCT customer_id) AS unique_customers
FROM orders
GROUP BY region;
```

**Expected output:**

| region | total_orders | unique_customers |
| ------ | ------------ | ---------------- |
| North  | 4            | 3                |
| South  | 3            | 2                |

**Explanation:**

- `COUNT(*)` counts every order, including repeated customers.
- `COUNT(DISTINCT customer_id)` counts each customer only once within their region.
- North has four orders but only three unique customers.
- South has three orders but only two unique customers.

**Example 2: Calculate the Sum of Unique Amounts**

Assume an `orders` table:

| order_id | amount |
| -------- | ------ |
| 1        | 100    |
| 2        | 100    |
| 3        | 200    |
| 4        | 300    |
| 5        | 300    |

SQL query:

```
SELECT
    SUM(amount) AS regular_total,
    SUM(DISTINCT amount) AS unique_total,
    AVG(DISTINCT amount) AS unique_average
FROM orders;
```

**Expected output:**

| regular_total | unique_total | unique_average |
| ------------- | ------------ | -------------- |
| 1000          | 600          | 200            |

**Explanation:**

Regular sum:

\\[ 100+100+200+300+300=1000 \\]

Distinct sum:

\\[ 100+200+300=600 \\]

Distinct average:

\\[ \frac{100+200+300}{3}=200 \\]

The `DISTINCT` keyword removes duplicate amounts before performing the calculations.

**Important:** `SUM(DISTINCT amount)` removes repeated numerical values, not duplicate order records. It should not be used as a substitute for identifying duplicate transactions.

### **4.4 Ordered-Set Aggregates**

**Definition:** Ordered-set aggregates calculate statistical results based on the sorted order of values in a dataset.

They are useful for determining median values, percentiles, and the most frequently occurring values.

Common ordered-set aggregate functions include:

- `PERCENTILE_CONT()`
- `PERCENTILE_DISC()`
- `MODE()`

**Purpose:**

- Calculate median salaries.
- Determine income distribution.
- Analyze response times.
- Identify the most frequently occurring value.
- Calculate performance percentiles.

**General Syntax:**

```
SELECT
    ORDERED_SET_FUNCTION(direct_argument)
    WITHIN GROUP (
        ORDER BY column_name
    ) AS result
FROM table_name;
```

**Components:**

| Component              | Description                                                       |
| ---------------------- | ----------------------------------------------------------------- |
| `SELECT`               | Specifies the result to retrieve.                                 |
| `ORDERED_SET_FUNCTION` | Statistical function being used.                                  |
| `direct_argument`      | Argument supplied to the function, such as a percentile fraction. |
| `WITHIN GROUP`         | Specifies the ordered group of input values.                      |
| `ORDER BY`             | Determines how values are sorted.                                 |
| `column_name`          | Column containing the values to analyze.                          |

**Example 1: Calculate the Median Salary**

Assume an `employees` table:

| employee_id | salary |
| ----------- | ------ |
| 1           | 20000  |
| 2           | 25000  |
| 3           | 30000  |
| 4           | 35000  |
| 5           | 40000  |

SQL query (PostgreSQL):

```
SELECT
    PERCENTILE_CONT(0.5)
    WITHIN GROUP (
        ORDER BY salary
    ) AS median_salary
FROM employees;
```

**Expected output:**

| median_salary |
| ------------- |
| 30000         |

**Explanation:**

- `PERCENTILE_CONT(0.5)` calculates the 50th percentile.
- `WITHIN GROUP` sorts the salary values.
- The middle salary is 30,000.
- The result represents the median salary.

**Example 2: Calculate the 75th Percentile**

```
SELECT
    PERCENTILE_CONT(0.75)
    WITHIN GROUP (
        ORDER BY salary
    ) AS percentile_75
FROM employees;
```

**Expected output:**

| percentile_75 |
| ------------- |
| 35000         |

**Explanation:**

The 75th percentile identifies the value at the 75% position in the ordered salary distribution. With these five equally spaced values, the result is 35,000.

**Example 3: Find the Most Frequently Occurring Product**

Assume a `sales` table:

| sale_id | product_name |
| ------- | ------------ |
| 1       | Laptop       |
| 2       | Mouse        |
| 3       | Laptop       |
| 4       | Keyboard     |
| 5       | Laptop       |
| 6       | Mouse        |

SQL query (PostgreSQL):

```
SELECT
    MODE() WITHIN GROUP (
        ORDER BY product_name
    ) AS most_common_product
FROM sales;
```

**Expected output:**

| most_common_product |
| ------------------- |
| Laptop              |

**Explanation:**

- Laptop appears three times.
- Mouse appears twice.
- Keyboard appears once.

Therefore, Laptop is the mode, or most frequently occurring product.

**Important distinction:**

| Function            | Description                                                                    |
| ------------------- | ------------------------------------------------------------------------------ |
| `PERCENTILE_CONT()` | Calculates a percentile and may interpolate between values.                    |
| `PERCENTILE_DISC()` | Returns an actual value from the dataset at the requested percentile position. |
| `MODE()`            | Returns the most frequently occurring value.                                   |

These ordered-set examples use PostgreSQL syntax. MySQL does not provide these PostgreSQL-style ordered-set aggregates, while SQL Server implements percentile functions differently.

[image](https://www.google.com/s2/favicons?domain=https://www.postgresql.org\&sz=32)

PostgreSQL+1



### **4.5 Hypothetical-Set Aggregates**

**Definition:** Hypothetical-set aggregates calculate the rank or relative position that a hypothetical value would receive if it were included in an existing dataset.

They allow users to perform what-if analysis without actually inserting a new record.

**Purpose:**

- Determine the possible ranking of a new employee.
- Evaluate hypothetical examination scores.
- Compare proposed salaries with existing salaries.
- Calculate hypothetical percentile positions.

**Syntax:**

```
SELECT
    HYPOTHETICAL_FUNCTION(direct_argument)
    WITHIN GROUP (
        ORDER BY column_name
    ) AS result
FROM table_name;
```

**Components:**

| Component               | Description                                       |
| ----------------------- | ------------------------------------------------- |
| `HYPOTHETICAL_FUNCTION` | Function such as `RANK()` or `DENSE_RANK()`.      |
| `direct_argument`       | Hypothetical value being evaluated.               |
| `WITHIN GROUP`          | Defines the existing dataset used for comparison. |
| `ORDER BY`              | Determines the ranking order.                     |
| `column_name`           | Column containing existing values.                |
| `AS`                    | Assigns a name to the result.                     |

**Example 1: Determine a Hypothetical Employee Salary Rank**

Assume an `employees` table:

| employee_id | salary |
| ----------- | ------ |
| 1           | 20000  |
| 2           | 25000  |
| 3           | 30000  |
| 4           | 35000  |
| 5           | 40000  |

Suppose a new employee is proposed to receive a salary of 30,000.

SQL query (PostgreSQL):

```
SELECT
    RANK(30000)
    WITHIN GROUP (
        ORDER BY salary DESC
    ) AS hypothetical_rank
FROM employees;
```

**Expected output:**

| hypothetical_rank |
| ----------------- |
| 3                 |

**Explanation:**

If the proposed salary of 30,000 were added to the existing dataset, it would occupy the third position when salaries are arranged from highest to lowest.

The query calculates this position without adding a new employee record.

**Example 2: Determine a Hypothetical Salary Percentile**

```
SELECT
    PERCENT_RANK(30000)
    WITHIN GROUP (
        ORDER BY salary
    ) AS hypothetical_percentile;
```

**Expected output:**

| hypothetical_percentile |
| ----------------------- |
| 0.5                     |

**Explanation:**

The hypothetical value is positioned in the middle of the ordered salary distribution, producing a percentile rank of 0.5, or 50%.

**Important:** Hypothetical-set aggregate syntax is supported by PostgreSQL, but should not be assumed to work in MySQL or SQL Server. Ordinary window-ranking functions such as `RANK() OVER()` are a separate feature.

[image](https://www.google.com/s2/favicons?domain=https://github.com\&sz=32)

GitHub+1



### **4.6 User-Defined Aggregates**

**Definition:** User-defined aggregates are custom aggregate functions created by developers when built-in SQL aggregate functions cannot perform the required calculation.

They allow developers to implement specialized calculations and reusable aggregation logic.

**Purpose:**

- Create custom mathematical calculations.
- Calculate specialized statistical measurements.
- Perform domain-specific data analysis.
- Extend the database's built-in aggregation capabilities.

**General Syntax (PostgreSQL):**

```
CREATE AGGREGATE aggregate_name (input_type) (
    SFUNC = state_transition_function,
    STYPE = state_data_type,
    INITCOND = initial_state,
    FINALFUNC = final_function
);
```

**Components:**

| Component          | Description                                                      |
| ------------------ | ---------------------------------------------------------------- |
| `CREATE AGGREGATE` | Creates a custom aggregate function.                             |
| `aggregate_name`   | Name assigned to the custom aggregate.                           |
| `input_type`       | Data type accepted by the aggregate.                             |
| `SFUNC`            | State transition function that updates the calculation.          |
| `STYPE`            | Data type used to store the intermediate state.                  |
| `INITCOND`         | Initial value of the aggregate state.                            |
| `FINALFUNC`        | Optional function that converts the final state into the result. |

**Example: Create a Custom Aggregate for Summing Values**

For a practical example, PostgreSQL can create an aggregate that calculates the sum of integer values using a custom transition function.

Step 1: Create the transition function.

```
CREATE FUNCTION custom_sum_transition(
    current_total BIGINT,
    new_value INTEGER
)
RETURNS BIGINT
LANGUAGE SQL
AS $$
    SELECT current_total + new_value;
$$;
```

Step 2: Create the aggregate.

```
CREATE AGGREGATE custom_sum(INTEGER) (
    SFUNC = custom_sum_transition,
    STYPE = BIGINT,
    INITCOND = '0'
);
```

Step 3: Use the custom aggregate.

Assume a `sales` table:

| sale_id | amount |
| ------- | ------ |
| 1       | 100    |
| 2       | 200    |
| 3       | 300    |
| 4       | 400    |

SQL query:

```
SELECT
    custom_sum(amount) AS total_sales
FROM sales;
```

**Expected output:**

| total_sales |
| ----------- |
| 1000        |

**Explanation:**

- `custom_sum_transition()` adds the current total to each new value.
- `STYPE = BIGINT` specifies the internal calculation type.
- `INITCOND = '0'` initializes the calculation at zero.
- `custom_sum(amount)` executes the custom aggregate over the table.

The final result is 1,000.

**Important:** This example uses PostgreSQL-specific aggregate creation syntax. Other database systems implement custom aggregates differently.

### **4.7 Aggregate FILTER Clause**

**Definition:** The `FILTER` clause restricts the records processed by an individual aggregate function based on a specified condition.

Unlike `WHERE`, which filters records for the entire query, `FILTER` applies a condition to a particular aggregate calculation.

**Purpose:**

- Calculate totals for specific order statuses.
- Count records meeting particular conditions.
- Calculate multiple conditional metrics in one query.
- Simplify conditional aggregation syntax.

**Syntax:**

```
SELECT
    grouping_column,

    AGGREGATE_FUNCTION(column_name)
    FILTER (
        WHERE condition
    ) AS result

FROM table_name
GROUP BY grouping_column;
```

**Components:**

| Component            | Description                                           |
| -------------------- | ----------------------------------------------------- |
| `SELECT`             | Specifies the output columns.                         |
| `grouping_column`    | Column used to group the records.                     |
| `AGGREGATE_FUNCTION` | Function such as `SUM()`, `COUNT()`, or `AVG()`.      |
| `FILTER`             | Restricts the records processed by the aggregate.     |
| `WHERE`              | Specifies the filtering condition for that aggregate. |
| `AS`                 | Assigns an alias to the result.                       |

**Example: Calculate Completed, Pending, and Cancelled Orders**

Assume an `orders` table:

| order_id | customer_id | status    | amount |
| -------- | ----------- | --------- | ------ |
| 1        | 101         | completed | 200    |
| 2        | 101         | completed | 300    |
| 3        | 101         | pending   | 200    |
| 4        | 101         | cancelled | 100    |
| 5        | 102         | pending   | 400    |
| 6        | 102         | pending   | 350    |
| 7        | 102         | cancelled | 150    |

SQL query (PostgreSQL):

```
SELECT
    customer_id,

    SUM(amount)
        FILTER (WHERE status = 'completed')
        AS completed_total,

    SUM(amount)
        FILTER (WHERE status = 'pending')
        AS pending_total,

    COUNT(*)
        FILTER (WHERE status = 'cancelled')
        AS cancelled_count

FROM orders
GROUP BY customer_id;
```

**Expected output:**

| customer_id | completed_total | pending_total | cancelled_count |
| ----------- | --------------- | ------------- | --------------- |
| 101         | 500             | 200           | 1               |
| 102         | NULL            | 750           | 1               |

**Explanation:**

For customer 101:

- Completed total = 200 + 300 = 500.
- Pending total = 200.
- Cancelled count = 1.

For customer 102:

- There are no completed orders, so `SUM()` returns `NULL`.
- Pending total = 400 + 350 = 750.
- Cancelled count = 1.

If you want zero instead of `NULL`, use `COALESCE()`:

```
COALESCE(
    SUM(amount) FILTER (
        WHERE status = 'completed'
    ),
    0
) AS completed_total
```

This converts a `NULL` result into zero.

**Important:** PostgreSQL supports aggregate `FILTER`. MySQL users can achieve the same result with conditional aggregation using `CASE`. SQL Server support depends on version; its `FILTER` availability should be checked against the target release.

[image](https://www.google.com/s2/favicons?domain=https://github.com\&sz=32)

GitHub+1



### **4.8 Window Aggregates**

**Definition:** Window aggregates calculate aggregate values across a specified set of related records while preserving the individual rows in the query result.

Unlike ordinary `GROUP BY` aggregation, window aggregation does not collapse multiple records into one summary row.

**Purpose:**

- Calculate running totals.
- Calculate moving averages.
- Compare individual records with group averages.
- Calculate cumulative values.
- Analyze individual records alongside group statistics.

**General Syntax:**

```
SELECT
    column_name,

    AGGREGATE_FUNCTION(expression)
    OVER (
        [PARTITION BY partition_column]
        [ORDER BY sort_column]
        [frame_clause]
    ) AS result

FROM table_name;
```

**Components:**

| Component            | Description                                                    |
| -------------------- | -------------------------------------------------------------- |
| `AGGREGATE_FUNCTION` | Aggregate function such as `SUM()`, `AVG()`, or `COUNT()`.     |
| `OVER`               | Converts the aggregate into a window function.                 |
| `PARTITION BY`       | Divides records into independent groups.                       |
| `ORDER BY`           | Determines the order of records inside the window.             |
| `frame_clause`       | Defines which records are included in the current calculation. |
| `AS`                 | Assigns a name to the calculated column.                       |

**Example 1: Calculate Department Average Salary**

Assume an `employees` table:

| employee_id | department_id | salary |
| ----------- | ------------- | ------ |
| 1           | 10            | 5000   |
| 2           | 10            | 6000   |
| 3           | 20            | 7000   |
| 4           | 20            | 9000   |

SQL query:

```
SELECT
    employee_id,
    department_id,
    salary,

    AVG(salary) OVER (
        PARTITION BY department_id
    ) AS department_average

FROM employees;
```

**Expected output:**

| employee_id | department_id | salary | department_average |
| ----------- | ------------- | ------ | ------------------ |
| 1           | 10            | 5000   | 5500               |
| 2           | 10            | 6000   | 5500               |
| 3           | 20            | 7000   | 8000               |
| 4           | 20            | 9000   | 8000               |

**Explanation:**

- `AVG(salary)` calculates the average salary.
- `OVER()` defines the window calculation.
- `PARTITION BY department_id` separates employees by department.
- Each employee retains their original record.
- The department average is added as an additional column.

Department 10 has an average salary of 5,500, while department 20 has an average of 8,000.

**Example 2: Calculate a Running Total**

Assume an `orders` table:

| order_id | order_date | amount |
| -------- | ---------- | ------ |
| 1        | 2026-01-01 | 100    |
| 2        | 2026-01-02 | 200    |
| 3        | 2026-01-03 | 150    |
| 4        | 2026-01-04 | 250    |

SQL query:

```
SELECT
    order_id,
    order_date,
    amount,

    SUM(amount) OVER (
        ORDER BY order_date
        ROWS BETWEEN
            UNBOUNDED PRECEDING
            AND CURRENT ROW
    ) AS running_total

FROM orders;
```

**Expected output:**

| order_id | order_date | amount | running_total |
| -------- | ---------- | ------ | ------------- |
| 1        | 2026-01-01 | 100    | 100           |
| 2        | 2026-01-02 | 200    | 300           |
| 3        | 2026-01-03 | 150    | 450           |
| 4        | 2026-01-04 | 250    | 700           |

**Explanation:**

The `SUM()` function calculates the cumulative amount.

- First record: 100
- Second record: 100 + 200 = 300
- Third record: 100 + 200 + 150 = 450
- Fourth record: 100 + 200 + 150 + 250 = 700

The `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` clause tells SQL to include all preceding rows up to the current row.

**Important distinction:**

| `GROUP BY`                     | Window Aggregation                         |
| ------------------------------ | ------------------------------------------ |
| Combines records into groups.  | Preserves individual records.              |
| Produces one result per group. | Produces a calculated result for each row. |
| Used for summary reports.      | Used for detailed analytical reports.      |

### **4.9 Aggregate Over Partitions**

**Definition:** Aggregation over partitions calculates aggregate values independently within groups of records defined by the `PARTITION BY` clause.

It is closely related to window aggregation, but emphasizes the separation of records into independent partitions.

**Purpose:**

- Calculate totals for individual customers.
- Calculate averages for each department.
- Reset running totals when a group changes.
- Compare records within the same category.
- Perform group-based analytical calculations.

**Syntax:**

```
SELECT
    column_name,

    AGGREGATE_FUNCTION(expression)
    OVER (
        PARTITION BY partition_column
        ORDER BY sort_column
        [frame_clause]
    ) AS result

FROM table_name;
```

**Components:**

| Component            | Description                                            |
| -------------------- | ------------------------------------------------------ |
| `AGGREGATE_FUNCTION` | Performs the aggregation.                              |
| `OVER`               | Defines the window of records.                         |
| `PARTITION BY`       | Divides the records into independent groups.           |
| `ORDER BY`           | Determines the processing order within each partition. |
| `frame_clause`       | Specifies which records contribute to the calculation. |

**Example 1: Calculate Total Spending per Customer**

Assume an `orders` table:

| order_id | customer_id | amount |
| -------- | ----------- | ------ |
| 1        | 101         | 100    |
| 2        | 101         | 200    |
| 3        | 101         | 300    |
| 4        | 102         | 150    |
| 5        | 102         | 250    |

SQL query:

```
SELECT
    order_id,
    customer_id,
    amount,

    SUM(amount) OVER (
        PARTITION BY customer_id
    ) AS customer_total

FROM orders;
```

**Expected output:**

| order_id | customer_id | amount | customer_total |
| -------- | ----------- | ------ | -------------- |
| 1        | 101         | 100    | 600            |
| 2        | 101         | 200    | 600            |
| 3        | 101         | 300    | 600            |
| 4        | 102         | 150    | 400            |
| 5        | 102         | 250    | 400            |

**Explanation:**

- `PARTITION BY customer_id` divides the records into customer groups.
- `SUM(amount)` calculates the total amount for each customer.
- Every order belonging to customer 101 receives a total of 600.
- Every order belonging to customer 102 receives a total of 400.

Unlike `GROUP BY`, all five order records remain visible.

**Example 2: Calculate a Running Total per Customer**

SQL query:

```
SELECT
    customer_id,
    order_date,
    amount,

    SUM(amount) OVER (
        PARTITION BY customer_id
        ORDER BY order_date
        ROWS BETWEEN
            UNBOUNDED PRECEDING
            AND CURRENT ROW
    ) AS customer_running_total

FROM orders;
```

Assume these records:

| customer_id | order_date | amount |
| ----------- | ---------- | ------ |
| 101         | 2026-01-01 | 100    |
| 101         | 2026-01-03 | 200    |
| 102         | 2026-01-02 | 150    |
| 102         | 2026-01-04 | 250    |

**Expected output:**

| customer_id | order_date | amount | customer_running_total |
| ----------- | ---------- | ------ | ---------------------- |
| 101         | 2026-01-01 | 100    | 100                    |
| 101         | 2026-01-03 | 200    | 300                    |
| 102         | 2026-01-02 | 150    | 150                    |
| 102         | 2026-01-04 | 250    | 400                    |

**Explanation:**

The running total starts over whenever the customer changes.

- Customer 101: 100, then 300.
- Customer 102: 150, then 400.

This technique is useful for calculating individual customer spending histories and account balances.

**Important:** `PARTITION BY` in a window function is not the same as physical table partitioning. It logically divides the query's result rows for analytical calculations.

### **4.10 Advanced Reporting Queries**

**Definition:** Advanced reporting queries combine multiple SQL aggregation techniques to produce detailed reports, summaries, subtotals, grand totals, and analytical measurements.

They may use:

- `GROUPING SETS`
- `ROLLUP`
- `CUBE`
- Conditional aggregation
- Window functions
- Common Table Expressions (CTEs)
- Subqueries

**Purpose:**

- Generate multi-level reports.
- Calculate subtotals and grand totals.
- Create pivot-style reports.
- Compare performance across categories.
- Build analytical dashboards.

#### **A. GROUPING SETS**

**Definition:** `GROUPING SETS` allows SQL to calculate multiple grouping combinations in a single query.

**Syntax:**

```
SELECT
    column1,
    column2,
    SUM(amount) AS total_amount

FROM table_name

GROUP BY GROUPING SETS (
    (column1, column2),
    (column1),
    (column2),
    ()
);
```

**Components:**

| Component            | Description                                    |
| -------------------- | ---------------------------------------------- |
| `GROUPING SETS`      | Specifies multiple grouping combinations.      |
| `(column1, column2)` | Groups records using both columns.             |
| `(column1)`          | Groups records using only the first column.    |
| `(column2)`          | Groups records using only the second column.   |
| `()`                 | Calculates the grand total across all records. |

**Example: Calculate Sales by Region, Category, and Overall Total**

Assume an `orders` table:

| order_id | region | category    | amount |
| -------- | ------ | ----------- | ------ |
| 1        | North  | Electronics | 1000   |
| 2        | North  | Furniture   | 2000   |
| 3        | South  | Electronics | 3000   |
| 4        | South  | Furniture   | 4000   |

SQL query (PostgreSQL):

```
SELECT
    region,
    category,
    SUM(amount) AS total_sales

FROM orders

GROUP BY GROUPING SETS (
    (region, category),
    (region),
    ()
);
```

**Expected output:**

| region | category    | total_sales |
| ------ | ----------- | ----------- |
| North  | Electronics | 1000        |
| North  | Furniture   | 2000        |
| South  | Electronics | 3000        |
| South  | Furniture   | 4000        |
| North  | NULL        | 3000        |
| South  | NULL        | 7000        |
| NULL   | NULL        | 10000       |

**Explanation:**

The query produces three levels of aggregation:

1. Region and category totals.
2. Region subtotals.
3. Overall grand total.

The `NULL` values indicate that a column was not included in that particular grouping set. They do not necessarily indicate missing source data.

#### **B. ROLLUP**

**Definition:** `ROLLUP` generates hierarchical subtotals and a grand total based on the order of the specified grouping columns.

**Syntax:**

```
SELECT
    column1,
    column2,
    SUM(amount) AS total_amount

FROM table_name

GROUP BY ROLLUP (
    column1,
    column2
);
```

**Components:**

| Component | Description                                   |
| --------- | --------------------------------------------- |
| `ROLLUP`  | Generates hierarchical grouping combinations. |
| `column1` | First grouping level.                         |
| `column2` | Second grouping level.                        |
| `SUM()`   | Calculates the total for each grouping level. |

**Example: Generate Regional Sales Subtotals**

```
SELECT
    region,
    category,
    SUM(amount) AS total_sales

FROM orders

GROUP BY ROLLUP (
    region,
    category
);
```

**Expected output:**

| region | category    | total_sales |
| ------ | ----------- | ----------- |
| North  | Electronics | 1000        |
| North  | Furniture   | 2000        |
| North  | NULL        | 3000        |
| South  | Electronics | 3000        |
| South  | Furniture   | 4000        |
| South  | NULL        | 7000        |
| NULL   | NULL        | 10000       |

**Explanation:**

`ROLLUP(region, category)` creates these grouping levels:

1. Region and category.
2. Region only.
3. Grand total.

The subtotal for North is 3,000, the subtotal for South is 7,000, and the overall total is 10,000.

#### **C. CUBE**

**Definition:** `CUBE` generates all possible grouping combinations of the specified columns.

It is useful when analyzing data from multiple dimensions.

**Syntax:**

```
SELECT
    column1,
    column2,
    SUM(amount) AS total_amount

FROM table_name

GROUP BY CUBE (
    column1,
    column2
);
```

**Components:**

| Component | Description                                   |
| --------- | --------------------------------------------- |
| `CUBE`    | Generates all possible grouping combinations. |
| `column1` | First analytical dimension.                   |
| `column2` | Second analytical dimension.                  |
| `SUM()`   | Calculates totals for each combination.       |

**Example: Analyze Sales by Region and Category**

```
SELECT
    region,
    category,
    SUM(amount) AS total_sales

FROM orders

GROUP BY CUBE (
    region,
    category
);
```

**Expected output:**

| region | category    | total_sales |
| ------ | ----------- | ----------- |
| North  | Electronics | 1000        |
| North  | Furniture   | 2000        |
| South  | Electronics | 3000        |
| South  | Furniture   | 4000        |
| North  | NULL        | 3000        |
| South  | NULL        | 7000        |
| NULL   | Electronics | 4000        |
| NULL   | Furniture   | 6000        |
| NULL   | NULL        | 10000       |

**Explanation:**

`CUBE(region, category)` produces four grouping combinations:

1. Region and category.
2. Region only.
3. Category only.
4. Grand total.

Unlike `ROLLUP`, `CUBE` also calculates category totals across all regions.

PostgreSQL and other database systems supporting these grouping extensions may return the rows in a different order unless an explicit ORDER BY is supplied.

[image](https://www.google.com/s2/favicons?domain=https://www.postgresql.org\&sz=32)

PostgreSQL+1

#### **D. Conditional Aggregation for Pivot Reports**

**Definition:** Conditional aggregation can transform row-based categories into separate columns using `CASE` expressions inside aggregate functions.

**Syntax:**

```
SELECT
    grouping_column,

    SUM(
        CASE
            WHEN category = 'A'
            THEN amount
            ELSE 0
        END
    ) AS category_a,

    SUM(
        CASE
            WHEN category = 'B'
            THEN amount
            ELSE 0
        END
    ) AS category_b

FROM table_name

GROUP BY grouping_column;
```

**Example: Monthly Sales by Product Category**

Assume an `orders` table:

| order_id | month    | category    | amount |
| -------- | -------- | ----------- | ------ |
| 1        | January  | Electronics | 15000  |
| 2        | January  | Clothing    | 8000   |
| 3        | January  | Furniture   | 12000  |
| 4        | February | Electronics | 18000  |
| 5        | February | Clothing    | 9500   |
| 6        | February | Furniture   | 11000  |

SQL query:

```
SELECT
    month,

    SUM(
        CASE
            WHEN category = 'Electronics'
            THEN amount ELSE 0
        END
    ) AS electronics,

    SUM(
        CASE
            WHEN category = 'Clothing'
            THEN amount ELSE 0
        END
    ) AS clothing,

    SUM(
        CASE
            WHEN category = 'Furniture'
            THEN amount ELSE 0
        END
    ) AS furniture

FROM orders

GROUP BY month
ORDER BY month;
```

**Expected output:**

| month    | electronics | clothing | furniture |
| -------- | ----------- | -------- | --------- |
| February | 18000       | 9500     | 11000     |
| January  | 15000       | 8000     | 12000     |

**Explanation:**

- Each `CASE` expression identifies a particular product category.
- `SUM()` calculates the total for that category.
- `GROUP BY month` creates one row per month.
- `ORDER BY month` sorts the resulting records alphabetically.

The output presents product categories as separate columns instead of separate rows.

#### **E. Common Table Expressions (CTEs) for Advanced Aggregation**

**Definition:** A Common Table Expression (CTE) is a temporary named result set defined using the `WITH` keyword. It can organize complicated aggregation queries into smaller, more understandable steps.

**Syntax:**

```
WITH cte_name AS (
    SELECT
        grouping_column,
        AGGREGATE_FUNCTION(column_name) AS total

    FROM table_name

    GROUP BY grouping_column
)

SELECT *
FROM cte_name;
```

**Components:**

| Component      | Description                                     |
| -------------- | ----------------------------------------------- |
| `WITH`         | Starts the CTE definition.                      |
| `cte_name`     | Name assigned to the temporary result set.      |
| `AS`           | Introduces the CTE query.                       |
| Inner `SELECT` | Performs the aggregation.                       |
| `GROUP BY`     | Groups the source records.                      |
| Outer `SELECT` | Retrieves or further processes the CTE results. |

**Example: Calculate Total Sales per Region**

```
WITH regional_sales AS (
    SELECT
        region,
        SUM(amount) AS total_sales

    FROM orders

    GROUP BY region
)

SELECT
    region,
    total_sales

FROM regional_sales
WHERE total_sales > 3000;
```

Assume these regional totals:

| region | total_sales |
| ------ | ----------- |
| North  | 3000        |
| South  | 7000        |
| East   | 5000        |

**Expected output:**

| region | total_sales |
| ------ | ----------- |
| South  | 7000        |
| East   | 5000        |

**Explanation:**

1. `WITH regional_sales AS` creates a named temporary result.
2. The inner query calculates total sales per region.
3. The outer query retrieves the aggregated results.
4. `WHERE total_sales > 3000` keeps only regions with totals greater than 3,000.

CTEs improve query organization and readability, especially when multiple aggregation steps are required.

## **5. Comparison of Advanced Aggregation Techniques**

This table summarizes the differences among the ten major concepts.

| Technique                   | Main purpose                                   | Important syntax                  |
| --------------------------- | ---------------------------------------------- | --------------------------------- |
| Conditional Aggregation     | Calculate values based on conditions           | `SUM(CASE WHEN...)`               |
| Multiple Aggregates         | Calculate multiple metrics together            | `SUM(), AVG(), COUNT()`           |
| Distinct Aggregation        | Aggregate unique values                        | `COUNT(DISTINCT column)`          |
| Ordered-Set Aggregates      | Calculate percentiles and mode                 | `WITHIN GROUP`                    |
| Hypothetical-Set Aggregates | Calculate hypothetical rankings                | `RANK() WITHIN GROUP`             |
| User-Defined Aggregates     | Create custom aggregate functions              | `CREATE AGGREGATE`                |
| Aggregate FILTER            | Filter individual aggregate calculations       | `FILTER (WHERE...)`               |
| Window Aggregates           | Calculate aggregates without collapsing rows   | `OVER()`                          |
| Aggregate over Partitions   | Calculate aggregates within independent groups | `PARTITION BY`                    |
| Advanced Reporting Queries  | Generate multi-level analytical reports        | `ROLLUP`, `CUBE`, `GROUPING SETS` |

## **6. Important SQL Aggregation Functions and Keywords**

| Function / Keyword | Description                                                           |
| ------------------ | --------------------------------------------------------------------- |
| `SUM()`            | Calculates the total of numeric values.                               |
| `COUNT()`          | Counts records or non-NULL values.                                    |
| `AVG()`            | Calculates the average.                                               |
| `MIN()`            | Returns the smallest value.                                           |
| `MAX()`            | Returns the largest value.                                            |
| `DISTINCT`         | Eliminates duplicate values before aggregation.                       |
| `CASE`             | Performs conditional calculations.                                    |
| `FILTER`           | Restricts rows processed by an individual aggregate.                  |
| `OVER()`           | Defines a window for analytical calculations.                         |
| `PARTITION BY`     | Divides records into independent analytical groups.                   |
| `WITHIN GROUP`     | Defines ordered input for ordered-set or hypothetical-set aggregates. |
| `ROLLUP`           | Generates hierarchical subtotals.                                     |
| `CUBE`             | Generates all possible grouping combinations.                         |
| `GROUPING SETS`    | Specifies multiple grouping combinations.                             |
| `WITH`             | Defines a Common Table Expression.                                    |

## **7. Differences Between SQL Database Systems**

Not all advanced aggregation features have identical syntax or support across database systems.

| Feature                     | PostgreSQL | MySQL 8.0+                              | SQL Server                              |
| --------------------------- | ---------- | --------------------------------------- | --------------------------------------- |
| Conditional aggregation     | Yes        | Yes                                     | Yes                                     |
| Multiple aggregates         | Yes        | Yes                                     | Yes                                     |
| `DISTINCT` aggregation      | Yes        | Yes                                     | Yes                                     |
| Ordered-set aggregates      | Yes        | Limited / different syntax              | Different syntax                        |
| Hypothetical-set aggregates | Yes        | No equivalent built-in aggregate syntax | No equivalent built-in aggregate syntax |
| User-defined aggregates     | Yes        | Different implementation                | CLR-based                               |
| Aggregate `FILTER`          | Yes        | No                                      | No                                      |
| Window aggregates           | Yes        | Yes                                     | Yes                                     |
| `PARTITION BY`              | Yes        | Yes                                     | Yes                                     |
| `ROLLUP`                    | Yes        | Yes                                     | Yes                                     |
| `CUBE`                      | Yes        | Yes                                     | Yes                                     |
| `GROUPING SETS`             | Yes        | No                                      | Yes                                     |

Feature comparison is simplified. Exact syntax and availability depend on database versions. In particular, SQL Server uses conditional CASE expressions instead of PostgreSQL-style aggregate FILTER syntax. MySQL also provides its own approaches to percentile and statistical calculations.

## **8. Important Differences to Remember**

### **A. Basic Aggregation vs. Advanced Aggregation**

| Basic Aggregation                                | Advanced Aggregation                                                |
| ------------------------------------------------ | ------------------------------------------------------------------- |
| Uses basic aggregate functions.                  | Uses more complex aggregate expressions.                            |
| Commonly uses `GROUP BY`.                        | Uses conditional, distinct, window, and other advanced techniques.  |
| Produces simple summaries.                       | Produces detailed analytical reports.                               |
| Usually calculates totals, averages, and counts. | Can calculate percentiles, rankings, running totals, and subtotals. |

### **B. GROUP BY vs. PARTITION BY**

| GROUP BY                                | PARTITION BY                                 |
| --------------------------------------- | -------------------------------------------- |
| Groups records into summary rows.       | Divides records into analytical groups.      |
| Reduces the number of output rows.      | Preserves the original rows.                 |
| Commonly used with aggregate functions. | Used inside the `OVER()` clause.             |
| Example: `GROUP BY department_id`       | Example: `OVER (PARTITION BY department_id)` |

### **C. WHERE vs. HAVING vs. FILTER**

| Clause   | Purpose                                                        |
| -------- | -------------------------------------------------------------- |
| `WHERE`  | Filters individual records before grouping.                    |
| `HAVING` | Filters groups after aggregation.                              |
| `FILTER` | Filters the input records of an individual aggregate function. |

Example:

```
SELECT
    department_id,
    COUNT(*) AS employee_count,

    SUM(salary) FILTER (
        WHERE salary >= 30000
    ) AS high_salary_total

FROM employees

WHERE status = 'active'

GROUP BY department_id

HAVING COUNT(*) >= 2;
```

This example demonstrates three different filtering levels:

1. `WHERE` selects active employees.
2. `FILTER` includes only salaries of at least 30,000 in the `SUM()`.
3. `HAVING` keeps departments with at least two active employees.

## **9. Real-World Applications of Advanced Aggregation**

| Industry              | Application                            | SQL Technique           |
| --------------------- | -------------------------------------- | ----------------------- |
| E-commerce            | Revenue by product category            | Conditional Aggregation |
| Banking               | Running account balances               | Window Aggregates       |
| Education             | Student performance analysis           | Multiple Aggregates     |
| Human Resources       | Salary distribution                    | Ordered-Set Aggregates  |
| Marketing             | Unique customers per campaign          | Distinct Aggregation    |
| Business Intelligence | Regional sales dashboards              | ROLLUP and CUBE         |
| Healthcare            | Statistical patient analysis           | Advanced Aggregation    |
| Operations            | Performance monitoring and percentiles | Ordered-Set Aggregates  |

## **10. Key Takeaways**

1. **Conditional Aggregation** uses `CASE` inside aggregate functions to calculate values based on conditions.
2. **Multiple Aggregates** calculate different measurements in one SQL query.
3. **Distinct Aggregation** eliminates duplicate values before performing calculations.
4. **Ordered-Set Aggregates** calculate medians, percentiles, and modes.
5. **Hypothetical-Set Aggregates** determine the possible ranking of hypothetical values.
6. **User-Defined Aggregates** allow developers to create customized aggregate functions.
7. **Aggregate FILTER** applies individual conditions to aggregate functions.
8. **Window Aggregates** calculate values while preserving individual records.
9. **Aggregate over Partitions** calculates results independently within specified groups.
10. **Advanced Reporting Queries** combine different SQL techniques to generate detailed analytical reports.

The most important distinction to understand is that advanced aggregation is not limited to calculating totals. It also supports statistical analysis, conditional calculations, ranking, and multi-dimensional reporting.

## **11. References and Further Reading**

The following references include the provided learning roadmap and official database documentation.

1. [SQL Advanced Aggregation – Progressive Learning Roadmap](https://github.com/raienmico93/Progressive-Learning-Roadmap/blob/main/Databases/SQL/Aggregation%20and%20Grouping/AdvancedAggregation.md?utm_source=chatgpt.com) – Main research material.
2. [PostgreSQL – SELECT Documentation](https://www.postgresql.org/docs/current/sql-select.htm?utm_source=chatgpt.com) – Grouping sets, ROLLUP, CUBE, and query syntax.
3. [PostgreSQL – Table Expressions](https://www.postgresql.org/docs/18/queries-table-expressions.html?utm_source=chatgpt.com) – GROUP BY, HAVING, and window processing.
4. [PostgreSQL – Aggregate Functions](https://www.postgresql.org/docs/current/functions-aggregate.html?utm_source=chatgpt.com) – Aggregate and statistical functions.
5. [PostgreSQL – User-Defined Aggregates](https://www.postgresql.org/docs/current/xaggr.html?utm_source=chatgpt.com) – Creating custom aggregate functions.
6. [MySQL – Aggregate Functions](https://dev.mysql.com/doc/refman/8.0/en/aggregate-functions.html?utm_source=chatgpt.com) – MySQL aggregate function reference.
7. [MySQL – Window Functions](https://dev.mysql.com/doc/refman/8.0/en/window-functions.html?utm_source=chatgpt.com) – Window aggregation and analytical functions.
8. [Microsoft SQL Server – Aggregate Functions](https://learn.microsoft.com/en-us/sql/t-sql/functions/aggregate-functions-transact-sql?utm_source=chatgpt.com) – SQL Server aggregate reference.

**Recommended next study topic:** SQL Window Functions. This builds directly on window aggregates and partitioning, particularly `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, `LAG()`, `LEAD()`, and moving averages.
*/