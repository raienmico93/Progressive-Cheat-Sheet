import { type Components } from "../../../../components/Documentation"

export const SQLCreateTable: Components[] = [
    {
        title: "What is CREATE TABLE?", definitions: [
            `The CREATE TABLE statement is used to define a new table in a database by specifying its columns, data types, and structural constraints. `,
            `Depending on whether you need a permanent table, a carbon copy of an existing schema, or a new table pre-populated with query results, SQL provides three distinct methods to accomplish this.`
        ], example: {syntax: {
            codeSyntax: `CREATE TABLE table_name (\n    column1 datatype [constraints],\n    column2 datatype [constraints],\n    ...\n    columnN datatype [constraints]\n);`,
            explanations: [
                "**`CREATE TABLE`**: The SQL command to perform the operation.",
                "**`table_name`**: The unique name you want to give to your new table.",
                "**`column1, column2, ...`**: The names of the columns in the table.",
                "**`datatype`**: The type of data the column can hold (e.g., `INT`, `VARCHAR(255)`, `DATE`, `DECIMAL`).",
                "**`constraints`**: Optional rules like `PRIMARY KEY`, `NOT NULL`, `UNIQUE`, `FOREIGN KEY`, or `DEFAULT` to enforce data integrity.",
            ]
        }}
    }, {
        title: 'Basic Table Creation', definition: 'The fundamental CREATE TABLE statement defines a new table structure, assigning a name to the table and establishing each column\'s name and data type.',
        example: {codeExample: {
            code: `CREATE TABLE Students (\n    StudentID INT,\n    FirstName VARCHAR(50),\n    LastName VARCHAR(50),\n    BirthDate DATE\n);`,
            explanations: [
                "**`CREATE TABLE Students`**: Directs the database engine to construct a new table named Students.",
                "**`StudentID INT`**: Creates a column named employee_id designed to hold standard whole numbers.",
                "**`FirstName VARCHAR(50)`**: Holds a text string up to 50 characters long.",
                "**`LastName VARCHAR(50)`**: Holds a text string up to 50 characters long.",
                "**`BirthDate DATE`**: Stores calendar dates in YYYY-MM-DD format.",
            ]
        }},
    }, {
        title: 'Column Constraints', definition: 'Constraints enforce rules directly on data entering a column. If inserted or updated data violates a constraint, the database rejects the transaction.', 
        example: {codeExample: {
            code: `CREATE TABLE products (\n    product_id INT NOT NULL,\n    product_code VARCHAR(20) UNIQUE,\n    product_name VARCHAR(100) NOT NULL,\n    price DECIMAL(8, 2) CHECK (price > 0),\n    is_active BOOLEAN DEFAULT TRUE\n);`,
            explanations: [
                <><strong>NOT NULL</strong>: Guarantees that product_id and product_name can never be left empty or missing when inserting a new record.</>,
                <><strong>UNIQUE</strong>: Ensures that no two rows can share the exact same product_code.</>,
                <><strong>CHECK (price &gt; 0)</strong>: Validates that any inserted or modified price is strictly greater than zero.</>,
                <><strong>DEFAULT TRUE</strong>: Automatically sets is_active to TRUE if a row is inserted without specifying this field.</>,
            ]
        }}
    }, {
        title: 'Primary Keys & Auto-Incrementing IDs', 
        definition: 'A Primary Key uniquely identifies every single row in a table. It implicitly applies both NOT NULL and UNIQUE constraints. SQL tables should almost always have a primary key.', example: {
            codeExamples: [
                {description: 'Single Primary Key with standard Auto-Increment (PostgreSQL / Modern ANSI SQL)', 
                    code: `CREATE TABLE departments (\n    dept_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n    dept_name VARCHAR(50) NOT NULL\n);`},
                {description: 'Composite Primary Key (Multiple Columns)', 
                    code: `CREATE TABLE project_assignments (\n    project_id INT NOT NULL,\n    employee_id INT NOT NULL,
    assigned_date DATE DEFAULT CURRENT_DATE,\n    PRIMARY KEY (project_id, employee_id)\n);`}
            ], explanations: [
                `PRIMARY KEY: Marks the column as the primary identifier.`,
                `GENERATED ALWAYS AS IDENTITY: Automatically generates a sequential integer for each new row so you don't have to assign IDs manually.`,
                `PRIMARY KEY (project_id, employee_id): A Composite Primary Key. Individual project_id or employee_id values can repeat, but their combination must be completely unique across the table.`
            ], 
        }, table: {
            caption: `Dialect Note for Auto-Incrementing Primary Keys:`, td: [
                ['PostgreSQL / Standard', 'id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY or SERIAL PRIMARY KEY'],
                ['MySQL', 'id INT AUTO_INCREMENT PRIMARY KEY'],
                ['SQL Server (T-SQL)', 'id INT IDENTITY(1,1) PRIMARY KEY'],
                ['SQLite', 'id INTEGER PRIMARY KEY AUTOINCREMENT'],
            ]
        }
    }, {
        title: 'Foreign Keys & Table Relationships', 
        definition: 'A Foreign Key links a column in one table to the Primary Key of another table, enforcing referential integrity (you cannot link a record to a non-existent parent row).', 
        example: {
            codeExample: {
                code: `CREATE TABLE orders (\n    order_id INT PRIMARY KEY,\n    customer_id INT NOT NULL,\n    order_date DATE NOT NULL,\n    status VARCHAR(20) DEFAULT 'Pending',\n    
    CONSTRAINT fk_orders_customers\n        FOREIGN KEY (customer_id)\n        REFERENCES customers(customer_id)\n        ON DELETE CASCADE\n        ON UPDATE CASCADE\n);`
            }, explanations: [
                <><strong>CONSTRAINT fk_orders_customers</strong>: Assigns an explicit name to the relationship, making future debugging or modifications much easier.</>,
                <><strong>FOREIGN KEY (customer_id) REFERENCES customers(customer_id)</strong>: Maps orders.customer_id back to customers.customer_id.</>,
                <><strong>ON DELETE CASCADE</strong>: If a row in customers is deleted, all orders belonging to that customer are automatically wiped from orders as well.</>,
                <><strong>ON UPDATE CASCADE</strong>: If a customer's ID changes in the parent table, the corresponding foreign keys in orders update automatically.</>,
            ]
        }
    }, {
        title: 'Copying / Creating Tables from Existing Queries (CTAS)', 
        definition: 'The CREATE TABLE AS SELECT (CTAS) statement creates a new table dynamically using the result set and structure of a SELECT query.', example: {
            codeExamples: [
                {description: 'Create table AND populate with data', code: `CREATE TABLE high_value_orders AS\nSELECT order_id, customer_id, total_amount, order_date\nFROM orders\nWHERE total_amount > 1000;`},
                {description: 'Copy ONLY the table structure (no data)', code: `CREATE TABLE order_archive AS\nSELECT * FROM orders\nWHERE 1 = 0;`}
            ], explanations: [
                <><strong>CREATE TABLE high_value_orders AS SELECT ...</strong>: Creates a table matching the column names and data types output by the SELECT query, then immediately fills it with all records where total_amount &gt; 1000.</>,
                <><strong>WHERE 1 = 0</strong>: A condition that is always false. It allows SQL to inspect the schema of orders and create order_archive with identical columns—without importing any rows.</>,
            ]
        }
    }, {
        title: 'What is CREATE TABLE IF NOT EXISTS?',
        definition: "**Best Practice: **To prevent an error if a table with the same name already exists, you can use the `IF NOT EXISTS` clause (supported in systems like MySQL):",
        example: {codeExample: {
            code: `CREATE TABLE IF NOT EXISTS table_name (\n    column1 datatype [constraints],\n    column2 datatype [constraints],\n    ...\n    columnN datatype [constraints]\n);`,
            explanation: 'The database checks if audit_logs is already registered in the schema. If it exists, SQL safely skips execution without failing your deployment script.'
        },}
    }
]

export const SQLDropTable: Components[] = [
    {
        title: "What is DROP TABLE?", definition: `Deletes a table and all its data permanently.`,
        example: {
            syntax: {codeSyntax: `DROP TABLE table_name;`},
            description: <span>To remove table named <code>Students</code></span>,
            codeExample: {description: 'SQL Command', code: `DROP TABLE Students;`},
            explanations: [`Completely removes the table structure and its contents.`,`⚠️ Irreversible once executed.`]
        }
    }, {
        title: 'What is DROP TABLE IF EXISTS?',
        definition: <span><strong>Best Practice: </strong>Most database systems support an optional IF EXISTS clause, which prevents an error if the table you are trying to drop does not exist: </span>,
        example: {syntax: {codeSyntax: `DROP TABLE IF EXISTS table_name;`},}
    }
]

export const SQLAlterTable: Components[] = [
    {
        title: "What is ALTER TABLE?", definitions: [
            `The ALTER TABLE statement in SQL modifies the structure of an existing database table without losing the data already stored inside it. `,
            `You use it to add, delete, or modify columns, as well as apply or drop constraints and rename tables.`,
            `> **Production Warning:** On large tables (millions of rows), running \`ALTER TABLE\` operations (like changing data types or adding columns without defaults) can cause exclusive table locks. 
 This blocks incoming \`READ\` and \`WRITE\` queries while the database restructures disk blocks.`
        ], lists: [
            {
                title: `Adding a Column (ADD COLUMN)`, definition: `Adds a new column to an existing table. New rows will store values here, while existing rows will receive NULL unless a DEFAULT value is specified.`, example: {
                    syntax: {codeSyntax: `ALTER TABLE table_name\nADD column_name data_type [constraint];`},
                    codeExample: {code: `ALTER TABLE employees\nADD COLUMN email VARCHAR(255) NOT NULL DEFAULT 'pending@company.com';`},
                    explanation: [
                        "**`ALTER TABLE employees`**: Specifies `employees` as the target table.",
                        "**`ADD COLUMN email`**: Declares that a new column named `email` is being created (`COLUMN` keyword is optional in some SQL dialects like MySQL).",
                        "**`VARCHAR(255)`**: Sets the data type to hold variable-length text strings up to 255 characters.",
                        "**`NOT NULL DEFAULT 'pending@company.com'`**: Prevents `NULL` values and immediately populates all existing rows with `'pending@company.com'`."
                    ]
                },
            }, {
                title: `Modifying Data Type or Nullability`, definition: `Alters the data type, size, or default constraint of an existing column. Syntax varies significantly across SQL engines.`, example: {
                    syntax: {codeSyntax: `ALTER TABLE table_name\nMODIFY column_name data_type [constraint]`},
                    codeExamples: [
                        {description: `MySQL & Oracle`, code:`ALTER TABLE employees\nMODIFY COLUMN salary DECIMAL(12, 2) NOT NULL;`,
                            explanation: "**MySQL (`MODIFY COLUMN`)**: Re-declares the entire column definition. In MySQL, when you use `MODIFY COLUMN`, you must re-specify constraints like `NOT NULL` or `DEFAULT`—otherwise, they may be overwritten or lost."}, 
                        {description: `PostgreSQL & SQL Server`, code:`ALTER TABLE employees\nALTER COLUMN salary TYPE NUMERIC(12, 2);`,
                            explanation: "**PostgreSQL (`ALTER COLUMN ... TYPE`)**: Explicitly converts the `salary` column to `NUMERIC(12, 2)` (up to 12 digits total, 2 after the decimal)."}
                    ],
                },  
            }, {
                title: `Renaming a Column (RENAME COLUMN)`, definition: `Changes a column's identifier without modifying its data type or losing stored data.`, example: {
                    syntax: {codeSyntax: `ALTER TABLE table_name\nRENAME COLUMN old_column_name to new_column_name`},
                    codeExample: {code:`ALTER TABLE employees\nRENAME COLUMN phone TO phone_number;`},
                    explanations: ["**`RENAME COLUMN phone TO phone_number`**: Changes the column identifier from `phone` to `phone_number`. Indexes, views, or stored procedures referencing the old column name will need manual updating."]
                }, 
            }, {
                title: `Dropping a Column (DROP COLUMN)`, definition: `Removes an existing column along with all data contained in that column across every row. `, example: {
                    syntax: {codeSyntax: `ALTER TABLE table_name\nDROP COLUMN column_name`},
                    codeExample: {code:`ALTER TABLE employees\nDROP COLUMN middle_name;`},
                    explanations: ["**`DROP COLUMN middle_name`**: Deletes the `middle_name` column from the schema and permanently purges its contents."]
                },
            }, {
                title: "Adding Constraints (`ADD CONSTRAINT`)", definition: `Adds a rule to Enforce data integrity (Foreign Keys, Unique Keys, Check Constraints) on columns after table creation.`, example: {
                    syntax: {codeSyntax: `ALTER TABLE table_name\nADD CONSTRAINT constraint_name constraint_type (column_name, ...);`},
                    codeExample: {code:`ALTER TABLE students\nADD CONSTRAINT chk_age CHECK (age >= 16);`},
                    explanation: `Adds a CHECK constraint ensuring students must be at least 16 years old.`,
                    explanations: [
                        "**`ADD CONSTRAINT chk_age`**: Creates a new rule on the table and names it chk_age so you can find or drop it later.",
                        "**`CHECK (age >= 16)`**: The actual rule. It tests every new or updated row to make sure the number in the age column is 16 or more. If a number is lower (like 15), the database rejects the change and shows an error."
                    ]
                }, 
            }, {
                title: "Dropping Constraints (`DROP CONSTRAINT`)", definition: `Removes validation rules or foreign key relationships from a table.`, example: {
                    syntax: {codeSyntax: `ALTER TABLE table_name\nDROP CONSTRAINT constraint_name`},
                    codeExamples: [
                        {description: "PostgreSQL, SQL Server, & Oracle", code: `ALTER TABLE employees\nDROP CONSTRAINT fk_department;`},
                        {description: "MySQL", code: `ALTER TABLE employees\nDROP FOREIGN KEY fk_department;`}
                    ],
                    explanations: [
                        "Identifies the constraint by name (`fk_department`) and removes the foreign key integrity rule.",
                        "In MySQL, you must explicitly state the constraint type (`DROP FOREIGN KEY` or `DROP INDEX`)."
                    ]
                }, 
            }, {
                title: 'Renaming a Table (`RENAME TO`)', definition: 'Renames the entire table in the database schema.', example: {
                    codeExample: {code: `ALTER TABLE employees\nRENAME TO staff;`},
                    explanation: "**`RENAME TO staff`**: Changes the table name from `employees` to `staff`. All subsequent queries must use `staff`."
                }
            }
        ]
    }
]

export const SQLRenameTable: Components[] = [
    {
        title: "What is RENAME TABLE?", definition: `It is used to rename the entire table in the database schema.`, examples: [
            {
                syntaxes: [
                    {
                        description: `Syntax (MySQL/MariaDB)`,
                        codeSyntax: `RENAME TABLE old_table_name TO new_table_name;\n\n-- or\n\nALTER TABLE old_table_name\nRENAME TO new_table_name;`
                    }, {
                        description: `Syntax (Oracle/PostgreSQL/SQLite)`,
                        codeSyntax: `ALTER TABLE old_table_name \nRENAME TO new_table_name;`
                    }, {
                        description: `Syntax (SQL Server)`,
                        codeSyntax: `EXEC sp_rename 'old_table_name', 'new_table_name';\n-- or, with schema:\nEXEC sp_rename 'dbo.old_table_name', 'new_table_name';`
                    }
                ],
            }, {
                description: <span><code>students</code> rename to <code>learners</code></span>,
                codeExample: {code: `ALTER TABLE students\nRENAME TO learners;`}
            }
        ]
    }
]

export const SQLTruncateTable: Components[] = [
    {
        title: "TRUNCATE TABLE",
        definitions: [
            "TRUNCATE TABLE is a command that quickly removes all rows from a table, but unlike DROP, it preserves the table structure for future use.",
            "A DDL operation that deallocates the data pages used by a table, effectively resetting it to empty while keeping the schema, indexes, constraints, and other attributes intact. It is usually non-logged and faster than DELETE without WHERE.",
            "It's like emptying a box completely but keeping the box itself so you can use it again."
        ],
        sublists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "Standard SQL",
                            code: `TRUNCATE TABLE table_name;`,
                            explanations: [
                                "Removes all rows from the table.",
                                "Cannot be used with a WHERE clause; it's all or nothing.",
                                "Some DBMS allow TRUNCATE TABLE table1, table2; (MySQL)."
                            ]
                        },
                        {
                            description: "MySQL",
                            code: `TRUNCATE [TABLE] table_name;`,
                            explanations: [
                                "Resets AUTO_INCREMENT counter to 1 (or the starting value).",
                                "Does not fire ON DELETE triggers (in MySQL, truncate is DDL, not DML).",
                                "Cannot be rolled back (autocommit).",
                                "Requires DROP privilege."
                            ]
                        },
                        {
                            description: "PostgreSQL",
                            code: `TRUNCATE [TABLE] table_name [RESTART IDENTITY | CONTINUE IDENTITY] [CASCADE];`,
                            explanations: [
                                "Can truncate multiple tables in one statement: TRUNCATE t1, t2;",
                                "RESTART IDENTITY resets sequences owned by columns.",
                                "CASCADE truncates tables that have foreign key references to this table.",
                                "Transaction-safe: can be rolled back if inside a transaction."
                            ]
                        },
                        {
                            description: "SQL Server",
                            code: `TRUNCATE TABLE [schema_name.]table_name;`,
                            explanations: [
                                "Cannot be used on tables referenced by foreign keys.",
                                "Resets identity seed if specified with RESEED? (Actually, SQL Server resets identity by default if you truncate, unless you use DELETE).",
                                "Requires ALTER permission on the table.",
                                "Minimally logged, so faster than DELETE."
                            ]
                        }
                    ],
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Simple truncate in MySQL",
                        codeExamples: [
                            {
                                description: "Truncate a staging table",
                                code: `TRUNCATE TABLE staging_data;`,
                                explanations: [
                                    "All rows in staging_data are deleted.",
                                    "The table structure remains, ready for new data.",
                                    "Auto-increment counter resets to 1."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Query OK, 0 rows affected (0.01 sec)`,
                            explanations: [
                                "MySQL reports 0 rows affected, even though many rows were removed.",
                                "This is a common gotcha; don't rely on the affected row count."
                            ]
                        },
                        explanations: ["Truncate is faster than DELETE for large tables."]
                    },
                    {
                        description: "Truncate with CASCADE in PostgreSQL",
                        codeExamples: [
                            {
                                description: "Truncate parent and child tables",
                                code: `-- orders references customers via foreign key\nTRUNCATE customers CASCADE;`,
                                explanations: [
                                    "CASCADE automatically truncates child tables that reference customers.",
                                    "Without CASCADE, an error would be raised if child tables exist.",
                                    "This is useful when you need to clear related tables together."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `TRUNCATE TABLE`,
                            explanations: [
                                "Both customers and dependent tables are truncated.",
                                "Sequences are restarted by default in PostgreSQL? (Actually, TRUNCATE RESTART IDENTITY is optional; default is CONTINUE IDENTITY. Check docs.)"
                            ]
                        },
                        explanations: ["CASCADE simplifies clearing related data but be cautious."]
                    },
                    {
                        description: "Truncate resetting identity in SQL Server",
                        codeExamples: [
                            {
                                description: "Truncate a table with identity column",
                                code: `TRUNCATE TABLE sales_orders;`,
                                explanations: [
                                    "All rows deleted.",
                                    "The identity value is reset to the original seed (e.g., 1).",
                                    "If you need to preserve identity values, use DELETE instead."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Command(s) completed successfully.`,
                            explanations: ["The table is now empty and identity counter reset."]
                        },
                        explanations: ["TRUNCATE is often used for staging tables or temporary data."]
                    }
                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "Clearing a staging table before loading new data.",
                    "Resetting a development table to a known empty state.",
                    "Removing all test data from a table while keeping its schema.",
                    "Fast purging of transactional data where all rows are no longer needed."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Truncating a table referenced by a foreign key",
                        codeExamples: [
                            {
                                description: "Incorrect: truncate parent without CASCADE",
                                code: `TRUNCATE TABLE customers; -- orders references customers`,
                                explanations: [
                                    "SQL Server: error because table is referenced by foreign key.",
                                    "PostgreSQL: error unless CASCADE is used.",
                                    "Solution: truncate child first, drop constraint, or use CASCADE."
                                ]
                            },
                            {
                                description: "Corrected: use CASCADE (PostgreSQL) or truncate child first",
                                code: `-- PostgreSQL\nTRUNCATE customers CASCADE;\n-- Or in SQL Server, temporarily drop FK, truncate, re-add.`,
                                explanations: [
                                    "CASCADE truncates dependent tables automatically.",
                                    "Ensure this is the desired behavior."
                                ]
                            }
                        ],
                        explanations: ["Foreign key relationships affect TRUNCATE."]
                    },
                    {
                        description: "Attempting to rollback TRUNCATE in MySQL",
                        codeExamples: [
                            {
                                description: "Incorrect: assuming transactional truncate",
                                code: `START TRANSACTION;\nTRUNCATE TABLE mytable;\nROLLBACK; -- data is still lost in MySQL`,
                                explanations: ["MySQL TRUNCATE causes an implicit commit, so ROLLBACK cannot recover the data.","Solution: use DELETE if rollback capability is needed."]
                            },
                            {
                                description: "Corrected: use DELETE for transactional delete",
                                code: `START TRANSACTION;\nDELETE FROM mytable;\nROLLBACK; -- data is restored`,
                                explanations: ["DELETE is DML and can be rolled back.","But DELETE is slower for large tables."]
                            }
                        ],
                        explanations: ["Understand the transactional semantics of TRUNCATE in your DBMS."]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "MySQL TRUNCATE TABLE - https://dev.mysql.com/doc/refman/8.0/en/truncate-table.html",
                    "PostgreSQL TRUNCATE - https://www.postgresql.org/docs/current/sql-truncate.html",
                    "SQL Server TRUNCATE TABLE - https://learn.microsoft.com/en-us/sql/t-sql/statements/truncate-table-transact-sql"
                ]
            }
        ]
    }
]/*[
    {
        title: "What is TRUNCATE TABLE?", definitions: [
            `TRUNCATE TABLE is a Data Definition Language (DDL) command used to remove all rows from a database table instantly, without deleting the table structure, its columns, constraints, or indexes.`,
            `Unlike DELETE, which scans the table and removes rows one by one, TRUNCATE deallocates the data pages storing the table's records. This makes it dramatically faster for large datasets.`
        ],
        examples: [
            {
                description: "Basic Usage: Removes all data from a single target table.", codeExample: {code: `TRUNCATE TABLE customer_logs;`},
                explanations: [
                    "**`TRUNCATE TABLE`**: The SQL command directing the database engine to empty the table.",
                    "**`customer_logs`**: The target table name.",
                    "**Result**: All rows inside customer_logs are wiped out, and the table structure remains completely empty and ready for fresh inserts."
                ]
            }, {
                description: "Truncating Multiple Tables at Once: Empties multiple tables in a single command (supported in PostgreSQL, MySQL, and Oracle).", 
                codeExample: {code: `TRUNCATE TABLE staging_orders, staging_items, staging_payments;`},
                explanations: [
                    "**`staging_orders, staging_items, staging_payments`**: A comma-separated list of tables.",
                    "**Result**: All three tables are cleared in a single operation without having to write individual TRUNCATE statements."
                ]
            }, {
                description: "Handling Foreign Key Dependencies (CASCADE). In PostgreSQL, you can pass the CASCADE option:", 
                codeExample: {code: `TRUNCATE TABLE categories CASCADE;`},
                explanations: [
                    "If another table references your target table via a foreign key, standard TRUNCATE will throw an error. ",
                    "categories: Parent table containing key records.",
                    "CASCADE: Instructs PostgreSQL to automatically truncate any child tables that hold foreign keys referencing categories (e.g., products).",
                    "Caution: Use carefully, as this recursively wipes data in connected tables!",
                    "(Note: In SQL Server or MySQL without cascading support enabled, you must first disable or drop the Foreign Key constraint, truncate the child table first, or use DELETE FROM instead.)"
                ]
            }, {
                description: "Transaction & Rollback Behavior", codeExample: {code: `BEGIN TRANSACTION;\n\n-- Empty the temp audit table\nTRUNCATE TABLE temp_audit_data;\n\n-- Realized an error was made—revert the operation!\nROLLBACK;`},
                explanations: [
                    "Whether TRUNCATE can be undone depends on your database engine. In systems like SQL Server and PostgreSQL, TRUNCATE runs inside transactions and can be rolled back.",
                    "**`BEGIN TRANSACTION;`**: Starts an explicit transaction block.",
                    "**`TRUNCATE TABLE temp_audit_data;`**: Empties the table within the active transaction context.",
                    "**`ROLLBACK;`**: Cancels the transaction and restores all truncated data intact.",
                    "**Note**: In MySQL/MariaDB, DDL operations like TRUNCATE perform an implicit COMMIT, meaning they cannot be rolled back once executed."
                ]
            }, {
                description: "Identity / Auto-Increment Reset: See how TRUNCATE handles primary key ID sequences compared to normal deletion", 
                codeExample: {code: `-- Imagine user_id is an AUTO_INCREMENT / IDENTITY column\nTRUNCATE TABLE user_sessions;\n
-- Inserting a new record afterwards\nINSERT INTO user_sessions (session_token)\nVALUES ('abc123xyz');`},
                explanations: [
                    "When user_sessions is truncated, the internal identity counter is reset back to 1.",
                    "The subsequent INSERT assigns user_id = 1 to the new row.",
                    "Contrast: If you used DELETE FROM user_sessions;, the next inserted row would receive user_id = 1001 (assuming 1000 rows were deleted previously)."
                ]
            }, 
        ]
    }, {
        title: `TRUNCATE TABLE vs DROP TABLE`, table: {
            th: ['Feature', 'TRUNCATE TABLE', 'DROP TABLE'],
            td: [
                ['Action', 'Removes all rows', 'Deletes entire table and data'],
                ['Structure', 'Preserved', 'Removed'],
                ['Logging', 'Minimally logged', 'Minimally logged'],
                ['Performance', 'Extremely fast; minimal logging.', 'Quick, but involves more overhead.'],
                ['Rollback', 'Generally not possible (auto-commits).', 'Not possible'],
                ['Space', 'Resets high-water mark; space reused', 'Frees all table space.'],
                ['Triggers', 'Does not fire DELETE triggers', 'Does not fire triggers.'],
            ]
        }
    }
]*/

/*
[
    {
        title: "SQL Table Management",
        definitions: [
            "SQL Table Management encompasses the commands and techniques used to define, modify, rename, remove, and clear database tables.",
            "A set of Data Definition Language (DDL) operations that control the structure and lifecycle of relational tables, including CREATE TABLE, ALTER TABLE, RENAME TABLE, DROP TABLE, and TRUNCATE TABLE, each with platform-specific syntax and behavior.",
            "It's like managing the containers (tables) in your database: you can create new boxes, change their shape or labels, rename them, throw them away entirely, or just empty out their contents while keeping the box."
        ],
        lists: [
            // Core Concepts / Features
            {
                title: "CREATE TABLE",
                definitions: [
                    "The SQL command used to create a new table in a database, defining columns, data types, and optional constraints.",
                    "A DDL statement that defines a relation schema by specifying attribute names, their data types, and integrity constraints, and allocates storage for the table in the database.",
                    "This command lets you design a new spreadsheet-like structure inside your database, deciding what columns it will have and what kind of data each column can hold."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Standard SQL (simplified)",
                                    code: `CREATE TABLE table_name (
    column1 DATA_TYPE [CONSTRAINT constraint_name] [NOT NULL] [DEFAULT default_value],
    column2 DATA_TYPE,
    ...
    [CONSTRAINT constraint_name] PRIMARY KEY (column1, column2),
    [CONSTRAINT constraint_name] FOREIGN KEY (column) REFERENCES other_table(other_column),
    [CONSTRAINT constraint_name] CHECK (condition)
);`,
                                    explanations: [
                                        "table_name is the name of the new table.",
                                        "Column definitions specify name, data type, and optional constraints like NOT NULL or DEFAULT.",
                                        "Table-level constraints (PRIMARY KEY, FOREIGN KEY, CHECK) can be defined after columns.",
                                        "Each column can have inline constraints.",
                                        "The statement ends with a semicolon."
                                    ]
                                },
                                {
                                    description: "MySQL with specific options",
                                    code: `CREATE TABLE [IF NOT EXISTS] table_name (
    column1 INT AUTO_INCREMENT PRIMARY KEY,
    column2 VARCHAR(100) NOT NULL,
    ...
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
                                    explanations: [
                                        "IF NOT EXISTS prevents error if table already exists.",
                                        "AUTO_INCREMENT automatically generates unique values (MySQL).",
                                        "ENGINE specifies storage engine (e.g., InnoDB).",
                                        "DEFAULT CHARSET sets character encoding for the table."
                                    ]
                                },
                                {
                                    description: "PostgreSQL with SERIAL and constraints",
                                    code: `CREATE TABLE [IF NOT EXISTS] table_name (
    column1 SERIAL PRIMARY KEY,
    column2 TEXT NOT NULL,
    column3 NUMERIC(10,2) DEFAULT 0.00,
    CONSTRAINT fk_name FOREIGN KEY (column4) REFERENCES other_table(id)
);`,
                                    explanations: [
                                        "SERIAL is PostgreSQL's auto-incrementing integer type.",
                                        "TEXT is variable-length character type without limit.",
                                        "NUMERIC(10,2) defines exact decimal with 2 decimal places.",
                                        "Constraints can be named explicitly."
                                    ]
                                },
                                {
                                    description: "SQL Server with identity and schemas",
                                    code: `CREATE TABLE schema_name.table_name (
    column1 INT IDENTITY(1,1) PRIMARY KEY,
    column2 NVARCHAR(100) NOT NULL,
    column3 DATETIME DEFAULT GETDATE()
);`,
                                    explanations: [
                                        "IDENTITY(1,1) generates auto-increment values starting at 1, step 1.",
                                        "NVARCHAR supports Unicode characters.",
                                        "DATETIME with DEFAULT GETDATE() sets current date/time when not provided.",
                                        "Tables can be placed in specific schemas."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Creating a simple users table with constraints",
                                codeExamples: [
                                    {
                                        description: "Create a table for storing user information",
                                        code: `-- Create a users table with various constraints
CREATE TABLE users (
    user_id INT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    age INT CHECK (age >= 18),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`,
                                        explanations: [
                                            "user_id is the primary key, implicitly NOT NULL and UNIQUE.",
                                            "username is required (NOT NULL) and must be unique.",
                                            "email is required and unique.",
                                            "age has a CHECK constraint to ensure it is at least 18.",
                                            "created_at defaults to the current timestamp when a row is inserted.",
                                            "This table enforces several data integrity rules."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Table created.`,
                                    explanations: [
                                        "The command executes successfully and creates the table in the database.",
                                        "The table is now empty and ready for data."
                                    ]
                                },
                                explanations: [
                                    "The CREATE TABLE statement defines the schema and constraints simultaneously.",
                                    "This is a fundamental operation for setting up any relational database."
                                ]
                            },
                            {
                                description: "Creating a table with foreign key relationship",
                                codeExamples: [
                                    {
                                        description: "Creating orders table referencing users",
                                        code: `-- First create parent table
CREATE TABLE customers (
    customer_id INT PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

-- Then create child table with foreign key
CREATE TABLE orders (
    order_id INT PRIMARY KEY,
    customer_id INT NOT NULL,
    order_date DATE DEFAULT CURRENT_DATE,
    amount DECIMAL(10,2) CHECK (amount > 0),
    CONSTRAINT fk_orders_customers FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);`,
                                        explanations: [
                                            "The customers table is created first because orders references it.",
                                            "orders has a foreign key on customer_id referencing customers.customer_id.",
                                            "The foreign key ensures every order belongs to an existing customer.",
                                            "The amount column has a CHECK constraint to ensure positive values.",
                                            "The constraint is named 'fk_orders_customers' for easier debugging."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Table created.`,
                                    explanations: [
                                        "Both tables are created successfully.",
                                        "The foreign key constraint is active and will prevent orphaned orders."
                                    ]
                                },
                                explanations: [
                                    "Foreign keys establish relational integrity between tables.",
                                    "The order of creation matters: referenced tables must exist before referencing tables."
                                ]
                            },
                            {
                                description: "Creating a table with composite primary key and auto-increment",
                                codeExamples: [
                                    {
                                        description: "Creating a line items table",
                                        code: `-- Using MySQL syntax for composite key and auto-increment
CREATE TABLE order_items (
    item_id INT AUTO_INCREMENT,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    PRIMARY KEY (item_id),
    UNIQUE KEY unique_order_product (order_id, product_id)
);`,
                                        explanations: [
                                            "item_id is auto-incrementing primary key.",
                                            "order_id and product_id form a unique constraint to prevent duplicate product in same order.",
                                            "quantity has a default of 1.",
                                            "This design uses a surrogate key (item_id) plus a natural composite unique constraint.",
                                            "The UNIQUE KEY ensures no duplicate product per order."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Query OK, 0 rows affected (0.01 sec)`,
                                    explanations: [
                                        "Table created with auto-increment starting at 1.",
                                        "The unique constraint is enforced on future inserts."
                                    ]
                                },
                                explanations: [
                                    "This example demonstrates combining auto-increment, composite uniqueness, and defaults."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Creating a users table for a web application with email uniqueness.",
                            "Setting up an orders table that references customers to maintain data integrity.",
                            "Building a product catalog table with check constraints for valid prices.",
                            "Creating audit log tables with default timestamps."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Attempting to create a table that already exists",
                                codeExamples: [
                                    {
                                        description: "Incorrect: without IF NOT EXISTS",
                                        code: `CREATE TABLE users (...); -- if users already exists`,
                                        explanations: [
                                            "The database will throw an error: 'Table users already exists'.",
                                            "The statement fails and the script may stop.",
                                            "Solution: use IF NOT EXISTS or check existence beforehand."
                                        ]
                                    },
                                    {
                                        description: "Corrected: using IF NOT EXISTS",
                                        code: `CREATE TABLE IF NOT EXISTS users (...);`,
                                        explanations: [
                                            "The table is created only if it does not already exist.",
                                            "If it exists, no error is raised and the statement is a no-op.",
                                            "This makes scripts idempotent."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Idempotency is important in scripts that may be run multiple times."
                                ]
                            },
                            {
                                description: "Referencing a non-existent table in foreign key",
                                codeExamples: [
                                    {
                                        description: "Incorrect: foreign key references missing table",
                                        code: `CREATE TABLE orders (
    customer_id INT,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
); -- if customers table does not exist`,
                                        explanations: [
                                            "The database will error because the referenced table 'customers' cannot be found.",
                                            "The CREATE TABLE fails.",
                                            "Solution: create the parent table first."
                                        ]
                                    },
                                    {
                                        description: "Corrected: create parent first",
                                        code: `CREATE TABLE customers (...);
CREATE TABLE orders (... FOREIGN KEY ... REFERENCES customers(customer_id));`,
                                        explanations: [
                                            "Parent table exists before child table references it.",
                                            "The foreign key constraint can be enforced."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Ensure referenced tables are created before referencing tables."
                                ]
                            },
                            {
                                description: "Data type mismatch between primary key and foreign key",
                                codeExamples: [
                                    {
                                        description: "Incorrect: different data types",
                                        code: `CREATE TABLE customers (customer_id INT PRIMARY KEY);
CREATE TABLE orders (customer_id VARCHAR(10), FOREIGN KEY (customer_id) REFERENCES customers(customer_id));`,
                                        explanations: [
                                            "The data types must match exactly or be implicitly convertible.",
                                            "Here INT vs VARCHAR(10) will cause an error.",
                                            "Solution: use the same data type."
                                        ]
                                    },
                                    {
                                        description: "Corrected: matching data types",
                                        code: `CREATE TABLE customers (customer_id INT PRIMARY KEY);
CREATE TABLE orders (customer_id INT, FOREIGN KEY (customer_id) REFERENCES customers(customer_id));`,
                                        explanations: [
                                            "Both columns are INT, so the foreign key can be created."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always match data types for foreign key relationships."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MySQL CREATE TABLE - https://dev.mysql.com/doc/refman/8.0/en/create-table.html",
                            "PostgreSQL CREATE TABLE - https://www.postgresql.org/docs/current/sql-createtable.html",
                            "SQL Server CREATE TABLE - https://learn.microsoft.com/en-us/sql/t-sql/statements/create-table-transact-sql"
                        ]
                    }
                ]
            },
            {
                title: "ALTER TABLE",
                definitions: [
                    "The ALTER TABLE command is used to modify the structure of an existing table, such as adding, altering, or dropping columns, changing data types, adding or removing constraints, or renaming the table.",
                    "A DDL statement that changes the schema of a table by performing operations like ADD COLUMN, DROP COLUMN, MODIFY COLUMN, ADD CONSTRAINT, DROP CONSTRAINT, and RENAME COLUMN, with syntax varying across DBMS.",
                    "It's like remodeling your storage box after you've already built it: you can add new compartments, change the size of existing ones, or remove compartments, without having to build a whole new box."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Standard SQL (generic)",
                                    code: `ALTER TABLE table_name
    [ADD COLUMN column_name data_type [constraints]]
    [DROP COLUMN column_name]
    [ALTER COLUMN column_name TYPE new_data_type]  -- PostgreSQL
    [MODIFY COLUMN column_name new_data_type]    -- MySQL
    [ADD CONSTRAINT constraint_name ...]
    [DROP CONSTRAINT constraint_name];`,
                                    explanations: [
                                        "The ALTER TABLE statement can include multiple operations in one statement (depending on DBMS).",
                                        "ADD COLUMN adds a new column.",
                                        "DROP COLUMN removes a column.",
                                        "Changing a column's data type uses different syntax: ALTER COLUMN in PostgreSQL, MODIFY COLUMN in MySQL, ALTER COLUMN in SQL Server.",
                                        "ADD CONSTRAINT and DROP CONSTRAINT manage table constraints.",
                                        "Some DBMS allow renaming columns or tables via ALTER."
                                    ]
                                },
                                {
                                    description: "MySQL-specific examples",
                                    code: `ALTER TABLE table_name
    ADD COLUMN new_col INT NOT NULL DEFAULT 0,
    MODIFY COLUMN existing_col VARCHAR(200),
    DROP COLUMN old_col,
    ADD CONSTRAINT fk_name FOREIGN KEY (col) REFERENCES other(col);`,
                                    explanations: [
                                        "Multiple operations can be combined with commas.",
                                        "ADD COLUMN specifies the new column definition.",
                                        "MODIFY COLUMN changes an existing column's definition.",
                                        "DROP COLUMN removes a column.",
                                        "ADD CONSTRAINT adds a new constraint."
                                    ]
                                },
                                {
                                    description: "PostgreSQL-specific examples",
                                    code: `ALTER TABLE table_name
    ADD COLUMN new_col INTEGER,
    ALTER COLUMN existing_col TYPE VARCHAR(200),
    DROP COLUMN old_col,
    ADD CONSTRAINT fk_name FOREIGN KEY (col) REFERENCES other(col),
    RENAME COLUMN old_name TO new_name;`,
                                    explanations: [
                                        "PostgreSQL uses ALTER COLUMN ... TYPE to change data type.",
                                        "RENAME COLUMN changes column name.",
                                        "Multiple operations can be combined."
                                    ]
                                },
                                {
                                    description: "SQL Server-specific examples",
                                    code: `ALTER TABLE table_name
    ADD new_col INT NULL,
    ALTER COLUMN existing_col VARCHAR(200) NOT NULL,
    DROP COLUMN old_col,
    ADD CONSTRAINT fk_name FOREIGN KEY (col) REFERENCES other(col);`,
                                    explanations: [
                                        "SQL Server uses ADD (without COLUMN keyword) for new columns.",
                                        "ALTER COLUMN changes data type or nullability.",
                                        "DROP COLUMN removes column.",
                                        "ADD CONSTRAINT adds constraints."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Adding a new column to an existing table",
                                codeExamples: [
                                    {
                                        description: "Add 'phone' column to users table",
                                        code: `-- Add a new column 'phone' of type VARCHAR(20)
ALTER TABLE users
ADD COLUMN phone VARCHAR(20);`,
                                        explanations: [
                                            "The column is added with no NOT NULL constraint, so existing rows get NULL for phone.",
                                            "If we wanted NOT NULL, we'd need a default or populate data first.",
                                            "This is a common schema evolution."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `ALTER TABLE`,
                                    explanations: [
                                        "The command succeeds and the column is now part of the table.",
                                        "Existing rows have NULL in the new column."
                                    ]
                                },
                                explanations: [
                                    "Adding columns is often necessary as application requirements change."
                                ]
                            },
                            {
                                description: "Modifying a column's data type and adding a constraint",
                                codeExamples: [
                                    {
                                        description: "Change 'age' column to SMALLINT and add CHECK constraint",
                                        code: `-- MySQL example
ALTER TABLE users
    MODIFY COLUMN age SMALLINT,
    ADD CONSTRAINT chk_age CHECK (age >= 18 AND age <= 120);`,
                                        explanations: [
                                            "MODIFY COLUMN changes the data type of 'age' to SMALLINT (smaller integer).",
                                            "ADD CONSTRAINT adds a CHECK to enforce age range.",
                                            "Existing rows are validated against the new CHECK; if any violate, the ALTER fails."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Query OK, 0 rows affected (0.02 sec)`,
                                    explanations: [
                                        "The column type is changed and the constraint is added.",
                                        "Now any insert or update with age outside 18-120 will be rejected."
                                    ]
                                },
                                explanations: [
                                    "Altering column types must be done carefully to avoid data loss or conversion errors."
                                ]
                            },
                            {
                                description: "Dropping a constraint and a column",
                                codeExamples: [
                                    {
                                        description: "Remove the age check constraint and drop the phone column",
                                        code: `-- PostgreSQL example
ALTER TABLE users
    DROP CONSTRAINT chk_age,
    DROP COLUMN phone;`,
                                        explanations: [
                                            "First drops the CHECK constraint named chk_age.",
                                            "Then drops the phone column from the table.",
                                            "Any data in the phone column is lost.",
                                            "Dropping a column is irreversible; backups should be considered."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `ALTER TABLE`,
                                    explanations: [
                                        "Both operations succeed.",
                                        "The table no longer has the age constraint or phone column."
                                    ]
                                },
                                explanations: [
                                    "Removing constraints and columns is part of schema cleanup."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Adding a new column for a new feature (e.g., adding 'last_login' to users).",
                            "Changing a column from VARCHAR(50) to VARCHAR(100) because data length increased.",
                            "Adding a foreign key constraint to enforce referential integrity after data cleanup.",
                            "Removing an unused column to reduce table size and improve performance."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Trying to add NOT NULL column without default on non-empty table",
                                codeExamples: [
                                    {
                                        description: "Incorrect: adding NOT NULL column without default",
                                        code: `ALTER TABLE users ADD COLUMN middle_name VARCHAR(50) NOT NULL;`,
                                        explanations: [
                                            "If the table already has rows, the database tries to set NULL for existing rows, which violates NOT NULL.",
                                            "Error: column \"middle_name\" contains null values.",
                                            "Solution: provide a DEFAULT value or add the column as nullable, populate, then set NOT NULL."
                                        ]
                                    },
                                    {
                                        description: "Corrected: add with default or nullable first",
                                        code: `-- Option 1: with default
ALTER TABLE users ADD COLUMN middle_name VARCHAR(50) NOT NULL DEFAULT '';
-- Option 2: nullable first, then update and set NOT NULL
ALTER TABLE users ADD COLUMN middle_name VARCHAR(50);
UPDATE users SET middle_name = '';
ALTER TABLE users ALTER COLUMN middle_name SET NOT NULL;`,
                                        explanations: [
                                            "Providing a default allows the column to be added without violating NOT NULL.",
                                            "The second approach gives more control over data population."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always consider existing rows when adding constraints."
                                ]
                            },
                            {
                                description: "Dropping a column that is referenced by a foreign key",
                                codeExamples: [
                                    {
                                        description: "Incorrect: dropping parent key column",
                                        code: `ALTER TABLE customers DROP COLUMN customer_id; -- referenced by orders`,
                                        explanations: [
                                            "The column is part of a primary key referenced by orders.customer_id foreign key.",
                                            "The database will refuse to drop the column because it would break referential integrity.",
                                            "Solution: first drop the foreign key constraint in orders, then drop the column."
                                        ]
                                    },
                                    {
                                        description: "Corrected: drop foreign key first, then column",
                                        code: `ALTER TABLE orders DROP CONSTRAINT fk_orders_customers;
ALTER TABLE customers DROP COLUMN customer_id;`,
                                        explanations: [
                                            "The foreign key constraint is removed, so the column can be dropped.",
                                            "This may orphan data in orders; ensure this is intended."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Dependencies (constraints, indexes, views) must be handled before dropping columns."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MySQL ALTER TABLE - https://dev.mysql.com/doc/refman/8.0/en/alter-table.html",
                            "PostgreSQL ALTER TABLE - https://www.postgresql.org/docs/current/sql-altertable.html",
                            "SQL Server ALTER TABLE - https://learn.microsoft.com/en-us/sql/t-sql/statements/alter-table-transact-sql"
                        ]
                    }
                ]
            },
            {
                title: "RENAME TABLE",
                definitions: [
                    "RENAME TABLE is an operation that changes the name of an existing table in the database, preserving its structure and data.",
                    "A DDL command that updates the table name in the system catalog, either through a dedicated RENAME TABLE statement (MySQL) or via ALTER TABLE ... RENAME TO (PostgreSQL, SQL Server).",
                    "It's like putting a new label on a box without moving or changing what's inside."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "MySQL: dedicated RENAME TABLE",
                                    code: `RENAME TABLE old_table_name TO new_table_name;`,
                                    explanations: [
                                        "Simple statement to rename a single table.",
                                        "Can rename multiple tables in one statement: RENAME TABLE t1 TO t2, t3 TO t4;",
                                        "The table must exist and the new name must be unique.",
                                        "The operation is atomic in MySQL (all renames succeed or none)."
                                    ]
                                },
                                {
                                    description: "PostgreSQL: ALTER TABLE ... RENAME TO",
                                    code: `ALTER TABLE old_table_name RENAME TO new_table_name;`,
                                    explanations: [
                                        "Uses ALTER TABLE with RENAME TO clause.",
                                        "The table name is changed; dependent objects (indexes, constraints) remain linked.",
                                        "Requires ownership of the table or ALTER privilege."
                                    ]
                                },
                                {
                                    description: "SQL Server: sp_rename stored procedure",
                                    code: `EXEC sp_rename 'old_table_name', 'new_table_name';`,
                                    explanations: [
                                        "SQL Server uses the sp_rename system stored procedure.",
                                        "The first argument is the current name, second is the new name.",
                                        "Note: changing table names can break dependencies (views, procedures) that reference the old name."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Renaming a table in MySQL",
                                codeExamples: [
                                    {
                                        description: "Rename customers to clients",
                                        code: `RENAME TABLE customers TO clients;`,
                                        explanations: [
                                            "The customers table is renamed to clients.",
                                            "All data, indexes, and foreign keys remain intact.",
                                            "Queries referencing customers will now fail; must update to clients."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Query OK, 0 rows affected (0.01 sec)`,
                                    explanations: [
                                        "The rename was successful.",
                                        "The table is now named clients."
                                    ]
                                },
                                explanations: [
                                    "This is a fast metadata operation."
                                ]
                            },
                            {
                                description: "Renaming a table in PostgreSQL with dependent objects",
                                codeExamples: [
                                    {
                                        description: "Rename table and observe index names unchanged",
                                        code: `-- Create a table with an index
CREATE TABLE original_name (id SERIAL PRIMARY KEY, data TEXT);
CREATE INDEX idx_original_data ON original_name(data);

-- Rename the table
ALTER TABLE original_name RENAME TO new_name;`,
                                        explanations: [
                                            "After renaming, the index still has name idx_original_data.",
                                            "The primary key constraint name also remains unchanged.",
                                            "Dependencies are tracked by OID, not name, so they continue to work."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `ALTER TABLE`,
                                    explanations: [
                                        "The table is renamed, but its indexes keep original names.",
                                        "You can query pg_indexes to confirm."
                                    ]
                                },
                                explanations: [
                                    "Renaming does not cascade to dependent object names; be aware for maintenance."
                                ]
                            },
                            {
                                description: "Renaming with replacement pattern (MySQL multiple renames)",
                                codeExamples: [
                                    {
                                        description: "Swap two table names atomically",
                                        code: `-- Suppose we have tables current_data and old_data
-- We want to replace current_data with a new version in new_data
RENAME TABLE current_data TO temp_data,
             new_data TO current_data,
             temp_data TO old_data;`,
                                        explanations: [
                                            "This atomic operation swaps names without losing data.",
                                            "After execution, the table that was new_data is now current_data.",
                                            "The original current_data becomes old_data.",
                                            "This is a common technique for zero-downtime table replacements."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Query OK, 0 rows affected (0.02 sec)`,
                                    explanations: [
                                        "All renames are applied together.",
                                        "No other session can see intermediate states."
                                    ]
                                },
                                explanations: [
                                    "Atomic multi-rename is powerful for live migrations."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Renaming a table after a product name change.",
                            "Swapping tables during a rolling deployment to minimize downtime.",
                            "Archiving old tables by renaming them with a suffix like _archive.",
                            "Fixing a typo in a table name before going to production."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Renaming to an existing table name",
                                codeExamples: [
                                    {
                                        description: "Incorrect: new name already exists",
                                        code: `RENAME TABLE users TO customers; -- if customers already exists`,
                                        explanations: [
                                            "The database will error because the new name conflicts with an existing table.",
                                            "In MySQL: 'Table customers already exists'.",
                                            "Solution: choose a unique name or drop/rename the conflicting table first."
                                        ]
                                    },
                                    {
                                        description: "Corrected: check for conflicts",
                                        code: `SHOW TABLES LIKE 'customers'; -- verify if exists
RENAME TABLE users TO customers; -- only if no conflict`,
                                        explanations: [
                                            "Always check for name conflicts before renaming."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Uniqueness is enforced for table names."
                                ]
                            },
                            {
                                description: "Using wrong syntax in SQL Server",
                                codeExamples: [
                                    {
                                        description: "Incorrect: using RENAME TABLE",
                                        code: `RENAME TABLE old_name TO new_name;`,
                                        explanations: [
                                            "SQL Server does not support RENAME TABLE syntax; it will throw a syntax error.",
                                            "Solution: use sp_rename."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use sp_rename",
                                        code: `EXEC sp_rename 'old_name', 'new_name';`,
                                        explanations: [
                                            "This is the correct way in SQL Server."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Know the DBMS-specific rename command."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MySQL RENAME TABLE - https://dev.mysql.com/doc/refman/8.0/en/rename-table.html",
                            "PostgreSQL ALTER TABLE RENAME - https://www.postgresql.org/docs/current/sql-altertable.html",
                            "SQL Server sp_rename - https://learn.microsoft.com/en-us/sql/relational-databases/system-stored-procedures/sp-rename-transact-sql"
                        ]
                    }
                ]
            },
            {
                title: "DROP TABLE",
                definitions: [
                    "DROP TABLE is a command that permanently removes a table definition and all its data from the database.",
                    "A DDL statement that deletes the table structure, associated indexes, constraints, triggers, and any references to it, releasing storage. It is generally irreversible and cannot be rolled back in some systems.",
                    "It's like throwing away the entire box and its contents; there is no undo."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Standard SQL",
                                    code: `DROP TABLE [IF EXISTS] table_name [CASCADE | RESTRICT];`,
                                    explanations: [
                                        "IF EXISTS prevents an error if the table does not exist.",
                                        "CASCADE automatically drops objects that depend on the table (e.g., views, foreign keys).",
                                        "RESTRICT (default) prevents dropping if dependent objects exist.",
                                        "Not all DBMS support CASCADE/RESTRICT; MySQL uses CASCADE as optional keyword but often ignores."
                                    ]
                                },
                                {
                                    description: "MySQL",
                                    code: `DROP TABLE [IF EXISTS] table_name [, table_name2, ...];`,
                                    explanations: [
                                        "Can drop multiple tables in one statement.",
                                        "IF EXISTS suppresses error for missing tables.",
                                        "Dropping a table automatically drops its indexes, triggers, and permissions.",
                                        "Foreign key constraints referencing the dropped table must be handled separately (or use CASCADE)."
                                    ]
                                },
                                {
                                    description: "PostgreSQL",
                                    code: `DROP TABLE [IF EXISTS] table_name [CASCADE];`,
                                    explanations: [
                                        "CASCADE will also drop views, foreign keys, and other dependent objects.",
                                        "Without CASCADE, an error is raised if dependencies exist.",
                                        "The operation can be rolled back if inside a transaction."
                                    ]
                                },
                                {
                                    description: "SQL Server",
                                    code: `DROP TABLE [IF EXISTS] [schema_name.]table_name;`,
                                    explanations: [
                                        "IF EXISTS supported from SQL Server 2016.",
                                        "Dropping a table also drops all indexes, triggers, constraints, and permissions.",
                                        "Cannot drop a table referenced by a foreign key constraint; must drop the constraint first."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Dropping a single table with IF EXISTS",
                                codeExamples: [
                                    {
                                        description: "Drop old_orders if it exists",
                                        code: `DROP TABLE IF EXISTS old_orders;`,
                                        explanations: [
                                            "If old_orders exists, it and its data are permanently deleted.",
                                            "If it does not exist, no error is raised.",
                                            "This is safe for cleanup scripts."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Query OK, 0 rows affected (0.01 sec)  -- if existed
-- or no output if not exist (MySQL ignores)`,
                                    explanations: [
                                        "The command succeeds either way.",
                                        "The table is gone if it existed."
                                    ]
                                },
                                explanations: [
                                    "IF EXISTS makes scripts robust."
                                ]
                            },
                            {
                                description: "Dropping a table with dependencies in PostgreSQL",
                                codeExamples: [
                                    {
                                        description: "Drop table with CASCADE",
                                        code: `-- Suppose view v_orders depends on orders table
DROP TABLE orders CASCADE;`,
                                        explanations: [
                                            "CASCADE drops the view v_orders as well.",
                                            "Without CASCADE, PostgreSQL would raise an error because of the dependency.",
                                            "This is useful when you want to remove all dependent objects automatically."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `DROP TABLE`,
                                    explanations: [
                                        "The table and any dependent views are dropped.",
                                        "A notice may list the dependent objects that were dropped."
                                    ]
                                },
                                explanations: [
                                    "CASCADE simplifies cleanup but can remove more than intended; use with caution."
                                ]
                            },
                            {
                                description: "Dropping multiple tables in MySQL",
                                codeExamples: [
                                    {
                                        description: "Drop temporary tables",
                                        code: `DROP TABLE temp1, temp2, temp3;`,
                                        explanations: [
                                            "Drops all three tables in one statement.",
                                            "If any table doesn't exist and IF EXISTS is not used, the entire statement fails and no tables are dropped.",
                                            "With IF EXISTS, existing tables are dropped, missing ones ignored."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Query OK, 0 rows affected (0.02 sec)`,
                                    explanations: [
                                        "All specified tables are removed."
                                    ]
                                },
                                explanations: [
                                    "Multiple drops are convenient for cleanup."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Removing a test table after development.",
                            "Dropping an obsolete table that is no longer used by any application.",
                            "Cleaning up a failed migration by dropping partially created tables.",
                            "Permanently deleting data in compliance with data retention policies."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Dropping a table that doesn't exist without IF EXISTS",
                                codeExamples: [
                                    {
                                        description: "Incorrect: no IF EXISTS",
                                        code: `DROP TABLE non_existent_table;`,
                                        explanations: [
                                            "Database returns error: 'Table non_existent_table doesn't exist'.",
                                            "Script aborts.",
                                            "Solution: use IF EXISTS or check existence first."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use IF EXISTS",
                                        code: `DROP TABLE IF EXISTS non_existent_table;`,
                                        explanations: [
                                            "No error raised; statement is a no-op."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always use IF EXISTS unless you want an error on missing table."
                                ]
                            },
                            {
                                description: "Dropping a table referenced by a foreign key",
                                codeExamples: [
                                    {
                                        description: "Incorrect: dropping parent table while child exists",
                                        code: `DROP TABLE customers; -- if orders references customers`,
                                        explanations: [
                                            "Database error: Cannot drop table 'customers' because it is referenced by a foreign key constraint.",
                                            "Solution: first drop the foreign key in child table, or use CASCADE if supported."
                                        ]
                                    },
                                    {
                                        description: "Corrected: drop foreign key first",
                                        code: `ALTER TABLE orders DROP FOREIGN KEY fk_orders_customers;
DROP TABLE customers;`,
                                        explanations: [
                                            "The constraint is removed, allowing the parent table to be dropped.",
                                            "The child table may now contain orphaned rows; handle accordingly."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Foreign key dependencies must be resolved before dropping."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MySQL DROP TABLE - https://dev.mysql.com/doc/refman/8.0/en/drop-table.html",
                            "PostgreSQL DROP TABLE - https://www.postgresql.org/docs/current/sql-droptable.html",
                            "SQL Server DROP TABLE - https://learn.microsoft.com/en-us/sql/t-sql/statements/drop-table-transact-sql"
                        ]
                    }
                ]
            },
            
        ]
    }
]
*/