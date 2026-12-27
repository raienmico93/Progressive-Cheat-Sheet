import { type Components } from "../../../../components/Documentation"

export const SQLViews: Components[] = [
  {
    title: "SQL Views",
    definitions: [
      "A view is a virtual table based on the result set of a SELECT query. It does not store data physically (except materialized views) but provides a saved query that can be used like a table.",
      "A view is a named, stored SQL query that defines a logical relation derived from one or more base tables or other views. The view definition is stored in the database catalog; when the view is queried, the underlying query is executed, producing a dynamic result set. Views can restrict access, simplify complex queries, and present data in a customized format.",
      "Think of a view as a saved query that you can treat like a table. It's like a window that shows only certain columns or rows from a table, or combines multiple tables, without making a new physical copy of the data."
    ],
    lists: [
      {
        title: "Simple View",
        definitions: [
          "A view that selects from a single table without using group functions, DISTINCT, or complex expressions; it may include a subset of columns and rows.",
          "A simple view is defined by a SELECT statement that references only one base table, does not include GROUP BY, HAVING, aggregate functions, DISTINCT, or set operations, and typically has no expressions in the select list other than plain column names. Such views are often updatable if they include the primary key or a unique key of the base table.",
          "A simple view is like a filtered or column-limited version of a single table. You can think of it as a saved 'SELECT columns FROM table WHERE condition' that you can use as a table, and sometimes you can even update data through it."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Generic SQL standard syntax for creating a simple view.",
                  code: `CREATE VIEW view_name AS\nSELECT column1, column2, ...\nFROM table_name\nWHERE condition;`,
                  explanations: [
                    "CREATE VIEW view_name starts the view definition.",
                    "AS introduces the SELECT query that defines the view.",
                    "Select list includes specific columns.",
                    "FROM table_name specifies the single base table.",
                    "WHERE condition filters rows.",
                    "The view can be used like a table in subsequent queries."
                  ]
                },
                {
                  description: "SQL Server / PostgreSQL: Create a simple view.",
                  code: `CREATE VIEW vw_ActiveEmployees AS\nSELECT employee_id, first_name, last_name, department_id\nFROM employees\nWHERE status = 'active';`,
                  explanations: [
                    "View selects four columns from the employees table.",
                    "Only rows with status = 'active' are included.",
                    "employee_id is included, making the view updatable if it is a key column."
                  ]
                },
                {
                  description: "MySQL: Create a simple view with column aliases.",
                  code: `CREATE VIEW vw_emp AS\nSELECT employee_id AS id, first_name AS fname, last_name AS lname\nFROM employees;`,
                  explanations: [
                    "Column aliases rename the output columns.",
                    "The view exposes different column names than the base table.",
                    "This is a simple view because it references one table and uses only column aliases."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Create a simple view and query it.",
                codeExample: {
                  code: `CREATE VIEW vw_IT_Employees AS\nSELECT employee_id, first_name, last_name\nFROM employees\nWHERE department = 'IT';\n\nSELECT * FROM vw_IT_Employees;`,
                  explanations: [
                    "The view filters employees to only IT department.",
                    "It exposes only three columns.",
                    "The SELECT on the view returns rows from the view."
                  ]
                },
                outputExample: {
                  outputCode: `employee_id | first_name | last_name\n-----------|------------|----------\n101        | Alice      | Johnson\n102        | Bob        | Smith\n...`,
                  explanations: [
                    "Only IT employees are listed.",
                    "The view provides a simplified view of the data.",
                    "No physical table is created."
                  ]
                }
              },
              {
                description: "Update data through a simple view.",
                codeExample: {
                  code: `CREATE VIEW vw_emp_names AS\nSELECT employee_id, first_name, last_name\nFROM employees;\n\nUPDATE vw_emp_names\nSET last_name = 'Anderson'\nWHERE employee_id = 101;`,
                  explanations: [
                    "The view includes the primary key employee_id.",
                    "UPDATE statement through the view modifies the base table.",
                    "The change is reflected in the underlying employees table."
                  ]
                },
                outputExample: {
                  outputCode: `(1 row affected)`,
                  explanations: [
                    "The update succeeded because the view is updatable.",
                    "The base table employees now has last_name 'Anderson' for employee_id 101.",
                    "Without the key column, the view might not be updatable."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "A view that shows only active customers for a marketing team.",
              "A view that exposes employee names and emails but hides salary and social security numbers.",
              "A view that filters out soft-deleted records (WHERE deleted = 0) for application queries."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Trying to insert a row through a view that omits a NOT NULL column without default.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE VIEW vw_emp_name_only AS\nSELECT first_name, last_name FROM employees;\n\nINSERT INTO vw_emp_name_only (first_name, last_name) VALUES ('John', 'Doe');`,
                    explanation: "If employees has a NOT NULL column like department_id, the insert fails because the view does not include it and there is no default."
                  },
                  {
                    description: "Correct",
                    code: `-- Either include the NOT NULL column in the view or provide a default in the base table.\nCREATE VIEW vw_emp_name_dept AS\nSELECT first_name, last_name, department_id FROM employees;\nINSERT INTO vw_emp_name_dept (first_name, last_name, department_id) VALUES ('John', 'Doe', 1);`,
                    explanation: "Including the required column makes the insert succeed."
                  }
                ]
              },
              {
                description: "Creating a view with ORDER BY without TOP or LIMIT.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE VIEW vw_sorted_emp AS\nSELECT employee_id, last_name FROM employees ORDER BY last_name;`,
                    explanation: "In SQL Server, ORDER BY is not allowed in views unless TOP, OFFSET, or FOR XML is specified. Some DBMS allow it but it's not guaranteed."
                  },
                  {
                    description: "Correct",
                    code: `CREATE VIEW vw_sorted_emp AS\nSELECT TOP 100 PERCENT employee_id, last_name FROM employees ORDER BY last_name;`,
                    explanation: "Using TOP 100 PERCENT (SQL Server) or omitting ORDER BY. In other DBMS, you might use ORDER BY in the outer query on the view."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - CREATE VIEW - https://learn.microsoft.com/en-us/sql/t-sql/statements/create-view-transact-sql",
              "MySQL 8.0 Reference Manual - CREATE VIEW Statement - https://dev.mysql.com/doc/refman/8.0/en/create-view.html",
              "PostgreSQL Documentation - CREATE VIEW - https://www.postgresql.org/docs/current/sql-createview.html",
              "Oracle Database SQL Language Reference - CREATE VIEW - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/CREATE-VIEW.html"
            ]
          }
        ]
      },
      {
        title: "Complex View",
        definitions: [
          "A view that involves multiple tables, aggregations, DISTINCT, GROUP BY, or expressions; it typically cannot be updated directly.",
          "A complex view is defined by a SELECT statement that may include joins of two or more tables, aggregate functions (SUM, COUNT, etc.), GROUP BY, HAVING, DISTINCT, set operations (UNION, INTERSECT), subqueries, or computed columns. Because the result set is not directly mapped to rows of a single base table, such views are generally not updatable.",
          "A complex view is like a report that combines data from several tables and maybe does some calculations (like totals or averages). You can look at it, but you can't easily change the underlying data through it because it's a summary or combination."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Generic SQL syntax for a complex view with joins and aggregation.",
                  code: `CREATE VIEW view_name AS\nSELECT t1.col1, t2.col2, AGG_FUNC(t1.col3) AS alias\nFROM table1 t1\nJOIN table2 t2 ON t1.key = t2.key\nGROUP BY t1.col1, t2.col2\nHAVING condition;`,
                  explanations: [
                    "The view definition includes a join between two tables.",
                    "AGG_FUNC represents an aggregate function like SUM, COUNT, AVG.",
                    "GROUP BY defines the grouping columns.",
                    "HAVING filters groups.",
                    "The result is a virtual table with aggregated data."
                  ]
                },
                {
                  description: "SQL Server: Complex view with multiple joins and expressions.",
                  code: `CREATE VIEW vw_EmployeeDetails AS\nSELECT e.employee_id, e.first_name, e.last_name, d.department_name, \n       (SELECT COUNT(*) FROM projects p WHERE p.employee_id = e.employee_id) AS project_count\nFROM employees e\nJOIN departments d ON e.department_id = d.department_id;`,
                  explanations: [
                    "Joins employees with departments.",
                    "Includes a correlated subquery in the select list to count projects per employee.",
                    "This view is not updatable because of the subquery and join."
                  ]
                },
                {
                  description: "MySQL: Complex view with GROUP BY and aggregate.",
                  code: `CREATE VIEW vw_sales_summary AS\nSELECT product_id, YEAR(order_date) AS year, SUM(quantity) AS total_qty\nFROM order_items\nGROUP BY product_id, YEAR(order_date);`,
                  explanations: [
                    "Aggregates order quantities by product and year.",
                    "The view provides a summary that would otherwise require a complex query.",
                    "Cannot update this view because of aggregation."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Create a complex view for sales summary and query it.",
                codeExample: {
                  code: `CREATE VIEW vw_sales_by_region AS\nSELECT r.region_name, SUM(s.amount) AS total_sales\nFROM sales s\nJOIN stores st ON s.store_id = st.store_id\nJOIN regions r ON st.region_id = r.region_id\nGROUP BY r.region_name;\n\nSELECT * FROM vw_sales_by_region;`,
                  explanations: [
                    "The view joins sales, stores, and regions.",
                    "Groups by region name and sums sales amount.",
                    "The result shows total sales per region."
                  ]
                },
                outputExample: {
                  outputCode: `region_name | total_sales\n------------|------------\nNorth       | 125000.00\nSouth       | 98000.50\nEast        | 150250.75\nWest        | 112000.00`,
                  explanations: [
                    "Each row represents a region and its aggregated sales.",
                    "The data is not stored but computed when the view is queried.",
                    "Users can query this view without writing the complex join and group by."
                  ]
                }
              },
              {
                description: "Attempt to update a complex view (should fail).",
                codeExample: {
                  code: `UPDATE vw_sales_by_region\nSET total_sales = 0\nWHERE region_name = 'North';`,
                  explanations: [
                    "This will fail because the view is not updatable.",
                    "The total_sales column is an aggregate, not a base column."
                  ]
                },
                outputExample: {
                  outputCode: `ERROR: cannot update view "vw_sales_by_region" because it contains aggregation`,
                  explanations: [
                    "Most DBMS will reject the update with a clear error.",
                    "To modify such data, you must update the underlying base tables."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "A view that combines customer and order data for a customer service dashboard.",
              "A view that aggregates daily website traffic by page for analytics.",
              "A view that joins product, category, and supplier tables to show a product catalog with supplier names."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Trying to update a non-updatable complex view.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE VIEW vw_emp_dept AS\nSELECT e.employee_id, e.first_name, d.department_name\nFROM employees e JOIN departments d ON e.department_id = d.department_id;\n\nUPDATE vw_emp_dept SET department_name = 'HR' WHERE employee_id = 101;`,
                    explanation: "department_name belongs to the departments table, not directly to employees. The view is not updatable because it joins multiple tables and the mapping is not one-to-one."
                  },
                  {
                    description: "Correct",
                    code: `UPDATE departments SET department_name = 'HR' WHERE department_id = (SELECT department_id FROM employees WHERE employee_id = 101);`,
                    explanation: "Update the base table directly, or create an INSTEAD OF trigger on the view to handle such updates."
                  }
                ]
              },
              {
                description: "Using ORDER BY in a complex view without TOP (SQL Server).",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE VIEW vw_sorted_sales AS\nSELECT region_name, SUM(amount) AS total_sales\nFROM sales GROUP BY region_name ORDER BY total_sales DESC;`,
                    explanation: "ORDER BY is not allowed in views without TOP, OFFSET, or FOR XML in SQL Server. It may be allowed in some other DBMS but is not part of the SQL standard for views."
                  },
                  {
                    description: "Correct",
                    code: `CREATE VIEW vw_sales_unsorted AS\nSELECT region_name, SUM(amount) AS total_sales\nFROM sales GROUP BY region_name;\n\n-- Then query with ORDER BY:\nSELECT * FROM vw_sales_unsorted ORDER BY total_sales DESC;`,
                    explanation: "Remove ORDER BY from the view definition and apply it in the query on the view."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - Create Views - https://learn.microsoft.com/en-us/sql/relational-databases/views/views",
              "MySQL 8.0 Reference Manual - View Restrictions - https://dev.mysql.com/doc/refman/8.0/en/view-restrictions.html",
              "PostgreSQL Documentation - Updatable Views - https://www.postgresql.org/docs/current/sql-createview.html#SQL-CREATEVIEW-UPDATABLE-VIEWS",
              "Oracle Database SQL Language Reference - CREATE VIEW - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/CREATE-VIEW.html"
            ]
          }
        ]
      },
      {
        title: "Updatable View",
        definitions: [
          "A view that allows INSERT, UPDATE, and DELETE operations on the underlying base table(s) through the view.",
          "An updatable view is a view that meets specific criteria defined by the SQL standard and the DBMS, such as selecting from a single table, not using aggregates or DISTINCT, and including all NOT NULL columns without defaults if inserting. Some DBMS also allow updatable views with joins if INSTEAD OF triggers are defined. The view must have a one-to-one mapping between view rows and base table rows to be inherently updatable.",
          "An updatable view is like a window that not only lets you see the data but also lets you reach through and change it. For example, if you have a view showing employees' names and you update a name, it changes the original employee table."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Generic syntax for creating an updatable view.",
                  code: `CREATE VIEW view_name AS\nSELECT column1, column2, ...\nFROM table_name\nWHERE condition\nWITH CHECK OPTION;`,
                  explanations: [
                    "The view must follow the rules for updatability.",
                    "WITH CHECK OPTION enforces that all changes through the view satisfy the view's WHERE condition.",
                    "Without CHECK OPTION, you can update rows such that they no longer appear in the view."
                  ]
                },
                {
                  description: "SQL Server: Updatable view with WITH CHECK OPTION.",
                  code: `CREATE VIEW vw_IT_Employees AS\nSELECT employee_id, first_name, last_name, department\nFROM employees\nWHERE department = 'IT'\nWITH CHECK OPTION;`,
                  explanations: [
                    "The view filters IT employees.",
                    "WITH CHECK OPTION prevents updates that would change department to something other than 'IT' via this view.",
                    "The view is updatable because it selects from one table and includes the primary key."
                  ]
                },
                {
                  description: "PostgreSQL: Updatable view with condition.",
                  code: `CREATE VIEW vw_active_users AS\nSELECT user_id, username, email, status\nFROM users\nWHERE status = 'active';`,
                  explanations: [
                    "PostgreSQL automatically treats this as updatable because it meets criteria.",
                    "Updates that change status to 'inactive' would make the row disappear from the view (unless WITH CHECK OPTION is added).",
                    "PostgreSQL supports WITH CHECK OPTION as well."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Create an updatable view and perform UPDATE.",
                codeExample: {
                  code: `CREATE VIEW vw_emp_contact AS\nSELECT employee_id, first_name, last_name, email\nFROM employees;\n\nUPDATE vw_emp_contact\nSET email = 'new.email@example.com'\nWHERE employee_id = 101;`,
                  explanations: [
                    "The view includes employee_id (primary key).",
                    "The UPDATE modifies the email column through the view.",
                    "The base table is updated."
                  ]
                },
                outputExample: {
                  outputCode: `(1 row affected)`,
                  explanations: [
                    "Update succeeded because the view is updatable.",
                    "The employees table now has the new email for employee_id 101."
                  ]
                }
              },
              {
                description: "WITH CHECK OPTION prevents row from leaving the view.",
                codeExample: {
                  code: `CREATE VIEW vw_IT_Employees AS\nSELECT employee_id, first_name, last_name, department\nFROM employees\nWHERE department = 'IT'\nWITH CHECK OPTION;\n\nUPDATE vw_IT_Employees\nSET department = 'HR'\nWHERE employee_id = 101;`,
                  explanations: [
                    "The update attempts to change department from 'IT' to 'HR'.",
                    "Because of WITH CHECK OPTION, the change would violate the view's WHERE clause (department = 'IT').",
                    "The update is rejected."
                  ]
                },
                outputExample: {
                  outputCode: `ERROR: WITH CHECK OPTION violation: cannot update row because it would not be visible in the view.`,
                  explanations: [
                    "The database prevents the change to maintain consistency with the view definition.",
                    "Without CHECK OPTION, the update would succeed and the row would disappear from the view."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "A view that allows customer service reps to update customer contact info but not financial fields.",
              "A view that restricts data entry clerks to modify only today's orders using a WHERE clause and CHECK OPTION.",
              "A view that provides a simplified interface for updating user profiles while hiding password hashes."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Inserting through a view that does not include NOT NULL columns without defaults.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE VIEW vw_emp_basic AS\nSELECT first_name, last_name FROM employees;\nINSERT INTO vw_emp_basic (first_name, last_name) VALUES ('John', 'Doe');`,
                    explanation: "If employees has a NOT NULL column like department_id, the insert fails because the view does not include it."
                  },
                  {
                    description: "Correct",
                    code: `CREATE VIEW vw_emp_with_dept AS\nSELECT first_name, last_name, department_id FROM employees;\nINSERT INTO vw_emp_with_dept (first_name, last_name, department_id) VALUES ('John', 'Doe', 1);`,
                    explanation: "Including the NOT NULL column allows the insert to succeed."
                  }
                ]
              },
              {
                description: "Updating a column that is not part of the view.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE VIEW vw_emp_names AS\nSELECT employee_id, first_name, last_name FROM employees;\nUPDATE vw_emp_names SET salary = 50000 WHERE employee_id = 101;`,
                    explanation: "salary is not in the view, so the update fails because the view does not expose that column."
                  },
                  {
                    description: "Correct",
                    code: `UPDATE employees SET salary = 50000 WHERE employee_id = 101;`,
                    explanation: "Update the base table directly, or include salary in the view (but then it's exposed)."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - Modify Data Through a View - https://learn.microsoft.com/en-us/sql/relational-databases/views/modify-data-through-a-view",
              "MySQL 8.0 Reference Manual - Updatable and Insertable Views - https://dev.mysql.com/doc/refman/8.0/en/view-updatability.html",
              "PostgreSQL Documentation - Updatable Views - https://www.postgresql.org/docs/current/sql-createview.html#SQL-CREATEVIEW-UPDATABLE-VIEWS",
              "Oracle Database SQL Language Reference - Updatable Views - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/CREATE-VIEW.html#GUID-2F8B5A4D-6B3F-4E9C-8B8A-2F0E6E5D7F2B"
            ]
          }
        ]
      },
      {
        title: "Materialized View",
        definitions: [
          "A view that stores the result set physically, unlike a regular view that is computed on demand.",
          "A materialized view is a database object that contains the results of a query. It is typically used for pre-computing expensive joins and aggregations. The data is stored and can be refreshed on demand or on a schedule. Materialized views are often used in data warehousing and reporting to improve query performance at the cost of storage and staleness.",
          "Think of a materialized view as a snapshot of a query result that is saved on disk. It's like taking a picture of a report and reusing that picture until you decide to take a new one. This makes reading much faster, but the data might be slightly out of date until refreshed."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Generic syntax for creating a materialized view (Oracle/PostgreSQL).",
                  code: `CREATE MATERIALIZED VIEW view_name\n[BUILD IMMEDIATE | BUILD DEFERRED]\n[REFRESH FAST | COMPLETE | FORCE]\n[ON COMMIT | ON DEMAND]\nAS\nSELECT ... FROM ... WHERE ...;`,
                  explanations: [
                    "CREATE MATERIALIZED VIEW defines the object.",
                    "BUILD IMMEDIATE populates the view immediately; BUILD DEFERRED delays population.",
                    "REFRESH FAST does incremental refresh (requires materialized view logs); COMPLETE recomputes all; FORCE tries fast, falls back to complete.",
                    "ON COMMIT refreshes automatically after each commit on base tables; ON DEMAND requires manual refresh.",
                    "The AS SELECT clause defines the query."
                  ]
                },
                {
                  description: "PostgreSQL: Create a materialized view.",
                  code: `CREATE MATERIALIZED VIEW mv_sales_summary AS\nSELECT product_id, SUM(quantity) AS total_qty\nFROM order_items\nGROUP BY product_id;`,
                  explanations: [
                    "Creates a materialized view with aggregated data.",
                    "Data is stored; use REFRESH MATERIALIZED VIEW to update.",
                    "PostgreSQL supports CONCURRENTLY for refresh without locking."
                  ]
                },
                {
                  description: "SQL Server: Indexed view (materialized view equivalent).",
                  code: `CREATE VIEW vw_sales_summary WITH SCHEMABINDING AS\nSELECT product_id, SUM(quantity) AS total_qty, COUNT_BIG(*) AS cnt\nFROM dbo.order_items\nGROUP BY product_id;\nGO\nCREATE UNIQUE CLUSTERED INDEX idx_vw_sales ON vw_sales_summary (product_id);`,
                  explanations: [
                    "SQL Server uses indexed views as materialized views.",
                    "Requires SCHEMABINDING and COUNT_BIG(*) for aggregation.",
                    "Creating a unique clustered index on the view materializes it.",
                    "The view is automatically updated when base tables change."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Create and refresh a materialized view in PostgreSQL.",
                codeExample: {
                  code: `CREATE MATERIALIZED VIEW mv_monthly_sales AS\nSELECT DATE_TRUNC('month', order_date) AS month, SUM(amount) AS total\nFROM orders\nGROUP BY DATE_TRUNC('month', order_date);\n\nSELECT * FROM mv_monthly_sales;\n\nREFRESH MATERIALIZED VIEW mv_monthly_sales;`,
                  explanations: [
                    "Creates a materialized view that stores monthly sales totals.",
                    "The SELECT retrieves the precomputed data quickly.",
                    "REFRESH updates the data to reflect changes in orders."
                  ]
                },
                outputExample: {
                  outputCode: `month       | total\n------------|---------\n2023-01-01  | 150000\n2023-02-01  | 132000\n...\n(After refresh, data is updated)`,
                  explanations: [
                    "The view returns stored data instantly.",
                    "Without refresh, changes to orders are not reflected.",
                    "Refresh recomputes and replaces the stored data."
                  ]
                }
              },
              {
                description: "Create an indexed view in SQL Server.",
                codeExample: {
                  code: `CREATE VIEW dbo.vw_sales_by_product WITH SCHEMABINDING AS\nSELECT product_id, SUM(quantity) AS total_qty, COUNT_BIG(*) AS cnt\nFROM dbo.order_items\nGROUP BY product_id;\nGO\nCREATE UNIQUE CLUSTERED INDEX idx_vw_sales_by_product ON dbo.vw_sales_by_product (product_id);\nGO\nSELECT product_id, total_qty FROM dbo.vw_sales_by_product WHERE product_id = 100;`,
                  explanations: [
                    "The view with SCHEMABINDING and aggregation is materialized by the unique clustered index.",
                    "The index stores the aggregated results.",
                    "Queries against the view use the stored data, improving performance.",
                    "Changes to base tables automatically update the indexed view."
                  ]
                },
                outputExample: {
                  outputCode: `product_id | total_qty\n-----------|----------\n100        | 5000`,
                  explanations: [
                    "The result is returned quickly because it's read from the materialized structure.",
                    "No need to recompute the sum for each query."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "A data warehouse materialized view that pre-aggregates sales by region and month for dashboards.",
              "A reporting system that uses materialized views to cache complex joins between fact and dimension tables.",
              "An application that displays a product leaderboard, refreshed hourly via materialized view.",
              "A financial system that uses materialized views for end-of-day balance summaries."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Forgetting to refresh the materialized view, leading to stale data.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE MATERIALIZED VIEW mv_daily_orders AS SELECT ... FROM orders ...;\n-- Days later, data is still from creation time.`,
                    explanation: "Users see outdated information because the materialized view was never refreshed."
                  },
                  {
                    description: "Correct",
                    code: `-- Schedule a refresh job or use ON COMMIT refresh if supported.\nREFRESH MATERIALIZED VIEW mv_daily_orders;`,
                    explanation: "Regularly refresh the view to keep data current."
                  }
                ]
              },
              {
                description: "Attempting to create an indexed view in SQL Server without COUNT_BIG(*) for aggregation.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE VIEW vw_sales WITH SCHEMABINDING AS\nSELECT product_id, SUM(quantity) AS total_qty\nFROM dbo.order_items\nGROUP BY product_id;\nGO\nCREATE UNIQUE CLUSTERED INDEX idx ON vw_sales (product_id);`,
                    explanation: "SQL Server requires COUNT_BIG(*) in the select list for indexed views with aggregate functions to allow incremental maintenance."
                  },
                  {
                    description: "Correct",
                    code: `CREATE VIEW vw_sales WITH SCHEMABINDING AS\nSELECT product_id, SUM(quantity) AS total_qty, COUNT_BIG(*) AS cnt\nFROM dbo.order_items\nGROUP BY product_id;\nGO\nCREATE UNIQUE CLUSTERED INDEX idx ON vw_sales (product_id);`,
                    explanation: "Adding COUNT_BIG(*) satisfies the requirement."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "PostgreSQL Documentation - Materialized Views - https://www.postgresql.org/docs/current/sql-creatematerializedview.html",
              "Oracle Database Data Warehousing Guide - Materialized Views - https://docs.oracle.com/en/database/oracle/oracle-database/21/dwhsg/materialized-views.html",
              "Microsoft SQL Server Documentation - Create Indexed Views - https://learn.microsoft.com/en-us/sql/relational-databases/views/create-indexed-views",
              "MySQL 8.0 Reference Manual - No built-in materialized views; see feature request - https://dev.mysql.com/doc/refman/8.0/en/faqs-views.html"
            ]
          }
        ]
      }
    ]
  }
]