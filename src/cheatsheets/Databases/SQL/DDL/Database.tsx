import { type Components } from "../../../../components/Documentation"

export const SQLCreateDB: Components[] = [
    {
        title: "SQL Database Management",
        definitions: [
            "Core Definition: SQL Database Management is the collection of SQL statements, database administration techniques, metadata facilities, configuration mechanisms, and security controls used to create, select, modify, inspect, protect, and remove databases.",
            "Technical Definition: SQL Database Management encompasses database-definition and database-administration operations such as CREATE DATABASE, DROP DATABASE, database selection or connection targeting, metadata inspection, database configuration, character-set and collation management, user and role administration, and privilege assignment.",
            "Beginner-Friendly Explanation: SQL Database Management is the process of managing databases from the moment they are created until they are configured, used, inspected, secured, renamed when supported, or deleted."
        ]
    },

    {
        title: "CREATE DATABASE",
        definitions: [
            "The SQL command used to create a new, empty database within a database management system.",
            "A DDL statement that allocates storage, sets default parameters (character set, collation, tablespace), and registers a new database schema in the system catalog.",
            "This command creates a brand-new folder on your database server where you can store tables and data."
        ],
        sublists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "Standard SQL (minimal)",
                            code: "CREATE DATABASE database_name;",
                            explanations: [
                                "Creates a database with default system settings.",
                                "Requires CREATE privilege.",
                                "Database name must be unique."
                            ]
                        },
                        {
                            description: "MySQL with options",
                            code: "CREATE DATABASE [IF NOT EXISTS] database_name\n    [CHARACTER SET charset_name]\n    [COLLATE collation_name];",
                            explanations: [
                                "IF NOT EXISTS prevents error if database already exists.",
                                "CHARACTER SET specifies default encoding for future tables.",
                                "COLLATE defines sorting and comparison rules."
                            ]
                        },
                        {
                            description: "PostgreSQL with owner and encoding",
                            code: "CREATE DATABASE database_name\n    [OWNER user_name]\n    [TEMPLATE template]\n    [ENCODING encoding]\n    [LC_COLLATE collate]\n    [LC_CTYPE ctype]\n    [TABLESPACE tablespace]\n    [CONNECTION LIMIT limit];",
                            explanations: [
                                "OWNER sets the database owner (defaults to creator).",
                                "ENCODING specifies character encoding, e.g., 'UTF8'.",
                                "TEMPLATE allows copying from another database.",
                                "CONNECTION LIMIT restricts concurrent connections."
                            ]
                        },
                        {
                            description: "SQL Server with file specifications",
                            code: "CREATE DATABASE database_name\nON PRIMARY\n( NAME = logical_file_name,\n  FILENAME = 'os_file_path',\n  SIZE = size,\n  MAXSIZE = max_size,\n  FILEGROWTH = growth_increment )\nLOG ON\n( NAME = logical_log_name,\n  FILENAME = 'os_log_path',\n  SIZE = size,\n  MAXSIZE = max_size,\n  FILEGROWTH = growth_increment );",
                            explanations: [
                                "ON PRIMARY defines the primary data file.",
                                "LOG ON defines the transaction log file.",
                                "SIZE, MAXSIZE, FILEGROWTH control initial size, max size, and growth increments.",
                                "Logical file names are used internally by SQL Server."
                            ]
                        }
                    ],
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "MySQL create with character set and collation",
                        codeExamples: [
                            {
                                description: "Create a database named 'sales_db' with utf8mb4 character set",
                                code: "-- Create a database named 'sales_db' with utf8mb4 character set\nCREATE DATABASE sales_db\n    CHARACTER SET utf8mb4\n    COLLATE utf8mb4_unicode_ci;",
                                explanations: [
                                    "CHARACTER SET utf8mb4 supports full Unicode including emojis.",
                                    "COLLATE utf8mb4_unicode_ci provides case-insensitive Unicode collation.",
                                    "The database will use these settings as defaults for new tables."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: "Query OK, 1 row affected (0.01 sec)",
                            explanations: [
                                "The command executed successfully.",
                                "One row affected refers to the metadata entry for the new database."
                            ]
                        },
                        explanations: [
                            "Creates a database optimized for multilingual data.",
                            "Choosing utf8mb4 is best practice for modern MySQL applications."
                        ]
                    },
                    {
                        description: "PostgreSQL with owner and encoding",
                        codeExamples: [
                            {
                                description: "Create database 'analytics' owned by user 'data_team' with UTF8 encoding",
                                code: "-- Create database 'analytics' owned by user 'data_team' with UTF8 encoding\nCREATE DATABASE analytics\n    OWNER data_team\n    ENCODING 'UTF8'\n    LC_COLLATE 'en_US.UTF-8'\n    LC_CTYPE 'en_US.UTF-8';",
                                explanations: [
                                    "OWNER data_team grants ownership to that role.",
                                    "ENCODING 'UTF8' sets default character encoding.",
                                    "LC_COLLATE and LC_CTYPE define locale for sorting and character classification.",
                                    "These settings affect text comparison and indexing."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: "CREATE DATABASE",
                            explanations: [
                                "In psql, the command returns the tag 'CREATE DATABASE' on success.",
                                "No detailed output; success is indicated by the tag."
                            ]
                        },
                        explanations: [
                            "Setting ownership is important for role-based access control.",
                            "Locale settings should match the application's expected text handling."
                        ]
                    },
                    {
                        description: "SQL Server with file specifications",
                        codeExamples: [
                            {
                                description: "Create a database with explicit file sizes and growth",
                                code: "-- Create a database with explicit file sizes and growth\nCREATE DATABASE InventoryDB\nON PRIMARY\n( NAME = InventoryDB_Data,\n  FILENAME = 'C:\\MSSQL\\Data\\InventoryDB.mdf',\n  SIZE = 10MB,\n  MAXSIZE = 100MB,\n  FILEGROWTH = 5MB )\nLOG ON\n( NAME = InventoryDB_Log,\n  FILENAME = 'C:\\MSSQL\\Logs\\InventoryDB_log.ldf',\n  SIZE = 5MB,\n  MAXSIZE = 50MB,\n  FILEGROWTH = 10% );",
                                explanations: [
                                    "Primary data file stored at specified path with initial 10MB, max 100MB, grows by 5MB chunks.",
                                    "Transaction log file stored separately with its own growth settings.",
                                    "Physical file placement can be on different disks for performance.",
                                    "Logical names (InventoryDB_Data) are referenced in management operations."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: "Command(s) completed successfully.",
                            explanations: [
                                "SQL Server Management Studio (SSMS) confirms successful creation.",
                                "No additional result set is returned."
                            ]
                        },
                        explanations: [
                            "Explicit file sizing prevents uncontrolled growth and fills disk gradually.",
                            "Separating data and log files improves performance and recovery."
                        ]
                    }
                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "Setting up a new application that requires isolated data storage.",
                    "Creating a test environment for development or QA.",
                    "Partitioning data by region or customer for multi-tenancy."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Database already exists",
                        codeExamples: [
                            {
                                description: "Incorrect: creating without checking",
                                code: "CREATE DATABASE sales; -- if sales already exists",
                                explanations: [
                                    "This will throw an error: 'Can't create database; database exists' in MySQL.",
                                    "The error aborts the script."
                                ]
                            },
                            {
                                description: "Corrected: using IF NOT EXISTS",
                                code: "CREATE DATABASE IF NOT EXISTS sales;",
                                explanations: [
                                    "IF NOT EXISTS prevents error and is idempotent.",
                                    "If the database exists, no action is taken.",
                                    "Supported in MySQL and PostgreSQL (not SQL Server until 2016+)."
                                ]
                            }
                        ],
                        explanations: [
                            "Always check existence or use IF NOT EXISTS to make scripts robust."
                        ]
                    },
                    {
                        description: "Syntax error",
                        codeExamples: [
                            {
                                description: "Incorrect: missing semicolon or wrong keyword",
                                code: "CREATE DATABASE sales CHARACTER utf8 -- wrong; should be CHARACTER SET",
                                explanations: [
                                    "MySQL expects the full clause 'CHARACTER SET charset'.",
                                    "Missing semicolon may cause command to be treated as incomplete."
                                ]
                            },
                            {
                                description: "Corrected: proper syntax",
                                code: "CREATE DATABASE sales CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;",
                                explanations: [
                                    "Uses full and correct MySQL syntax.",
                                    "Semicolon terminates the statement."
                                ]
                            }
                        ],
                        explanations: [
                            "Consult DBMS documentation for exact syntax."
                        ]
                    },
                    {
                        description: "Permission denied",
                        codeExamples: [
                            {
                                description: "Incorrect: user without CREATE privilege",
                                code: "CREATE DATABASE testdb; -- as a user with only SELECT privileges",
                                explanations: [
                                    "Error: 'Access denied for user ... to database 'testdb'' in MySQL.",
                                    "The user lacks the necessary DDL permission."
                                ]
                            },
                            {
                                description: "Corrected: using an admin account or granting privilege",
                                code: "GRANT CREATE ON *.* TO 'app_user'@'localhost';\nCREATE DATABASE testdb;",
                                explanations: [
                                    "GRANT statement gives the user CREATE privilege on all databases.",
                                    "Then the CREATE DATABASE succeeds.",
                                    "Best practice: restrict CREATE to administrative accounts."
                                ]
                            }
                        ],
                        explanations: [
                            "Always ensure the executing user has appropriate permissions."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "MySQL CREATE DATABASE - https://dev.mysql.com/doc/refman/8.0/en/create-database.html",
                    "PostgreSQL CREATE DATABASE - https://www.postgresql.org/docs/current/sql-createdatabase.html",
                    "SQL Server CREATE DATABASE - https://learn.microsoft.com/en-us/sql/t-sql/statements/create-database-transact-sql"
                ]
            }
        ]
    },
]

export const SQLShowDB: Components[] = [
    {
                title: "SHOW DATABASES",
                definitions: [
                    "A command used to list all databases accessible by the current user on a database server.",
                    "A metadata query that returns the names of databases present in the system catalog, filtered by user privileges.",
                    "It prints a list of all databases you are allowed to see, like typing 'dir' in a file system."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "MySQL/MariaDB",
                                    code: "SHOW DATABASES [LIKE 'pattern'] [WHERE expr];",
                                    explanations: [
                                        "LIKE allows pattern matching using % and _ wildcards.",
                                        "WHERE expr provides additional filtering using columns like Database.",
                                        "The command returns a result set with one column named 'Database'."
                                    ]
                                },
                                {
                                    description: "PostgreSQL (equivalent using system catalog)",
                                    code: "SELECT datname FROM pg_database WHERE datistemplate = false;",
                                    explanations: [
                                        "pg_database is a system catalog table listing all databases.",
                                        "datistemplate = false excludes template databases (template0, template1).",
                                        "In psql, shortcut command `\\l` provides a formatted view."
                                    ]
                                },
                                {
                                    description: "SQL Server (catalog view)",
                                    code: "SELECT name FROM sys.databases;",
                                    explanations: [
                                        "sys.databases is a catalog view with one row per database.",
                                        "Can also use stored procedure `EXEC sp_databases;`.",
                                        "Output includes system databases (master, tempdb, etc.)."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "MySQL show all databases",
                                codeExamples: [
                                    {
                                        description: "Execute SHOW DATABASES",
                                        code: "SHOW DATABASES;",
                                        explanations: [
                                            "No arguments; returns all accessible databases.",
                                            "Result includes system databases."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "+--------------------+\n| Database           |\n+--------------------+\n| information_schema |\n| mysql              |\n| performance_schema |\n| sales_db           |\n+--------------------+",
                                    explanations: [
                                        "Displays database names in a table.",
                                        "System databases appear first.",
                                        "sales_db is a user-created database."
                                    ]
                                },
                                explanations: [
                                    "Useful for quick inspection.",
                                    "No filtering needed for small lists."
                                ]
                            },
                            {
                                description: "MySQL with LIKE pattern",
                                codeExamples: [
                                    {
                                        description: "List databases starting with 'sales'",
                                        code: "SHOW DATABASES LIKE 'sales%';",
                                        explanations: [
                                            "LIKE 'sales%' matches any database name beginning with 'sales'.",
                                            "% is a wildcard for zero or more characters.",
                                            "Returns only matching databases."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "+-----------------+\n| Database (sales%) |\n+-----------------+\n| sales_db        |\n| sales_archive   |\n+-----------------+",
                                    explanations: [
                                        "Shows databases that start with 'sales'.",
                                        "The column header includes the pattern."
                                    ]
                                },
                                explanations: [
                                    "Efficient for checking specific naming patterns."
                                ]
                            },
                            {
                                description: "PostgreSQL equivalent",
                                codeExamples: [
                                    {
                                        description: "Query pg_database",
                                        code: "SELECT datname FROM pg_database;",
                                        explanations: [
                                            "pg_database is a system catalog table.",
                                            "datname column contains database names.",
                                            "No special privilege needed to see names, but connect requires privilege."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "    datname     \n---------------\n postgres      \n template0     \n template1     \n sales_db      \n analytics     \n(5 rows)",
                                    explanations: [
                                        "Returns all databases in the cluster.",
                                        "Includes template databases used for creation."
                                    ]
                                },
                                explanations: [
                                    "PostgreSQL does not have SHOW DATABASES; use catalog query or psql `\\l`."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Checking if a database exists before running a script.",
                            "Auditing databases on a server.",
                            "Debugging connection issues where wrong database is being used."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Syntax error in PostgreSQL",
                                codeExamples: [
                                    {
                                        description: "Incorrect: using SHOW DATABASES in PostgreSQL",
                                        code: "SHOW DATABASES;",
                                        explanations: [
                                            "PostgreSQL does not support SHOW DATABASES.",
                                            "Error: syntax error at or near \"SHOW\"."
                                        ]
                                    },
                                    {
                                        description: "Corrected: using catalog query",
                                        code: "SELECT datname FROM pg_database;",
                                        explanations: [
                                            "Replaces SHOW DATABASES with a standard query.",
                                            "Works in all PostgreSQL versions."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Know your DBMS-specific commands."
                                ]
                            },
                            {
                                description: "Empty result set due to privileges",
                                codeExamples: [
                                    {
                                        description: "Incorrect: user with no privileges on any database",
                                        code: "SHOW DATABASES; -- as a user with no grants",
                                        explanations: [
                                            "MySQL returns only databases the user has some privilege on.",
                                            "If no privileges, the result may be empty."
                                        ]
                                    },
                                    {
                                        description: "Corrected: check as admin or grant privileges",
                                        code: "GRANT SELECT ON sales_db.* TO 'user'@'localhost';\nSHOW DATABASES;",
                                        explanations: [
                                            "Granting any privilege on a database makes it visible.",
                                            "Now SHOW DATABASES will include sales_db."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Database visibility is tied to privileges."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MySQL SHOW DATABASES - https://dev.mysql.com/doc/refman/8.0/en/show-databases.html",
                            "PostgreSQL pg_database - https://www.postgresql.org/docs/current/catalog-pg-database.html",
                            "SQL Server sys.databases - https://learn.microsoft.com/en-us/sql/relational-databases/system-catalog-views/sys-databases-transact-sql"
                        ]
                    }
                ]
            },
]

export const SQLUseDB: Components[] = [
    {
                title: "USE DATABASE",
                definitions: [
                    "A command that sets a specific database as the default context for subsequent SQL statements.",
                    "A session-level directive that updates the current database identifier, so all unqualified object names are resolved within that database schema.",
                    "It's like double-clicking a folder to enter it; after that, all your commands work inside that folder."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "MySQL/MariaDB",
                                    code: "USE database_name;",
                                    explanations: [
                                        "Simple statement with database name.",
                                        "Changes session's default database.",
                                        "No output except 'Database changed'."
                                    ]
                                },
                                {
                                    description: "SQL Server",
                                    code: "USE database_name;",
                                    explanations: [
                                        "Same syntax as MySQL.",
                                        "In SQL Server, `GO` is often used as batch separator.",
                                        "Output: 'Command(s) completed successfully.'"
                                    ]
                                },
                                {
                                    description: "PostgreSQL (no USE; alternative)",
                                    code: "\\c database_name  -- in psql\n-- OR in SQL:\nSET search_path TO schema_name;",
                                    explanations: [
                                        "psql meta-command \\c reconnects to specified database.",
                                        "SET search_path changes schema resolution order within current database.",
                                        "PostgreSQL connects to a specific database at session start; switching requires reconnect or search_path."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "MySQL switch to sales_db",
                                codeExamples: [
                                    {
                                        description: "Execute USE",
                                        code: "USE sales_db;",
                                        explanations: [
                                            "Changes default database to sales_db.",
                                            "Subsequent unqualified table references target sales_db."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Database changed",
                                    explanations: [
                                        "MySQL confirms the context switch.",
                                        "No result set; just informational."
                                    ]
                                },
                                explanations: [
                                    "Essential before creating tables or querying data."
                                ]
                            },
                            {
                                description: "SQL Server use database",
                                codeExamples: [
                                    {
                                        description: "Switch to InventoryDB",
                                        code: "USE InventoryDB;\nGO",
                                        explanations: [
                                            "USE changes database context.",
                                            "GO signals end of batch in SSMS/sqlcmd.",
                                            "After GO, subsequent statements run in InventoryDB."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Command(s) completed successfully.",
                                    explanations: [
                                        "SQL Server returns this message.",
                                        "The context is now InventoryDB."
                                    ]
                                },
                                explanations: [
                                    "Useful in scripts where you need to target a specific database."
                                ]
                            },
                            {
                                description: "PostgreSQL equivalent using search_path",
                                codeExamples: [
                                    {
                                        description: "Set search_path to a specific schema",
                                        code: "SET search_path TO sales_schema, public;",
                                        explanations: [
                                            "Sets schema resolution order to sales_schema first, then public.",
                                            "Unqualified table names will look in sales_schema first.",
                                            "This is within the same database, not switching databases."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "SET",
                                    explanations: [
                                        "psql returns the command tag 'SET' on success.",
                                        "No visible change but subsequent queries use new path."
                                    ]
                                },
                                explanations: [
                                    "PostgreSQL often uses multiple schemas within one database; search_path controls which schema is default."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Before creating tables, ensure you are in the correct database.",
                            "Running migration scripts that target a specific database.",
                            "Switching between development and test databases."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Unknown database",
                                codeExamples: [
                                    {
                                        description: "Incorrect: USE sales when database doesn't exist",
                                        code: "USE sales;",
                                        explanations: [
                                            "MySQL error: 'Unknown database 'sales''.",
                                            "Command fails and current database remains unchanged."
                                        ]
                                    },
                                    {
                                        description: "Corrected: check with SHOW DATABASES first",
                                        code: "SHOW DATABASES LIKE 'sales%';\nUSE sales_db;",
                                        explanations: [
                                            "First verify the correct database name.",
                                            "Then USE the correct one."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always ensure the database exists before USE."
                                ]
                            },
                            {
                                description: "USE not supported in PostgreSQL",
                                codeExamples: [
                                    {
                                        description: "Incorrect: using USE in PostgreSQL",
                                        code: "USE mydb;",
                                        explanations: [
                                            "PostgreSQL does not recognize USE.",
                                            "Error: syntax error at or near \"USE\"."
                                        ]
                                    },
                                    {
                                        description: "Corrected: reconnect with psql meta-command",
                                        code: "\\c mydb",
                                        explanations: [
                                            "In psql, \\c reconnects to 'mydb'.",
                                            "Alternatively, use connection string with database name."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "PostgreSQL requires a different approach."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MySQL USE - https://dev.mysql.com/doc/refman/8.0/en/use.html",
                            "SQL Server USE - https://learn.microsoft.com/en-us/sql/t-sql/language-elements/use-transact-sql",
                            "PostgreSQL SET - https://www.postgresql.org/docs/current/sql-set.html"
                        ]
                    }
                ]
            },
]

export const SQLDropDB: Components[] = [
    {
                title: "DROP DATABASE",
                definitions: [
                    "A command that permanently deletes a database and all its contained objects (tables, views, procedures, etc.).",
                    "A DDL statement that removes the database entry from the system catalog and releases all associated storage files, irreversibly destroying data.",
                    "It's like permanently deleting a folder and everything inside it; there is no undo."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "MySQL/MariaDB",
                                    code: "DROP DATABASE [IF EXISTS] database_name;",
                                    explanations: [
                                        "IF EXISTS prevents error if database does not exist.",
                                        "Drops all tables within the database.",
                                        "Irreversible; no rollback."
                                    ]
                                },
                                {
                                    description: "PostgreSQL",
                                    code: "DROP DATABASE [IF EXISTS] database_name [WITH (FORCE)];",
                                    explanations: [
                                        "IF EXISTS as above.",
                                        "WITH (FORCE) (PostgreSQL 13+) terminates existing connections before dropping.",
                                        "Cannot be executed inside a transaction block."
                                    ]
                                },
                                {
                                    description: "SQL Server",
                                    code: "DROP DATABASE [IF EXISTS] database_name;",
                                    explanations: [
                                        "IF EXISTS available from SQL Server 2016.",
                                        "Requires exclusive access; fails if users connected.",
                                        "Drops all files associated with the database."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "MySQL drop if exists",
                                codeExamples: [
                                    {
                                        description: "Drop old_sales if present",
                                        code: "DROP DATABASE IF EXISTS old_sales;",
                                        explanations: [
                                            "IF EXISTS avoids error if database missing.",
                                            "All tables and data in old_sales are deleted.",
                                            "No way to recover without backup."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Query OK, 0 rows affected (0.02 sec) -- if did not exist\nOR\nQuery OK, 5 rows affected (0.02 sec) -- if existed with 5 tables",
                                    explanations: [
                                        "If database did not exist, 0 rows affected.",
                                        "If existed, number of tables dropped.",
                                        "The database is gone."
                                    ]
                                },
                                explanations: [
                                    "Safe deletion with IF EXISTS for idempotent scripts."
                                ]
                            },
                            {
                                description: "PostgreSQL with FORCE",
                                codeExamples: [
                                    {
                                        description: "Drop analytics and terminate connections",
                                        code: "DROP DATABASE analytics WITH (FORCE);",
                                        explanations: [
                                            "FORCE option (v13+) terminates active connections.",
                                            "Useful when users are connected and you need to drop.",
                                            "Cannot be run inside a transaction; must be autocommit."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "DROP DATABASE",
                                    explanations: [
                                        "Command tag indicates success.",
                                        "Connections were terminated and database dropped."
                                    ]
                                },
                                explanations: [
                                    "FORCE is a powerful option; use with caution."
                                ]
                            },
                            {
                                description: "SQL Server drop",
                                codeExamples: [
                                    {
                                        description: "Drop InventoryDB",
                                        code: "DROP DATABASE InventoryDB;",
                                        explanations: [
                                            "Requires no active connections.",
                                            "If connections exist, error: 'Cannot drop database because it is currently in use'.",
                                            "Backup before dropping if needed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Command(s) completed successfully.",
                                    explanations: [
                                        "Confirms deletion.",
                                        "Database and its files removed from server."
                                    ]
                                },
                                explanations: [
                                    "Ensure exclusive access or set single-user mode first."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Decommissioning an application and its data.",
                            "Resetting a test environment.",
                            "Removing temporary staging databases."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Database in use",
                                codeExamples: [
                                    {
                                        description: "Incorrect: dropping while users connected",
                                        code: "DROP DATABASE sales; -- in SQL Server with active connections",
                                        explanations: [
                                            "SQL Server error: 'Cannot drop database \"sales\" because it is currently in use.'",
                                            "Drop fails."
                                        ]
                                    },
                                    {
                                        description: "Corrected: set single-user mode or terminate connections",
                                        code: "ALTER DATABASE sales SET SINGLE_USER WITH ROLLBACK IMMEDIATE;\nDROP DATABASE sales;",
                                        explanations: [
                                            "SINGLE_USER forces all other users off with rollback.",
                                            "Then drop succeeds.",
                                            "In PostgreSQL, use WITH (FORCE) option."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always ensure no active connections or use force option."
                                ]
                            },
                            {
                                description: "Database does not exist",
                                codeExamples: [
                                    {
                                        description: "Incorrect: without IF EXISTS",
                                        code: "DROP DATABASE old_sales; -- if database absent",
                                        explanations: [
                                            "MySQL error: 'Can't drop database 'old_sales'; database doesn't exist'.",
                                            "Script stops."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use IF EXISTS",
                                        code: "DROP DATABASE IF EXISTS old_sales;",
                                        explanations: [
                                            "Prevents error and continues.",
                                            "Idempotent script."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "IF EXISTS is best practice for robustness."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MySQL DROP DATABASE - https://dev.mysql.com/doc/refman/8.0/en/drop-database.html",
                            "PostgreSQL DROP DATABASE - https://www.postgresql.org/docs/current/sql-dropdatabase.html",
                            "SQL Server DROP DATABASE - https://learn.microsoft.com/en-us/sql/t-sql/statements/drop-database-transact-sql"
                        ]
                    }
                ]
            },
]

export const SQLAlterDB: Components[] = [
    {
                title: "ALTER DATABASE",
                definitions: [
                    "A command used to modify the properties or configuration of an existing database.",
                    "A DDL statement that changes database-level attributes such as character set, collation, owner, file locations, or options like read-only mode.",
                    "It's like changing the settings of a folder, such as making it read-only or changing its name tag."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "MySQL",
                                    code: "ALTER DATABASE database_name\n    [CHARACTER SET charset_name]\n    [COLLATE collation_name]\n    [READ ONLY = {0|1}]\n    [ENCRYPTION = 'Y'|'N'];",
                                    explanations: [
                                        "Changes default character set for future tables.",
                                        "READ ONLY option (MySQL 8.0+) sets database to read-only mode.",
                                        "ENCRYPTION enables or disables encryption for new tablespaces."
                                    ]
                                },
                                {
                                    description: "PostgreSQL",
                                    code: "ALTER DATABASE name [ [ WITH ] option [ ... ] ];\n-- options: ALLOW_CONNECTIONS, CONNECTION LIMIT, IS_TEMPLATE, OWNER TO, RENAME TO, SET TABLESPACE, etc.",
                                    explanations: [
                                        "ALLOW_CONNECTIONS can disable new connections.",
                                        "CONNECTION LIMIT sets maximum concurrent connections.",
                                        "RENAME TO changes database name.",
                                        "SET TABLESPACE moves database to another tablespace.",
                                        "Requires ownership or superuser."
                                    ]
                                },
                                {
                                    description: "SQL Server",
                                    code: "ALTER DATABASE database_name\n{\n    MODIFY NAME = new_name\n  | ADD FILE ( ... )\n  | MODIFY FILE ( ... )\n  | SET { option }\n};",
                                    explanations: [
                                        "MODIFY NAME renames database (logical name).",
                                        "ADD FILE adds a data or log file.",
                                        "MODIFY FILE changes file size, growth, or path.",
                                        "SET option includes READ_ONLY, SINGLE_USER, OFFLINE, etc.",
                                        "Requires ALTER permission."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "MySQL change character set",
                                codeExamples: [
                                    {
                                        description: "Change default encoding to utf8mb4",
                                        code: "ALTER DATABASE sales_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;",
                                        explanations: [
                                            "Alters the database default for new tables.",
                                            "Existing tables are not converted automatically.",
                                            "Need to convert tables individually for full effect."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Query OK, 1 row affected (0.01 sec)",
                                    explanations: [
                                        "Metadata updated.",
                                        "1 row affected refers to the database entry."
                                    ]
                                },
                                explanations: [
                                    "Common when upgrading to support full Unicode.",
                                    "May need to also alter existing tables."
                                ]
                            },
                            {
                                description: "PostgreSQL rename database",
                                codeExamples: [
                                    {
                                        description: "Rename analytics to analytics_old",
                                        code: "ALTER DATABASE analytics RENAME TO analytics_old;",
                                        explanations: [
                                            "Changes the database name in the system catalog.",
                                            "Physical files are not renamed but remain associated.",
                                            "Requires no active connections to the database."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "ALTER DATABASE",
                                    explanations: [
                                        "Command tag indicates success.",
                                        "Database now has new name."
                                    ]
                                },
                                explanations: [
                                    "Useful for renaming after project changes.",
                                    "Update application connections."
                                ]
                            },
                            {
                                description: "SQL Server set read-only",
                                codeExamples: [
                                    {
                                        description: "Set InventoryDB to read-only",
                                        code: "ALTER DATABASE InventoryDB SET READ_ONLY;",
                                        explanations: [
                                            "Prevents any writes to the database.",
                                            "Useful for archival.",
                                            "Requires no active transactions.",
                                            "Can be reversed with SET READ_WRITE."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Command(s) completed successfully.",
                                    explanations: [
                                        "Database is now read-only.",
                                        "Users can only query."
                                    ]
                                },
                                explanations: [
                                    "Protect data from accidental modification."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Upgrading character set for internationalization.",
                            "Renaming a database after reorganization.",
                            "Setting a database to read-only for archival.",
                            "Changing owner after staff changes."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Database in use",
                                codeExamples: [
                                    {
                                        description: "Incorrect: set read_only with active connections",
                                        code: "ALTER DATABASE sales SET READ_ONLY; -- while users are connected",
                                        explanations: [
                                            "SQL Server may fail if there are active connections or transactions.",
                                            "Error: 'Database 'sales' cannot be set to read-only because it is in use.'"
                                        ]
                                    },
                                    {
                                        description: "Corrected: terminate connections first",
                                        code: "ALTER DATABASE sales SET SINGLE_USER WITH ROLLBACK IMMEDIATE;\nALTER DATABASE sales SET READ_ONLY;\nALTER DATABASE sales SET MULTI_USER;",
                                        explanations: [
                                            "SINGLE_USER forces all users off.",
                                            "Then set read-only.",
                                            "Finally, allow multiple users (optional)."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Some ALTER operations require exclusive access."
                                ]
                            },
                            {
                                description: "Syntax error",
                                codeExamples: [
                                    {
                                        description: "Incorrect: using unsupported option",
                                        code: "ALTER DATABASE sales SET ENCRYPTION ON; -- in MySQL before 8.0",
                                        explanations: [
                                            "MySQL 5.7 does not support ENCRYPTION option.",
                                            "Error: syntax error near 'ENCRYPTION'."
                                        ]
                                    },
                                    {
                                        description: "Corrected: check DBMS version and syntax",
                                        code: "-- Use version-appropriate syntax; for MySQL 8.0+:\nALTER DATABASE sales ENCRYPTION = 'Y';",
                                        explanations: [
                                            "Verify supported options in documentation.",
                                            "Use correct keyword and values."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always consult DBMS-specific syntax."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MySQL ALTER DATABASE - https://dev.mysql.com/doc/refman/8.0/en/alter-database.html",
                            "PostgreSQL ALTER DATABASE - https://www.postgresql.org/docs/current/sql-alterdatabase.html",
                            "SQL Server ALTER DATABASE - https://learn.microsoft.com/en-us/sql/t-sql/statements/alter-database-transact-sql"
                        ]
                    }
                ]
            },
]

export const SQLRenameDB: Components[] = [
    {
                title: "RENAME DATABASE",
                definitions: [
                    "The operation of changing the name of an existing database.",
                    "A DDL action that updates the database identifier in the system catalog while preserving all contained schema objects and data.",
                    "It's like changing the label on a folder without moving its contents."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "PostgreSQL (using ALTER DATABASE)",
                                    code: "ALTER DATABASE old_name RENAME TO new_name;",
                                    explanations: [
                                        "RENAME TO changes the database name.",
                                        "Requires ownership or superuser.",
                                        "No active connections allowed.",
                                        "New name must not already exist."
                                    ]
                                },
                                {
                                    description: "SQL Server (using ALTER DATABASE MODIFY NAME)",
                                    code: "ALTER DATABASE old_name MODIFY NAME = new_name;",
                                    explanations: [
                                        "MODIFY NAME renames the database.",
                                        "Requires no other users connected (or single-user mode).",
                                        "Logical file names remain unchanged.",
                                        "Physical files remain at same location."
                                    ]
                                },
                                {
                                    description: "MySQL (workaround, no native RENAME DATABASE)",
                                    code: "-- Create new database, rename tables, drop old\nCREATE DATABASE newdb;\nRENAME TABLE olddb.table1 TO newdb.table1, olddb.table2 TO newdb.table2;\nDROP DATABASE olddb;",
                                    explanations: [
                                        "MySQL removed RENAME DATABASE in 5.1.23.",
                                        "Manual process: create new, move tables, drop old.",
                                        "Does not copy stored procedures, functions, events; must recreate manually.",
                                        "Downtime required."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "PostgreSQL rename",
                                codeExamples: [
                                    {
                                        description: "Rename analytics to analytics_old",
                                        code: "ALTER DATABASE analytics RENAME TO analytics_old;",
                                        explanations: [
                                            "Command must be run from a different database (not the one being renamed).",
                                            "No connections to analytics allowed.",
                                            "The rename is immediate."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "ALTER DATABASE",
                                    explanations: [
                                        "Command tag indicates success.",
                                        "Database is now analytics_old."
                                    ]
                                },
                                explanations: [
                                    "Commonly used during archiving or decommissioning."
                                ]
                            },
                            {
                                description: "SQL Server rename",
                                codeExamples: [
                                    {
                                        description: "Rename InventoryDB to InventoryDB_New",
                                        code: "ALTER DATABASE InventoryDB MODIFY NAME = InventoryDB_New;",
                                        explanations: [
                                            "Must be connected to master or another database.",
                                            "Ensure no one is connected to InventoryDB.",
                                            "Logical file names remain InventoryDB_Data unless changed separately."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "The database name 'InventoryDB_New' has been set.",
                                    explanations: [
                                        "SQL Server confirms the name change.",
                                        "Database is now InventoryDB_New."
                                    ]
                                },
                                explanations: [
                                    "Useful when database name needs to be changed without recreating."
                                ]
                            },
                            {
                                description: "MySQL workaround",
                                codeExamples: [
                                    {
                                        description: "Manual rename via table moves",
                                        code: "-- Step 1: Create new database\nCREATE DATABASE newdb;\n\n-- Step 2: Rename all tables from old to new\nRENAME TABLE olddb.table1 TO newdb.table1,\n             olddb.table2 TO newdb.table2,\n             olddb.table3 TO newdb.table3;\n\n-- Step 3: Drop old database\nDROP DATABASE olddb;",
                                        explanations: [
                                            "RENAME TABLE can move tables across databases on same server.",
                                            "Does not transfer views, stored procedures, triggers automatically.",
                                            "Must handle those objects separately (dump and recreate).",
                                            "Downtime required because tables are moved."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: "Query OK, 0 rows affected (0.05 sec) -- for each step",
                                    explanations: [
                                        "Each statement succeeds with appropriate messages.",
                                        "After final step, olddb is gone and newdb contains tables."
                                    ]
                                },
                                explanations: [
                                    "Not a true rename; extra work for non-table objects.",
                                    "Consider mysqldump or logical replication for complex databases."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "After company rebranding, renaming databases to match new product names.",
                            "Renaming a database before archiving.",
                            "Fixing a typo in database name."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Database in use",
                                codeExamples: [
                                    {
                                        description: "Incorrect: rename while connections active",
                                        code: "ALTER DATABASE analytics RENAME TO analytics_old; -- with users connected",
                                        explanations: [
                                            "PostgreSQL error: 'database \"analytics\" is being accessed by other users'.",
                                            "SQL Server error similar: cannot rename database in use."
                                        ]
                                    },
                                    {
                                        description: "Corrected: terminate connections first",
                                        code: "-- PostgreSQL:\nSELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = 'analytics';\nALTER DATABASE analytics RENAME TO analytics_old;\n\n-- SQL Server:\nALTER DATABASE InventoryDB SET SINGLE_USER WITH ROLLBACK IMMEDIATE;\nALTER DATABASE InventoryDB MODIFY NAME = InventoryDB_New;\nALTER DATABASE InventoryDB_New SET MULTI_USER;",
                                        explanations: [
                                            "Terminate sessions or force single-user mode.",
                                            "Then rename succeeds."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Renaming requires exclusive access."
                                ]
                            },
                            {
                                description: "New name already exists",
                                codeExamples: [
                                    {
                                        description: "Incorrect: renaming to an existing database",
                                        code: "ALTER DATABASE db1 RENAME TO db2; -- if db2 exists",
                                        explanations: [
                                            "Error: database \"db2\" already exists.",
                                            "Rename fails."
                                        ]
                                    },
                                    {
                                        description: "Corrected: choose a unique name",
                                        code: "ALTER DATABASE db1 RENAME TO db1_old;",
                                        explanations: [
                                            "Ensure new name is not already used.",
                                            "Check with SHOW DATABASES or catalog query."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Unique constraint enforced by DBMS."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "PostgreSQL ALTER DATABASE (RENAME) - https://www.postgresql.org/docs/current/sql-alterdatabase.html",
                            "SQL Server ALTER DATABASE (MODIFY NAME) - https://learn.microsoft.com/en-us/sql/t-sql/statements/alter-database-transact-sql",
                            "MySQL RENAME TABLE - https://dev.mysql.com/doc/refman/8.0/en/rename-table.html"
                        ]
                    }
                ]
            }
]

/*
[
    {
        title: "SQL Database Management",
        definitions: [
            "SQL Database Management encompasses the creation, configuration, maintenance, and deletion of databases using Structured Query Language (SQL) commands.",
            "A set of Data Definition Language (DDL) operations that manipulate the schema and metadata of a database management system (DBMS) to control database existence, structure, and characteristics.",
            "It's like organizing digital filing cabinets: you can create new cabinets (databases), switch between them, rename them, change their settings, or throw them away when no longer needed."
        ],
    }
]
*/