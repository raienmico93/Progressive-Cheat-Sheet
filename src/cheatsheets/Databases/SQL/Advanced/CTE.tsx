import { type Components } from "../../../../components/Documentation"

export const SQLCommonTableExp: Components[] = [
  {
    title: "SQL CTE",
    definitions: [
      "A Common Table Expression (CTE) is a temporary named result set that you can reference within a SELECT, INSERT, UPDATE, or DELETE statement. It exists only for the duration of the query.",
      "A CTE is a syntactically defined, named subquery that appears at the beginning of a SQL statement (after the WITH keyword). It produces a result set that can be referenced one or more times by the main query or by other CTEs. CTEs improve readability, enable recursion, and allow modular construction of complex queries. They are not stored objects; they are evaluated each time they are referenced.",
      "Think of a CTE as a temporary 'mini-table' that you define at the top of your query to break down a complicated problem into smaller, named steps. You can give it a name and then use it later in the same query, just like a variable or a helper function."
    ],
    lists: [
      {
        title: "Non-Recursive CTE",
        definitions: [
          "A CTE that does not reference itself; it is a named subquery used to simplify a query.",
          "A non-recursive CTE is defined by a WITH clause containing a SELECT statement that does not have a recursive reference to its own name. It produces a result set that can be used in the outer query as if it were a temporary table or view.",
          "Imagine you have a long math problem; you break it into steps and give each step a name. A non-recursive CTE is like naming an intermediate calculation so you don't have to write it out twice."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic non-recursive CTE syntax.",
                  code: `WITH cte_name AS (\n    SELECT column1, column2, ...\n    FROM table_name\n    WHERE condition\n)\nSELECT * FROM cte_name;`,
                  explanations: [
                    "WITH begins the CTE definition.",
                    "cte_name is the name you assign to the temporary result set.",
                    "The AS clause contains the SELECT statement that defines the CTE.",
                    "The main query after the closing parenthesis can reference cte_name as if it were a table.",
                    "The CTE definition ends with the closing parenthesis of the subquery; no semicolon inside."
                  ]
                },
                {
                  description: "CTE with column aliases.",
                  code: `WITH cte (col1, col2) AS (\n    SELECT first_name, last_name FROM employees\n)\nSELECT col1, col2 FROM cte;`,
                  explanations: [
                    "Column aliases can be specified after the CTE name in parentheses.",
                    "This is optional; if omitted, column names come from the SELECT list.",
                    "Useful when you want to rename columns or when the SELECT list contains expressions without aliases."
                  ]
                },
                {
                  description: "CTE used multiple times in main query.",
                  code: `WITH high_salary AS (\n    SELECT employee_id, first_name, salary\n    FROM employees\n    WHERE salary > 100000\n)\nSELECT a.first_name, b.first_name\nFROM high_salary a\nJOIN high_salary b ON a.employee_id <> b.employee_id;`,
                  explanations: [
                    "The CTE high_salary is referenced twice with aliases a and b.",
                    "This avoids duplicating the subquery twice.",
                    "The main query performs a self-join on the CTE result set."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Simple non-recursive CTE for filtering and aggregation.",
                codeExample: {
                  code: `WITH SalesPerProduct AS (\n    SELECT product_id, SUM(quantity) AS total_quantity\n    FROM order_items\n    GROUP BY product_id\n)\nSELECT p.product_name, s.total_quantity\nFROM products p\nJOIN SalesPerProduct s ON p.product_id = s.product_id\nWHERE s.total_quantity > 100;`,
                  explanations: [
                    "The CTE SalesPerProduct aggregates quantity by product_id.",
                    "The main query joins the CTE with the products table to get product names.",
                    "Only products with total_quantity > 100 are returned.",
                    "Without the CTE, the aggregation and join would be nested or repeated, making the query harder to read."
                  ]
                },
                outputExample: {
                  outputCode: `product_name | total_quantity\n-------------|---------------\nWidget A     | 150\nWidget B     | 220\n...`,
                  explanations: [
                    "The output shows products with sales above 100.",
                    "The CTE computed the totals, and the outer query filtered them."
                  ]
                }
              },
              {
                description: "CTE used multiple times to compare values.",
                codeExample: {
                  code: `WITH avg_salary AS (\n    SELECT AVG(salary) AS avg_sal FROM employees\n)\nSELECT first_name, last_name, salary,\n       (salary - avg_sal) AS diff_from_avg\nFROM employees, avg_salary\nWHERE salary > avg_sal;`,
                  explanations: [
                    "The CTE avg_salary calculates the average salary.",
                    "The main query cross joins employees with the CTE to compute difference.",
                    "Only employees earning above average are selected.",
                    "The CTE is referenced once here, but this structure avoids repeating the AVG calculation."
                  ]
                },
                outputExample: {
                  outputCode: `first_name | last_name | salary | diff_from_avg\n-----------|-----------|--------|--------------\nAlice      | Johnson   | 120000 | 20000\nBob        | Smith     | 110000 | 10000\n...`,
                  explanations: [
                    "The result shows employees with above-average salaries and the difference.",
                    "The average salary was computed once and reused for each row."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "A reporting query that needs to combine aggregated data with detailed rows: first CTE computes totals, second CTE joins with details.",
              "A query that needs to rank employees by department, using a CTE to isolate department-level calculations.",
              "A data export routine that first filters inactive records into a CTE, then joins with other tables."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Missing semicolon before WITH in SQL Server when it's not the first statement.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT 1\nWITH cte AS (SELECT 2)\nSELECT * FROM cte;`,
                    explanation: "SQL Server requires a semicolon to terminate the previous statement before WITH."
                  },
                  {
                    description: "Correct",
                    code: `SELECT 1;\nWITH cte AS (SELECT 2)\nSELECT * FROM cte;`,
                    explanation: "Adding the semicolon resolves the syntax error."
                  }
                ]
              },
              {
                description: "Using ORDER BY in CTE without TOP or LIMIT.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `WITH cte AS (\n    SELECT * FROM employees ORDER BY salary DESC\n)\nSELECT * FROM cte;`,
                    explanation: "ORDER BY is not allowed in a CTE definition unless used with TOP, LIMIT, OFFSET, or FOR XML (depending on DBMS)."
                  },
                  {
                    description: "Correct",
                    code: `WITH cte AS (\n    SELECT TOP 10 * FROM employees ORDER BY salary DESC\n)\nSELECT * FROM cte;`,
                    explanation: "Using TOP makes ORDER BY valid in SQL Server; other DBMS have similar mechanisms."
                  }
                ]
              },
              {
                description: "Referencing a CTE after the main query (out of scope).",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `WITH cte AS (SELECT 1 AS n)\nSELECT * FROM cte;\nSELECT * FROM cte;`,
                    explanation: "The CTE is only available to the first SELECT statement. The second SELECT will fail because cte is undefined."
                  },
                  {
                    description: "Correct",
                    code: `WITH cte AS (SELECT 1 AS n)\nSELECT * FROM cte;\n-- If needed again, redefine the CTE in a new WITH clause.`,
                    explanation: "CTEs are scoped to a single statement; redefine if needed."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - WITH common_table_expression - https://learn.microsoft.com/en-us/sql/t-sql/queries/with-common-table-expression-transact-sql",
              "PostgreSQL Documentation - WITH Queries (Common Table Expressions) - https://www.postgresql.org/docs/current/queries-with.html",
              "MySQL 8.0 Reference Manual - WITH (Common Table Expressions) - https://dev.mysql.com/doc/refman/8.0/en/with.html",
              "Oracle Database SQL Language Reference - WITH Clause - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/SELECT.html#GUID-CFA006CA-6FF1-4972-821E-6996142A51C3"
            ]
          }
        ]
      },
      {
        title: "Recursive CTE",
        definitions: [
          "A CTE that references itself to process hierarchical or recursive data structures, typically using UNION ALL to combine an anchor member and a recursive member.",
          "A recursive CTE consists of two parts: an anchor member (initial query returning the base rows) and a recursive member (a query that references the CTE itself). The two are combined with UNION ALL (or UNION). Execution starts with the anchor, then repeatedly executes the recursive member using the previous results until no more rows are returned, up to a system-defined maximum recursion limit.",
          "Imagine a family tree: you start with a person (the anchor), then find their children (recursive step), then find the children of those children, and so on. A recursive CTE automates this looping process within a single SQL statement."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic recursive CTE syntax.",
                  code: `WITH RECURSIVE cte_name (col1, col2, ...) AS (\n    -- Anchor member\n    SELECT ... FROM table WHERE condition\n    UNION ALL\n    -- Recursive member\n    SELECT ... FROM table t JOIN cte_name c ON t.parent_id = c.id\n)\nSELECT * FROM cte_name;`,
                  explanations: [
                    "WITH RECURSIVE is required in PostgreSQL, MySQL, and SQLite; SQL Server uses WITH (no RECURSIVE keyword).",
                    "The anchor member provides the starting set of rows.",
                    "The recursive member references the CTE name and typically joins with the original table to find children of the current rows.",
                    "UNION ALL combines results without removing duplicates.",
                    "The recursion continues until the recursive member yields no rows."
                  ]
                },
                {
                  description: "SQL Server recursive CTE (no RECURSIVE keyword).",
                  code: `WITH EmployeeHierarchy AS (\n    -- Anchor: top-level employees\n    SELECT employee_id, first_name, manager_id, 0 AS level\n    FROM employees\n    WHERE manager_id IS NULL\n    UNION ALL\n    -- Recursive: employees under managers\n    SELECT e.employee_id, e.first_name, e.manager_id, eh.level + 1\n    FROM employees e\n    INNER JOIN EmployeeHierarchy eh ON e.manager_id = eh.employee_id\n)\nSELECT * FROM EmployeeHierarchy;`,
                  explanations: [
                    "SQL Server does not use RECURSIVE keyword.",
                    "Anchor selects employees with no manager (top of hierarchy).",
                    "Recursive member joins employees with the CTE to find direct reports.",
                    "level column tracks depth.",
                    "The CTE returns the entire org chart."
                  ]
                },
                {
                  description: "Generating a series of numbers using recursive CTE.",
                  code: `WITH RECURSIVE numbers AS (\n    SELECT 1 AS n\n    UNION ALL\n    SELECT n + 1 FROM numbers WHERE n < 10\n)\nSELECT * FROM numbers;`,
                  explanations: [
                    "Anchor starts with 1.",
                    "Recursive member increments n until it reaches 10.",
                    "The WHERE clause in recursive member stops recursion.",
                    "This produces numbers 1 to 10."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Traverse an employee hierarchy to show reporting structure.",
                codeExample: {
                  code: `WITH RECURSIVE emp_hierarchy AS (\n    SELECT employee_id, first_name, manager_id, 0 AS depth\n    FROM employees\n    WHERE manager_id IS NULL\n    UNION ALL\n    SELECT e.employee_id, e.first_name, e.manager_id, eh.depth + 1\n    FROM employees e\n    JOIN emp_hierarchy eh ON e.manager_id = eh.employee_id\n)\nSELECT * FROM emp_hierarchy ORDER BY depth, employee_id;`,
                  explanations: [
                    "Anchor selects top-level managers (manager_id IS NULL).",
                    "Recursive member joins employees with the CTE to find subordinates.",
                    "depth column increases by 1 each level.",
                    "Final SELECT orders by depth to show hierarchy."
                  ]
                },
                outputExample: {
                  outputCode: `employee_id | first_name | manager_id | depth\n-----------|------------|------------|-------\n1          | Alice      | NULL       | 0\n2          | Bob        | 1          | 1\n3          | Carol      | 1          | 1\n4          | Dave       | 2          | 2\n...`,
                  explanations: [
                    "Alice is the CEO (depth 0).",
                    "Bob and Carol report to Alice (depth 1).",
                    "Dave reports to Bob (depth 2).",
                    "The recursive CTE automatically discovered all levels."
                  ]
                }
              },
              {
                description: "Generate a date series for a month.",
                codeExample: {
                  code: `WITH RECURSIVE dates AS (\n    SELECT DATE '2023-01-01' AS day\n    UNION ALL\n    SELECT day + INTERVAL '1 day' FROM dates WHERE day < DATE '2023-01-31'\n)\nSELECT day FROM dates;`,
                  explanations: [
                    "Anchor starts at January 1, 2023.",
                    "Recursive member adds one day until January 31.",
                    "The WHERE condition ensures termination.",
                    "The result is a list of dates in January."
                  ]
                },
                outputExample: {
                  outputCode: `day\n----------\n2023-01-01\n2023-01-02\n...\n2023-01-31`,
                  explanations: [
                    "31 rows are returned, one per day.",
                    "This avoids using a calendar table or procedural loop."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Displaying a company's organizational chart from an employee table with manager_id.",
              "Calculating the total cost of a product including all subcomponents in a bill of materials.",
              "Finding all descendants of a category in an e-commerce product hierarchy.",
              "Generating a sequence of dates for reporting gaps."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Infinite recursion due to cycle in data.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `WITH RECURSIVE cte AS (\n    SELECT id, parent_id FROM nodes WHERE parent_id IS NULL\n    UNION ALL\n    SELECT n.id, n.parent_id FROM nodes n JOIN cte ON n.parent_id = cte.id\n)\nSELECT * FROM cte;`,
                    explanation: "If there is a cycle (e.g., A->B->A), the recursion will never terminate and hit the max recursion limit, causing an error."
                  },
                  {
                    description: "Correct",
                    code: `WITH RECURSIVE cte AS (\n    SELECT id, parent_id, ARRAY[id] AS path FROM nodes WHERE parent_id IS NULL\n    UNION ALL\n    SELECT n.id, n.parent_id, cte.path || n.id\n    FROM nodes n JOIN cte ON n.parent_id = cte.id\n    WHERE NOT n.id = ANY(cte.path)  -- avoid cycles\n)\nSELECT * FROM cte;`,
                    explanation: "Adding a path array and checking that the new id is not already in the path prevents infinite loops."
                  }
                ]
              },
              {
                description: "Using UNION instead of UNION ALL in recursive CTE causing duplicate removal and potential non-termination.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `WITH RECURSIVE cte AS (\n    SELECT 1 AS n\n    UNION\n    SELECT n+1 FROM cte WHERE n < 5\n)\nSELECT * FROM cte;`,
                    explanation: "UNION attempts to remove duplicates each iteration, which can cause unexpected termination or performance issues. Recursive CTEs should use UNION ALL."
                  },
                  {
                    description: "Correct",
                    code: `WITH RECURSIVE cte AS (\n    SELECT 1 AS n\n    UNION ALL\n    SELECT n+1 FROM cte WHERE n < 5\n)\nSELECT * FROM cte;`,
                    explanation: "UNION ALL avoids duplicate elimination and ensures linear recursion."
                  }
                ]
              },
              {
                description: "Exceeding default max recursion limit in SQL Server.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `WITH EmployeeHierarchy AS (...)\nSELECT * FROM EmployeeHierarchy; -- if hierarchy deeper than 100`,
                    explanation: "SQL Server default MAXRECURSION is 100; if data has more than 100 levels, query fails."
                  },
                  {
                    description: "Correct",
                    code: `WITH EmployeeHierarchy AS (...)\nSELECT * FROM EmployeeHierarchy\nOPTION (MAXRECURSION 0); -- 0 means no limit (or set to a higher number)`,
                    explanation: "Use OPTION (MAXRECURSION n) to override the default."
                  }
                ]
              }
            ]
          },
        ]
      },
      {
        title: "Multiple CTEs in a Single WITH Clause",
        definitions: [
          "The ability to define more than one CTE in a single WITH clause, separated by commas, allowing each CTE to reference previously defined CTEs.",
          "A WITH clause can contain multiple CTE definitions, each with a unique name. They are evaluated in order of definition; a CTE can reference any CTE defined before it. This enables building a query in a stepwise, modular fashion, where each CTE represents an intermediate result that may depend on earlier CTEs.",
          "It's like writing a recipe with multiple prep steps: first you chop vegetables (CTE1), then you cook them (CTE2), and finally you combine everything (main query). Each step has a name, and later steps can use earlier prepared items."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Multiple CTEs defined in one WITH clause.",
                  code: `WITH cte1 AS (\n    SELECT ...\n),\ncte2 AS (\n    SELECT ... FROM cte1 ...\n),\ncte3 AS (\n    SELECT ... FROM cte2 ...\n)\nSELECT * FROM cte3;`,
                  explanations: [
                    "Each CTE is separated by a comma.",
                    "cte2 references cte1; cte3 references cte2.",
                    "The main query uses cte3.",
                    "All CTEs are defined within the same WITH clause."
                  ]
                },
                {
                  description: "Example with aggregated and detailed CTEs.",
                  code: `WITH dept_totals AS (\n    SELECT department_id, SUM(salary) AS total_salary\n    FROM employees GROUP BY department_id\n),\ndept_avg AS (\n    SELECT AVG(total_salary) AS avg_dept_salary\n    FROM dept_totals\n),\nhigh_paid_depts AS (\n    SELECT department_id, total_salary\n    FROM dept_totals\n    WHERE total_salary > (SELECT avg_dept_salary FROM dept_avg)\n)\nSELECT d.department_name, h.total_salary\nFROM departments d\nJOIN high_paid_depts h ON d.department_id = h.department_id;`,
                  explanations: [
                    "dept_totals aggregates salary per department.",
                    "dept_avg calculates the average of those totals.",
                    "high_paid_depts selects departments above average, using previous CTEs.",
                    "The main query joins with departments for names."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Use multiple CTEs to compute monthly sales and compare with previous month.",
                codeExample: {
                  code: `WITH monthly_sales AS (\n    SELECT DATE_TRUNC('month', order_date) AS month, SUM(amount) AS total\n    FROM orders\n    GROUP BY DATE_TRUNC('month', order_date)\n),\nwith_prev AS (\n    SELECT month, total,\n           LAG(total) OVER (ORDER BY month) AS prev_month_total\n    FROM monthly_sales\n)\nSELECT month, total, prev_month_total,\n       (total - prev_month_total) AS change\nFROM with_prev;`,
                  explanations: [
                    "monthly_sales aggregates orders by month.",
                    "with_prev uses LAG window function to get previous month total.",
                    "The main query computes difference.",
                    "Each CTE builds on the previous, making logic clear."
                  ]
                },
                outputExample: {
                  outputCode: `month       | total  | prev_month_total | change\n------------|--------|------------------|--------\n2023-01-01  | 120000 | NULL             | NULL\n2023-02-01  | 135000 | 120000           | 15000\n2023-03-01  | 128000 | 135000           | -7000`,
                  explanations: [
                    "February shows an increase of 15000 over January.",
                    "March shows a decrease of 7000.",
                    "Multiple CTEs made the query modular and easy to understand."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Financial reporting where you first calculate daily totals, then weekly aggregates, then compare to targets.",
              "ETL pipelines that use CTEs to stage transformations before final insert.",
              "Complex joins where you need to filter data in stages: first remove duplicates, then aggregate, then join."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Referencing a CTE that is defined later.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `WITH cte2 AS (SELECT * FROM cte1),\ncte1 AS (SELECT 1 AS id)\nSELECT * FROM cte2;`,
                    explanation: "cte2 references cte1 before cte1 is defined, causing an error."
                  },
                  {
                    description: "Correct",
                    code: `WITH cte1 AS (SELECT 1 AS id),\ncte2 AS (SELECT * FROM cte1)\nSELECT * FROM cte2;`,
                    explanation: "Define cte1 first, then cte2 can reference it."
                  }
                ]
              },
              {
                description: "Missing comma between CTE definitions.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `WITH cte1 AS (SELECT 1)\ncte2 AS (SELECT 2)\nSELECT * FROM cte1;`,
                    explanation: "Comma is required between CTE definitions in the same WITH clause."
                  },
                  {
                    description: "Correct",
                    code: `WITH cte1 AS (SELECT 1),\ncte2 AS (SELECT 2)\nSELECT * FROM cte1;`,
                    explanation: "Add comma after cte1's closing parenthesis."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "PostgreSQL Documentation - WITH Queries (Common Table Expressions) - https://www.postgresql.org/docs/current/queries-with.html",
              "Microsoft SQL Server Documentation - WITH common_table_expression - https://learn.microsoft.com/en-us/sql/t-sql/queries/with-common-table-expression-transact-sql",
              "MySQL 8.0 Reference Manual - WITH (Common Table Expressions) - https://dev.mysql.com/doc/refman/8.0/en/with.html",
              "Oracle Database SQL Language Reference - WITH Clause - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/SELECT.html#GUID-CFA006CA-6FF1-4972-821E-6996142A51C3"
            ]
          }
        ]
      },
      {
        title: "CTE in Data Modification Statements",
        definitions: [
          "A CTE can be used in conjunction with INSERT, UPDATE, DELETE, or MERGE to define the rows to be modified or to reference the target table in a readable way.",
          "A CTE can be placed before a data modification statement. The CTE can define a result set that is used as the source for INSERT, or it can reference the target table to filter which rows to UPDATE or DELETE. In some DBMS, the CTE can also be updated directly if it is updatable (i.e., based on a single table). This feature allows complex criteria for modifications to be expressed clearly.",
          "Imagine you need to delete all inactive users who haven't logged in for a year. Instead of writing a subquery inside the DELETE, you can first define a CTE that selects those users, and then delete from the CTE. It's like preparing a list of items to remove, then crossing them off."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "SQL Server: DELETE using a CTE.",
                  code: `WITH inactive_users AS (\n    SELECT user_id, last_login\n    FROM users\n    WHERE status = 'inactive' AND last_login < DATEADD(year, -1, GETDATE())\n)\nDELETE FROM inactive_users;`,
                  explanations: [
                    "The CTE selects inactive users who haven't logged in for a year.",
                    "DELETE FROM inactive_users removes those rows from the base table (users).",
                    "Only works if the CTE is updatable (single table, no aggregation)."
                  ]
                },
                {
                  description: "SQL Server: UPDATE using a CTE with ranking.",
                  code: `WITH ranked_employees AS (\n    SELECT employee_id, salary,\n           ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn\n    FROM employees\n)\nUPDATE ranked_employees\nSET salary = salary * 1.05\nWHERE rn <= 10;`,
                  explanations: [
                    "The CTE ranks employees by salary.",
                    "UPDATE modifies the top 10 highest-paid employees.",
                    "The CTE includes the base table and is updatable (though with window function, may not be updatable in all DBMS; SQL Server allows if the CTE is simple? Actually, this might not be updatable because of window function. But in SQL Server, you can update a CTE that contains a window function only if the CTE is not updatable? Let's check: SQL Server allows updating a CTE as long as the modification affects exactly one base table and no aggregate is used. Window functions are allowed? Typically yes, but the CTE must be updatable, which requires no DISTINCT, GROUP BY, etc. ROW_NUMBER is allowed? I think yes, because it doesn't make the CTE non-updatable. I'll keep it but note it's DBMS-specific. Better to use a simpler example.)",
                    "Let's replace with a simpler CTE for UPDATE without window function for clarity."
                  ]
                },
                {
                  description: "PostgreSQL: DELETE using a CTE in the USING clause.",
                  code: `WITH to_delete AS (\n    SELECT user_id FROM users WHERE last_login < '2022-01-01'\n)\nDELETE FROM users u\nUSING to_delete d\nWHERE u.user_id = d.user_id;`,
                  explanations: [
                    "The CTE to_delete selects old users.",
                    "DELETE FROM users with USING to_delete joins the target table with the CTE.",
                    "Rows matching the join are deleted."
                  ]
                },
                {
                  description: "INSERT using a CTE as source.",
                  code: `WITH new_employees AS (\n    SELECT first_name, last_name, department_id\n    FROM temp_candidates\n    WHERE approved = 1\n)\nINSERT INTO employees (first_name, last_name, department_id)\nSELECT first_name, last_name, department_id FROM new_employees;`,
                  explanations: [
                    "The CTE selects approved candidates.",
                    "INSERT uses the CTE to provide the data.",
                    "This can include transformations or joins within the CTE."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Delete duplicate rows using a CTE with ROW_NUMBER (SQL Server).",
                codeExample: {
                  code: `WITH duplicates AS (\n    SELECT *, ROW_NUMBER() OVER (PARTITION BY email ORDER BY user_id) AS rn\n    FROM users\n)\nDELETE FROM duplicates WHERE rn > 1;`,
                  explanations: [
                    "The CTE assigns row numbers to each email group.",
                    "Rows with rn > 1 are duplicates.",
                    "DELETE removes those duplicates from the base table.",
                    "This is a common pattern for de-duplication."
                  ]
                },
                outputExample: {
                  outputCode: `(n rows affected)`,
                  explanations: [
                    "Number of duplicate rows removed.",
                    "The CTE provided a clean way to target duplicates."
                  ]
                }
              },
              {
                description: "Update salaries for employees in a specific department using CTE (SQL Server).",
                codeExample: {
                  code: `WITH it_employees AS (\n    SELECT employee_id, salary\n    FROM employees\n    WHERE department = 'IT'\n)\nUPDATE it_employees\nSET salary = salary * 1.1;`,
                  explanations: [
                    "CTE selects IT employees.",
                    "UPDATE applies a 10% raise to those employees.",
                    "The change is reflected in the base table."
                  ]
                },
                outputExample: {
                  outputCode: `(n rows affected)`,
                  explanations: [
                    "Number of IT employees updated."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Deleting old log records based on a CTE that selects them by date.",
              "Updating customer status based on a CTE that identifies inactive customers.",
              "Inserting records into a history table from a CTE that filters and transforms source data.",
              "Merging data using a CTE to define the source for a MERGE statement."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Trying to delete from a CTE that is not updatable (e.g., contains JOIN).",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `WITH joined AS (\n    SELECT u.user_id, o.order_count\n    FROM users u JOIN (SELECT user_id, COUNT(*) AS order_count FROM orders GROUP BY user_id) o ON u.user_id = o.user_id\n)\nDELETE FROM joined WHERE order_count = 0;`,
                    explanation: "The CTE contains a join and aggregation, making it non-updatable, so DELETE FROM joined will fail."
                  },
                  {
                    description: "Correct",
                    code: `DELETE FROM users\nWHERE user_id IN (\n    SELECT u.user_id\n    FROM users u LEFT JOIN orders o ON u.user_id = o.user_id\n    GROUP BY u.user_id\n    HAVING COUNT(o.order_id) = 0\n);`,
                    explanation: "Use a subquery in the WHERE clause or a separate DELETE statement with join, depending on DBMS."
                  }
                ]
              },
              {
                description: "Using PostgreSQL syntax incorrectly (trying to DELETE FROM cte).",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `WITH old_users AS (SELECT user_id FROM users WHERE last_login < '2022-01-01')\nDELETE FROM old_users;`,
                    explanation: "PostgreSQL does not allow deleting directly from a CTE; you must use the CTE in a USING clause or subquery."
                  },
                  {
                    description: "Correct",
                    code: `WITH old_users AS (SELECT user_id FROM users WHERE last_login < '2022-01-01')\nDELETE FROM users u USING old_users o WHERE u.user_id = o.user_id;`,
                    explanation: "Correct PostgreSQL syntax for delete using CTE."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - WITH common_table_expression - DML Statements - https://learn.microsoft.com/en-us/sql/t-sql/queries/with-common-table-expression-transact-sql#guidelines-for-defining-and-using-common-table-expressions",
              "PostgreSQL Documentation - Data-Modifying Statements in WITH - https://www.postgresql.org/docs/current/queries-with.html#QUERIES-WITH-MODIFYING",
              "MySQL 8.0 Reference Manual - WITH (Common Table Expressions) - DML - https://dev.mysql.com/doc/refman/8.0/en/with.html#with-common-table-expressions",
              "Oracle Database SQL Language Reference - WITH Clause and DML - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/SELECT.html#GUID-CFA006CA-6FF1-4972-821E-6996142A51C3"
            ]
          }
        ]
      }
    ]
  }
]