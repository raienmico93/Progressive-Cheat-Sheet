import { type Components } from "../../../../components/Documentation"

export const SQLSequences: Components[] = [
    {
        title: "SQL Sequences",
        definitions: [
            "SQL sequences are database objects that generate a sequence of unique numeric values according to specified rules. They are commonly used to generate primary key values, order numbers, or any other unique identifiers.",
            "A sequence is a schema object defined by the SQL standard (ISO/IEC 9075) that produces a series of numeric values, typically integers, with configurable properties such as start value, increment, minimum and maximum values, and cycling behavior. Sequences are independent of tables, although they are often used to supply default values for table columns. Implementation varies across RDBMS: Oracle, PostgreSQL, SQL Server (2012+), and IBM Db2 support sequences; MySQL uses AUTO_INCREMENT columns instead, and SQLite has AUTOINCREMENT.",
            "Think of a sequence as a counter that automatically gives you the next number in a series. For example, you can use it to assign a unique ID to each new row you insert into a table, just like a ticket machine that gives out numbers one after another."
        ],
    },
    {
        title: "Understanding SQL Sequences",
        definitions: [
            "A sequence is a database object that generates a series of unique numbers, typically used for primary keys.",
            "A sequence is a schema object that produces numeric values according to a specification. It maintains an internal counter that is incremented (or decremented) each time a value is requested. The sequence can be defined with attributes such as start, increment, minimum, maximum, and cache size. The generated values are guaranteed to be unique within the sequence unless CYCLE is used, and even then uniqueness is only violated after cycling.",
            "Imagine a number dispenser at a deli counter. Each customer takes a number, and the dispenser automatically gives the next one. A sequence is just like that: it hands out numbers one after another, and you can set it to start at any number, jump by steps, or wrap around when it reaches the end."
        ],
        lists: [
            {
                title: "Definition and Purpose of a Sequence",
                definitions: [
                    "A sequence is a database object that generates a series of numeric values according to defined rules.",
                    "In SQL, a sequence is defined by the CREATE SEQUENCE statement. It is a persistent object that stores a current value and metadata (increment, bounds, cache). When NEXTVAL is called, the sequence returns the next value and updates its internal state. The values are generally integers, but some DBMS allow decimal sequences.",
                    "It's like a counter that automatically gives you the next number. You can use it to fill in an ID column automatically whenever you add a new row."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General CREATE SEQUENCE syntax (varies by DBMS)",
                            code: `CREATE SEQUENCE sequence_name\n[START WITH start_value]\n[INCREMENT BY increment_value]\n[MINVALUE min_value | NO MINVALUE]\n[MAXVALUE max_value | NO MAXVALUE]\n[CACHE cache_size | NO CACHE]\n[CYCLE | NO CYCLE];`,
                            explanations: [
                                "The syntax shows common options. Not all DBMS support all options; check documentation.",
                                "If options are omitted, defaults are used (e.g., start 1, increment 1, no cycle)."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Create a simple sequence starting at 100",
                        codeExamples: [
                            {
                                description: "SQL code (PostgreSQL/Oracle)",
                                code: `CREATE SEQUENCE order_id_seq\nSTART WITH 100\nINCREMENT BY 1;`,
                                explanations: [
                                    "Creates a sequence that starts at 100 and increments by 1.",
                                    "First NEXTVAL will be 100, then 101, etc."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- Sequence created. Next value will be 100.`,
                            explanations: [
                                "The sequence is stored in the database and ready to use."
                            ]
                        },
                        explanations: [
                            "Basic sequence creation."
                        ]
                    }
                ],
                commonCases: [
                    "Generating order numbers that must be unique and sequential.",
                    "Assigning customer IDs in a legacy system that requires specific starting numbers.",
                    "Creating a shared sequence for multiple tables."
                ]
            },
            {
                title: "Sequences vs Auto-Increment Columns",
                definitions: [
                    "While sequences are independent database objects, auto-increment columns (e.g., MySQL AUTO_INCREMENT, SQLite AUTOINCREMENT) are column properties that automatically generate values.",
                    "Auto-increment columns are tightly bound to a table and column; the database automatically assigns the next value on insert. Sequences offer more flexibility: they can be used across multiple tables, customized with increment, min/max, cycle, and cache, and can be called explicitly. Many databases now support identity columns (SQL Server IDENTITY, PostgreSQL IDENTITY) that combine the convenience of auto-increment with some sequence features.",
                    "An auto-increment column is like a built-in counter for that specific column. A sequence is a separate counter that you can use wherever you want, with more control."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Auto-increment in MySQL",
                            code: `CREATE TABLE users (\n    id INT AUTO_INCREMENT PRIMARY KEY,\n    name VARCHAR(100)\n);`,
                            explanations: [
                                "The id column automatically increments for each inserted row.",
                                "No separate sequence object is created."
                            ]
                        },
                        {
                            description: "Using a sequence for default in PostgreSQL",
                            code: `CREATE TABLE users (\n    id INTEGER DEFAULT nextval('user_id_seq') PRIMARY KEY,\n    name VARCHAR(100)\n);\nCREATE SEQUENCE user_id_seq START WITH 1 INCREMENT BY 1;`,
                            explanations: [
                                "The column uses a separate sequence for default values.",
                                "Gives explicit control over the sequence."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Using identity column in PostgreSQL (GENERATED AS IDENTITY)",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `CREATE TABLE users (\n    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n    name VARCHAR(100)\n);`,
                                explanations: [
                                    "This creates an implicit sequence behind the scenes.",
                                    "Values are automatically assigned on INSERT."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- Table created with auto-generated id.`,
                            explanations: [
                                "Identity column simplifies syntax while still allowing some sequence options."
                            ]
                        },
                        explanations: [
                            "Modern PostgreSQL approach."
                        ]
                    }
                ],
                commonCases: [
                    "Choosing between sequence and auto-increment when designing new tables.",
                    "Migrating from MySQL to PostgreSQL and needing sequence objects.",
                    "Creating custom ID generation logic that spans multiple tables."
                ]
            },
            {
                title: "Sequence Properties and Semantics",
                definitions: [
                    "Sequences have properties such as current value, increment, and boundaries that define their behavior.",
                    "The current value is the last value generated. The increment (INCREMENT BY) determines how much the sequence advances each time. MINVALUE and MAXVALUE set limits, and CYCLE controls whether the sequence restarts after hitting a limit. The internal implementation typically uses atomic operations to ensure concurrency.",
                    "These properties control how the sequence behaves: how fast it counts, when it stops, and whether it loops back to the beginning."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Sequence with cycle and cache",
                            code: `CREATE SEQUENCE daily_seq\nSTART WITH 1\nINCREMENT BY 1\nMAXVALUE 999\nCYCLE\nCACHE 20;`,
                            explanations: [
                                "Creates a sequence that cycles from 1 to 999 and then restarts.",
                                "Cache 20 pre-allocates 20 numbers for faster access."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Sequence with negative increment for descending IDs",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `CREATE SEQUENCE descending_seq\nSTART WITH 1000\nINCREMENT BY -1\nMINVALUE 1\nMAXVALUE 1000;`,
                                explanations: [
                                    "Generates numbers from 1000 down to 1.",
                                    "After reaching 1, if CYCLE not set, it stops (or errors)."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- Sequence created. Next value is 1000, then 999, etc.`,
                            explanations: [
                                "Descending sequence."
                            ]
                        },
                        explanations: [
                            "Useful for certain legacy systems."
                        ]
                    }
                ],
                commonCases: [
                    "Creating sequences that reset daily with CYCLE and MAXVALUE.",
                    "Using cache to reduce contention in high-concurrency environments.",
                    "Setting min/max to avoid overflow or to enforce business rules."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Attempting to use CURRVAL before NEXTVAL in the same session",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT CURRVAL('my_sequence'); -- before any NEXTVAL`,
                                explanations: [
                                    "CURRVAL returns the last value obtained by NEXTVAL in the current session. If NEXTVAL has not been called, an error occurs."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT NEXTVAL('my_sequence');\nSELECT CURRVAL('my_sequence');`,
                                explanations: [
                                    "Call NEXTVAL first to initialize the session's current value."
                                ]
                            }
                        ],
                        explanations: [
                            "CURRVAL is session-specific and requires prior NEXTVAL."
                        ]
                    },
                    {
                        description: "Sequence value exceeding MAXVALUE without CYCLE",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `CREATE SEQUENCE seq MAXVALUE 10;\nSELECT NEXTVAL('seq'); -- after 10 calls, next fails`,
                                explanations: [
                                    "Without CYCLE, the sequence will raise an error when trying to generate a value beyond MAXVALUE."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `-- Either specify CYCLE or increase MAXVALUE.\nCREATE SEQUENCE seq MAXVALUE 100;`,
                                explanations: [
                                    "Ensure bounds accommodate expected usage or use CYCLE."
                                ]
                            }
                        ],
                        explanations: [
                            "Understand sequence limits and behavior."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PostgreSQL CREATE SEQUENCE - https://www.postgresql.org/docs/current/sql-createsequence.html",
                    "Oracle CREATE SEQUENCE - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CREATE-SEQUENCE.html",
                    "SQL Server CREATE SEQUENCE - https://learn.microsoft.com/en-us/sql/t-sql/statements/create-sequence-transact-sql",
                    "ISO/IEC 9075 SQL Standard - https://www.iso.org/standard/63555.html"
                ]
            }
        ]
    },
    {
        title: "Creating and Managing Sequences",
        definitions: [
            "Creating and managing sequences involves the DDL statements CREATE SEQUENCE, ALTER SEQUENCE, and DROP SEQUENCE, as well as granting/revoking privileges.",
            "CREATE SEQUENCE defines a new sequence object with specified attributes. ALTER SEQUENCE modifies an existing sequence (e.g., restart, change increment). DROP SEQUENCE removes the sequence. Permissions can be granted using GRANT and REVOKE. The exact syntax varies by DBMS, but the concepts are similar.",
            "This is about setting up your number generator, changing its settings, and removing it when no longer needed. It's like installing, adjusting, and uninstalling a ticket dispenser."
        ],
        lists: [
            {
                title: "CREATE SEQUENCE",
                definitions: [
                    "CREATE SEQUENCE is the SQL command to define a new sequence object.",
                    "The statement specifies the sequence name and optional parameters (START WITH, INCREMENT BY, MINVALUE, MAXVALUE, CACHE, CYCLE). The sequence is stored in the database catalog and can be used by any user with appropriate privileges.",
                    "This command creates a new counter for you. You can tell it where to start and how to count."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General CREATE SEQUENCE syntax",
                            code: `CREATE SEQUENCE sequence_name\n[AS data_type]\n[START WITH start_value]\n[INCREMENT BY increment_value]\n[MINVALUE min_value | NO MINVALUE]\n[MAXVALUE max_value | NO MAXVALUE]\n[CACHE cache_size | NO CACHE]\n[CYCLE | NO CYCLE];`,
                            explanations: [
                                "sequence_name: Name of the sequence.",
                                "AS data_type: Optional; specifies integer type (e.g., INTEGER, BIGINT) in some DBMS.",
                                "START WITH: First value to be returned.",
                                "INCREMENT BY: Step between consecutive values; can be negative.",
                                "MINVALUE/MAXVALUE: Bounds for the sequence.",
                                "CACHE: Number of values to pre-allocate for performance.",
                                "CYCLE: Whether to restart after reaching bound."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Create a sequence with all options (PostgreSQL)",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `CREATE SEQUENCE emp_id_seq\n    INCREMENT BY 1\n    START WITH 1\n    MINVALUE 1\n    MAXVALUE 1000000\n    CACHE 50\n    NO CYCLE;`,
                                explanations: [
                                    "Creates a sequence for employee IDs.",
                                    "Starts at 1, increments by 1, max 1,000,000, caches 50 values, no cycling."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- Sequence created.`,
                            explanations: [
                                "Ready to use."
                            ]
                        },
                        explanations: [
                            "Common for primary keys."
                        ]
                    }
                ],
                commonCases: [
                    "Setting up sequences for new tables.",
                    "Creating shared sequences for multiple tables.",
                    "Defining sequences with specific ranges for partitioning."
                ]
            },
            {
                title: "ALTER SEQUENCE",
                definitions: [
                    "ALTER SEQUENCE modifies the properties of an existing sequence.",
                    "The statement can change attributes such as INCREMENT, MINVALUE, MAXVALUE, CACHE, CYCLE, and can restart the sequence. However, not all DBMS support all alterations; some require dropping and recreating.",
                    "If you need to adjust your counter (e.g., change the step or restart it), you use ALTER SEQUENCE."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General ALTER SEQUENCE syntax",
                            code: `ALTER SEQUENCE sequence_name\n[INCREMENT BY increment_value]\n[MINVALUE min_value | NO MINVALUE]\n[MAXVALUE max_value | NO MAXVALUE]\n[RESTART [WITH start_value]]\n[CACHE cache_size | NO CACHE]\n[CYCLE | NO CYCLE];`,
                            explanations: [
                                "Sequence name is required.",
                                "Only the specified properties are changed; others remain unchanged.",
                                "RESTART (without WITH) resets to the original START value."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Restart a sequence at 1000 (PostgreSQL)",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `ALTER SEQUENCE emp_id_seq RESTART WITH 1000;`,
                                explanations: [
                                    "Changes the next value to 1000.",
                                    "Existing cached values may be invalidated."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- Sequence will now generate 1000, 1001, etc.`,
                            explanations: [
                                "Useful for resetting after data migration."
                            ]
                        },
                        explanations: [
                            "Common when importing data with predefined IDs."
                        ]
                    }
                ],
                commonCases: [
                    "Resetting sequence after truncating a table.",
                    "Changing increment to accommodate new business rules.",
                    "Adjusting cache size based on load."
                ]
            },
            {
                title: "DROP SEQUENCE",
                definitions: [
                    "DROP SEQUENCE removes a sequence object from the database.",
                    "The statement deletes the sequence definition and all its metadata. Any columns using the sequence as a default will still exist but will fail when trying to get a value unless the sequence is recreated.",
                    "To permanently delete a counter, use DROP SEQUENCE."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General DROP SEQUENCE syntax",
                            code: `DROP SEQUENCE [IF EXISTS] sequence_name [CASCADE | RESTRICT];`,
                            explanations: [
                                "IF EXISTS prevents error if sequence does not exist.",
                                "CASCADE automatically drops dependent objects (e.g., default expressions) in PostgreSQL; RESTRICT is default and prevents drop if dependencies exist."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Drop a sequence if it exists (PostgreSQL)",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `DROP SEQUENCE IF EXISTS emp_id_seq;`,
                                explanations: [
                                    "Removes the sequence.",
                                    "If not exists, no error."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- Sequence dropped.`,
                            explanations: [
                                "Object removed from catalog."
                            ]
                        },
                        explanations: [
                            "Cleanup."
                        ]
                    }
                ],
                commonCases: [
                    "Removing obsolete sequences after table redesign.",
                    "Cleaning up before recreating a sequence with different parameters.",
                    "Dropping sequences during database maintenance."
                ]
            },
            {
                title: "GRANT and REVOKE on Sequences",
                definitions: [
                    "Privileges on sequences control who can use or alter them.",
                    "Standard SQL privileges include USAGE (or SELECT) to call NEXTVAL/CURRVAL, and ALTER/DROP for management. GRANT gives privileges; REVOKE removes them.",
                    "Not everyone should be able to use your counter. You can give permission to certain users."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Granting usage on sequence (PostgreSQL)",
                            code: `GRANT USAGE, SELECT ON SEQUENCE emp_id_seq TO app_user;`,
                            explanations: [
                                "Allows app_user to call NEXTVAL and CURRVAL.",
                                "USAGE is required for NEXTVAL."
                            ]
                        },
                        {
                            description: "Revoking privileges",
                            code: `REVOKE USAGE ON SEQUENCE emp_id_seq FROM app_user;`,
                            explanations: [
                                "Removes the ability to use the sequence."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Grant sequence usage in Oracle",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `GRANT SELECT ON emp_id_seq TO app_user;`,
                                explanations: [
                                    "Allows app_user to use NEXTVAL and CURRVAL."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- Grant succeeded.`,
                            explanations: [
                                "Permission granted."
                            ]
                        },
                        explanations: [
                            "Common in multi-user environments."
                        ]
                    }
                ],
                commonCases: [
                    "Separating schema owners from application users.",
                    "Allowing read-only users to generate IDs but not modify sequence.",
                    "Limiting sequence access to specific roles."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Trying to alter a sequence that does not exist",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `ALTER SEQUENCE nonexistent_seq RESTART;`,
                                explanations: [
                                    "Raises an error because the sequence is not found."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `ALTER SEQUENCE IF EXISTS nonexistent_seq RESTART;`,
                                explanations: [
                                    "Use IF EXISTS if available, or check catalog first."
                                ]
                            }
                        ],
                        explanations: [
                            "Always verify sequence existence before altering."
                        ]
                    },
                    {
                        description: "Dropping a sequence still referenced by a table default",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `DROP SEQUENCE emp_id_seq; -- table employees has default nextval('emp_id_seq')`,
                                explanations: [
                                    "In PostgreSQL, this may fail with dependent objects unless CASCADE; in others, the default becomes invalid."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `-- First remove the default, then drop.\nALTER TABLE employees ALTER COLUMN id DROP DEFAULT;\nDROP SEQUENCE emp_id_seq;`,
                                explanations: [
                                    "Handle dependencies before dropping."
                                ]
                            }
                        ],
                        explanations: [
                            "Check for dependencies before dropping."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PostgreSQL CREATE/ALTER/DROP SEQUENCE - https://www.postgresql.org/docs/current/sql-createsequence.html",
                    "Oracle CREATE SEQUENCE - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CREATE-SEQUENCE.html",
                    "SQL Server Sequences - https://learn.microsoft.com/en-us/sql/relational-databases/sequence-numbers/sequence-numbers",
                    "ISO/IEC 9075 SQL Standard - https://www.iso.org/standard/63555.html"
                ]
            }
        ]
    },
    {
        title: "Sequence Attributes and Options",
        definitions: [
            "Sequence attributes control the behavior of number generation, including start value, increment, boundaries, cycling, and caching.",
            "These attributes are specified in CREATE SEQUENCE or modified with ALTER SEQUENCE. They determine the range of generated values, how they step, whether they wrap around, and performance characteristics. Understanding each attribute is crucial for designing sequences that meet application requirements.",
            "These are the settings for your number dispenser: where to start, how fast to count, when to stop, whether to loop, and how many numbers to pre-fetch for speed."
        ],
        lists: [
            {
                title: "INCREMENT BY",
                definitions: [
                    "Specifies the step between consecutive sequence values.",
                    "INCREMENT BY n adds n to the current value to get the next value. If n is positive, the sequence increases; if negative, it decreases. The default is usually 1.",
                    "It's the size of each jump. If you want numbers 1, 3, 5, you set increment to 2."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Sequence with increment 5",
                            code: `CREATE SEQUENCE seq_inc5 INCREMENT BY 5 START WITH 10;`,
                            explanations: [
                                "Generates 10, 15, 20, ..."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Create an even number sequence",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `CREATE SEQUENCE even_seq START WITH 2 INCREMENT BY 2;`,
                                explanations: [
                                    "Produces 2, 4, 6, 8, ..."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- Sequence will generate only even numbers.`,
                            explanations: [
                                "Useful for special partitioning."
                            ]
                        },
                        explanations: [
                            "Increment controls step pattern."
                        ]
                    }
                ],
                commonCases: [
                    "Generating multiples for sharding.",
                    "Creating descending numbers for countdowns.",
                    "Reserving gaps for manual inserts."
                ]
            },
            {
                title: "START WITH",
                definitions: [
                    "Specifies the first value returned by the sequence.",
                    "START WITH defines the initial value of the sequence. If omitted, the default is the minimum value for ascending sequences or the maximum for descending sequences.",
                    "This tells the counter at which number to begin. For example, you might want IDs to start at 1000 instead of 1."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Sequence starting at 5000",
                            code: `CREATE SEQUENCE order_seq START WITH 5000;`,
                            explanations: [
                                "First nextval returns 5000."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Continuing from existing maximum ID",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `CREATE SEQUENCE employee_seq START WITH 2001;`,
                                explanations: [
                                    "If existing employees have IDs up to 2000, new IDs start at 2001."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- First insert will use ID 2001.`,
                            explanations: [
                                "Avoids collision with existing data."
                            ]
                        },
                        explanations: [
                            "Common when migrating data and adding new records."
                        ]
                    }
                ],
                commonCases: [
                    "Migrating from manual ID management.",
                    "Setting IDs to a high range for specific business units.",
                    "Starting sequences at 1 for new tables."
                ]
            },
            {
                title: "MINVALUE and MAXVALUE",
                definitions: [
                    "Set the lower and upper bounds for generated values.",
                    "MINVALUE is the smallest value the sequence can generate; MAXVALUE is the largest. If the sequence attempts to go beyond these bounds and CYCLE is not set, an error occurs. If CYCLE is set, the sequence wraps to the opposite bound.",
                    "These are the stop signs for the counter. It cannot go below the minimum or above the maximum."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Sequence with min and max",
                            code: `CREATE SEQUENCE limited_seq MINVALUE 1 MAXVALUE 999;`,
                            explanations: [
                                "Sequence generates numbers between 1 and 999.",
                                "If it reaches 999 without CYCLE, next call fails."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Sequence with cycle and bounds",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `CREATE SEQUENCE daily_cycle_seq MINVALUE 1 MAXVALUE 100 CYCLE;`,
                                explanations: [
                                    "After reaching 100, the next value will be 1 again.",
                                    "Useful for daily order numbers that reset."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- Values cycle: 1,2,...,100,1,2,...`,
                            explanations: [
                                "Cycling with bounds."
                            ]
                        },
                        explanations: [
                            "Cycling prevents exhaustion."
                        ]
                    }
                ],
                commonCases: [
                    "Creating sequences for daily batches.",
                    "Limiting IDs to a numeric range for legacy systems.",
                    "Preventing overflow in systems with limited storage."
                ]
            },
            {
                title: "CYCLE and NO CYCLE",
                definitions: [
                    "Controls whether the sequence restarts from the beginning after reaching its maximum or minimum.",
                    "If CYCLE is specified, the sequence will wrap around: for ascending sequences, after MAXVALUE it goes to MINVALUE; for descending, after MINVALUE it goes to MAXVALUE. NO CYCLE (default) causes an error when bounds are exceeded.",
                    "CYCLE makes the counter loop back to the start. NO CYCLE means it stops and throws an error when it runs out of numbers."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Sequence with cycle",
                            code: `CREATE SEQUENCE seq_cycle START WITH 1 INCREMENT BY 1 MAXVALUE 10 CYCLE;`,
                            explanations: [
                                "After generating 10, next value is 1.",
                                "The cycle option requires MINVALUE/MAXVALUE to know the wrap point."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "No cycle sequence (default)",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `CREATE SEQUENCE no_cycle_seq MAXVALUE 100;`,
                                explanations: [
                                    "After reaching 100, the next NEXTVAL raises an error."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- Error when trying to exceed MAXVALUE.`,
                            explanations: [
                                "Suitable for permanent unique identifiers."
                            ]
                        },
                        explanations: [
                            "Default behavior is safer for primary keys."
                        ]
                    }
                ],
                commonCases: [
                    "Daily sequence that resets at midnight (using CYCLE).",
                    "Permanent primary key sequence with no cycle.",
                    "Sequences for temporary IDs that can be reused."
                ]
            },
            {
                title: "CACHE and NO CACHE",
                definitions: [
                    "Specifies how many sequence values are pre-allocated and stored in memory for faster access.",
                    "CACHE n causes the database to allocate n values at a time and keep them in memory. When a session requests a value, it is taken from the cache. If the database shuts down or crashes, unused cached values are lost, creating gaps. NO CACHE means each request reads and updates the sequence definition, which is slower but avoids gaps on shutdown.",
                    "CACHE is like taking a bunch of tickets from the dispenser in advance to hand out faster. If you drop some tickets, they are lost and never used, creating gaps."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Sequence with cache 50",
                            code: `CREATE SEQUENCE cached_seq CACHE 50;`,
                            explanations: [
                                "Pre-allocates 50 numbers at a time.",
                                "Faster under load, but may skip numbers if database restarts."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Sequence without cache (PostgreSQL default)",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `CREATE SEQUENCE no_cache_seq NO CACHE;`,
                                explanations: [
                                    "Each NEXTVAL does a disk write, ensuring no gaps on restart.",
                                    "Slower but gapless (except for transaction rollbacks)."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- No gaps due to cache, but potentially higher I/O.`,
                            explanations: [
                                "Suitable when gapless numbers are required (though rollbacks still cause gaps)."
                            ]
                        },
                        explanations: [
                            "Trade-off between performance and gap tolerance."
                        ]
                    }
                ],
                commonCases: [
                    "High-volume insert workloads needing speed (use CACHE).",
                    "Financial systems where missing numbers are acceptable (still may require audit).",
                    "Low-concurrency environments where gaps are unacceptable (use NO CACHE)."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Setting MINVALUE greater than MAXVALUE",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `CREATE SEQUENCE bad_seq MINVALUE 100 MAXVALUE 10;`,
                                explanations: [
                                    "Causes an error because MINVALUE must be <= MAXVALUE."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `CREATE SEQUENCE good_seq MINVALUE 10 MAXVALUE 100;`,
                                explanations: [
                                    "Ensure correct ordering."
                                ]
                            }
                        ],
                        explanations: [
                            "Validate boundary values."
                        ]
                    },
                    {
                        description: "Using CYCLE without specifying MINVALUE/MAXVALUE",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `CREATE SEQUENCE cycle_seq CYCLE;`,
                                explanations: [
                                    "Many DBMS require MINVALUE and MAXVALUE to be specified for CYCLE, because otherwise the wrap point is unknown."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `CREATE SEQUENCE cycle_seq MINVALUE 1 MAXVALUE 100 CYCLE;`,
                                explanations: [
                                    "Provide boundaries for cycling."
                                ]
                            }
                        ],
                        explanations: [
                            "Check requirements for CYCLE."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PostgreSQL Sequence Options - https://www.postgresql.org/docs/current/sql-createsequence.html",
                    "Oracle CREATE SEQUENCE Parameters - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CREATE-SEQUENCE.html",
                    "SQL Server Sequence Properties - https://learn.microsoft.com/en-us/sql/t-sql/statements/create-sequence-transact-sql",
                    "ISO/IEC 9075 SQL Standard - https://www.iso.org/standard/63555.html"
                ]
            }
        ]
    },
    {
        title: "Using Sequences in SQL Statements",
        definitions: [
            "Using sequences in SQL involves retrieving values with NEXTVAL and CURRVAL, and incorporating them into INSERT, UPDATE, and DEFAULT clauses.",
            "NEXTVAL returns the next value from the sequence and advances the sequence. CURRVAL returns the value most recently obtained by NEXTVAL in the current session. Sequences are commonly used in column DEFAULT expressions or explicitly in INSERT statements. Syntax varies: PostgreSQL/Oracle use NEXTVAL('seq'), SQL Server uses NEXT VALUE FOR seq, MySQL uses LAST_INSERT_ID() but not sequences.",
            "To get a number from the sequence, you ask for NEXTVAL. To see the last number you got, use CURRVAL. Then you can use that number when adding new rows."
        ],
        lists: [
            {
                title: "NEXTVAL and CURRVAL",
                definitions: [
                    "NEXTVAL generates the next value in the sequence; CURRVAL returns the last value generated in the current session.",
                    "NEXTVAL advances the sequence and returns the new value. CURRVAL does not advance the sequence but returns the value returned by the most recent NEXTVAL in the same session. Both are typically used in expressions. In PostgreSQL/Oracle, NEXTVAL('sequence_name') and CURRVAL('sequence_name') are functions; SQL Server uses NEXT VALUE FOR sequence_name and does not have CURRVAL (you can use @@IDENTITY or capture the value).",
                    "NEXTVAL is like pressing the button to get the next ticket. CURRVAL is like looking at the last ticket you got."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Getting next value (PostgreSQL/Oracle)",
                            code: `SELECT NEXTVAL('sequence_name');\n-- or in expression\nINSERT INTO table (id, name) VALUES (NEXTVAL('sequence_name'), 'Alice');`,
                            explanations: [
                                "NEXTVAL returns the next number and increments the sequence."
                            ]
                        },
                        {
                            description: "Getting current value (PostgreSQL/Oracle)",
                            code: `SELECT CURRVAL('sequence_name');`,
                            explanations: [
                                "Returns the last NEXTVAL value from this session."
                            ]
                        },
                        {
                            description: "SQL Server syntax",
                            code: `SELECT NEXT VALUE FOR sequence_name;\nINSERT INTO table (id, name) VALUES (NEXT VALUE FOR sequence_name, 'Alice');`,
                            explanations: [
                                "NEXT VALUE FOR is used instead of NEXTVAL."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Using NEXTVAL in INSERT (PostgreSQL)",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `INSERT INTO employees (employee_id, name)\nVALUES (NEXTVAL('emp_id_seq'), 'Alice');`,
                                explanations: [
                                    "Gets a new ID and inserts row."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- Row inserted with ID from sequence.`,
                            explanations: [
                                "The ID is automatically assigned."
                            ]
                        },
                        explanations: [
                            "Common pattern."
                        ]
                    },
                    {
                        description: "Using sequence in DEFAULT column",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `CREATE TABLE employees (\n    employee_id INTEGER DEFAULT NEXTVAL('emp_id_seq'),\n    name VARCHAR(100)\n);\nINSERT INTO employees (name) VALUES ('Bob');`,
                                explanations: [
                                    "When inserting, the default value automatically uses the sequence."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- Bob gets the next sequence value as ID.`,
                            explanations: [
                                "Simplifies inserts."
                            ]
                        },
                        explanations: [
                            "Recommended approach."
                        ]
                    }
                ],
                commonCases: [
                    "Assigning primary keys during insert.",
                    "Generating order numbers.",
                    "Creating unique identifiers in stored procedures."
                ]
            },
            {
                title: "Using Sequences in DEFAULT Column Definitions",
                definitions: [
                    "Sequences can be set as the default value for a table column, automatically populating the column on INSERT.",
                    "When defining a table, a column can have a DEFAULT expression that calls NEXTVAL (or NEXT VALUE FOR) to automatically assign a value if none is provided. This is a common pattern for primary key columns.",
                    "You can tell the database: 'when someone inserts a row and doesn't give an ID, automatically take the next number from this sequence.'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Column default using sequence (PostgreSQL)",
                            code: `CREATE TABLE users (\n    id INTEGER DEFAULT nextval('user_id_seq') PRIMARY KEY,\n    name VARCHAR(100)\n);`,
                            explanations: [
                                "The id column will use nextval('user_id_seq') when no value is provided."
                            ]
                        },
                        {
                            description: "SQL Server default with NEXT VALUE FOR",
                            code: `CREATE TABLE users (\n    id INTEGER DEFAULT NEXT VALUE FOR user_id_seq PRIMARY KEY,\n    name VARCHAR(100)\n);`,
                            explanations: [
                                "Similar concept."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Creating table with default sequence (Oracle)",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `CREATE TABLE employees (\n    employee_id NUMBER DEFAULT emp_id_seq.NEXTVAL PRIMARY KEY,\n    name VARCHAR2(100)\n);`,
                                explanations: [
                                    "Uses sequence nextval as default."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- Table created; inserts without employee_id will use sequence.`,
                            explanations: [
                                "Typical Oracle pattern."
                            ]
                        },
                        explanations: [
                            "Declarative default usage."
                        ]
                    }
                ],
                commonCases: [
                    "Defining tables with auto-generated primary keys.",
                    "Ensuring non-null unique IDs for new rows.",
                    "Separating sequence management from table definition."
                ]
            },
            {
                title: "Getting the Generated Value in INSERT",
                definitions: [
                    "After inserting a row using a sequence, you often need to retrieve the generated value for further operations.",
                    "Techniques include using the RETURNING clause (PostgreSQL), the OUTPUT clause (SQL Server), or querying CURRVAL (Oracle/PostgreSQL) after the insert. This is important for parent-child inserts or returning the ID to the application.",
                    "After you get a ticket number and use it, you may want to know what number you got to tell the user or link other records to it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "PostgreSQL INSERT ... RETURNING",
                            code: `INSERT INTO employees (name) VALUES ('Alice') RETURNING employee_id;`,
                            explanations: [
                                "Returns the generated employee_id from the sequence."
                            ]
                        },
                        {
                            description: "SQL Server OUTPUT clause",
                            code: `INSERT INTO employees (name)\nOUTPUT inserted.employee_id\nVALUES ('Alice');`,
                            explanations: [
                                "OUTPUT inserted.employee_id returns the generated value."
                            ]
                        },
                        {
                            description: "Oracle: use CURRVAL after INSERT",
                            code: `INSERT INTO employees (name) VALUES ('Alice');\nSELECT emp_id_seq.CURRVAL FROM dual;`,
                            explanations: [
                                "CURRVAL gives the last sequence value generated in the session."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Insert and return ID (PostgreSQL)",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `INSERT INTO employees (name) VALUES ('Alice') RETURNING employee_id AS new_id;`,
                                explanations: [
                                    "Returns the new ID in a result set."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `new_id\n-------\n101`,
                            explanations: [
                                "The ID is returned."
                            ]
                        },
                        explanations: [
                            "Useful for parent-child inserts."
                        ]
                    }
                ],
                commonCases: [
                    "Inserting a parent row and using its ID for child rows.",
                    "Returning the ID to the application for later use.",
                    "Building APIs that need the generated key."
                ]
            },
            {
                title: "Using Sequences in UPDATE and Other Statements",
                definitions: [
                    "Sequences can be used in UPDATE statements to assign new values from the sequence, though it's less common.",
                    "NEXTVAL can be used in SET clause of UPDATE to set a column to the next sequence value. However, this will generate a new value for each row updated, which may or may not be desired.",
                    "You can use the sequence to update existing rows with new unique numbers, like reassigning all IDs."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "UPDATE using NEXTVAL (PostgreSQL)",
                            code: `UPDATE employees SET employee_id = NEXTVAL('temp_id_seq') WHERE department_id = 10;`,
                            explanations: [
                                "Assigns a new sequence value to each row in the department.",
                                "Each row gets a different value because NEXTVAL advances per row."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Reassign IDs for a specific group",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `UPDATE old_employees SET employee_id = NEXTVAL('new_id_seq') WHERE retired = TRUE;`,
                                explanations: [
                                    "Gives retired employees new IDs from a different sequence."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- IDs updated with new sequence values.`,
                            explanations: [
                                "Rows affected receive new sequential IDs."
                            ]
                        },
                        explanations: [
                            "Rare but possible."
                        ]
                    }
                ],
                commonCases: [
                    "Migrating data to a new numbering scheme.",
                    "Fixing gaps or duplicates by reassigning IDs.",
                    "Assigning surrogate keys to imported data."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Calling CURRVAL before NEXTVAL in the same session",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT CURRVAL('my_seq');`,
                                explanations: [
                                    "Error: sequence is not yet defined in this session."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT NEXTVAL('my_seq');\nSELECT CURRVAL('my_seq');`,
                                explanations: [
                                    "Call NEXTVAL first."
                                ]
                            }
                        ],
                        explanations: [
                            "CURRVAL requires prior NEXTVAL."
                        ]
                    },
                    {
                        description: "Using sequence in a subquery that may not execute",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT (SELECT NEXTVAL('seq') FROM dual) FROM table WHERE condition;`,
                                explanations: [
                                    "The sequence may be advanced even if the condition is false? Actually it will be evaluated for each row; but if subquery is not executed, no advance. However, using NEXTVAL in SELECT list can lead to unpredictable side effects."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `-- Use sequence only when needed, e.g., in INSERT or DEFAULT.`,
                                explanations: [
                                    "Avoid side-effect functions in SELECT clauses unless you understand the behavior."
                                ]
                            }
                        ],
                        explanations: [
                            "Be cautious with sequence calls in non-INSERT contexts."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PostgreSQL Sequence Manipulation - https://www.postgresql.org/docs/current/functions-sequence.html",
                    "Oracle NEXTVAL/CURRVAL - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Sequence-Pseudocolumns.html",
                    "SQL Server NEXT VALUE FOR - https://learn.microsoft.com/en-us/sql/t-sql/functions/next-value-for-transact-sql",
                    "ISO/IEC 9075 SQL Standard - https://www.iso.org/standard/63555.html"
                ]
            }
        ]
    },
    {
        title: "Performance, Gaps, and Best Practices",
        definitions: [
            "Sequences have performance characteristics and can produce gaps in numbers. Understanding these aspects is essential for using sequences effectively in production.",
            "Sequence performance is influenced by the CACHE setting and the DBMS implementation. Gaps occur due to caching, transaction rollbacks, and database restarts. Sequences are designed for uniqueness, not gaplessness. Concurrency control ensures that two sessions never receive the same value. Best practices involve choosing appropriate cache sizes, monitoring sequence usage, and not relying on sequences for gapless numbering.",
            "Sometimes numbers may skip (e.g., 1, 2, 5, 8). This is normal because the database pre-fetches numbers or some numbers get lost if a transaction is cancelled. That's okay for IDs; they just need to be unique, not perfect."
        ],
        lists: [
            {
                title: "Sequence Caching and Performance",
                definitions: [
                    "Caching improves sequence performance by reducing disk I/O and lock contention, at the cost of potential gaps.",
                    "When CACHE n is set, the database allocates n values at once and stores them in memory. Subsequent NEXTVAL calls in any session use these cached values without accessing the sequence definition. This reduces contention on the sequence object, especially in high-concurrency environments. However, if the database restarts, unused cached values are lost, creating gaps.",
                    "It's like taking a block of numbers from the counter and handing them out from your pocket. It's faster, but if you drop the block, those numbers are lost."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Sequence with cache 100 for high throughput",
                            code: `CREATE SEQUENCE high_volume_seq CACHE 100;`,
                            explanations: [
                                "Pre-allocates 100 numbers at a time.",
                                "Suitable for bulk inserts or high-concurrency applications."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Comparison: CACHE 100 vs NO CACHE",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `-- CACHE 100: faster, but may skip up to 99 numbers on restart.\n-- NO CACHE: slower, but only gaps due to rollback, not restart.`,
                                explanations: [
                                    "Trade-off between speed and number gaps."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- Performance benchmarks show cache improves throughput.`,
                            explanations: [
                                "Cache reduces contention."
                            ]
                        },
                        explanations: [
                            "Choose based on requirements."
                        ]
                    }
                ],
                commonCases: [
                    "High-volume e-commerce order IDs.",
                    "Logging tables that accept rapid inserts.",
                    "Batch processing where gaps are irrelevant."
                ]
            },
            {
                title: "Gaps in Sequences",
                definitions: [
                    "Gaps are missing numbers in the sequence of generated values.",
                    "Gaps can occur due to: (1) CACHE loss on database restart, (2) transaction rollback after NEXTVAL (the value is not reused), (3) explicit NEXTVAL calls that are later discarded, (4) sequence cycling if not careful. Gaps are normal and expected; sequences do not guarantee consecutive values.",
                    "Sometimes the counter skips a number. This can happen if a transaction is cancelled after taking a number, or if the database restarts and loses pre-fetched numbers. It's not a problem unless you need every single number in order."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Demonstrating a gap due to rollback",
                            code: `BEGIN;\nSELECT NEXTVAL('my_seq'); -- returns 5\nROLLBACK;\nSELECT NEXTVAL('my_seq'); -- returns 6, not 5\nCOMMIT;`,
                            explanations: [
                                "The value 5 is lost because the transaction rolled back.",
                                "Next value is 6, creating a gap."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Gap from rollback (PostgreSQL)",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `BEGIN;\nSELECT NEXTVAL('emp_id_seq'); -- 10\nROLLBACK;\nSELECT NEXTVAL('emp_id_seq'); -- 11`,
                                explanations: [
                                    "The value 10 is not reused."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- Next value is 11, gap at 10.`,
                            explanations: [
                                "Rollback causes gap."
                            ]
                        },
                        explanations: [
                            "Expected behavior."
                        ]
                    }
                ],
                commonCases: [
                    "Accounting systems that need sequential invoice numbers (should not use sequences alone).",
                    "Primary keys where gaps are irrelevant.",
                    "Log sequences where occasional missing numbers are acceptable."
                ]
            },
            {
                title: "Concurrency and Sequence Uniqueness",
                definitions: [
                    "Sequences guarantee that concurrent sessions receive distinct values, provided the same sequence is used and no CYCLE causes reuse.",
                    "The DBMS uses locking or atomic operations to ensure that each call to NEXTVAL returns a unique value. This is safe for multi-user environments. However, uniqueness is only guaranteed within the sequence and until values are reused through CYCLE.",
                    "If two people press the button at the same time, they still get different tickets. The database makes sure no two people get the same number."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Two sessions calling NEXTVAL concurrently (conceptual)",
                            code: `-- Session 1: SELECT NEXTVAL('seq'); -> 100\n-- Session 2: SELECT NEXTVAL('seq'); -> 101`,
                            explanations: [
                                "Each call returns a distinct value.",
                                "The sequence object is protected by internal locking."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Concurrent inserts using same sequence",
                        codeExamples: [
                            {
                                description: "SQL code (conceptual)",
                                code: `-- Multiple sessions inserting into table with default sequence.\n-- Each row gets a unique ID.`,
                                explanations: [
                                    "No duplicate IDs."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- IDs are unique across all sessions.`,
                            explanations: [
                                "Sequence guarantees uniqueness."
                            ]
                        },
                        explanations: [
                            "Reliability in concurrent environments."
                        ]
                    }
                ],
                commonCases: [
                    "Web applications with many simultaneous users.",
                    "Batch jobs running in parallel that insert into the same table.",
                    "Microservices sharing a database."
                ]
            },
            {
                title: "Best Practices for Sequences",
                definitions: [
                    "General best practices for using sequences include choosing appropriate cache sizes, avoiding gaps when necessary, and monitoring sequence usage.",
                    "Best practices: use sequences for primary keys; accept gaps; set cache based on load; monitor for near-exhaustion of MAXVALUE; avoid CYCLE for permanent IDs; and document sequence behavior.",
                    "Use sequences correctly: don't worry about gaps for IDs, set a reasonable cache, and keep an eye on the maximum value so you don't run out."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Summary of best practices",
                            code: `-- 1. Use sequence as default for primary keys.\n-- 2. Set CACHE 20-50 for typical OLTP.\n-- 3. Use NO CYCLE for permanent IDs.\n-- 4. Monitor MAXVALUE and set high enough.\n-- 5. Test with realistic concurrency.`,
                            explanations: [
                                "These are guidelines, not strict rules."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Example of a well-designed sequence for a user table",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `CREATE SEQUENCE user_id_seq\n    INCREMENT BY 1\n    START WITH 1\n    MINVALUE 1\n    MAXVALUE 9223372036854775807 -- bigint max\n    CACHE 50\n    NO CYCLE;`,
                                explanations: [
                                    "Uses bigint, caches 50, no cycle.",
                                    "Sufficient for very large tables."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `-- Sequence configured for high volume and uniqueness.`,
                            explanations: [
                                "Standard best practice."
                            ]
                        },
                        explanations: [
                            "Robust configuration."
                        ]
                    }
                ],
                commonCases: [
                    "Designing new tables with primary keys.",
                    "Scaling existing applications to high concurrency.",
                    "Monitoring and maintaining sequences in production."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Relying on sequences for gapless invoice numbers",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `-- Expecting no gaps in invoice numbers generated by sequence.`,
                                explanations: [
                                    "Sequences inherently can have gaps; audit/compliance may require gapless numbering."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `-- Use a separate mechanism with transaction locks or a dedicated table to generate gapless numbers, understanding concurrency trade-offs.`,
                                explanations: [
                                    "Gapless generation requires serialization, not sequences."
                                ]
                            }
                        ],
                        explanations: [
                            "Understand the difference between unique and gapless."
                        ]
                    },
                    {
                        description: "Forgetting to increase MAXVALUE leading to exhaustion",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `CREATE SEQUENCE seq MAXVALUE 100; -- after 100 inserts, errors`,
                                explanations: [
                                    "If the sequence is used heavily, it will run out quickly."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `CREATE SEQUENCE seq MAXVALUE 1000000; -- or NO MAXVALUE`,
                                explanations: [
                                    "Set a sufficiently high maximum."
                                ]
                            }
                        ],
                        explanations: [
                            "Monitor sequence usage and set bounds appropriately."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PostgreSQL Sequences and Performance - https://www.postgresql.org/docs/current/sql-createsequence.html",
                    "Oracle Caching Sequences - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CREATE-SEQUENCE.html",
                    "SQL Server Sequence Performance - https://learn.microsoft.com/en-us/sql/relational-databases/sequence-numbers/sequence-numbers",
                    "ISO/IEC 9075 SQL Standard - https://www.iso.org/standard/63555.html"
                ]
            }
        ]
    }
]