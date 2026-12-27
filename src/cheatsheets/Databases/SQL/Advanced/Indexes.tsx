import { type Components } from "../../../../components/Documentation"

export const SQLIndexes: Components[] = [
  {
    title: "SQL Indexes",
    definitions: [
      "A database index is a data structure that improves the speed of data retrieval operations on a database table at the cost of additional writes and storage space.",
      "An index is a separate data structure (e.g., B-tree, hash, bitmap) that stores a sorted or hashed representation of one or more columns of a table, allowing the database engine to locate rows efficiently via pointer references, typically reducing query time from O(n) to O(log n) or better.",
      "Think of an index like the index at the back of a book: instead of flipping through every page to find a topic, you look it up alphabetically and go directly to the right page. Similarly, an SQL index helps the database quickly find rows without scanning the entire table."
    ],
    lists: [
      {
        title: "Clustered Index",
        definitions: [
          "An index that determines the physical order of data rows in a table.",
          "A clustered index is a type of index where the leaf nodes of the index contain the actual data rows of the table. The table's rows are stored in the order of the clustered index key. A table can have only one clustered index because data rows can be sorted in only one order.",
          "It's like a phone book: the names are sorted alphabetically, and the entries themselves are stored in that order. So looking up a name quickly leads you to the actual page with the contact details."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "SQL Server: Create a clustered index on a single column.",
                  code: `CREATE CLUSTERED INDEX idx_emp_id ON employees (employee_id);`,
                  explanations: [
                    "CREATE CLUSTERED INDEX specifies a clustered index.",
                    "idx_emp_id is the name of the index.",
                    "ON employees (employee_id) indicates the table and the column to index.",
                    "This makes the table physically ordered by employee_id."
                  ]
                },
                {
                  description: "MySQL (InnoDB): Clustered index is automatically created on primary key.",
                  code: `ALTER TABLE employees ADD PRIMARY KEY (employee_id);`,
                  explanations: [
                    "In InnoDB, the primary key automatically becomes the clustered index.",
                    "This command defines employee_id as the primary key, which also sorts the data physically.",
                    "If no primary key is defined, the first unique NOT NULL index is used, else a hidden row ID."
                  ]
                },
                {
                  description: "PostgreSQL: No direct clustered index; use CLUSTER command to reorder.",
                  code: `CREATE INDEX idx_emp_id ON employees (employee_id);\nCLUSTER employees USING idx_emp_id;`,
                  explanations: [
                    "PostgreSQL does not maintain clustering automatically.",
                    "CREATE INDEX creates a regular index.",
                    "CLUSTER reorders the table physically according to that index once.",
                    "Future inserts may disrupt physical order."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Create a clustered index on an Employee table (SQL Server).",
                codeExample: {
                  code: `CREATE TABLE employees (\n  employee_id INT NOT NULL,\n  last_name VARCHAR(50),\n  first_name VARCHAR(50),\n  hire_date DATE\n);\nGO\nCREATE CLUSTERED INDEX idx_emp_id ON employees (employee_id);\nGO`,
                  explanations: [
                    "Create a table employees with columns.",
                    "Create a clustered index on employee_id.",
                    "The data rows will be physically ordered by employee_id.",
                    "Queries that filter or sort by employee_id will be faster."
                  ]
                },
                outputExample: {
                  outputCode: `Commands completed successfully.`,
                  explanations: [
                    "The index creation does not return rows, just a success message.",
                    "Internally, the table is now stored as a B-tree ordered by employee_id."
                  ]
                }
              },
              {
                description: "Query that benefits from clustered index: range scan.",
                codeExample: {
                  code: `SELECT * FROM employees WHERE employee_id BETWEEN 100 AND 200;`,
                  explanations: [
                    "The WHERE clause uses a range on the clustered key.",
                    "The database can seek directly to employee_id = 100 and sequentially read forward.",
                    "This is much faster than scanning the entire table."
                  ]
                },
                outputExample: {
                  outputCode: `employee_id | last_name | first_name | hire_date\n-----------|-----------|------------|----------\n100        | Smith     | John       | 2020-01-15\n...        | ...       | ...        | ...\n200        | Jones     | Mary       | 2021-03-10`,
                  explanations: [
                    "The output shows rows in employee_id order.",
                    "No sorting is needed because the data is already physically ordered.",
                    "The database can return rows quickly without a full table scan."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "In an e-commerce database, orders are often queried by order_date range; a clustered index on order_date speeds up such reports.",
              "A user table with a clustered primary key on user_id allows fast retrieval of user profiles by ID.",
              "A log table where data is inserted sequentially and queried by timestamp uses a clustered index on timestamp to avoid fragmentation and speed up time-based queries."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Creating a clustered index on a frequently updated column.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE CLUSTERED INDEX idx_emp_name ON employees (last_name);`,
                    explanation: "Last names can change (e.g., after marriage), causing frequent updates to the clustering key, leading to page splits and fragmentation, degrading performance."
                  },
                  {
                    description: "Correct",
                    code: `CREATE CLUSTERED INDEX idx_emp_id ON employees (employee_id);`,
                    explanation: "Employee ID is static, unique, and narrow, making it an ideal clustering key that avoids unnecessary page splits."
                  }
                ]
              },
              {
                description: "Attempting to create multiple clustered indexes on the same table.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE CLUSTERED INDEX idx1 ON employees (employee_id);\nCREATE CLUSTERED INDEX idx2 ON employees (hire_date);`,
                    explanation: "A table can have only one clustered index because data can be physically sorted in only one way. The second creation will fail."
                  },
                  {
                    description: "Correct",
                    code: `CREATE CLUSTERED INDEX idx_emp_id ON employees (employee_id);\nCREATE NONCLUSTERED INDEX idx_hire_date ON employees (hire_date);`,
                    explanation: "Use a non-clustered index for additional search columns."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - Clustered and Nonclustered Indexes Described - https://learn.microsoft.com/en-us/sql/relational-databases/indexes/clustered-and-nonclustered-indexes-described",
              "MySQL 8.0 Reference Manual - InnoDB Indexes - https://dev.mysql.com/doc/refman/8.0/en/innodb-indexes.html",
              "PostgreSQL Documentation - CLUSTER - https://www.postgresql.org/docs/current/sql-cluster.html",
              "Oracle Database Concepts - Indexes and Index-Organized Tables - https://docs.oracle.com/en/database/oracle/oracle-database/21/cncpt/indexes-and-index-organized-tables.html"
            ]
          }
        ]
      },
      {
        title: "Non-Clustered Index",
        definitions: [
          "An index that stores a sorted order of key values and pointers to the actual data rows, without affecting the physical order of the table.",
          "A non-clustered index is a separate data structure (typically a B-tree) where leaf nodes contain index key values and a row locator (a pointer or the clustered index key) to locate the actual data row. The table data remains in its original order (heap or clustered). A table can have multiple non-clustered indexes.",
          "Think of a library catalog: the books on shelves are in a fixed order (like a clustered index), but the catalog cards are sorted by title or author, each card telling you where the book is located. You can have multiple catalogs for different search criteria."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Generic SQL standard syntax.",
                  code: `CREATE [UNIQUE] [NONCLUSTERED] INDEX index_name\nON table_name (column1 [ASC|DESC], column2 [ASC|DESC], ...)\n[INCLUDE (column_list)]\n[WHERE filter_condition];`,
                  explanations: [
                    "UNIQUE optional to enforce uniqueness.",
                    "NONCLUSTERED is default in many DBMS; can be omitted.",
                    "index_name is the name of the index.",
                    "ON table_name specifies the target table.",
                    "(column1, column2, ...) are the indexed columns (key columns).",
                    "INCLUDE adds non-key columns to the leaf level for covering queries (SQL Server, PostgreSQL).",
                    "WHERE creates a filtered index (partial index) on a subset of rows."
                  ]
                },
                {
                  description: "SQL Server: Create a non-clustered index with included columns.",
                  code: `CREATE NONCLUSTERED INDEX idx_emp_lastname\nON employees (last_name)\nINCLUDE (first_name, hire_date);`,
                  explanations: [
                    "Creates a non-clustered index on last_name.",
                    "The leaf nodes also store first_name and hire_date.",
                    "Queries filtering on last_name and selecting those columns can be answered entirely from the index.",
                    "Avoids a key lookup to the base table."
                  ]
                },
                {
                  description: "MySQL: Create a non-clustered index (InnoDB secondary index).",
                  code: `CREATE INDEX idx_emp_lastname ON employees (last_name);`,
                  explanations: [
                    "In MySQL, all non-primary indexes are secondary (non-clustered).",
                    "The leaf node stores the indexed column(s) and the primary key value.",
                    "To retrieve other columns, the engine performs a lookup using the primary key."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Create a non-clustered index and use it in a query.",
                codeExample: {
                  code: `CREATE NONCLUSTERED INDEX idx_emp_lastname ON employees (last_name);\nGO\nSELECT employee_id, first_name, last_name\nFROM employees\nWHERE last_name = 'Smith';`,
                  explanations: [
                    "Index on last_name allows quick lookup of all employees with that surname.",
                    "Without the index, the database would scan the entire table.",
                    "The query returns employee_id, first_name, last_name; a lookup may be needed if employee_id is not in the index (depending on clustered key)."
                  ]
                },
                outputExample: {
                  outputCode: `employee_id | first_name | last_name\n-----------|------------|----------\n101        | John       | Smith\n205        | Sarah      | Smith`,
                  explanations: [
                    "Two rows match the condition.",
                    "The index was used to find the rows quickly.",
                    "If a clustered index on employee_id exists, the non-clustered leaf contains employee_id as the locator, so no separate lookup is needed for employee_id."
                  ]
                }
              },
              {
                description: "Covering index example with INCLUDE (SQL Server).",
                codeExample: {
                  code: `CREATE NONCLUSTERED INDEX idx_emp_lastname_cover\nON employees (last_name)\nINCLUDE (first_name, hire_date);\nGO\nSELECT last_name, first_name, hire_date\nFROM employees\nWHERE last_name LIKE 'S%';`,
                  explanations: [
                    "The index covers all columns in the SELECT and WHERE clauses.",
                    "The database can satisfy the query entirely from the index without accessing the base table.",
                    "This eliminates key lookups and improves performance.",
                    "LIKE 'S%' can use the index because it's a prefix search."
                  ]
                },
                outputExample: {
                  outputCode: `last_name | first_name | hire_date\n----------|------------|----------\nSmith     | John       | 2020-01-15\nStone     | Emily      | 2019-05-20`,
                  explanations: [
                    "All returned columns come from the index leaf pages.",
                    "The execution plan would show an Index Seek (not a table scan).",
                    "Even though hire_date is not part of the key, it is stored in the leaf and can be returned."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "A customer table frequently queried by email address benefits from a unique non-clustered index on email for fast login checks.",
              "A product table with non-clustered indexes on category and price to support product filtering and sorting in an online store.",
              "A reporting table where queries filter by multiple dimensions often uses several non-clustered indexes to avoid full table scans."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Creating too many non-clustered indexes on a write-heavy table.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE INDEX idx1 ON orders (customer_id);\nCREATE INDEX idx2 ON orders (order_date);\nCREATE INDEX idx3 ON orders (status);\nCREATE INDEX idx4 ON orders (total_amount);\nCREATE INDEX idx5 ON orders (shipping_address);`,
                    explanation: "Each index adds overhead on every INSERT/UPDATE/DELETE. This can severely slow down write operations and consume excessive disk space."
                  },
                  {
                    description: "Correct",
                    code: `CREATE INDEX idx_orders_customer_date ON orders (customer_id, order_date);\nCREATE INDEX idx_orders_status ON orders (status) WHERE status = 'open';`,
                    explanation: "Combine columns into composite indexes and use filtered indexes to cover only necessary queries, reducing the number of indexes and write overhead."
                  }
                ]
              },
              {
                description: "Using non-covering index leads to excessive key lookups.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE INDEX idx_emp_lastname ON employees (last_name);\nSELECT employee_id, first_name, last_name, hire_date, salary\nFROM employees\nWHERE last_name = 'Smith';`,
                    explanation: "The index only contains last_name and the clustered key. To return other columns, the database must perform a lookup for each row, which can be costly if many rows match."
                  },
                  {
                    description: "Correct",
                    code: `CREATE INDEX idx_emp_lastname_cover ON employees (last_name) INCLUDE (first_name, hire_date, salary);\nSELECT employee_id, first_name, last_name, hire_date, salary\nFROM employees\nWHERE last_name = 'Smith';`,
                    explanation: "The INCLUDE columns are stored in the leaf, allowing the query to be satisfied entirely from the index, avoiding lookups."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - Nonclustered Indexes - https://learn.microsoft.com/en-us/sql/relational-databases/indexes/clustered-and-nonclustered-indexes-described#nonclustered",
              "MySQL 8.0 Reference Manual - How MySQL Uses Indexes - https://dev.mysql.com/doc/refman/8.0/en/mysql-indexes.html",
              "PostgreSQL Documentation - Index Types - https://www.postgresql.org/docs/current/indexes-types.html",
              "Oracle Database SQL Language Reference - CREATE INDEX - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/CREATE-INDEX.html"
            ]
          }
        ]
      },
      {
        title: "Unique Index",
        definitions: [
          "An index that enforces uniqueness on the indexed column(s), preventing duplicate values.",
          "A unique index is a special type of index that ensures all values in the indexed column (or combination of columns) are distinct. It is implemented as a constraint (UNIQUE constraint) or an explicit unique index. Internally it uses a B-tree or hash structure with additional uniqueness checks during insert/update.",
          "It's like a social security number: no two people should have the same number, so the system uses that uniqueness to quickly find a person and also to prevent duplicates."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Generic SQL standard: create a unique index.",
                  code: `CREATE UNIQUE INDEX index_name ON table_name (column1, column2, ...);`,
                  explanations: [
                    "CREATE UNIQUE INDEX specifies a unique index.",
                    "index_name is the name of the index.",
                    "ON table_name (column1, ...) lists the columns that must be unique together.",
                    "An error occurs if existing data violates uniqueness."
                  ]
                },
                {
                  description: "SQL Server: Unique non-clustered index with included columns.",
                  code: `CREATE UNIQUE NONCLUSTERED INDEX idx_emp_email ON employees (email);`,
                  explanations: [
                    "Creates a unique non-clustered index on email.",
                    "No two employees can have the same email.",
                    "The index helps quickly find an employee by email."
                  ]
                },
                {
                  description: "MySQL: Unique index via CREATE TABLE or ALTER.",
                  code: `ALTER TABLE employees ADD UNIQUE INDEX idx_emp_email (email);`,
                  explanations: [
                    "Adds a unique index on the email column.",
                    "Equivalent to ADD CONSTRAINT UNIQUE.",
                    "Duplicates will be rejected."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Create a unique index and test with duplicate insertion.",
                codeExample: {
                  code: `CREATE TABLE users (\n  user_id INT PRIMARY KEY,\n  username VARCHAR(50),\n  email VARCHAR(100)\n);\nCREATE UNIQUE INDEX idx_users_email ON users (email);\nINSERT INTO users (user_id, username, email) VALUES (1, 'alice', 'alice@example.com');\nINSERT INTO users (user_id, username, email) VALUES (2, 'bob', 'alice@example.com'); -- duplicate email`,
                  explanations: [
                    "Create a users table with primary key on user_id.",
                    "Create a unique index on email.",
                    "First insert succeeds.",
                    "Second insert attempts to insert the same email, violating uniqueness."
                  ]
                },
                outputExample: {
                  outputCode: `(First insert) Query OK, 1 row affected.\n(Second insert) ERROR: duplicate key value violates unique constraint "idx_users_email"`,
                  explanations: [
                    "The first insert is successful.",
                    "The second insert fails because email 'alice@example.com' already exists.",
                    "The unique index prevents data corruption."
                  ]
                }
              },
              {
                description: "Using unique index for fast lookup by email.",
                codeExample: {
                  code: `SELECT user_id, username FROM users WHERE email = 'alice@example.com';`,
                  explanations: [
                    "The unique index on email allows the database to find the row quickly.",
                    "Since email is unique, the query returns at most one row.",
                    "Without the index, a full table scan would occur."
                  ]
                },
                outputExample: {
                  outputCode: `user_id | username\n--------|---------\n1       | alice`,
                  explanations: [
                    "One row is returned.",
                    "The query used the unique index to perform an equality seek.",
                    "The result is deterministic due to uniqueness."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "User accounts table: unique index on username or email to prevent duplicate registrations.",
              "Product catalog: unique index on SKU to ensure each product has a distinct identifier.",
              "Order table: unique index on order_number for business rule enforcement and quick retrieval."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Trying to create a unique index on a column with existing duplicates.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE UNIQUE INDEX idx_emp_email ON employees (email);\n-- Assume employees table already has two rows with email 'test@example.com'`,
                    explanation: "The CREATE INDEX statement will fail because the existing data violates the uniqueness constraint.",
                  },
                  {
                    description: "Correct",
                    code: `-- First, remove or merge duplicates\nDELETE FROM employees WHERE employee_id NOT IN (\n  SELECT MIN(employee_id) FROM employees GROUP BY email\n);\n-- Then create unique index\nCREATE UNIQUE INDEX idx_emp_email ON employees (email);`,
                    explanation: "Clean the duplicates before creating the unique index to avoid the error."
                  }
                ]
              },
              {
                description: "Assuming a unique index on (col1, col2) enforces uniqueness on each column separately.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE UNIQUE INDEX idx_name ON employees (first_name, last_name);\nINSERT INTO employees (first_name, last_name) VALUES ('John', 'Smith');\nINSERT INTO employees (first_name, last_name) VALUES ('John', 'Doe'); -- This is allowed\nINSERT INTO employees (first_name, last_name) VALUES ('Jane', 'Smith'); -- Also allowed`,
                    explanation: "The unique index only prevents duplicates of the pair (first_name, last_name). Individual columns can repeat.",
                  },
                  {
                    description: "Correct",
                    code: `CREATE UNIQUE INDEX idx_first_name ON employees (first_name);\nCREATE UNIQUE INDEX idx_last_name ON employees (last_name);`,
                    explanation: "Create separate unique indexes on each column if you need each to be unique."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - Create Unique Indexes - https://learn.microsoft.com/en-us/sql/relational-databases/indexes/create-unique-indexes",
              "MySQL 8.0 Reference Manual - CREATE INDEX Statement - https://dev.mysql.com/doc/refman/8.0/en/create-index.html",
              "PostgreSQL Documentation - Unique Indexes - https://www.postgresql.org/docs/current/indexes-unique.html",
              "Oracle Database SQL Language Reference - CREATE INDEX - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/CREATE-INDEX.html"
            ]
          }
        ]
      },
      {
        title: "Composite Index",
        definitions: [
          "An index that includes two or more columns in a single index structure.",
          "A composite index (also called a concatenated or multi-column index) is an index built on multiple columns of a table. The order of columns matters: the index is sorted by the first column, then the second, and so on. It can efficiently serve queries that filter, sort, or group by a prefix of the indexed columns.",
          "Think of a phone book that is sorted by last name, then first name. It's great for looking up everyone with a certain last name, and then you can quickly find the first name within that group. But it's not helpful if you only know the first name."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Generic SQL: create a composite index.",
                  code: `CREATE INDEX index_name ON table_name (column1, column2, column3);`,
                  explanations: [
                    "Lists multiple columns in parentheses.",
                    "Order matters: index is sorted by column1, then column2, then column3.",
                    "Can be unique by adding UNIQUE keyword.",
                    "Can specify ASC/DESC per column in some DBMS."
                  ]
                },
                {
                  description: "SQL Server: Composite index with sort order.",
                  code: `CREATE INDEX idx_emp_name ON employees (last_name ASC, first_name DESC);`,
                  explanations: [
                    "Creates an index on last_name ascending, then first_name descending.",
                    "Useful for queries with ORDER BY last_name ASC, first_name DESC.",
                    "The order must match the query's ORDER BY to avoid sorting."
                  ]
                },
                {
                  description: "MySQL: Composite index for a query with WHERE and ORDER BY.",
                  code: `CREATE INDEX idx_order_customer_date ON orders (customer_id, order_date);`,
                  explanations: [
                    "Index on customer_id then order_date.",
                    "Queries filtering on customer_id and ordering by order_date can use this index.",
                    "Also useful for joins on customer_id."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Composite index used for a prefix query.",
                codeExample: {
                  code: `CREATE INDEX idx_emp_dept_salary ON employees (department_id, salary);\nSELECT employee_id, salary FROM employees WHERE department_id = 10 AND salary > 50000;`,
                  explanations: [
                    "Index on (department_id, salary) allows filtering on department_id first (prefix).",
                    "Then salary range within that department.",
                    "The query can also use the index for sorting if ORDER BY salary."
                  ]
                },
                outputExample: {
                  outputCode: `employee_id | salary\n-----------|--------\n15         | 60000\n23         | 75000\n...`,
                  explanations: [
                    "Rows are returned quickly because the index narrows down to department 10, then scans the salary range within.",
                    "No full table scan needed."
                  ]
                }
              },
              {
                description: "Composite index with ORDER BY matching index order.",
                codeExample: {
                  code: `CREATE INDEX idx_emp_name ON employees (last_name, first_name);\nSELECT last_name, first_name FROM employees ORDER BY last_name, first_name;`,
                  explanations: [
                    "The index is already sorted by last_name, then first_name.",
                    "The ORDER BY clause matches the index order exactly.",
                    "The database can return rows in order without an additional sort step."
                  ]
                },
                outputExample: {
                  outputCode: `last_name | first_name\n----------|-----------\nAdams     | John\nAdams     | Mary\nBrown     | Alice\n...`,
                  explanations: [
                    "Output is sorted as requested.",
                    "Because the index provides the ordering, the execution plan does not include a SORT operator.",
                    "This is efficient for large result sets."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "An e-commerce order table with composite index on (customer_id, order_date) to fetch a customer's orders sorted by date.",
              "A log table with composite index on (application_name, timestamp) to query logs for a specific app within a time range.",
              "An employee table with composite index on (department_id, last_name) for department-wise phonebook sorting."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Creating a composite index with columns in wrong order for the query.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE INDEX idx_order_customer_date ON orders (order_date, customer_id);\nSELECT * FROM orders WHERE customer_id = 123;`,
                    explanation: "The query filters only on customer_id, but the index starts with order_date, so the index cannot be used efficiently (would need to scan entire index).",
                  },
                  {
                    description: "Correct",
                    code: `CREATE INDEX idx_order_customer_date ON orders (customer_id, order_date);`,
                    explanation: "Now the leading column is customer_id, so the query can seek directly on customer_id = 123."
                  }
                ]
              },
              {
                description: "Including too many columns in a composite index.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE INDEX idx_wide ON employees (last_name, first_name, department_id, salary, hire_date, email, phone);`,
                    explanation: "The index becomes very large, and write operations become slow. Queries rarely use all columns together, so it's inefficient.",
                  },
                  {
                    description: "Correct",
                    code: `CREATE INDEX idx_emp_name_dept ON employees (last_name, first_name, department_id);\nCREATE INDEX idx_emp_salary ON employees (salary);`,
                    explanation: "Create narrower composite indexes for common query patterns and separate indexes for other columns as needed."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - Index with Included Columns - https://learn.microsoft.com/en-us/sql/relational-databases/indexes/create-indexes-with-included-columns",
              "MySQL 8.0 Reference Manual - Multiple-Column Indexes - https://dev.mysql.com/doc/refman/8.0/en/multiple-column-indexes.html",
              "PostgreSQL Documentation - Multicolumn Indexes - https://www.postgresql.org/docs/current/indexes-multicolumn.html",
              "Oracle Database SQL Tuning Guide - Composite Indexes - https://docs.oracle.com/en/database/oracle/oracle-database/21/tgsql/indexes-and-index-organized-tables.html"
            ]
          }
        ]
      },
      {
        title: "Covering Index",
        definitions: [
          "An index that contains all columns required by a query, so the database can satisfy the query entirely from the index without accessing the base table.",
          "A covering index is not a separate index type but a property of an index (typically non-clustered) where the index key plus included columns (or just the key) contain all columns referenced in a query's SELECT, WHERE, JOIN, ORDER BY, and GROUP BY. When a query is 'covered', the database can perform an index-only scan, avoiding key/RID lookups.",
          "Imagine you have a cheat sheet that has all the answers you need for an exam. You don't have to refer to the textbook because the cheat sheet has everything. Similarly, a covering index has all the data the query needs, so it doesn't need to go to the main table."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "SQL Server / PostgreSQL: Index with INCLUDE columns.",
                  code: `CREATE INDEX idx_covering ON table_name (key_col1, key_col2)\nINCLUDE (select_col1, select_col2);`,
                  explanations: [
                    "key_col1 and key_col2 are part of the index key and used for searching and sorting.",
                    "select_col1 and select_col2 are stored in the leaf but not part of the B-tree ordering.",
                    "Queries that filter on key columns and select included columns can be covered."
                  ]
                },
                {
                  description: "MySQL: Composite index covering all needed columns.",
                  code: `CREATE INDEX idx_covering ON employees (last_name, first_name, hire_date);`,
                  explanations: [
                    "All columns are part of the key (no INCLUDE support).",
                    "A query selecting only last_name, first_name, hire_date and filtering on last_name can be covered.",
                    "The order of columns should match the WHERE clause."
                  ]
                },
                {
                  description: "PostgreSQL: Covering index with INCLUDE (version 11+).",
                  code: `CREATE INDEX idx_covering ON employees (last_name) INCLUDE (first_name, hire_date);`,
                  explanations: [
                    "Index key is last_name.",
                    "Leaf nodes store first_name and hire_date.",
                    "Query filtering on last_name and selecting those columns is covered."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Covering index eliminates key lookup (SQL Server).",
                codeExample: {
                  code: `-- Without covering index\nCREATE NONCLUSTERED INDEX idx_emp_lastname ON employees (last_name);\nSELECT last_name, first_name, hire_date FROM employees WHERE last_name = 'Smith';`,
                  explanations: [
                    "The index only contains last_name and the clustered key.",
                    "To return first_name and hire_date, the database must perform a lookup to the base table for each matching row.",
                    "This is inefficient if many rows match."
                  ]
                },
                outputExample: {
                  outputCode: `Execution plan: Index Seek on idx_emp_lastname + Key Lookup (Clustered) for each row.`,
                  explanations: [
                    "The plan shows a key lookup, indicating extra I/O.",
                    "Performance may degrade with many matching rows."
                  ]
                }
              },
              {
                description: "With covering index (SQL Server).",
                codeExample: {
                  code: `CREATE NONCLUSTERED INDEX idx_emp_lastname_cover ON employees (last_name) INCLUDE (first_name, hire_date);\nSELECT last_name, first_name, hire_date FROM employees WHERE last_name = 'Smith';`,
                  explanations: [
                    "Now the index leaf contains all needed columns.",
                    "The query can be satisfied entirely from the index.",
                    "No key lookup is needed."
                  ]
                },
                outputExample: {
                  outputCode: `Execution plan: Index Seek on idx_emp_lastname_cover only.`,
                  explanations: [
                    "The plan shows only an index seek, no lookup.",
                    "This reduces I/O and improves response time."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Reporting queries that select a few columns for a large number of rows use covering indexes to avoid expensive lookups.",
              "High-traffic login page queries that only need user_id and password_hash can be covered by an index on username including password_hash.",
              "Dashboard widgets that aggregate data (e.g., COUNT, SUM) on indexed columns benefit from covering indexes to read only the index."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Not including all selected columns in the covering index.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE INDEX idx_emp_lastname ON employees (last_name);\nSELECT last_name, first_name, salary FROM employees WHERE last_name = 'Smith';`,
                    explanation: "The index only has last_name; first_name and salary are not in the index, so a lookup is required, defeating the purpose of a covering index.",
                  },
                  {
                    description: "Correct",
                    code: `CREATE INDEX idx_emp_lastname_cover ON employees (last_name) INCLUDE (first_name, salary);`,
                    explanation: "Now all selected columns are in the index leaf, enabling covering."
                  }
                ]
              },
              {
                description: "Using INCLUDE columns in WHERE clause and expecting index seek.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE INDEX idx_cover ON employees (last_name) INCLUDE (first_name);\nSELECT * FROM employees WHERE last_name = 'Smith' AND first_name = 'John';`,
                    explanation: "first_name is only an included column, not part of the key, so the database cannot use it for an index seek. It may still filter after retrieving last_name matches, but efficiency is lower.",
                  },
                  {
                    description: "Correct",
                    code: `CREATE INDEX idx_cover ON employees (last_name, first_name);\nSELECT * FROM employees WHERE last_name = 'Smith' AND first_name = 'John';`,
                    explanation: "Make first_name a key column to allow efficient seek on both columns."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - Create Indexes with Included Columns - https://learn.microsoft.com/en-us/sql/relational-databases/indexes/create-indexes-with-included-columns",
              "PostgreSQL Documentation - Index-Only Scans and Covering Indexes - https://www.postgresql.org/docs/current/indexes-index-only-scans.html",
              "MySQL 8.0 Reference Manual - Covering Indexes - https://dev.mysql.com/doc/refman/8.0/en/covering-indexes.html",
              "Oracle Database SQL Tuning Guide - Using Indexes to Avoid Table Access - https://docs.oracle.com/en/database/oracle/oracle-database/21/tgsql/indexes-and-index-organized-tables.html"
            ]
          }
        ]
      },
      {
        title: "Filtered Index",
        definitions: [
          "An index that contains only a subset of rows from a table, based on a filter predicate.",
          "A filtered index (also known as a partial index in PostgreSQL) is a non-clustered index that is built only on rows that satisfy a WHERE condition. It reduces index size and improves performance for queries that target that subset. It also allows unique constraints on a subset of data (e.g., allowing multiple NULLs but unique non-null values).",
          "Imagine you have a large filing cabinet with documents, but you only frequently access documents from the current year. Instead of creating an index for all documents, you create an index only for this year's documents. It's smaller and faster because it ignores old files."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "SQL Server: Filtered index on active employees only.",
                  code: `CREATE NONCLUSTERED INDEX idx_active_emp_email\nON employees (email)\nWHERE status = 'active';`,
                  explanations: [
                    "Creates an index on email, but only for rows where status = 'active'.",
                    "The index will be much smaller if many employees are inactive.",
                    "Queries that filter on email AND status = 'active' can use this index efficiently."
                  ]
                },
                {
                  description: "PostgreSQL: Partial index on large orders.",
                  code: `CREATE INDEX idx_large_orders ON orders (order_total)\nWHERE order_total > 10000;`,
                  explanations: [
                    "Indexes only orders with total > 10000.",
                    "Queries that ask for large orders can use this index.",
                    "The index is small, so maintenance is cheap."
                  ]
                },
                {
                  description: "Unique filtered index (SQL Server) allowing multiple NULLs but unique non-NULL emails.",
                  code: `CREATE UNIQUE NONCLUSTERED INDEX idx_unique_email_not_null\nON users (email)\nWHERE email IS NOT NULL;`,
                  explanations: [
                    "Allows multiple rows with NULL email.",
                    "Enforces uniqueness only among non-NULL email values.",
                    "Useful when email is optional but must be unique when provided."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Filtered index improves query performance on active users.",
                codeExample: {
                  code: `-- Without filtered index (full table index)\nCREATE INDEX idx_users_email ON users (email);\nSELECT email FROM users WHERE status = 'active' AND email = 'test@example.com';`,
                  explanations: [
                    "The full index includes all rows, so searching for email also scans through inactive rows (though index seek on email still works, but index is larger).",
                    "The query must also filter on status after finding the email, but if email is unique, it's fine; however, if email is not unique, extra filtering is needed."
                  ]
                },
                outputExample: {
                  outputCode: `Execution plan: Index Seek on idx_users_email, then residual predicate on status.`,
                  explanations: [
                    "The index is larger and may cause more pages to be read.",
                    "Extra filtering step adds CPU overhead."
                  ]
                }
              },
              {
                description: "With filtered index on active users.",
                codeExample: {
                  code: `CREATE INDEX idx_active_users_email ON users (email) WHERE status = 'active';\nSELECT email FROM users WHERE status = 'active' AND email = 'test@example.com';`,
                  explanations: [
                    "The filtered index only contains active users.",
                    "The query's WHERE clause exactly matches the filter plus the email condition.",
                    "The database can use the smaller index directly."
                  ]
                },
                outputExample: {
                  outputCode: `Execution plan: Index Seek on idx_active_users_email.`,
                  explanations: [
                    "Smaller index means fewer I/O operations.",
                    "No residual predicate needed because all rows in the index are already active."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "An e-commerce database with a large orders table; a filtered index on orders where status = 'pending' to speed up order processing queries.",
              "A user table with a unique filtered index on email where email IS NOT NULL to allow multiple users without email but enforce uniqueness for those who provide one.",
              "A log table where only recent entries (last 7 days) are queried; a filtered index on timestamp WHERE timestamp > CURRENT_DATE - 7 (but requires maintenance to keep filter updated)."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Query does not include the filter predicate, so filtered index is not used.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE INDEX idx_active_users_email ON users (email) WHERE status = 'active';\nSELECT email FROM users WHERE email = 'test@example.com';`,
                    explanation: "The query lacks the status = 'active' condition, so the optimizer cannot use the filtered index. It will either use another index or do a full scan.",
                  },
                  {
                    description: "Correct",
                    code: `SELECT email FROM users WHERE status = 'active' AND email = 'test@example.com';`,
                    explanation: "Including the filter condition allows the optimizer to use the filtered index."
                  }
                ]
              },
              {
                description: "Using a non-deterministic function in the filter predicate.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE INDEX idx_recent_orders ON orders (order_date) WHERE order_date > GETDATE() - 7;`,
                    explanation: "GETDATE() is non-deterministic and changes, making the filter predicate invalid for index creation (SQL Server).",
                  },
                  {
                    description: "Correct",
                    code: `-- Use a fixed date or maintain a computed column\nCREATE INDEX idx_recent_orders ON orders (order_date) WHERE order_date > '2023-01-01';`,
                    explanation: "A static date is deterministic, though you may need to update the index periodically."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - Create Filtered Indexes - https://learn.microsoft.com/en-us/sql/relational-databases/indexes/create-filtered-indexes",
              "PostgreSQL Documentation - Partial Indexes - https://www.postgresql.org/docs/current/indexes-partial.html",
              "Oracle Database SQL Tuning Guide - Function-Based and Filtered Indexes (no direct equivalent, but can use virtual columns) - https://docs.oracle.com/en/database/oracle/oracle-database/21/tgsql/indexes-and-index-organized-tables.html",
              "MySQL (no native support; workaround using generated columns) - https://dev.mysql.com/doc/refman/8.0/en/create-table-secondary-indexes.html"
            ]
          }
        ]
      },
      {
        title: "Full-Text Index",
        definitions: [
          "An index that enables efficient searching of words and phrases within large text columns.",
          "A full-text index is a specialized index used by full-text search engines to support linguistic searches, such as word matching, phrase matching, stemming, synonyms, and proximity searches. It stores tokenized words and their positions, allowing fast retrieval of documents containing specific terms.",
          "It's like the index in the back of a textbook that lists every occurrence of a term with page numbers. You can quickly find all pages where 'photosynthesis' appears without reading every page."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "SQL Server: Create a full-text catalog and index.",
                  code: `CREATE FULLTEXT CATALOG ft_catalog AS DEFAULT;\nGO\nCREATE FULLTEXT INDEX ON articles (title, body)\nKEY INDEX PK_articles\nWITH STOPLIST = SYSTEM;`,
                  explanations: [
                    "Create a full-text catalog to store full-text indexes.",
                    "Create a full-text index on columns title and body of table articles.",
                    "KEY INDEX PK_articles specifies the unique index to use as the key.",
                    "WITH STOPLIST = SYSTEM uses default stop words."
                  ]
                },
                {
                  description: "MySQL: Create full-text index.",
                  code: `ALTER TABLE articles ADD FULLTEXT INDEX ft_articles (title, body);`,
                  explanations: [
                    "Adds a FULLTEXT index on the specified columns.",
                    "Only works on MyISAM (older) and InnoDB (MySQL 5.6+) tables.",
                    "Requires the table to have a FULLTEXT index to use MATCH ... AGAINST."
                  ]
                },
                {
                  description: "PostgreSQL: Full-text search using GIN index.",
                  code: `CREATE INDEX idx_articles_fts ON articles USING GIN (to_tsvector('english', title || ' ' || body));`,
                  explanations: [
                    "Create a GIN index on the output of to_tsvector.",
                    "Requires an expression that converts text to tsvector.",
                    "Queries use @@ operator with tsquery."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Create a full-text index and search using CONTAINS (SQL Server).",
                codeExample: {
                  code: `CREATE FULLTEXT CATALOG ft_catalog AS DEFAULT;\nCREATE FULLTEXT INDEX ON articles (title, body) KEY INDEX PK_articles;\nGO\nSELECT article_id, title\nFROM articles\nWHERE CONTAINS(body, 'database');`,
                  explanations: [
                    "After creating the full-text index, we can use CONTAINS to search for a word.",
                    "The search is case-insensitive and matches any occurrence of 'database'.",
                    "The result returns articles that contain the word in the body."
                  ]
                },
                outputExample: {
                  outputCode: `article_id | title\n-----------|--------------------------\n1          | Introduction to SQL\n2          | Advanced Database Design`,
                  explanations: [
                    "Articles 1 and 2 contain the word 'database' in their body.",
                    "The full-text index allowed quick retrieval without scanning all rows."
                  ]
                }
              },
              {
                description: "MySQL full-text search with MATCH ... AGAINST.",
                codeExample: {
                  code: `ALTER TABLE articles ADD FULLTEXT INDEX ft_articles (title, body);\nSELECT article_id, title\nFROM articles\nWHERE MATCH(title, body) AGAINST('database' IN NATURAL LANGUAGE MODE);`,
                  explanations: [
                    "Creates full-text index.",
                    "MATCH ... AGAINST performs full-text search.",
                    "Returns rows where the term 'database' appears in title or body."
                  ]
                },
                outputExample: {
                  outputCode: `article_id | title\n-----------|--------------------------\n1          | Introduction to SQL\n2          | Advanced Database Design`,
                  explanations: [
                    "Similar result to SQL Server example.",
                    "The full-text index enables fast word search."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Blog platform: full-text index on post content to enable keyword search across millions of posts.",
              "E-commerce site: full-text index on product descriptions for search bar functionality.",
              "Document management system: full-text index on document text to find files containing specific terms or phrases."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Creating full-text index without a unique key index.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `CREATE FULLTEXT INDEX ON articles (body) KEY INDEX PK_articles; -- if PK_articles does not exist`,
                    explanation: "The KEY INDEX clause must reference an existing unique index. If missing, the creation fails.",
                  },
                  {
                    description: "Correct",
                    code: `CREATE UNIQUE INDEX idx_articles_id ON articles (article_id);\nCREATE FULLTEXT INDEX ON articles (body) KEY INDEX idx_articles_id;`,
                    explanation: "First create a unique index, then reference it as the key."
                  }
                ]
              },
              {
                description: "Using LIKE '%word%' instead of full-text search.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT * FROM articles WHERE body LIKE '%database%';`,
                    explanation: "This performs a full table scan, which is slow on large tables. Full-text index is not used.",
                  },
                  {
                    description: "Correct",
                    code: `SELECT * FROM articles WHERE CONTAINS(body, 'database');`,
                    explanation: "Uses full-text index for fast word search."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "Microsoft SQL Server Documentation - Full-Text Search - https://learn.microsoft.com/en-us/sql/relational-databases/search/full-text-search",
              "MySQL 8.0 Reference Manual - Full-Text Search Functions - https://dev.mysql.com/doc/refman/8.0/en/fulltext-search.html",
              "PostgreSQL Documentation - Full-Text Search - https://www.postgresql.org/docs/current/textsearch.html",
              "Oracle Database Documentation - Oracle Text - https://docs.oracle.com/en/database/oracle/oracle-database/21/ccapp/using-oracle-text.html"
            ]
          }
        ]
      }
    ]
  }
]