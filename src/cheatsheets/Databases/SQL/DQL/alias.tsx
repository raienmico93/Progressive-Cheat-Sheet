import { type Components } from "../../../../components/Documentation"

export const SQLAlias: Components[] = [
  {
    title: "SQL Aliases",
    definitions: [
      "An alias is a temporary name assigned to a column or table in a SQL query to make the output more readable or to simplify complex expressions.",
      "In SQL, an alias is a substitute name given to a column or table in the SELECT list or FROM clause. Column aliases rename the output column, while table aliases provide a shorter reference for the table, especially in joins and self-joins. Aliases are defined using the AS keyword (optional in most DBMS) and have a scope limited to the query.",
      "An alias is like a nickname. You can give a column a short, friendly name that shows up in the results, or give a table a short name so you don't have to type the full table name every time."
    ],
    lists: [
      {
        title: "Column Aliases",
        definitions: [
          "A column alias is a temporary name given to a column in the SELECT list to provide a more meaningful or concise header in the result set.",
          "A column alias is an alternative name specified after a column expression using the AS keyword (optional). It renames the output column without changing the underlying table column. It can be used with computed columns, aggregate functions, or to resolve ambiguity. The alias is valid only for that query and cannot be used in WHERE, GROUP BY, or HAVING (except in some DBMS with restrictions).",
          "When you write a query, the column names in the result might be long or confusing. You can give them short, clear names using an alias, like 'Total Sales' for a sum."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "General syntax for column alias with AS keyword.",
                  code: `SELECT column_name AS alias_name\nFROM table_name;`,
                  explanations: [
                    "The AS keyword is optional but recommended for clarity.",
                    "alias_name becomes the column header in the output.",
                    "The alias is only valid for this query."
                  ]
                },
                {
                  description: "Column alias without AS keyword.",
                  code: `SELECT column_name alias_name\nFROM table_name;`,
                  explanations: [
                    "In most DBMS, the AS keyword can be omitted.",
                    "The alias follows the column name with a space.",
                    "This syntax works but can be less readable."
                  ]
                },
                {
                  description: "Alias with spaces or special characters using quotes.",
                  code: `SELECT column_name AS "Alias Name"\nFROM table_name;`,
                  explanations: [
                    "Double quotes are used in standard SQL to allow spaces and case sensitivity.",
                    "In SQL Server, square brackets can be used: [Alias Name].",
                    "In MySQL, backticks can be used: `Alias Name`."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Simple column alias for a column.",
                codeExample: {
                  code: `-- Create sample employees table\nCREATE TABLE employees (\n  employee_id INT PRIMARY KEY,\n  first_name VARCHAR(50),\n  last_name VARCHAR(50),\n  salary DECIMAL(10,2)\n);\n\nINSERT INTO employees VALUES\n(1, 'John', 'Smith', 55000),\n(2, 'Jane', 'Doe', 60000),\n(3, 'Mike', 'Brown', 48000);\n\nSELECT first_name AS name, salary AS monthly_salary\nFROM employees;`,
                  explanations: [
                    "The SELECT list includes first_name aliased as 'name'.",
                    "salary is aliased as 'monthly_salary'.",
                    "The output column headers will be 'name' and 'monthly_salary'."
                  ]
                },
                outputExample: {
                  outputCode: `name  | monthly_salary\n------|---------------\nJohn  | 55000\nJane  | 60000\nMike  | 48000`,
                  explanations: [
                    "The column names in the result set are the aliases.",
                    "The underlying table columns remain unchanged.",
                    "Without aliases, the headers would be 'first_name' and 'salary'."
                  ]
                }
              },
              {
                description: "Alias for a computed column.",
                codeExample: {
                  code: `SELECT first_name, salary * 12 AS annual_salary\nFROM employees;`,
                  explanations: [
                    "salary * 12 is a computed expression.",
                    "The alias 'annual_salary' gives a meaningful name to the result.",
                    "Without alias, the column header might be something like '?column?' or the expression."
                  ]
                },
                outputExample: {
                  outputCode: `first_name | annual_salary\n-----------|--------------\nJohn       | 660000\nJane       | 720000\nMike       | 576000`,
                  explanations: [
                    "Each salary is multiplied by 12 and displayed under 'annual_salary'.",
                    "The alias improves readability."
                  ]
                }
              },
              {
                description: "Alias with spaces using double quotes (PostgreSQL).",
                codeExample: {
                  code: `SELECT first_name AS "Employee Name"\nFROM employees;`,
                  explanations: [
                    "Double quotes allow spaces in the alias.",
                    "The output header will be 'Employee Name'.",
                    "The quoted alias is case-sensitive."
                  ]
                },
                outputExample: {
                  outputCode: `Employee Name\n-------------\nJohn\nJane\nMike`,
                  explanations: [
                    "The header contains a space as specified.",
                    "Without quotes, an alias cannot contain spaces."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Renaming an aggregate column like COUNT(*) AS total_orders for clearer reporting.",
              "Providing user-friendly labels for business reports, e.g., 'Total Sales' instead of 'SUM(amount)'.",
              "Disambiguating duplicate column names in join queries by aliasing each column."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using column alias in WHERE clause.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT first_name, salary * 12 AS annual_salary\nFROM employees\nWHERE annual_salary > 60000;`,
                    explanation: "The alias 'annual_salary' is not recognized in WHERE because WHERE is evaluated before SELECT. Use the full expression or a subquery/CTE."
                  },
                  {
                    description: "Correct",
                    code: `SELECT first_name, salary * 12 AS annual_salary\nFROM employees\nWHERE salary * 12 > 60000;`,
                    explanation: "Repeat the expression in WHERE."
                  }
                ]
              },
              {
                description: "Using reserved word as alias without quoting.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT first_name AS from\nFROM employees;`,
                    explanation: "FROM is a reserved keyword; using it as an alias without quotes will cause a syntax error."
                  },
                  {
                    description: "Correct",
                    code: `SELECT first_name AS "from"\nFROM employees;`,
                    explanation: "Quote the alias to use a reserved word."
                  }
                ]
              },
              {
                description: "Using alias in GROUP BY without quoting in standard SQL.",
                codeExamples: [
                  {
                    description: "Incorrect (standard SQL)",
                    code: `SELECT department_id AS dept, COUNT(*) AS cnt\nFROM employees\nGROUP BY dept;`,
                    explanation: "Standard SQL does not allow column aliases in GROUP BY; only column names or expressions."
                  },
                  {
                    description: "Correct",
                    code: `SELECT department_id AS dept, COUNT(*) AS cnt\nFROM employees\nGROUP BY department_id;`,
                    explanation: "Use the original column name in GROUP BY."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "SQL Standard (ISO/IEC 9075) - Identifier and Aliases - https://www.iso.org/standard/63555.html",
              "PostgreSQL Documentation - Queries - https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-TABLE-ALIASES",
              "MySQL 8.0 Reference Manual - SELECT Statement - https://dev.mysql.com/doc/refman/8.0/en/select.html",
              "Microsoft SQL Server Documentation - SELECT (Transact-SQL) - https://learn.microsoft.com/en-us/sql/t-sql/queries/select-transact-sql"
            ]
          }
        ]
      },
      {
        title: "Table Aliases",
        definitions: [
          "A table alias is a temporary short name given to a table in the FROM clause to simplify query writing and enable self-joins.",
          "A table alias is an alternative name for a table in the FROM or JOIN clause. It is defined by specifying a name after the table name, optionally with AS. The alias can then be used in the SELECT list, WHERE, GROUP BY, HAVING, and ORDER BY to qualify column names. Table aliases are essential for self-joins and improve readability when table names are long.",
          "If your table name is very long, like 'customer_order_details', you can call it 'c' for short, and then use 'c' instead of the full name in your query."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "General syntax for table alias with AS keyword.",
                  code: `SELECT t.column1, t.column2\nFROM table_name AS t;`,
                  explanations: [
                    "table_name is given alias 't' using AS.",
                    "The alias can then be used to qualify columns.",
                    "The original table name may still be used in some DBMS but it's good practice to use alias."
                  ]
                },
                {
                  description: "Table alias without AS keyword.",
                  code: `SELECT t.column1, t.column2\nFROM table_name t;`,
                  explanations: [
                    "Omitting AS is common and widely supported.",
                    "The alias follows the table name with a space."
                  ]
                },
                {
                  description: "Table alias in JOIN clause.",
                  code: `SELECT e.first_name, d.department_name\nFROM employees AS e\nJOIN departments AS d ON e.department_id = d.department_id;`,
                  explanations: [
                    "Each table has a short alias (e for employees, d for departments).",
                    "The aliases are used to qualify columns in SELECT and ON conditions."
                  ]
                },
                {
                  description: "Self-join using table aliases.",
                  code: `SELECT e1.first_name AS employee, e2.first_name AS manager\nFROM employees e1\nJOIN employees e2 ON e1.manager_id = e2.employee_id;`,
                  explanations: [
                    "Two aliases e1 and e2 for the same table employees.",
                    "e1 represents the employee, e2 represents the manager.",
                    "Without aliases, self-join is impossible."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Basic table alias to shorten table name.",
                codeExample: {
                  code: `-- Assume table 'customer_order_details'\nCREATE TABLE customer_order_details (\n  order_id INT PRIMARY KEY,\n  customer_id INT,\n  order_date DATE,\n  total_amount DECIMAL(10,2)\n);\n\nINSERT INTO customer_order_details VALUES\n(1, 101, '2023-01-15', 250.00),\n(2, 102, '2023-02-20', 180.00),\n(3, 101, '2023-03-10', 300.00);\n\nSELECT cod.order_id, cod.customer_id, cod.total_amount\nFROM customer_order_details AS cod;`,
                  explanations: [
                    "The long table name is aliased as 'cod'.",
                    "The alias is used to qualify columns.",
                    "This makes the query shorter and more readable."
                  ]
                },
                outputExample: {
                  outputCode: `order_id | customer_id | total_amount\n---------|-------------|--------------\n1        | 101         | 250.00\n2        | 102         | 180.00\n3        | 101         | 300.00`,
                  explanations: [
                    "The output columns are the original column names.",
                    "The alias only affects the query, not the output headers."
                  ]
                }
              },
              {
                description: "Using table aliases in a JOIN to disambiguate columns.",
                codeExample: {
                  code: `-- Assume employees and departments tables\nCREATE TABLE departments (\n  department_id INT PRIMARY KEY,\n  department_name VARCHAR(50)\n);\nINSERT INTO departments VALUES (10,'Sales'), (20,'HR');\n\nSELECT e.first_name, d.department_name\nFROM employees e\nJOIN departments d ON e.department_id = d.department_id;`,
                  explanations: [
                    "Aliases e and d shorten table names.",
                    "The JOIN condition uses aliases to reference columns.",
                    "If both tables had a column 'name', aliases would disambiguate."
                  ]
                },
                outputExample: {
                  outputCode: `first_name | department_name\n-----------|----------------\nJohn       | Sales\nJane       | HR\nMike       | Sales`,
                  explanations: [
                    "Each employee is matched with their department name.",
                    "Aliases made the ON clause concise."
                  ]
                }
              },
              {
                description: "Self-join with aliases to find employees and their managers.",
                codeExample: {
                  code: `-- Extend employees table with manager_id\nALTER TABLE employees ADD manager_id INT;\nUPDATE employees SET manager_id = 2 WHERE employee_id = 1;\nUPDATE employees SET manager_id = 2 WHERE employee_id = 3;\nUPDATE employees SET manager_id = NULL WHERE employee_id = 2;\n\nSELECT e.first_name AS employee_name, m.first_name AS manager_name\nFROM employees e\nLEFT JOIN employees m ON e.manager_id = m.employee_id;`,
                  explanations: [
                    "Aliases e (employee) and m (manager) allow self-join.",
                    "LEFT JOIN ensures employees without a manager are included.",
                    "Without aliases, cannot reference same table twice."
                  ]
                },
                outputExample: {
                  outputCode: `employee_name | manager_name\n--------------|-------------\nJohn          | Jane\nJane          | NULL\nMike          | Jane`,
                  explanations: [
                    "John and Mike report to Jane; Jane has no manager (NULL).",
                    "The aliases distinguish the two roles of the same table."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "In complex reporting queries joining many tables, using short aliases like 'e', 'd', 'o' improves readability.",
              "Self-join on an employee table to generate an org chart or reporting hierarchy.",
              "In correlated subqueries, table aliases help reference outer and inner tables clearly."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using original table name after alias has been defined.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT employees.first_name\nFROM employees e;`,
                    explanation: "In some DBMS (like Oracle), once an alias is assigned, the original table name cannot be used. Even where allowed, it's confusing and may cause errors if the table is used multiple times."
                  },
                  {
                    description: "Correct",
                    code: `SELECT e.first_name\nFROM employees e;`,
                    explanation: "Use the alias consistently."
                  }
                ]
              },
              {
                description: "Ambiguous column names in JOIN without aliases.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT first_name, department_name\nFROM employees\nJOIN departments ON employees.department_id = departments.department_id;`,
                    explanation: "If both tables have a column named 'first_name' or 'name', the query would be ambiguous. Even if not, the code is verbose."
                  },
                  {
                    description: "Correct",
                    code: `SELECT e.first_name, d.department_name\nFROM employees e\nJOIN departments d ON e.department_id = d.department_id;`,
                    explanation: "Aliases shorten and disambiguate."
                  }
                ]
              },
              {
                description: "Forgetting alias in self-join.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT first_name\nFROM employees\nJOIN employees ON employees.manager_id = employees.employee_id;`,
                    explanation: "Cannot reference the same table twice without aliases; the join condition is ambiguous."
                  },
                  {
                    description: "Correct",
                    code: `SELECT e.first_name, m.first_name\nFROM employees e\nJOIN employees m ON e.manager_id = m.employee_id;`,
                    explanation: "Different aliases distinguish the two instances."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "SQL Standard (ISO/IEC 9075) - Table Reference and Alias - https://www.iso.org/standard/63555.html",
              "PostgreSQL Documentation - Table and Column Aliases - https://www.postgresql.org/docs/current/queries-table-expressions.html#QUERIES-TABLE-ALIASES",
              "MySQL 8.0 Reference Manual - SELECT - https://dev.mysql.com/doc/refman/8.0/en/select.html",
              "Microsoft SQL Server Documentation - Table Hints and Aliases - https://learn.microsoft.com/en-us/sql/t-sql/queries/from-transact-sql",
              "Oracle Database SQL Language Reference - Joins - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/Joins.html"
            ]
          }
        ]
      }
    ]
  }
]

/*[
    {
        title: "What is AS?",
        definition: `The AS keyword in SQL is used to create an alias that makes output more readable.`,
        example: {
            codeExamples: [
                {description: 'Syntax',code: `SELECT column_name AS alias_name\nFROM table_name;`}
            ]
        },
        lists: [
            {
                title: 'Example 1: Change Column Name',
                example: {
                    codeExample: {
                        code: `SELECT first_name AS employee_first\nFROM employees;`
                    },
                    nestedExplanation: {name: `Renames first_name → employee_first`}
                },
                tables: [
                    {
                        caption: 'Before:employees',equalWidth: true,
                        th: ['employee_id', 'first_name', 'last_name']
                    }, {
                        caption: 'After:employees',equalWidth: true,
                        th: ['employee_id', 'employee_first', 'last_name']
                    }
                ]
            }, {
                title: 'Example 2: Change Multiple Column Name',
                example: {
                    codeExample: {
                        code: `SELECT first_name AS employee_first, last_name AS employee_last\nFROM employees;`
                    },
                    nestedExplanations: [
                        {name: `Renames first_name → employee_first`}, 
                        {name: `Renames last_name → employee_last`}
                    ]
                },
                tables: [
                    {
                        caption: 'Before:employees',equalWidth: true,
                        th: ['employee_id', 'first_name', 'last_name']
                    },
                    {
                        caption: 'After:employees',equalWidth: true,
                        th: ['employee_id', 'employee_first', 'employee_last']
                    }
                ]
            },
        ]
    }, {
        title: 'Without AS Keywords (Implicit Aliasing)',
        definition: 'You can also skip AS (but AS improves clarity):',
        example: {codeExample: { code: `SELECT first_name employee_first\nFROM employees;`}}
    }, {
        title: 'Table Aliases',
        definition: `Makes the query shorter and easier to read, especially in joins.`,
        example: {
            codeExamples: [
                {
                    description: 'Syntax',
                    code: `SELECT t.column1, t.column2\nFROM table_name AS t;`
                }, {
                    description: 'Example',
                    code: `SELECT e.first_name, d.department_name\nFROM employees AS e
JOIN departments AS d ON e.department_id = d.id;`
                }
            ],
            explanation: `employees → alias e, departments → alias d`
        }
    }, {
        title: 'Aliases with Calculated Columns',
        example: {
            codeExample: {
                code: `SELECT salary * 12 AS annual_salary\nFROM employees;`
            },
            explanation: `Creates a new calculated column named annual_salary.`
        }
    }
]*/