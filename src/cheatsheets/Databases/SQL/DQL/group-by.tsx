import { type Components } from "../../../../components/Documentation"

export const SQLGroupBy: Components[] = [
    {
        title: 'What is SQL GROUP BY?', definitions: [
            '**SQL GROUP BY** is a clause used to organize rows in a database table into groups based on one or more columns that contain the same values.',
            'It is commonly used with aggregate functions such as `COUNT()`, `SUM()`, `AVG()`, `MIN()`, and `MAX()` to calculate summary information for each group.',
            '**Main purpose:** To summarize and analyze data by combining rows with matching values into groups and producing a result for each group.',
            <ul>Other definitions
                <li><code>Grouping records</code>: GROUP BY organizes records that have identical values in specified columns.</li>
                <li><code>Data summarization</code>: GROUP BY allows users to calculate totals, averages, counts, minimums, and maximums for each group.</li>
                <li><code>Database analysis</code>: GROUP BY helps identify patterns and compare information across categories, such as sales per product, employees per department, or customers per country.</li>
            </ul>
        ]
    }, {
        title: 'Basic SQL GROUP BY Syntax', example: {
            syntax: {
                codeSyntax: `SELECT column_name, aggregate_function(column_name)\nFROM table_name\nGROUP BY column_name;`, explanations: [
                    '**`SELECT`** - Specifies the columns or calculated values to display.',
                    '**`column_name`** - Specifies the column used to identify each group.',
                    '**`aggregate_function()`** - Performs a calculation on the rows belonging to each group.',
                    '**`FROM`** - Specifies the database table from which data is retrieved.',
                    '**`table_name`** - Name of the table containing the records.',
                    '**`GROUP BY`** - Groups rows with matching values in the specified column.'
                ]
            }, explanation: '**Important:** When using GROUP BY, selected columns generally must either be included in the GROUP BY clause or be used inside an aggregate function. Some database systems also permit columns that are functionally dependent on grouped columns.'
        }
    }, {
        title: 'Understanding How GROUP BY Works', definition: 'Consider a table containing customer information.',
        examples: [
            {
                codeExamples: [
                    {
                        description: 'Sample table: `customers`', 
                        code: `| customer_id | customer_name | country     | age |\n| ----------- | ------------- | ----------- | --- |
| 1           | John          | Philippines | 20  |
| 2           | Mary          | Japan       | 25  |
| 3           | Peter         | Philippines | 22  |
| 4           | Anna          | Japan       | 30  |
| 5           | Mark          | USA         | 28  |
| 6           | Lisa          | Philippines | 24  |`,
                        explanation: 'Suppose we want to group customers according to their country.'
                    }, {
                        description: 'SQL query',
                        code: `SELECT country\nFROM customers\nGROUP BY country;`,
                        explanations: [
                            '`SELECT country` specifies that the country column should appear in the result.',
                            '`FROM customers` retrieves records from the customers table.',
                            '`GROUP BY country` combines customers who have the same country.',
                            'The result contains one row for each distinct country.'
                        ]
                    }
                ], outputExample: {outputCode: `| country     |\n| ----------- |\n| Japan       |\n| Philippines |\n| USA         |`},
                explanation: 'Instead of displaying all six customer records, SQL returns only three groups.'
            }, {
                codeExamples: [
                    {
                        description: 'customers', code: `| customer_id | name   | age | country |
| ----------- | ------ | --- | ------- |
| 1           | Betty  | 22  | UAE     |
| 2           | David  | 22  | UK      |
| 3           | Maria  | 25  | UK      |
| 4           | Robert | 28  | USA     |
| 5           | John   | 31  | USA     |`
                    }, {
                        description: 'Query', code: `SELECT country, COUNT(*) AS customer_count;\nFROM customers\nGROUP BY country;`
                    }
                ], outputExample: {
                    outputCode: `| country | customer_count |\n| ------- | -------------- |\n| UAE     | 1              |\n| UK      | 2              |\n| USA     | 2              |`
                }
            }
        ]
    }, {
        title: 'Aggregate Functions Used with GROUP BY', definition: 'Aggregate functions perform calculations on the records within each group. They are frequently used together with GROUP BY. The five most commonly used aggregate functions are:', table: {
            th: ['Function', 'Definition', 'Purpose'], td: [
                ['`COUNT()`', 'Counts records.', 'Determines the number of records in each group.'],
                ['`SUM()`', 'Calculates the total.', 'Adds numerical values in each group.'],
                ['`AVG()`', 'Calculates the average.', 'Finds the average numerical value in each group.'],
                ['`MIN()`', 'Finds the minimum.', 'Retrieves the smallest value in each group.'],
                ['`MAX()`', 'Finds the maximum.', 'Retrieves the largest value in each group.'],
            ]
        }, lists: [
            {
                title: 'A. GROUP BY with COUNT()', definition: 'Counts the number of records in each group.', example: {
                    syntax: {codeSyntax: `SELECT column_name, COUNT(*)\nFROM table_name\nGROUP BY column_name;`},
                    codeExample: {code: `SELECT country, COUNT(*) AS total_customers\nFROM customers\nGROUP BY country;`, explanations: [
                        '`COUNT(*)` counts all rows in each group.',
                        '`AS total_customers` assigns an alias to the calculated column.',
                        '`GROUP BY country` organizes customers according to their country.'
                    ]}, outputExample: {outputCode: `| country     | total_customers |\n| ----------- | --------------- |
| Japan       | 2               |\n| Philippines | 3               |\n| USA         | 1               |`},
                    explanation: 'The result shows that the Philippines has three customers, Japan has two, and the USA has one.'
                }
            }, {
                title: 'B. GROUP BY with SUM()', definition: 'Calculates the total sum of numerical values within each group.', examples: [{
                    description: 'For this example, consider a `sales` table.',
                    codeExample: {code: `| sale_id | product    | category    | amount |
| ------- | ---------- | ----------- | ------ |
| 1       | Laptop     | Electronics | 30000  |
| 2       | Mouse      | Accessories | 500    |
| 3       | Keyboard   | Accessories | 1000   |
| 4       | Monitor    | Electronics | 10000  |
| 5       | Headphones | Accessories | 1500   |
| 6       | Tablet     | Electronics | 15000  |`}
                }, {
                    syntax: {codeSyntax: `SELECT column_name, SUM(column_name)\nFROM table_name\nGROUP BY column_name;`},
                    codeExample: {code: `SELECT category, SUM(amount) AS total_sales\nFROM sales\nGROUP BY category;`, explanations: [
                        '`SUM(amount)` adds the sales amounts belonging to each category.',
                        'Accessories: 500 + 1000 + 1500 = 3000.',
                        'Electronics: 30000 + 10000 + 15000 = 55000.'
                    ]}, outputExample: {outputCode: `| category    | total_sales |
| ----------- | ----------- |
| Accessories | 3000        |
| Electronics | 55000       |`},
                    explanation: 'The output displays the total sales for each product category.'
                }]
            }, {
                title: 'C. GROUP BY with AVG()', definition: 'Calculates the average numerical value for each group.', example: {
                    syntax: {codeSyntax: `SELECT column_name, AVG(column_name)\nFROM table_name\nGROUP BY column_name;`},
                    codeExample: {code: `SELECT country, AVG(age) AS average_age\nFROM customers\nGROUP BY country;`, 
                        explanation: 'The `AVG(age)` function calculates the average age of customers in each country.'}, 
                    outputExample: {outputCode: `| country     | average_age |
| ----------- | ----------- |
| Japan       | 27.50       |
| Philippines | 22.00       |
| USA         | 28.00       |`, explanations: [
                        'Japan: (25 + 30) / 2 = 27.50',
                        'Philippines: (20 + 22 + 24) / 3 = 22.00',
                        'USA: 28 / 1 = 28.00'
                    ]}, explanation: 'The output displays the average age for every country.'
                }
            }, {
                title: 'D. GROUP BY with MIN()', definition: 'Retrieves the smallest numerical value within each group.', example: {
                    syntax: {codeSyntax: `SELECT column_name, MIN(column_name)\nFROM table_name\nGROUP BY column_name;`},
                    codeExample: {code: `SELECT category, MIN(amount) AS lowest_sale\nFROM sales\nGROUP BY category;`, 
                        explanation: '`MIN(amount)` identifies the smallest sale amount in each category.'}, 
                    outputExample: {outputCode: `| category    | lowest_sale |\n| ----------- | ----------- |\n| Accessories | 500         |\n| Electronics | 10000       |`, 
                        explanations: ['Accessories has a lowest sale of 500.', 'Electronics has a lowest sale of 10000.']},
                    explanation: 'The output displays the lowest sale amount per category.'
                }
            }, {
                title: 'E. GROUP BY with MAX()', definition: 'Retrieves the largest numerical value within each group.', example: {
                    syntax: {codeSyntax: `SELECT column_name, MAX(column_name)\nFROM table_name\nGROUP BY column_name;`},
                    codeExample: {code: `SELECT category, MAX(amount) AS highest_sale\nFROM sales\nGROUP BY category;`, 
                        explanation: '`MAX(amount)` identifies the largest sale amount in each category.'}, 
                    outputExample: {outputCode: `| category    | highest_sale |\n| ----------- | ------------ |\n| Accessories | 1500         |\n| Electronics | 30000        |`, 
                        explanations: ['Accessories has a highest sale of 1500.', 'Electronics has a highest sale of 30000.']}, 
                    explanation: 'The output displays the highest sale amount per category.'
                }
            }
        ]
    }, {
        title: 'GROUP BY Using Multiple Columns', definitions: [
            'GROUP BY can group records according to two or more columns simultaneously.',
            'This means SQL creates a separate group for each unique combination of values in the specified columns.'
        ], example: {
            syntax: {codeSyntax: `SELECT column1, column2, aggregate_function(column3)\nFROM table_name\nGROUP BY column1, column2;`},
            codeExample: {
                description: 'Suppose the `sales` table contains product sales categorized by product and category.',
                code: `SELECT category, product,\n       SUM(amount) AS total_sales\nFROM sales\nGROUP BY category, product;`, 
                explanations: [
                    '`GROUP BY category, product` groups the records using both columns.',
                    '`SUM(amount)` calculates the total sales for each unique category-product combination.',
                    'Each combination produces one result row.'
                ]
            }, outputExample: {outputCode: `| category    | product    | total_sales |
| ----------- | ---------- | ----------- |
| Accessories | Mouse      | 500         |
| Accessories | Keyboard   | 1000        |
| Accessories | Headphones | 1500        |
| Electronics | Laptop     | 30000       |
| Electronics | Monitor    | 10000       |
| Electronics | Tablet     | 15000       |`},
            explanations: [
                'For example, Electronics and Laptop form one group, while Accessories and Mouse form another group.',
                '**Important:** When grouping by multiple columns, a new group is created whenever the combination of grouped values is different.'
            ]
        }
    }, {
        title: 'GROUP BY with WHERE Clause', definition: 'The WHERE clause filters individual records before GROUP BY organizes the remaining records into groups.',
        example: {
            syntax: {codeSyntax: `SELECT column_name, aggregate_function(column_name)\nFROM table_name\nWHERE condition\nGROUP BY column_name;`},
            codeExample: {
                description: 'Suppose we want to calculate total sales per category, but only include sales greater than 1000.',
                code: `SELECT category, SUM(amount) AS total_sales\nFROM sales\nWHERE amount > 1000\nGROUP BY category;`
            }, 
            outputExamples: [{
                outputCode: `| category    | total_sales |\n| ----------- | ----------- |\n| Electronics | 55000       |\n| Accessories | 1500        |`,
                explanation: 'First, WHERE filters the individual sales records.'
            }, {
                description: 'Records remaining', 
                outputCode: `| product    | category    | amount |\n| ---------- | ----------- | ------ |\n| Laptop     | Electronics | 30000  |
| Monitor    | Electronics | 10000  |\n| Headphones | Accessories | 1500   |\n| Tablet     | Electronics | 15000  |`,
                explanation: 'Next, GROUP BY groups the remaining records according to category.'
            }], explanations: [<ul>Finally, SUM calculates the total sales for each category.
                <li>Electronics = 30000 + 10000 + 15000 = 55000.</li>
                <li>Accessories = 1500.</li>
            </ul>, 'The output contains only the categories with qualifying sales records.']
        }
    }, {
        title: 'GROUP BY with HAVING Clause', definition: 'The HAVING clause filters groups created by GROUP BY based on a specified condition. It is commonly used with aggregate functions.', 
        examples: [{
            syntax: {codeSyntax: `SELECT column_name, aggregate_function(column_name)\nFROM table_name\nGROUP BY column_name\nHAVING condition;`},
            codeExample: {description: 'Suppose we want to display only product categories with total sales greater than 5000', 
                code: `SELECT category, SUM(amount) AS total_sales\nFROM sales\nGROUP BY category\nHAVING SUM(amount) > 5000;`, explanations: [
                '`GROUP BY category` groups sales according to category.',
                '`SUM(amount)` calculates the total sales for each category.',
                '`HAVING SUM(amount) > 5000` filters out groups whose total sales are not greater than 5000.'
            ]}, outputExample: {outputCode: `| category    | total_sales |\n| ----------- | ----------- |\n| Electronics | 55000       |`},
            explanations: [
                'Accessories has total sales of 3000, so it is excluded.',
                'Electronics has total sales of 55000, so it remains in the output.'
            ]
        }, {
            codeExamples: [
                {description: 'customers', code: `| customer_id | name   | age | country |\n| ----------- | ------ | --- | ------- |\n| 1           | Betty  | 22  | UAE     |
| 2           | David  | 22  | UK      |\n| 3           | Maria  | 25  | UK      |\n| 4           | Robert | 28  | USA     |
| 5           | John   | 31  | USA     |`},
                {description: 'Query', code: `SELECT country, COUNT(*) AS customer_count\nFROM customers\nGROUP BY country;`}
            ], outputExample: {outputCode: `| country | customer_count |
| ------- | -------------- |
| UAE     | 1              |
| UK      | 2              |
| USA     | 2              |`}
        }], table: {
            caption: 'Difference between WHERE and HAVING', th: ['WHERE', 'HAVING'], td: [
                ['Filters individual records.', 'Filters groups.'],
                ['Applied before grouping.', 'Applied after grouping.'],
                ['Commonly filters ordinary column values.', 'Commonly filters aggregate results.'],
                ['Does not normally use aggregate functions in its condition.', 'Can use aggregate functions in its condition.'],
            ]
        }
    }, {
        title: 'GROUP BY with ORDER BY', definition: 'ORDER BY sorts the results produced by GROUP BY in ascending or descending order.', example: {
            syntax: {codeSyntax: `SELECT column_name, aggregate_function(column_name)\nFROM table_name\nGROUP BY column_name\nORDER BY column_name ASC;`},
            codeExample: {description: 'Suppose we want to display the total sales of each category, arranged from highest to lowest.', 
                code: `SELECT category, SUM(amount) AS total_sales\nFROM sales\nGROUP BY category\nORDER BY total_sales DESC;`, 
                explanations: [
                '`GROUP BY category` groups the sales records.',
                '`SUM(amount)` calculates the total sales.',
                '`ORDER BY total_sales` sorts the calculated results.',
                '`DESC` means descending order, from highest to lowest.'
            ]}, outputExample: {outputCode: `| category    | total_sales |\n| ----------- | ----------- |\n| Electronics | 55000       |\n| Accessories | 3000        |`},
            explanation: 'If `ASC` is used instead, the results are sorted from lowest to highest.'
        }
    }, {
        title: 'GROUP BY with DISTINCT', definition: 'Both GROUP BY and DISTINCT can be used to obtain unique values from a column, but they serve different purposes.', example: {
            syntaxes: [
                {description: 'Syntax using GROUP BY', codeSyntax: `SELECT country\nFROM customers\nGROUP BY country;`,
                    explanation: '`GROUP BY` organizes records into groups and can calculate aggregate values.'
                },
                {description: 'Syntax using DISTINCT', codeSyntax: `SELECT DISTINCT country\nFROM customers;`,
                    explanation: '`DISTINCT` removes duplicate rows from the query result.'
                }
            ],
            outputExample: {outputCode: `| country     |\n| ----------- |\n| Japan       |\n| Philippines |\n| USA         |`},
            explanation: 'When retrieving only unique values from one column, both can produce the same result.'
        }
    }, {
        title: 'Complete SQL GROUP BY Example', definition: '**Scenario:** A company wants to analyze its sales records by category and identify which categories have total sales greater than 5000.', lists: [
            {
                header: 'Step 1: Create a table', example: {codeExample: {code: `CREATE TABLE sales (\n    sale_id INT,\n    product VARCHAR(50),\n    category VARCHAR(50),\n    amount DECIMAL(10,2)\n);`}}
            }, {
                header: 'Step 2: Insert sample records', example: {codeExample: {code: `INSERT INTO sales VALUES
(1, 'Laptop', 'Electronics', 30000),
(2, 'Mouse', 'Accessories', 500),
(3, 'Keyboard', 'Accessories', 1000),
(4, 'Monitor', 'Electronics', 10000),
(5, 'Headphones', 'Accessories', 1500),
(6, 'Tablet', 'Electronics', 15000);`}}
            }, {
                header: 'Step 3: Execute the GROUP BY query', example: {codeExample: {code: `SELECT
    category,
    COUNT(*) AS total_products,
    SUM(amount) AS total_sales,
    AVG(amount) AS average_sales,
    MIN(amount) AS lowest_sale,
    MAX(amount) AS highest_sale
FROM sales
GROUP BY category
HAVING SUM(amount) > 5000
ORDER BY total_sales DESC;`}}
            }, {
                header: 'Step 4: Expected output', example: {codeExample: {code: `Query executed successfully

| category    | total_products | total_sales | average_sales | lowest_sale | highest_sale |
| ----------- | -------------- | ----------- | ------------- | ----------- | ------------ |
| Electronics | 3              | 55000       | 18333.33      | 10000       | 30000        |`}, 
                explanations: [<ol>The query uses several SQL concepts together:
                    <li>`SELECT` specifies the information to display.</li>
                    <li>`COUNT(*)` counts the number of sales records per category.</li>
                    <li>`SUM(amount)` calculates total sales.</li>
                    <li>`AVG(amount)` calculates average sales.</li>
                    <li>`MIN(amount)` identifies the lowest sale.</li>
                    <li>`MAX(amount)` identifies the highest sale.</li>
                    <li>`FROM sales` identifies the source table.</li>
                    <li>`GROUP BY category` organizes records according to product category.</li>
                    <li>`HAVING SUM(amount) {'>'} 5000` displays only groups with total sales greater than 5000.</li>
                    <li>`ORDER BY total_sales DESC` arranges the results from highest to lowest total sales.</li>
                </ol>, 'Only Electronics appears because its total sales are 55000, while Accessories has only 3000.']
            }}
        ]
    }, {
        title: 'SQL GROUP BY Cheat Sheet Summary', definition: 'This is the quick-reference table for the most important GROUP BY syntaxes.', table: {
            th: ['Operation', 'SQL syntax', 'Purpose'], td: [
                ['Basic grouping', '`GROUP BY category`', 'Groups matching values.'],
                ['Count', '`COUNT(*)`', 'Counts records per group.'],
                ['Total', '`SUM(amount)`', 'Calculates total values.'],
                ['Average', '`AVG(amount)`', 'Calculates average values.'],
                ['Minimum', '`MIN(amount)`', 'Finds the smallest value.'],
                ['Maximum', '`MAX(amount)`', 'Finds the largest value.'],
                ['Multiple grouping', '`GROUP BY col1, col2`', 'Groups using multiple columns.'],
                ['Filtering records', '`WHERE condition`', 'Filters records before grouping.'],
                ['Filtering groups', '`HAVING condition`', 'Filters groups after grouping.'],
                ['Sorting results', '`ORDER BY col DESC`', 'Sorts results in descending order.'],
                ['Unique values', '`SELECT DISTINCT col`', 'Removes duplicate results.'],
            ]
        }
    }, {
        title: 'Important Rules to Remember', definitionsOrderly: [
            'GROUP BY is commonly used with aggregate functions.',
            'GROUP BY can contain one or multiple columns.',
            'Every non-aggregated column in the SELECT list must generally be included in GROUP BY, subject to database-specific functional dependency rules.',
            'WHERE filters records before grouping.',
            'HAVING filters groups after grouping.',
            'ORDER BY sorts the final results.',
            'COUNT(\*) counts rows, while COUNT(column) counts non-NULL values in that column.',
            'NULL values in a grouping column are placed into the same group.',
            'GROUP BY does not automatically guarantee the order of the returned records. Use ORDER BY when sorting is required.',
            'GROUP BY without aggregate functions can be used to retrieve unique combinations of values.'
        ]
    }, {
        title: 'References', references: [
            '[PostgreSQL – SELECT and GROUP BY Clause](https://www.postgresql.org/docs/current/sql-select.htm?utm_source=chatgpt.com)',
            '[PostgreSQL – The GROUP BY and HAVING Clauses](https://www.postgresql.org/docs/current/queries-table-expressions.html?utm_source=chatgpt.com)',
            '[Microsoft SQL Server – GROUP BY (Transact-SQL)](https://learn.microsoft.com/en-us/sql/t-sql/queries/select-group-by-transact-sql?view=sql-server-ver17\&utm_source=chatgpt.com)',
            '[PostgreSQL – SELECT Syntax and Clauses](https://www.postgresql.org/docs/current/sql-select.html?utm_source=chatgpt.com)'
        ]
    }
]
// Note: The examples use standard SQL syntax compatible with common relational database systems such as MySQL, PostgreSQL, and SQL Server, although some advanced syntax and data types may vary.

export const SQLHaving: Components[] = [
    {
        title: 'What is SQL HAVING?', definitions: [
            'The **HAVING clause** in SQL is used to filter records based on conditions applied to groups of data. It is commonly used together with the `GROUP BY` clause and aggregate functions such as `COUNT()`, `SUM()`, `AVG()`, `MIN()`, and `MAX()`.',
            'Unlike the `WHERE` clause, which filters individual rows before grouping, the `HAVING` clause filters groups after the grouping operation.',
            '**Main purpose:** To display only groups that satisfy a specified condition.',
            'According to the official PostgreSQL documentation, `HAVING` eliminates groups that do not satisfy the specified condition.'
        ]
    }, {
        title: 'Basic SQL HAVING Syntax', example: {
            syntax: {
                codeSyntax: `SELECT column_name, aggregate_function(column_name)\nFROM table_name\nGROUP BY column_name\nHAVING condition;`, explanations: [
                    '**`SELECT`** - Specifies the columns or expressions to display.',
                    '**`column_name`** - Specifies the column to retrieve or group.',
                    '**`aggregate_function()`** - Performs a calculation on a group of records.',
                    '**`FROM`** - Specifies the table containing the data.',
                    '**`table_name`** - Name of the database table.',
                    '**`GROUP BY`** - Groups records that have the same values.',
                    '**`HAVING`** - Filters the groups based on a condition.',
                    '**`condition`** - Specifies which groups should be included in the result.',
                    '**`;`** - Marks the end of the SQL statement.'
                ]
            }
        }
    }, {
        title: 'Aggregate Functions Used with HAVING', definition: 'The HAVING clause commonly works with aggregate functions to calculate values for each group.', table: {
            th: ['Aggregate function', 'Definition', 'Example'], td: [
                ['`COUNT()`', 'Counts the number of records.', '`COUNT(*)`'],
                ['`SUM()`', 'Calculates the total value.', '`SUM(salary)`'],
                ['`AVG()`', 'Calculates the average value.', '`AVG(grade)`'],
                ['`MIN()`', 'Retrieves the smallest value.', '`MIN(price)`'],
                ['`MAX()`', 'Retrieves the largest value.', '`MAX(price)`']
            ], explanation: 'These functions help SQL evaluate conditions involving grouped data.'
        }
    }, {
        title: 'SQL HAVING Examples', 
        definition: 'For the following examples, consider this sample database table.',
        examples: [
            {
                description: 'Table name: `students`',
                codeExample: {code: `| student_id | name  | course | grade |\n| ---------- | ----- | ------ | ----- |\n| 1          | John  | BSIT   | 90    |\n| 2          | Mary  | BSIT   | 85    |\n| 3          | James | BSCS   | 88    |
| 4          | Anna  | BSCS   | 92    |\n| 5          | Peter | BSIT   | 95    |\n| 6          | Sarah | BSBA   | 80    |\n| 7          | David | BSBA   | 85    |\n| 8          | Lisa  | BSCS   | 90    |`}
            }, {
                description: 'HAVING with COUNT()', 
                codeExample: {
                    description: 'Display courses that have more than two students.', 
                    code: `SELECT course, COUNT(*) AS total_students\nFROM students\nGROUP BY course\nHAVING COUNT(*) > 2;`, explanations: [
                    '`SELECT course` retrieves the course names.',
                    '`COUNT(*)` counts the students in each course.',
                    '`GROUP BY course` groups students according to their courses.',
                    '`HAVING COUNT(*) > 2` displays only courses with more than two students.'
                ]}, outputExample: {outputCode: `| course | total_students |\n| ------ | -------------- |\n| BSIT   | 3              |\n| BSCS   | 3              |`},
                explanation: 'BSIT and BSCS each have three students, so they appear in the result. BSBA has only two students, so it is excluded.'
            }, {
                description: 'HAVING with AVG()', 
                codeExample: {
                    description: 'Display courses with an average grade greater than 88.', 
                    code: `SELECT course, AVG(grade) AS average_grade\nFROM students\nGROUP BY course\nHAVING AVG(grade) > 88;`, 
                    explanations: [
                    '`AVG(grade)` calculates the average grade for each course.',
                    '`GROUP BY course` groups students by course.',
                    '`HAVING AVG(grade) > 88` filters the groups based on their average grades.'
                ]}, outputExample: {outputCode: `| course | average_grade |\n| ------ | ------------- |\n| BSIT   | 90.00         |\n| BSCS   | 90.00         |`},
                explanations: [
                    'BSIT has an average of 90, BSCS has an average of 90, and BSBA has an average of 82.5.',
                    'Only BSIT and BSCS satisfy the condition.'
                ]
            }, {
                description: 'HAVING with SUM()', 
                codeExample: {
                    description: 'Display courses whose total grades are greater than 260.', 
                    code: `SELECT course, SUM(grade) AS total_grade\nFROM students\nGROUP BY course\nHAVING SUM(grade) > 260;`, explanations: [
                    '`SUM(grade)` calculates the total grades of students in each course.',
                    '`GROUP BY course` groups the students.',
                    '`HAVING SUM(grade) > 260` displays courses with total grades exceeding 260.'
                ]}, outputExample: {outputCode: `| course | total_grade |\n| ------ | ----------- |\n| BSIT   | 270         |\n| BSCS   | 270         |`},
                explanation: 'BSIT and BSCS each have a total grade of 270. BSBA has a total of 165, so it is excluded.'
            }, {
                description: 'HAVING with MIN()', 
                codeExample: {
                    description: 'Display courses whose lowest grade is greater than 80.', 
                    code: `SELECT course, MIN(grade) AS lowest_grade\nFROM students\nGROUP BY course\nHAVING MIN(grade) > 80;`, explanations: [
                    '`MIN(grade)` retrieves the lowest grade in each course.',
                    '`GROUP BY course` groups students by their courses.',
                    '`HAVING MIN(grade) > 80` displays groups whose lowest grade exceeds 80.'
                ]}, outputExample: {outputCode: `| course | lowest_grade |\n| ------ | ------------ |\n| BSIT   | 85           |\n| BSCS   | 88           |`},
                explanation: 'BSBA is excluded because its lowest grade is exactly 80, which does not satisfy the greater-than condition.'
            }, {
                description: 'HAVING with MAX()', 
                codeExample: {
                    description: 'Display courses whose highest grade is at least 92.', 
                    code: `SELECT course, MAX(grade) AS highest_grade\nFROM students\nGROUP BY course\nHAVING MAX(grade) >= 92;`, explanations: [
                    '`MAX(grade)` retrieves the highest grade for each course.',
                    '`GROUP BY course` groups students according to their courses.',
                    '`HAVING MAX(grade) >= 92` displays groups with a highest grade of 92 or higher.'
                ]}, outputExample: {outputCode: `| course | highest_grade |\n| ------ | ------------- |\n| BSIT   | 95            |\n| BSCS   | 92            |`},
                explanation: 'BSIT and BSCS satisfy the condition, while BSBA does not.'
            }
        ]
    }, {
        title: 'HAVING with Multiple Conditions', definition: 'The HAVING clause can use logical operators such as `AND` and `OR` to apply multiple conditions to grouped data.', lists: [
            {
                title: 'A. HAVING with AND', definition: '`AND` requires all specified conditions to be true for a group to appear in the result.', example: {
                    description: 'Display courses with more than two students and an average grade greater than 88.',
                    codeExample: {code: `SELECT course,\n       COUNT(*) AS total_students,\n       AVG(grade) AS average_grade\nFROM students\nGROUP BY course\nHAVING COUNT(*) > 2\nAND AVG(grade) > 88;`, 
                        explanations: [
                        '`COUNT(*) > 2` checks whether the course has more than two students.',
                        '`AVG(grade) > 88` checks whether its average grade exceeds 88.',
                        '`AND` requires both conditions to be satisfied.'
                    ]}, outputExample: {outputCode: `| course | total_students | average_grade |
| ------ | -------------- | ------------- |
| BSIT   | 3              | 90.00         |
| BSCS   | 3              | 90.00         |`},
                    explanation: 'Only BSIT and BSCS meet both conditions.'
                }
            }, {
                title: 'B. HAVING with OR', definition: '`OR` requires at least one of the specified conditions to be true.', example: {
                    description: 'Display courses with an average grade greater than 88 or a total grade greater than 200.',
                    codeExample: {code: `SELECT course,
       AVG(grade) AS average_grade,
       SUM(grade) AS total_grade
FROM students
GROUP BY course
HAVING AVG(grade) > 88
OR SUM(grade) > 200;`, explanations: [
                        'The first condition checks the average grade.',
                        'The second condition checks the total grade.',
                        '`OR` means a group is included if either condition is satisfied.'
                    ]}, outputExample: {outputCode: `| course | average_grade | total_grade |\n| ------ | ------------- | ----------- |\n| BSIT   | 90.00         | 270         |\n| BSCS   | 90.00         | 270         |`},
                    explanation: 'BSIT and BSCS satisfy both conditions, while BSBA satisfies neither.'
                }
            }, 
        ]
    }, {
        title: 'HAVING with WHERE and GROUP BY', definitions: [
            'The `WHERE`, `GROUP BY`, and `HAVING` clauses can be combined in one SQL statement.',
            'This combination allows SQL to filter individual records first, group the remaining records, and then filter the resulting groups.'
        ], example: {
            syntax: {codeSyntax: `SELECT column_name, aggregate_function(column_name)\nFROM table_name\nWHERE condition\nGROUP BY column_name\nHAVING group_condition;`},
            codeExample: {
                description: 'Display courses with an average grade greater than 85, considering only students whose grades are at least 85.', 
                code: `SELECT course, AVG(grade) AS average_grade\nFROM students\nWHERE grade >= 85\nGROUP BY course\nHAVING AVG(grade) > 85;`, explanations: [
                '`WHERE grade >= 85` removes individual student records with grades below 85.',
                '`GROUP BY course` groups the remaining students by course.',
                '`AVG(grade)` calculates the average grade for each group.',
                '`HAVING AVG(grade) > 85` displays only courses with an average greater than 85.'
            ]}, outputExample: {outputCode: `| course | average_grade |\n| ------ | ------------- |\n| BSIT   | 90.00         |\n| BSCS   | 90.00         |`},
            explanation: 'BSBA has only one remaining student with a grade of 85, giving it an average of 85. It is excluded because the condition requires an average greater than 85.'
        }
    }, {
        title: 'HAVING with ORDER BY', definition: 'The `ORDER BY` clause sorts the groups returned by the HAVING condition.', example: {
            syntax: {codeSyntax: `SELECT column_name, aggregate_function(column_name)\nFROM table_name\nGROUP BY column_name\nHAVING condition\nORDER BY column_name ASC;`},
            description: 'Display courses with an average grade greater than 80 and arrange them from highest to lowest average grade.', 
            codeExample: {code: `SELECT course, AVG(grade) AS average_grade\nFROM students\nGROUP BY course\nHAVING AVG(grade) > 80\nORDER BY average_grade DESC;`, 
                explanations: [
                '`GROUP BY course` groups the students.',
                '`AVG(grade)` calculates the average grade.',
                '`HAVING AVG(grade) > 80` filters the courses.',
                '`ORDER BY average_grade DESC` sorts the results from highest to lowest.'
            ]}, outputExample: {outputCode: `| course | average_grade |\n| ------ | ------------- |\n| BSIT   | 90.00         |\n| BSCS   | 90.00         |\n| BSBA   | 82.50         |`},
            explanation: '`ASC` means ascending order, while `DESC` means descending order.'
        }
    }, {
        title: 'HAVING Without GROUP BY', definition: 'SQL can use HAVING without explicitly specifying `GROUP BY`. In this case, the aggregate query treats all selected records as one group.', example: {
            syntax: {codeSyntax: `SELECT aggregate_function(column_name)\nFROM table_name\nHAVING condition;`},
            description: 'Display the overall average grade if it is greater than 85.',
            codeExample: {code: `SELECT AVG(grade) AS overall_average\nFROM students\nHAVING AVG(grade) > 85;`, explanations: [
                '`AVG(grade)` calculates the average grade of all eight students.',
                'Since there is no `GROUP BY`, all records are treated as one group.',
                '`HAVING AVG(grade) > 85` checks whether the overall average exceeds 85.'
            ]},
            outputExample: {outputCode: `| overall_average |\n| --------------- |\n| 88.125          |`},
            explanation: 'Since the average is 88.125, SQL displays the result.'
        }
    }, {
        title: 'Difference Between WHERE and HAVING', definition: 'Although both clauses filter data, they perform different functions.', table: {
            th: ['WHERE', 'HAVING'], td: [
                ['Filters individual records.', 'Filters groups of records.'],
                ['Applied before grouping.', 'Applied after grouping.'],
                ['Commonly used with ordinary column conditions.', 'Commonly used with aggregate conditions.'],
                ['Does not directly filter aggregate results.', 'Can filter aggregate results.'],
                ['Can be used without GROUP BY.', 'Can be used without GROUP BY in an aggregate query.']
            ]
        }, lists: [{example: {
            codeExamples: [
                {description: 'WHERE', code: `SELECT *\nFROM students\nWHERE grade > 85;`, 
                    explanation: 'This retrieves individual student records with grades greater than 85.'},
                {description: 'HAVING', code: `SELECT course, AVG(grade) AS average_grade\nFROM students\nGROUP BY course\nHAVING AVG(grade) > 85;`, 
                    explanation: 'This retrieves courses whose average grade is greater than 85.'}
            ], explanation: '**Main difference:** WHERE filters rows, while HAVING filters groups.'
        }}]
    }, {
        title: 'SQL Query Execution Order', definitions: [
            'Understanding the logical processing order helps explain how HAVING works.',
            <ol>
                <li><code>FROM</code> - Identifies the source table.</li>
                <li><code>WHERE</code> - Filters individual records.</li>
                <li><code>GROUP BY</code> - Groups records with matching values.</li>
                <li><code>HAVING</code> - Filters the resulting groups.</li>
                <li><code>SELECT</code> - Determines the columns and expressions returned.</li>
                <li><code>ORDER BY</code> - Sorts the resulting records.</li>
            </ol>,
            'This is a simplified logical processing order, not necessarily the physical execution order chosen by the database engine.'
        ]
    }, {
        title: 'SQL HAVING Syntax Cheat Sheet', table: {
            th: ['Purpose', 'SQL syntax'], td: [
                ['Filter groups by count', '`HAVING COUNT(*) > 2`'],
                ['Filter groups by total', '`HAVING SUM(salary) > 50000`'],
                ['Filter groups by average', '`HAVING AVG(grade) > 85`'],
                ['Filter groups by minimum', '`HAVING MIN(price) > 10`'],
                ['Filter groups by maximum', '`HAVING MAX(grade) >= 90`'],
                ['Use multiple conditions', '`HAVING COUNT(*) > 2 AND AVG(grade) > 85`'],
                ['Use alternative conditions', '`HAVING SUM(salary) > 50000 OR COUNT(*) > 5`'],
                ['Filter grouped results', '`GROUP BY course HAVING COUNT(*) > 2`'],
                ['Sort filtered groups', '`HAVING AVG(grade) > 85 ORDER BY average_grade DESC`']
            ]
        }
    }, {
        title: 'Important Takeaways', definitionsOrderly: [
            'HAVING is an SQL clause used to filter groups of records.',
            'It is commonly used with `GROUP BY`.',
            'It works with aggregate functions such as `COUNT()`, `SUM()`, `AVG()`, `MIN()`, and `MAX()`.',
            'It can use comparison operators such as `=`, `>`, `<`, `>=`, and `<=`.',
            'It supports logical operators such as `AND` and `OR`.',
            'It can be combined with `WHERE`, `GROUP BY`, and `ORDER BY`.',
            'Unlike WHERE, HAVING filters grouped results rather than individual records.',
            'HAVING can also be used without an explicit GROUP BY when the query performs aggregate processing.'
        ]
    }, {
        title: 'References', references: [
            '[PostgreSQL – SELECT and HAVING Clause](https://www.postgresql.org/docs/current/sql-select.htm?utm_source=chatgpt.com)',
            '[Microsoft SQL Server – SELECT HAVING Clause](https://learn.microsoft.com/en-us/sql/t-sql/queries/select-having-transact-sql?utm_source=chatgpt.com)',
            '[PostgreSQL – Table Expressions and HAVING](https://www.postgresql.org/docs/9/queries-table-expressions.html?utm_source=chatgpt.com)',
            '[Microsoft SQL Server – SELECT Examples](https://learn.microsoft.com/en-us/sql/t-sql/queries/select-examples-transact-sql?view=sql-server-ver15\&utm_source=chatgpt.com)'
        ]
    }
]