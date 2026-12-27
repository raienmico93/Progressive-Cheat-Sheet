import { type Components } from "../../../../components/Documentation"

export const SQLDataIntegrity: Components[] = [
    {
        title: "SQL Data Integrity",
        definitions: [
            "SQL Data Integrity refers to the accuracy, consistency, and reliability of data stored in a relational database, enforced through constraints and rules.",
            "A set of declarative and procedural mechanisms that maintain the correctness and validity of data by restricting what values can be entered, ensuring uniqueness, preserving relationships, and applying business-specific rules.",
            "It's like setting up guardrails and checkpoints in your database so that bad data cannot get in or mess up the relationships between tables."
        ],
        lists: [
            // Core Concepts / Features
            {
                title: "Domain Integrity",
                definitions: [
                    "Domain integrity ensures that all values in a database column are valid according to a defined set of rules, such as data type, format, and range.",
                    "Enforced through column-level constraints including data type specification, NOT NULL, DEFAULT, and CHECK constraints that restrict the permissible values in a column to a specific domain (a set of atomic values).",
                    "It's like putting a label on a box saying 'only numbers between 1 and 100' – any other value is rejected."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General column constraints in CREATE TABLE",
                                    code: "CREATE TABLE table_name (\n    column1 DATA_TYPE [CONSTRAINT constraint_name] CONSTRAINT_TYPE,\n    column2 DATA_TYPE [DEFAULT default_value] [NOT NULL],\n    ...\n    [CONSTRAINT constraint_name] CHECK (condition)\n);",
                                    explanations: [
                                        "DATA_TYPE restricts the kind of values (e.g., INT, VARCHAR(50)).",
                                        "NOT NULL prevents NULL values.",
                                        "DEFAULT provides a value when none is specified.",
                                        "CHECK (condition) enforces a boolean condition on the column or table."
                                    ]
                                },
                                {
                                    description: "Adding constraints to existing table (ALTER TABLE)",
                                    code: "ALTER TABLE table_name\n    ADD CONSTRAINT constraint_name CHECK (column_name > 0);\n\nALTER TABLE table_name\n    ALTER COLUMN column_name SET NOT NULL;",
                                    explanations: [
                                        "ADD CONSTRAINT adds a new CHECK constraint.",
                                        "ALTER COLUMN SET NOT NULL modifies nullability (syntax varies by DBMS)."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Create table with domain constraints",
                                codeExamples: [
                                    {
                                        description: "Table employees with domain rules",
                                        code: "-- Create table with domain constraints\nCREATE TABLE employees (\n    employee_id INT PRIMARY KEY,\n    first_name VARCHAR(50) NOT NULL,\n    last_name VARCHAR(50) NOT NULL,\n    email VARCHAR(100) UNIQUE NOT NULL,\n    age INT CHECK (age >= 18 AND age <= 65),\n    hire_date DATE DEFAULT CURRENT_DATE,\n    status VARCHAR(20) DEFAULT 'Active' CHECK (status IN ('Active', 'On Leave', 'Terminated'))\n);",
                                        explanations: [
                                            "employee_id is primary key but also NOT NULL implicitly.",
                                            "first_name and last_name cannot be NULL.",
                                            "email must be unique and not null.",
                                            "age must be between 18 and 65; CHECK constraint enforces.",
                                            "hire_date defaults to current date if not provided.",
                                            "status defaults to 'Active' and must be one of the listed values."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Table created.",
                                    explanations: [
                                        "DDL statement executes successfully.",
                                        "The table now has domain constraints active."
                                    ]
                                },
                                explanations: [
                                    "Domain integrity is enforced at creation time.",
                                    "Any future INSERT or UPDATE violating these constraints will be rejected."
                                ]
                            },
                            {
                                description: "Inserting valid and invalid data",
                                codeExamples: [
                                    {
                                        description: "Valid insert",
                                        code: "INSERT INTO employees (employee_id, first_name, last_name, email, age)\nVALUES (1, 'John', 'Doe', 'john.doe@example.com', 30);",
                                        explanations: [
                                            "All values satisfy domain constraints.",
                                            "age=30 is within 18-65.",
                                            "email unique and not null.",
                                            "hire_date and status use defaults."
                                        ]
                                    },
                                    {
                                        description: "Invalid insert (age out of range)",
                                        code: "INSERT INTO employees (employee_id, first_name, last_name, email, age)\nVALUES (2, 'Jane', 'Smith', 'jane.smith@example.com', 17);",
                                        explanations: [
                                            "age=17 violates CHECK (age >= 18).",
                                            "DBMS will reject the insert.",
                                            "No row is added."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "-- For invalid insert:\nERROR: new row for relation \"employees\" violates check constraint \"employees_age_check\"\nDETAIL: Failing row contains (2, Jane, Smith, jane.smith@example.com, 17, 2025-01-01, Active).",
                                    explanations: [
                                        "Error message shows the constraint name and failing row.",
                                        "This helps identify which domain rule was violated."
                                    ]
                                },
                                explanations: [
                                    "Domain integrity prevents invalid data from entering.",
                                    "Constraint names are useful for debugging."
                                ]
                            },
                            {
                                description: "Altering table to add CHECK constraint",
                                codeExamples: [
                                    {
                                        description: "Add a constraint to ensure salary > 0",
                                        code: "-- Add salary column and a check constraint\nALTER TABLE employees\n    ADD COLUMN salary DECIMAL(10,2);\n\nALTER TABLE employees\n    ADD CONSTRAINT salary_positive CHECK (salary > 0);",
                                        explanations: [
                                            "First adds a new column salary (nullable by default).",
                                            "Then adds a CHECK constraint to ensure salary is positive when provided.",
                                            "Existing rows are validated; if any violate, the ALTER fails."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "ALTER TABLE",
                                    explanations: [
                                        "Command succeeds if existing data complies or column is empty.",
                                        "Now any future insert with salary <= 0 will fail."
                                    ]
                                },
                                explanations: [
                                    "Domain constraints can be added after table creation.",
                                    "Adding constraints checks existing data for compliance."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Enforcing age restrictions on user registration (e.g., minimum age 18).",
                            "Ensuring email addresses follow a basic pattern using REGEXP or LIKE.",
                            "Setting default order status to 'Pending' and restricting to allowed statuses.",
                            "Preventing negative quantities in inventory columns."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Violating CHECK constraint",
                                codeExamples: [
                                    {
                                        description: "Incorrect: inserting age below allowed range",
                                        code: "INSERT INTO employees (employee_id, first_name, last_name, email, age)\nVALUES (3, 'Bob', 'Brown', 'bob@example.com', 16);",
                                        explanations: [
                                            "age=16 violates CHECK (age >= 18).",
                                            "Error: check constraint violation.",
                                            "Fix: either correct age or adjust constraint."
                                        ]
                                    },
                                    {
                                        description: "Corrected: insert valid age",
                                        code: "INSERT INTO employees (employee_id, first_name, last_name, email, age)\nVALUES (3, 'Bob', 'Brown', 'bob@example.com', 25);",
                                        explanations: [
                                            "Now age is within range.",
                                            "Insert succeeds."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always validate data against domain constraints before inserting."
                                ]
                            },
                            {
                                description: "NULL violation in NOT NULL column",
                                codeExamples: [
                                    {
                                        description: "Incorrect: omitting first_name",
                                        code: "INSERT INTO employees (employee_id, last_name, email, age)\nVALUES (4, 'Taylor', 'taylor@example.com', 28);",
                                        explanations: [
                                            "first_name is NOT NULL but omitted.",
                                            "Error: null value in column \"first_name\" violates not-null constraint."
                                        ]
                                    },
                                    {
                                        description: "Corrected: provide all required columns",
                                        code: "INSERT INTO employees (employee_id, first_name, last_name, email, age)\nVALUES (4, 'Sam', 'Taylor', 'taylor@example.com', 28);",
                                        explanations: [
                                            "All NOT NULL columns have values.",
                                            "Insert succeeds."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Be aware of NOT NULL constraints; either supply values or use DEFAULT."
                                ]
                            },
                            {
                                description: "Using CHECK with unsupported subquery",
                                codeExamples: [
                                    {
                                        description: "Incorrect: CHECK with subquery in MySQL/PostgreSQL",
                                        code: "CREATE TABLE orders (\n    order_id INT PRIMARY KEY,\n    customer_id INT,\n    amount DECIMAL(10,2),\n    CHECK (amount <= (SELECT credit_limit FROM customers WHERE customers.id = customer_id))\n);",
                                        explanations: [
                                            "Many DBMS (PostgreSQL, MySQL) do not allow subqueries in CHECK constraints.",
                                            "Error: cannot use subquery in check constraint.",
                                            "This requires a trigger instead."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use a trigger to enforce cross-row rule",
                                        code: "-- Create a trigger function (PostgreSQL example)\nCREATE OR REPLACE FUNCTION check_credit_limit()\nRETURNS TRIGGER AS $$\nBEGIN\n    IF NEW.amount > (SELECT credit_limit FROM customers WHERE id = NEW.customer_id) THEN\n        RAISE EXCEPTION 'Amount exceeds credit limit';\n    END IF;\n    RETURN NEW;\nEND;\n$$ LANGUAGE plpgsql;\n\nCREATE TRIGGER enforce_credit_limit\nBEFORE INSERT OR UPDATE ON orders\nFOR EACH ROW EXECUTE FUNCTION check_credit_limit();",
                                        explanations: [
                                            "Triggers can access other rows and tables.",
                                            "This enforces the business rule without CHECK limitations.",
                                            "More complex but flexible."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Understand DBMS limitations; triggers are an alternative for complex rules."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "PostgreSQL Constraints - https://www.postgresql.org/docs/current/ddl-constraints.html",
                            "MySQL CHECK Constraints - https://dev.mysql.com/doc/refman/8.0/en/create-table-check-constraints.html",
                            "SQL Server CHECK Constraints - https://learn.microsoft.com/en-us/sql/relational-databases/tables/create-check-constraints"
                        ]
                    }
                ]
            },
            {
                title: "Entity Integrity",
                definitions: [
                    "Entity integrity ensures that each row in a table is uniquely identifiable, typically through a primary key that cannot be NULL and must be unique.",
                    "Enforced by the PRIMARY KEY constraint (or a UNIQUE constraint combined with NOT NULL) that creates a unique index on the key column(s) and rejects any attempt to insert duplicate or NULL values.",
                    "It's like giving every person a social security number – no two people can have the same number, and everyone must have one."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Primary key in CREATE TABLE (single column)",
                                    code: "CREATE TABLE table_name (\n    column_name DATA_TYPE PRIMARY KEY,\n    ...\n);",
                                    explanations: [
                                        "PRIMARY KEY implies UNIQUE NOT NULL.",
                                        "Creates a unique index on the column."
                                    ]
                                },
                                {
                                    description: "Composite primary key",
                                    code: "CREATE TABLE table_name (\n    col1 DATA_TYPE,\n    col2 DATA_TYPE,\n    ...\n    CONSTRAINT pk_name PRIMARY KEY (col1, col2)\n);",
                                    explanations: [
                                        "Combination of col1 and col2 must be unique.",
                                        "Neither column individually is required to be unique, but together they are.",
                                        "Both columns are implicitly NOT NULL."
                                    ]
                                },
                                {
                                    description: "Adding primary key to existing table",
                                    code: "ALTER TABLE table_name\n    ADD CONSTRAINT pk_name PRIMARY KEY (column_name);",
                                    explanations: [
                                        "Fails if existing data has duplicates or NULLs.",
                                        "Creates unique index."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Create table with primary key",
                                codeExamples: [
                                    {
                                        description: "Customers table with customer_id as primary key",
                                        code: "CREATE TABLE customers (\n    customer_id INT PRIMARY KEY,\n    name VARCHAR(100) NOT NULL,\n    email VARCHAR(100) UNIQUE\n);",
                                        explanations: [
                                            "customer_id is the primary key; automatically unique and not null.",
                                            "No other row can have same customer_id.",
                                            "email has a separate UNIQUE constraint, not primary key."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Table created.",
                                    explanations: [
                                        "Primary key constraint is now active.",
                                        "Any duplicate or NULL customer_id will be rejected."
                                    ]
                                },
                                explanations: [
                                    "Primary key is essential for entity integrity."
                                ]
                            },
                            {
                                description: "Violating primary key with duplicate value",
                                codeExamples: [
                                    {
                                        description: "Inserting duplicate primary key",
                                        code: "-- First insert works\nINSERT INTO customers (customer_id, name, email) VALUES (1, 'Alice', 'alice@example.com');\n\n-- Duplicate insert fails\nINSERT INTO customers (customer_id, name, email) VALUES (1, 'Bob', 'bob@example.com');",
                                        explanations: [
                                            "First insert succeeds.",
                                            "Second insert attempts to reuse customer_id=1.",
                                            "DBMS rejects with unique violation."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "-- Output for duplicate insert:\nERROR: duplicate key value violates unique constraint \"customers_pkey\"\nDETAIL: Key (customer_id)=(1) already exists.",
                                    explanations: [
                                        "Error indicates primary key violation.",
                                        "The constraint name 'customers_pkey' is shown."
                                    ]
                                },
                                explanations: [
                                    "Primary key ensures no duplicate rows."
                                ]
                            },
                            {
                                description: "Composite primary key example",
                                codeExamples: [
                                    {
                                        description: "Order items table with composite key",
                                        code: "CREATE TABLE order_items (\n    order_id INT,\n    product_id INT,\n    quantity INT NOT NULL,\n    PRIMARY KEY (order_id, product_id)\n);",
                                        explanations: [
                                            "Combination of order_id and product_id must be unique.",
                                            "Allows multiple rows with same order_id as long as product_id differs.",
                                            "Both columns are implicitly NOT NULL."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Table created.",
                                    explanations: [
                                        "Composite key enforces uniqueness across pairs.",
                                        "Inserting two rows with same order_id and product_id will fail."
                                    ]
                                },
                                explanations: [
                                    "Useful for junction tables in many-to-many relationships."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Every customer record has a unique customer ID.",
                            "In a line-item table, the combination of order_id and line_number uniquely identifies each item.",
                            "Employee table uses employee_number as primary key."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Trying to insert NULL into primary key",
                                codeExamples: [
                                    {
                                        description: "Incorrect: NULL primary key",
                                        code: "INSERT INTO customers (customer_id, name, email) VALUES (NULL, 'Eve', 'eve@example.com');",
                                        explanations: [
                                            "customer_id is primary key and cannot be NULL.",
                                            "Error: null value in column \"customer_id\" violates not-null constraint."
                                        ]
                                    },
                                    {
                                        description: "Corrected: provide a valid ID",
                                        code: "INSERT INTO customers (customer_id, name, email) VALUES (5, 'Eve', 'eve@example.com');",
                                        explanations: [
                                            "Now valid non-null ID.",
                                            "Insert succeeds."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always provide a value for primary key unless using auto-increment."
                                ]
                            },
                            {
                                description: "Adding primary key to table with existing duplicates",
                                codeExamples: [
                                    {
                                        description: "Incorrect: table has duplicate rows before adding PK",
                                        code: "-- Suppose table 'people' has duplicate IDs\nALTER TABLE people ADD PRIMARY KEY (id);",
                                        explanations: [
                                            "If 'id' column contains duplicates, ALTER fails.",
                                            "Error: could not create unique index; duplicate key found."
                                        ]
                                    },
                                    {
                                        description: "Corrected: remove duplicates first",
                                        code: "DELETE FROM people a USING people b WHERE a.id = b.id AND a.ctid < b.ctid; -- PostgreSQL example\nALTER TABLE people ADD PRIMARY KEY (id);",
                                        explanations: [
                                            "First deduplicate, then add primary key.",
                                            "Ensure no NULLs remain."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Check for duplicates and NULLs before adding a primary key."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "PostgreSQL Primary Keys - https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-PRIMARY-KEYS",
                            "MySQL Primary Key - https://dev.mysql.com/doc/refman/8.0/en/constraint-primary-key.html",
                            "SQL Server Primary Key - https://learn.microsoft.com/en-us/sql/relational-databases/tables/create-primary-keys"
                        ]
                    }
                ]
            },
            {
                title: "Referential Integrity",
                definitions: [
                    "Referential integrity ensures that relationships between tables remain consistent by enforcing that foreign key values must match existing primary key values in the referenced table (or be NULL if allowed).",
                    "Implemented via FOREIGN KEY constraints that create a link between a child table's column(s) and a parent table's primary key (or unique key), optionally defining cascading actions on update/delete.",
                    "It's like a library rule: you can only borrow a book if it exists in the library's catalog; you cannot refer to a non-existent book."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Foreign key in CREATE TABLE",
                                    code: "CREATE TABLE child_table (\n    ...\n    parent_id INT,\n    CONSTRAINT fk_name FOREIGN KEY (parent_id)\n        REFERENCES parent_table(parent_id)\n        [ON DELETE action]\n        [ON UPDATE action]\n);",
                                    explanations: [
                                        "FOREIGN KEY (parent_id) declares the referencing column(s).",
                                        "REFERENCES parent_table(parent_id) specifies the parent table and its key column(s).",
                                        "ON DELETE/UPDATE actions: CASCADE, SET NULL, SET DEFAULT, RESTRICT, NO ACTION."
                                    ]
                                },
                                {
                                    description: "Adding foreign key to existing table",
                                    code: "ALTER TABLE child_table\n    ADD CONSTRAINT fk_name FOREIGN KEY (parent_id)\n    REFERENCES parent_table(parent_id)\n    ON DELETE CASCADE;",
                                    explanations: [
                                        "Existing data is validated; if any child rows reference non-existent parent, ALTER fails.",
                                        "ON DELETE CASCADE will automatically delete child rows when parent is deleted."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Create parent and child tables with foreign key",
                                codeExamples: [
                                    {
                                        description: "Departments and Employees",
                                        code: "-- Parent table\nCREATE TABLE departments (\n    dept_id INT PRIMARY KEY,\n    dept_name VARCHAR(50) NOT NULL\n);\n\n-- Child table with foreign key\nCREATE TABLE employees (\n    emp_id INT PRIMARY KEY,\n    emp_name VARCHAR(100) NOT NULL,\n    dept_id INT,\n    CONSTRAINT fk_emp_dept FOREIGN KEY (dept_id)\n        REFERENCES departments(dept_id)\n        ON DELETE SET NULL\n        ON UPDATE CASCADE\n);",
                                        explanations: [
                                            "departments is parent, employees is child.",
                                            "employees.dept_id references departments.dept_id.",
                                            "ON DELETE SET NULL: if a department is deleted, employees in that department get dept_id = NULL.",
                                            "ON UPDATE CASCADE: if dept_id changes, employee's dept_id updates accordingly."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Table created.",
                                    explanations: [
                                        "Both tables created successfully.",
                                        "Foreign key constraint is active."
                                    ]
                                },
                                explanations: [
                                    "Referential integrity is now enforced."
                                ]
                            },
                            {
                                description: "Inserting valid and invalid foreign keys",
                                codeExamples: [
                                    {
                                        description: "Valid insert",
                                        code: "INSERT INTO departments (dept_id, dept_name) VALUES (1, 'Engineering');\nINSERT INTO employees (emp_id, emp_name, dept_id) VALUES (101, 'Alice', 1);",
                                        explanations: [
                                            "Parent record exists, so child insert succeeds.",
                                            "dept_id=1 in employees references existing department."
                                        ]
                                    },
                                    {
                                        description: "Invalid foreign key",
                                        code: "INSERT INTO employees (emp_id, emp_name, dept_id) VALUES (102, 'Bob', 99);",
                                        explanations: [
                                            "No department with dept_id=99 exists.",
                                            "Insert fails with foreign key violation."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "-- For invalid insert:\nERROR: insert or update on table \"employees\" violates foreign key constraint \"fk_emp_dept\"\nDETAIL: Key (dept_id)=(99) is not present in table \"departments\".",
                                    explanations: [
                                        "Error message shows constraint name and missing key."
                                    ]
                                },
                                explanations: [
                                    "Foreign key prevents orphaned rows."
                                ]
                            },
                            {
                                description: "Cascading delete behavior",
                                codeExamples: [
                                    {
                                        description: "Delete a parent row with ON DELETE CASCADE",
                                        code: "-- Create tables with CASCADE\nCREATE TABLE categories (\n    cat_id INT PRIMARY KEY\n);\nCREATE TABLE products (\n    prod_id INT PRIMARY KEY,\n    cat_id INT,\n    FOREIGN KEY (cat_id) REFERENCES categories(cat_id) ON DELETE CASCADE\n);\n\n-- Insert data\nINSERT INTO categories VALUES (1);\nINSERT INTO products VALUES (100, 1), (101, 1);\n\n-- Delete category 1\nDELETE FROM categories WHERE cat_id = 1;",
                                        explanations: [
                                            "ON DELETE CASCADE means when a category is deleted, all products in that category are automatically deleted.",
                                            "After DELETE, products with cat_id=1 are gone."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "DELETE 1  -- categories deleted\n\n-- Products are also deleted; no explicit output but query would show zero rows.",
                                    explanations: [
                                        "Cascading action removes dependent rows.",
                                        "This maintains referential integrity without manual intervention."
                                    ]
                                },
                                explanations: [
                                    "Use CASCADE carefully; it can delete many rows unintentionally."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Orders table references customers table; a customer cannot be deleted if they have orders (or orders are deleted via cascade).",
                            "Employees table references departments; moving employee to non-existent department is prevented.",
                            "In a blog, comments reference posts; deleting a post cascades to delete all its comments."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Orphaned child records when adding foreign key",
                                codeExamples: [
                                    {
                                        description: "Incorrect: existing child rows with no parent",
                                        code: "-- Assume orders table has customer_id=999 which doesn't exist in customers\nALTER TABLE orders ADD CONSTRAINT fk_cust FOREIGN KEY (customer_id) REFERENCES customers(customer_id);",
                                        explanations: [
                                            "If any order has customer_id not in customers, ALTER fails.",
                                            "Error: foreign key constraint cannot be implemented due to existing orphan rows."
                                        ]
                                    },
                                    {
                                        description: "Corrected: clean up orphan rows or add missing parents",
                                        code: "DELETE FROM orders WHERE customer_id NOT IN (SELECT customer_id FROM customers);\nALTER TABLE orders ADD CONSTRAINT fk_cust FOREIGN KEY (customer_id) REFERENCES customers(customer_id);",
                                        explanations: [
                                            "Remove orphaned rows first.",
                                            "Then add constraint."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Before adding a foreign key, ensure all child rows reference valid parents."
                                ]
                            },
                            {
                                description: "Foreign key column type mismatch",
                                codeExamples: [
                                    {
                                        description: "Incorrect: different data types",
                                        code: "CREATE TABLE parent (id INT PRIMARY KEY);\nCREATE TABLE child (parent_id VARCHAR(10), FOREIGN KEY (parent_id) REFERENCES parent(id));",
                                        explanations: [
                                            "parent.id is INT, child.parent_id is VARCHAR(10).",
                                            "Error: incompatible types for foreign key."
                                        ]
                                    },
                                    {
                                        description: "Corrected: matching data types",
                                        code: "CREATE TABLE child (parent_id INT, FOREIGN KEY (parent_id) REFERENCES parent(id));",
                                        explanations: [
                                            "Both are INT.",
                                            "Constraint succeeds."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Data types must match exactly or be implicitly convertible? Usually must match."
                                ]
                            },
                            {
                                description: "Cascading loop or multiple cascade paths",
                                codeExamples: [
                                    {
                                        description: "Incorrect: multiple cascade paths in SQL Server",
                                        code: "-- SQL Server example\nCREATE TABLE A (id INT PRIMARY KEY);\nCREATE TABLE B (id INT PRIMARY KEY, aid INT REFERENCES A(id) ON DELETE CASCADE);\nCREATE TABLE C (id INT PRIMARY KEY, aid INT REFERENCES A(id) ON DELETE CASCADE, bid INT REFERENCES B(id) ON DELETE CASCADE);",
                                        explanations: [
                                            "Deleting from A would cascade to B and C directly, and also from B to C, causing multiple paths.",
                                            "SQL Server error: may cause cycles or multiple cascade paths."
                                        ]
                                    },
                                    {
                                        description: "Corrected: change one cascade to NO ACTION or use trigger",
                                        code: "-- Change C's reference to B to NO ACTION (or RESTRICT)\nCREATE TABLE C (id INT PRIMARY KEY, aid INT REFERENCES A(id) ON DELETE CASCADE, bid INT REFERENCES B(id) ON DELETE NO ACTION);",
                                        explanations: [
                                            "Now only one cascade path from A to C via aid.",
                                            "Manual handling may be needed for bid relationship."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Be aware of DBMS restrictions on multiple cascade paths."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "PostgreSQL Foreign Keys - https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK",
                            "MySQL Foreign Keys - https://dev.mysql.com/doc/refman/8.0/en/create-table-foreign-keys.html",
                            "SQL Server Foreign Keys - https://learn.microsoft.com/en-us/sql/relational-databases/tables/create-foreign-key-relationships"
                        ]
                    }
                ]
            },
            {
                title: "User-defined Integrity",
                definitions: [
                    "User-defined integrity refers to business-specific rules and constraints that cannot be expressed using standard domain, entity, or referential integrity mechanisms, typically implemented through triggers, stored procedures, or application logic.",
                    "Custom constraints or procedural code that enforce complex validation involving multiple rows, tables, or business logic that goes beyond built-in constraints like CHECK or FOREIGN KEY.",
                    "It's like creating your own special rulebook for your database, e.g., 'An employee's salary cannot exceed their manager's salary by more than 20%'."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Trigger (PostgreSQL example)",
                                    code: "CREATE OR REPLACE FUNCTION function_name()\nRETURNS TRIGGER AS $$\nBEGIN\n    -- custom logic\n    IF condition THEN\n        RAISE EXCEPTION 'error message';\n    END IF;\n    RETURN NEW;\nEND;\n$$ LANGUAGE plpgsql;\n\nCREATE TRIGGER trigger_name\nBEFORE INSERT OR UPDATE ON table_name\nFOR EACH ROW EXECUTE FUNCTION function_name();",
                                    explanations: [
                                        "Trigger function contains the custom validation logic.",
                                        "BEFORE trigger fires before the operation, allowing rejection.",
                                        "FOR EACH ROW processes each affected row individually.",
                                        "RAISE EXCEPTION aborts the operation with a message."
                                    ]
                                },
                                {
                                    description: "Trigger (MySQL example)",
                                    code: "DELIMITER $$\nCREATE TRIGGER trigger_name\nBEFORE INSERT ON table_name\nFOR EACH ROW\nBEGIN\n    IF NEW.column_name > 100 THEN\n        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Value too high';\n    END IF;\nEND$$\nDELIMITER ;",
                                    explanations: [
                                        "DELIMITER changes statement delimiter for trigger definition.",
                                        "NEW refers to the row being inserted.",
                                        "SIGNAL raises an error with custom message.",
                                        "FOR EACH ROW triggers for every inserted row."
                                    ]
                                },
                                {
                                    description: "CHECK constraint with simple business rule (if supported)",
                                    code: "CREATE TABLE employees (\n    salary DECIMAL(10,2),\n    bonus DECIMAL(10,2),\n    CONSTRAINT check_bonus CHECK (bonus <= salary * 0.5)\n);",
                                    explanations: [
                                        "CHECK can enforce simple cross-column rules within same row.",
                                        "bonus cannot exceed 50% of salary.",
                                        "No trigger needed for same-row logic."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Trigger to enforce salary cap based on department",
                                codeExamples: [
                                    {
                                        description: "PostgreSQL trigger: employee salary <= department max salary",
                                        code: "-- Tables\nCREATE TABLE departments (\n    dept_id INT PRIMARY KEY,\n    max_salary DECIMAL(10,2)\n);\n\nCREATE TABLE employees (\n    emp_id INT PRIMARY KEY,\n    dept_id INT REFERENCES departments(dept_id),\n    salary DECIMAL(10,2)\n);\n\n-- Trigger function\nCREATE OR REPLACE FUNCTION check_salary_cap()\nRETURNS TRIGGER AS $$\nDECLARE\n    dept_max DECIMAL(10,2);\nBEGIN\n    SELECT max_salary INTO dept_max FROM departments WHERE dept_id = NEW.dept_id;\n    IF NEW.salary > dept_max THEN\n        RAISE EXCEPTION 'Salary % exceeds department max %', NEW.salary, dept_max;\n    END IF;\n    RETURN NEW;\nEND;\n$$ LANGUAGE plpgsql;\n\nCREATE TRIGGER enforce_salary_cap\nBEFORE INSERT OR UPDATE ON employees\nFOR EACH ROW EXECUTE FUNCTION check_salary_cap();",
                                        explanations: [
                                            "Trigger function retrieves department max_salary.",
                                            "If employee salary exceeds max, error is raised.",
                                            "Trigger fires before insert or update, preventing invalid data.",
                                            "Uses NEW to access incoming row values."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "CREATE TRIGGER",
                                    explanations: [
                                        "Trigger created successfully.",
                                        "Now any invalid salary will be rejected."
                                    ]
                                },
                                explanations: [
                                    "This rule cannot be enforced with a simple CHECK because it involves another table.",
                                    "Trigger provides the necessary logic."
                                ]
                            },
                            {
                                description: "Trigger for audit logging",
                                codeExamples: [
                                    {
                                        description: "MySQL trigger to log changes to employees",
                                        code: "-- Audit table\nCREATE TABLE employee_audit (\n    audit_id INT AUTO_INCREMENT PRIMARY KEY,\n    emp_id INT,\n    action VARCHAR(10),\n    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);\n\n-- Trigger on UPDATE\nDELIMITER $$\nCREATE TRIGGER trg_employee_update\nAFTER UPDATE ON employees\nFOR EACH ROW\nBEGIN\n    INSERT INTO employee_audit (emp_id, action)\n    VALUES (OLD.emp_id, 'UPDATE');\nEND$$\nDELIMITER ;",
                                        explanations: [
                                            "AFTER UPDATE trigger fires after an update operation.",
                                            "OLD refers to the row before update.",
                                            "Logs the update event into employee_audit table.",
                                            "No validation, just logging."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Query OK, 0 rows affected (0.01 sec)",
                                    explanations: [
                                        "Trigger created.",
                                        "From now on, every update to employees will add an audit row."
                                    ]
                                },
                                explanations: ["Audit triggers are a common user-defined integrity feature for compliance."]
                            },
                            {
                                description: "CHECK constraint for simple cross-column rule",
                                codeExamples: [
                                    {
                                        description: "Ensure discount is not greater than price",
                                        code: "CREATE TABLE order_items (\n    item_id INT PRIMARY KEY,\n    price DECIMAL(10,2),\n    discount DECIMAL(10,2),\n    CONSTRAINT valid_discount CHECK (discount <= price)\n);",
                                        explanations: [
                                            "CHECK constraint compares two columns in same row.",
                                            "Discount cannot exceed price.",
                                            "This is a simple user-defined business rule implemented declaratively.",
                                            "No trigger needed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Table created.",
                                    explanations: [
                                        "Constraint active.",
                                        "Insert with discount > price will fail."
                                    ]
                                },
                                explanations: [
                                    "When possible, use CHECK constraints instead of triggers for performance and simplicity."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Enforcing that an employee's salary cannot exceed the department's budget.",
                            "Preventing deletion of a customer if they have unpaid invoices (more complex than foreign key).",
                            "Automatically updating a last_modified timestamp on row update.",
                            "Validating that an order total does not exceed customer's credit limit.",
                            "Logging all changes to sensitive tables for audit purposes."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Trigger logic causing infinite loop",
                                codeExamples: [
                                    {
                                        description: "Incorrect: trigger that updates the same table, causing recursive trigger",
                                        code: "-- SQL Server example\nCREATE TRIGGER trg_update_balance ON accounts\nAFTER UPDATE\nAS\nBEGIN\n    UPDATE accounts SET balance = balance + 1 WHERE account_id IN (SELECT account_id FROM inserted);\nEND;",
                                        explanations: [
                                            "The trigger updates the same table it's defined on, which fires the trigger again, creating recursion.",
                                            "Eventually hits recursion limit or error.",
                                            "Fix: use INSTEAD OF trigger or disable recursive triggers setting."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use INSTEAD OF or prevent recursion",
                                        code: "-- In SQL Server, set RECURSIVE_TRIGGERS OFF\nALTER DATABASE database_name SET RECURSIVE_TRIGGERS OFF;\n-- Or redesign trigger to avoid self-update",
                                        explanations: [
                                            "Disabling recursive triggers prevents loop.",
                                            "Better: avoid updating same table in AFTER trigger unless necessary."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Be cautious with triggers that modify their own table."
                                ]
                            },
                            {
                                description: "Trigger error not handled, causing operation to fail silently",
                                codeExamples: [
                                    {
                                        description: "Incorrect: missing exception handling in trigger",
                                        code: "CREATE TRIGGER trg_check BEFORE INSERT ON orders\nFOR EACH ROW\nBEGIN\n    -- Assume some query that may fail\n    SELECT some_column INTO @var FROM some_table WHERE id = NEW.id;\nEND;",
                                        explanations: [
                                            "If query returns no rows, @var may be NULL but not error.",
                                            "But if error occurs, insert fails.",
                                            "Need proper handling or checks."
                                        ]
                                    },
                                    {
                                        description: "Corrected: check existence and raise custom error",
                                        code: "CREATE TRIGGER trg_check BEFORE INSERT ON orders\nFOR EACH ROW\nBEGIN\n    DECLARE cnt INT;\n    SELECT COUNT(*) INTO cnt FROM some_table WHERE id = NEW.id;\n    IF cnt = 0 THEN\n        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Referenced row not found';\n    END IF;\nEND;",
                                        explanations: [
                                            "Explicitly check and raise meaningful error.",
                                            "Improves debugging."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always include clear error messages in triggers."
                                ]
                            },
                            {
                                description: "Performance degradation due to row-level triggers on large tables",
                                codeExamples: [
                                    {
                                        description: "Incorrect: heavy trigger on every row of a bulk insert",
                                        code: "-- Row-level trigger on table with millions of rows\nCREATE TRIGGER trg_heavy BEFORE INSERT ON big_table\nFOR EACH ROW\nBEGIN\n    -- complex validation with subqueries\n    IF (SELECT COUNT(*) FROM other_table WHERE col = NEW.col) > 100 THEN ...\nEND;",
                                        explanations: [
                                            "Each row insert triggers a subquery, causing massive slowdown.",
                                            "Bulk inserts become very slow.",
                                            "Consider statement-level trigger or batch validation."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use statement-level trigger or batch processing",
                                        code: "-- Use AFTER statement trigger to validate once per statement\nCREATE TRIGGER trg_batch AFTER INSERT ON big_table\nFOR EACH STATEMENT\nBEGIN\n    -- validate all inserted rows at once\nEND;",
                                        explanations: [
                                            "Statement-level trigger runs once, reducing overhead.",
                                            "May need temporary tables to access inserted rows."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Choose trigger granularity wisely."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "PostgreSQL Triggers - https://www.postgresql.org/docs/current/triggers.html",
                            "MySQL Triggers - https://dev.mysql.com/doc/refman/8.0/en/triggers.html",
                            "SQL Server Triggers - https://learn.microsoft.com/en-us/sql/t-sql/statements/create-trigger-transact-sql"
                        ]
                    }
                ]
            }
        ]
    }
]