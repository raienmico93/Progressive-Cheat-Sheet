import { type Components } from "../../../../components/Documentation"

export const SQLTransaction: Components[] = [
  {
    title: "SQL Transactions",
    definitions: [
      "A transaction is a sequence of one or more SQL operations treated as a single logical unit of work. Either all operations succeed (commit) or none do (rollback).",
      "In database systems, a transaction is a unit of execution that satisfies the ACID properties (Atomicity, Consistency, Isolation, Durability) to ensure data integrity, especially in concurrent environments.",
      "Think of a transaction like a bank transfer: you take money from one account and put it into another. Both steps must happen together; if one fails, neither should happen, so the accounts stay consistent."
    ],
    lists: [
      // Core Concept 1: Transaction Control Commands
      {
        title: "Transaction Control Commands (BEGIN, COMMIT, ROLLBACK)",
        definitions: [
          "Transaction control commands are SQL statements used to manage the lifecycle of a transaction: BEGIN (or START TRANSACTION) initiates a new transaction, COMMIT permanently saves changes, and ROLLBACK undoes changes since the transaction began.",
          "In SQL, transaction control language (TCL) includes statements that explicitly define transaction boundaries. BEGIN TRANSACTION (or START TRANSACTION) marks the start, COMMIT makes changes durable, and ROLLBACK reverts to the state at the start or at a savepoint.",
          "Imagine writing a draft email. You start writing (BEGIN), then you can either send it (COMMIT) or discard it (ROLLBACK). Once sent, it's permanent; if you discard, nothing is sent."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Basic transaction with BEGIN, COMMIT",
                  code: "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE account_id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE account_id = 2;\nCOMMIT;",
                  explanations: [
                    "BEGIN starts a new transaction.",
                    "Two UPDATE statements transfer money between accounts.",
                    "COMMIT makes both changes permanent; if any statement fails, the transaction can be rolled back."
                  ]
                },
                {
                  description: "Transaction with ROLLBACK on error",
                  code: "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE account_id = 1;\n-- Suppose an error occurs here (e.g., insufficient funds)\nROLLBACK;",
                  explanations: [
                    "If an error condition is detected, ROLLBACK undoes all changes made since BEGIN.",
                    "The database returns to the state before the transaction started."
                  ]
                },
                {
                  description: "Using START TRANSACTION (MySQL syntax)",
                  code: "START TRANSACTION;\nINSERT INTO orders (customer_id, total) VALUES (1, 250);\nINSERT INTO order_items (order_id, product_id, quantity) VALUES (LAST_INSERT_ID(), 10, 2);\nCOMMIT;",
                  explanations: [
                    "START TRANSACTION is synonymous with BEGIN in MySQL.",
                    "Both inserts are part of one transaction; if the second fails, the first is rolled back."
                  ]
                }
              ],
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Successful bank transfer with COMMIT",
                codeExample: {
                  code: "CREATE TABLE accounts (account_id INT PRIMARY KEY, balance DECIMAL(10,2));\nINSERT INTO accounts VALUES (1, 1000), (2, 500);\n\nBEGIN;\nUPDATE accounts SET balance = balance - 200 WHERE account_id = 1;\nUPDATE accounts SET balance = balance + 200 WHERE account_id = 2;\nCOMMIT;\n\nSELECT * FROM accounts;",
                  explanations: [
                    "Create table with two accounts.",
                    "BEGIN starts transaction.",
                    "Two updates: subtract from account 1, add to account 2.",
                    "COMMIT makes changes permanent.",
                    "Final SELECT shows updated balances."
                  ]
                },
                outputExample: {
                  outputCode: "account_id | balance\n-----------|--------\n1          | 800.00\n2          | 700.00",
                  explanations: [
                    "Account 1 decreased by 200.",
                    "Account 2 increased by 200.",
                    "Both changes are durable after COMMIT."
                  ]
                }
              },
              {
                description: "Transaction with ROLLBACK after error",
                codeExample: {
                  code: "BEGIN;\nUPDATE accounts SET balance = balance - 200 WHERE account_id = 1;\n-- Simulate an error: balance cannot go negative\nUPDATE accounts SET balance = balance + 200 WHERE account_id = 2;\n-- Suppose we detect account 1 would have negative balance, so ROLLBACK\nROLLBACK;\n\nSELECT * FROM accounts;",
                  explanations: [
                    "Start transaction.",
                    "First update attempts to subtract 200 from account 1.",
                    "Second update would add to account 2, but we decide to rollback because account 1 would become -100 (invalid).",
                    "ROLLBACK undoes both updates.",
                    "Final SELECT shows original balances unchanged."
                  ]
                },
                outputExample: {
                  outputCode: "account_id | balance\n-----------|--------\n1          | 1000.00\n2          | 500.00",
                  explanations: [
                    "No changes persisted because ROLLBACK reverted the transaction."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Transferring funds between bank accounts.",
              "Placing an order that updates inventory and creates an invoice.",
              "Updating multiple related records in a database (e.g., customer information in several tables).",
              "Applying a batch of changes that must all succeed or be undone.",
              "Handling errors in stored procedures that modify multiple tables."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Forgetting to commit",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE account_id = 1;\n-- No COMMIT or ROLLBACK",
                    explanation: "The transaction remains open, holding locks and preventing other transactions. If the connection closes, changes may be rolled back automatically."
                  },
                  {
                    description: 'Correct',
                    code: "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE account_id = 1;\nCOMMIT;",
                    explanation: "Always end a transaction with COMMIT or ROLLBACK."
                  }
                ]
              },
              {
                description: "Using ROLLBACK after COMMIT",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE account_id = 1;\nCOMMIT;\nROLLBACK; -- has no effect, transaction already ended",
                    explanation: "ROLLBACK after COMMIT is invalid because the transaction is already completed."
                  },
                  {
                    description: 'Correct',
                    code: "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE account_id = 1;\n-- Decide: COMMIT or ROLLBACK before ending",
                    explanation: "Make the decision before executing COMMIT or ROLLBACK."
                  }
                ]
              },
              {
                description: "Implicit commit due to DDL",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: "BEGIN;\nUPDATE accounts SET balance = 100;\nCREATE TABLE new_table (id INT); -- implicit commit in MySQL\nROLLBACK; -- cannot undo the UPDATE because it was committed",
                    explanation: "In MySQL, DDL statements cause an implicit commit, so the UPDATE before the DDL is already committed and cannot be rolled back."
                  },
                  {
                    description: 'Correct',
                    code: "BEGIN;\nUPDATE accounts SET balance = 100;\n-- Avoid DDL inside a transaction if you need to rollback, or use a database that supports transactional DDL (e.g., PostgreSQL)",
                    explanation: "Be aware of database-specific implicit commit behaviors."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "PostgreSQL Documentation - Transactions - https://www.postgresql.org/docs/current/tutorial-transactions.html",
              "MySQL Documentation - Transactions and Atomic Operations - https://dev.mysql.com/doc/refman/8.0/en/sql-transactional-statements.html",
              "SQLite Documentation - Transaction Control - https://www.sqlite.org/lang_transaction.html",
              "SQL Server Documentation - Transactions - https://docs.microsoft.com/en-us/sql/t-sql/language-elements/transactions-transact-sql"
            ]
          }
        ]
      },

      // Core Concept 2: ACID Properties
      {
        title: "ACID Properties",
        definitions: [
          "ACID is an acronym for Atomicity, Consistency, Isolation, and Durability, which are the four key properties that guarantee reliable processing of database transactions.",
          "In database theory, ACID properties define the correctness criteria for transaction processing: Atomicity ensures all-or-nothing execution; Consistency ensures transactions transform the database from one valid state to another; Isolation ensures concurrent transactions do not interfere; Durability ensures committed changes survive failures.",
          "Think of ACID as a set of promises a database makes: if you do a bunch of changes, either all of them happen or none; the database won't be left in a weird half-updated state; your changes won't clash with others; and once you commit, your changes are safe even if the power goes out."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "ACID is a concept, not a syntax; however, isolation levels can be set",
                  code: "-- Example of setting isolation level (PostgreSQL)\nBEGIN;\nSET TRANSACTION ISOLATION LEVEL SERIALIZABLE;\n-- perform operations\nCOMMIT;",
                  explanations: [
                    "ACID properties are enforced by the DBMS.",
                    "Isolation level can be adjusted per transaction.",
                    "Other properties (Atomicity, Consistency, Durability) are inherent to transactional databases."
                  ]
                }
              ],
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Demonstrating Atomicity: a failed transaction leaves no changes",
                codeExample: {
                  code: "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE account_id = 1;\n-- force an error\nINSERT INTO accounts (account_id, balance) VALUES (1, 500); -- duplicate key error\nROLLBACK; -- or automatic rollback on error\n-- The first UPDATE is undone.",
                  explanations: [
                    "The INSERT causes a duplicate primary key error, aborting the transaction.",
                    "Because of atomicity, the earlier UPDATE is rolled back automatically.",
                    "No partial changes persist."
                  ]
                },
                outputExample: {
                  outputCode: "ERROR: duplicate key value violates unique constraint \"accounts_pkey\"",
                  explanations: [
                    "The transaction is aborted, and all previous changes are rolled back."
                  ]
                }
              },
              {
                description: "Demonstrating Isolation: two transactions do not see each other's uncommitted changes (assuming READ COMMITTED)",
                codeExample: {
                  code: "-- Transaction 1\nBEGIN;\nUPDATE accounts SET balance = balance + 100 WHERE account_id = 1;\n-- do not commit yet\n\n-- Transaction 2 (concurrent)\nBEGIN;\nSELECT balance FROM accounts WHERE account_id = 1; -- sees old balance\n-- Transaction 1 then commits\nCOMMIT;",
                  explanations: [
                    "Transaction 2 does not see the uncommitted change from Transaction 1 until Transaction 1 commits.",
                    "This demonstrates isolation: intermediate states are hidden."
                  ]
                },
                outputExample: {
                  outputCode: "-- Transaction 2 SELECT returns the original balance, not the incremented one.",
                  explanations: [
                    "Isolation level ensures uncommitted changes are invisible."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Banking systems require atomic transfers and durable records.",
              "E-commerce platforms need consistent inventory and order data.",
              "Airline reservation systems use isolation to prevent double-booking.",
              "Enterprise resource planning (ERP) systems rely on ACID for financial integrity.",
              "Healthcare systems ensure that patient records are consistent and durable."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Assuming all databases are ACID-compliant",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: "Using a NoSQL database like MongoDB for financial transactions without checking its ACID support.",
                    explanation: "Many NoSQL systems sacrifice ACID for performance; ensure the database provides necessary guarantees."
                  },
                  {
                    description: 'Correct',
                    code: "Use PostgreSQL, MySQL InnoDB, SQL Server, or Oracle for ACID-compliant transactions.",
                    explanation: "Choose a database that meets ACID requirements."
                  }
                ]
              },
              {
                description: "Ignoring isolation level leading to concurrency anomalies",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: "SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED; -- allows dirty reads",
                    explanation: "Using a weak isolation level can cause anomalies like dirty reads, non-repeatable reads, or phantom reads."
                  },
                  {
                    description: 'Correct',
                    code: "SET TRANSACTION ISOLATION LEVEL SERIALIZABLE; -- safest but slowest",
                    explanation: "Choose an isolation level that balances consistency and performance for your workload."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "PostgreSQL Documentation - Transaction Isolation - https://www.postgresql.org/docs/current/transaction-iso.html",
              "MySQL Documentation - ACID - https://dev.mysql.com/doc/refman/8.0/en/mysql-acid.html",
              "SQL Server Documentation - Transaction Isolation Levels - https://docs.microsoft.com/en-us/sql/odbc/reference/develop-app/transaction-isolation-levels",
              "ISO/IEC 9075: SQL Standard - Transaction management"
            ]
          }
        ]
      },

      // Core Concept 3: Isolation Levels
      {
        title: "Isolation Levels",
        definitions: [
          "Isolation levels define the degree to which a transaction must be isolated from the effects of other concurrent transactions, controlling the visibility of uncommitted changes.",
          "In SQL standard, there are four isolation levels: READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ, and SERIALIZABLE. Each level prevents certain concurrency phenomena (dirty reads, non-repeatable reads, phantom reads) to a varying degree, trading off consistency for performance.",
          "Isolation levels are like privacy settings on a shared document: READ UNCOMMITTED lets you see others' unsaved edits (dirty reads); READ COMMITTED shows only saved edits; REPEATABLE READ freezes what you see; SERIALIZABLE locks the document so no one else can edit while you're working."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Setting isolation level in PostgreSQL",
                  code: "BEGIN;\nSET TRANSACTION ISOLATION LEVEL READ COMMITTED;\n-- queries\nCOMMIT;",
                  explanations: [
                    "The SET TRANSACTION statement must be executed before any query in the transaction.",
                    "Available levels: READ UNCOMMITTED, READ COMMITTED, REPEATABLE READ, SERIALIZABLE."
                  ]
                },
                {
                  description: "Setting isolation level in MySQL",
                  code: "SET SESSION TRANSACTION ISOLATION LEVEL SERIALIZABLE;\nSTART TRANSACTION;\n-- queries\nCOMMIT;",
                  explanations: [
                    "In MySQL, you can set the isolation level for the session before starting a transaction.",
                    "Alternatively, use SET TRANSACTION ISOLATION LEVEL inside the transaction."
                  ]
                },
                {
                  description: "Setting isolation level in SQL Server",
                  code: "SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;\nBEGIN TRANSACTION;\n-- queries\nCOMMIT TRANSACTION;",
                  explanations: [
                    "SQL Server uses SET TRANSACTION ISOLATION LEVEL before BEGIN TRANSACTION.",
                    "Levels: READ UNCOMMITTED, READ COMMITTED (default), REPEATABLE READ, SNAPSHOT, SERIALIZABLE."
                  ]
                }
              ],
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Demonstrating dirty read at READ UNCOMMITTED",
                codeExample: {
                  code: "-- Transaction 1\nSET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;\nBEGIN;\nSELECT balance FROM accounts WHERE id=1; -- might see uncommitted changes from other transactions\nCOMMIT;",
                  explanations: [
                    "At READ UNCOMMITTED, the transaction can see uncommitted changes from other transactions (dirty reads).",
                    "This can lead to reading data that may later be rolled back."
                  ]
                },
                outputExample: {
                  outputCode: "balance\n--------\n1500  (uncommitted value from another transaction)",
                  explanations: [
                    "The value read may not be durable; it could disappear if the other transaction rolls back."
                  ]
                }
              },
              {
                description: "Preventing dirty reads with READ COMMITTED",
                codeExample: {
                  code: "-- Transaction 1 (write)\nBEGIN;\nUPDATE accounts SET balance = balance + 100 WHERE id=1;\n-- do not commit\n\n-- Transaction 2 (read) at READ COMMITTED\nSET TRANSACTION ISOLATION LEVEL READ COMMITTED;\nBEGIN;\nSELECT balance FROM accounts WHERE id=1; -- sees old committed value\nCOMMIT;",
                  explanations: [
                    "At READ COMMITTED, the transaction only sees changes that have been committed.",
                    "So the uncommitted update is not visible."
                  ]
                },
                outputExample: {
                  outputCode: "balance\n--------\n1000  (old committed value)",
                  explanations: [
                    "The dirty read is prevented."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Banking applications often use READ COMMITTED or SERIALIZABLE to prevent double-spending.",
              "Reporting queries might use READ UNCOMMITTED to avoid blocking by long-running transactions.",
              "Inventory management systems use REPEATABLE READ or SERIALIZABLE to prevent overselling.",
              "Social media feeds may tolerate READ COMMITTED for less critical data.",
              "Online booking systems use SERIALIZABLE to prevent double-booking."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Setting isolation level after transaction has started",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: "BEGIN;\nSET TRANSACTION ISOLATION LEVEL SERIALIZABLE; -- error: must be before any query",
                    explanation: "In many databases, SET TRANSACTION must be the first statement in a transaction."
                  },
                  {
                    description: 'Correct',
                    code: "SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;\nBEGIN;\n-- queries\nCOMMIT;",
                    explanation: "Set isolation before starting the transaction."
                  }
                ]
              },
              {
                description: "Assuming default isolation level is the same across databases",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: "Assuming MySQL default is READ COMMITTED like PostgreSQL; actually MySQL default is REPEATABLE READ.",
                    explanation: "Database defaults vary; always check."
                  },
                  {
                    description: 'Correct',
                    code: "Explicitly set the desired isolation level to avoid surprises.",
                    explanation: "Use SET TRANSACTION ISOLATION LEVEL explicitly."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "PostgreSQL Documentation - Transaction Isolation - https://www.postgresql.org/docs/current/transaction-iso.html",
              "MySQL Documentation - Transaction Isolation Levels - https://dev.mysql.com/doc/refman/8.0/en/innodb-transaction-isolation-levels.html",
              "SQL Server Documentation - SET TRANSACTION ISOLATION LEVEL - https://docs.microsoft.com/en-us/sql/t-sql/statements/set-transaction-isolation-level-transact-sql",
              "SQL Standard (ISO/IEC 9075) - Isolation levels"
            ]
          }
        ]
      },

      // Core Concept 4: Savepoints and Partial Rollback
      {
        title: "Savepoints and Partial Rollback",
        definitions: [
          "A savepoint is a marker within a transaction that allows rolling back to that point instead of the beginning, enabling partial rollback of a transaction.",
          "Savepoints are a SQL feature that provides sub-transaction control: SAVEPOINT creates a named point in the transaction, and ROLLBACK TO savepoint undoes all changes made after that savepoint, but keeps earlier changes. The transaction remains active and can continue or commit.",
          "Think of a savepoint like a bookmark in a document: you can make changes, set a bookmark, then if later changes are bad, you can undo back to the bookmark, but the earlier changes stay."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Creating and using a savepoint",
                  code: "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id=1;\nSAVEPOINT after_debit;\nUPDATE accounts SET balance = balance + 100 WHERE id=2;\n-- Suppose an error occurs; rollback to savepoint\nROLLBACK TO after_debit;\n-- Now only the first update is in effect; second update is undone\nCOMMIT;",
                  explanations: [
                    "First update debits account 1.",
                    "SAVEPOINT after_debit marks the state.",
                    "Second update credits account 2.",
                    "If error, ROLLBACK TO after_debit undoes the credit but keeps the debit.",
                    "COMMIT finalizes the remaining change."
                  ]
                },
                {
                  description: "Releasing a savepoint",
                  code: "SAVEPOINT sp1;\n-- some operations\nRELEASE SAVEPOINT sp1; -- cannot rollback to sp1 anymore",
                  explanations: [
                    "After RELEASE, the savepoint is gone."
                  ]
                }
              ],
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Using savepoint to handle an error in a multi-step transaction",
                codeExample: {
                  code: "BEGIN;\nINSERT INTO orders (customer_id, total) VALUES (1, 100);\nSAVEPOINT order_inserted;\n-- Try to insert order item; if product not available, rollback to savepoint and cancel order\nINSERT INTO order_items (order_id, product_id, quantity) VALUES (LAST_INSERT_ID(), 999, 1);\n-- Product 999 doesn't exist, so rollback the item insertion and also rollback order\nROLLBACK TO order_inserted;\nROLLBACK; -- cancel entire order\nCOMMIT;",
                  explanations: [
                    "The transaction inserts an order and sets a savepoint.",
                    "Attempting to insert an order item for a non-existent product.",
                    "Rollback to savepoint undoes the order item but keeps the order.",
                    "Then ROLLBACK (without TO) undoes the order as well, cancelling the entire transaction.",
                    "COMMIT has no effect because transaction already rolled back; in practice you'd conditionally commit."
                  ]
                },
                outputExample: {
                  outputCode: "No rows inserted; transaction rolled back completely.",
                  explanations: [
                    "The final state is as if nothing happened."
                  ]
                }
              },
              {
                description: "Successful use of savepoint with partial rollback",
                codeExample: {
                  code: "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id=1;\nSAVEPOINT sp1;\nUPDATE accounts SET balance = balance - 200 WHERE id=2;\n-- Suppose account 2 would go negative, so rollback only the second update\nROLLBACK TO sp1;\n-- Now only account 1 is debited; account 2 unchanged\nCOMMIT;",
                  explanations: [
                    "After ROLLBACK TO sp1, the second update is undone.",
                    "The first update remains and is committed."
                  ]
                },
                outputExample: {
                  outputCode: "account 1 balance decreased by 100; account 2 unchanged.",
                  explanations: [
                    "Partial rollback allowed the first part to succeed while cancelling the second."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Processing a batch of records where some may fail; savepoints allow skipping failed records while keeping successful ones.",
              "Handling errors in stored procedures that perform multiple independent steps.",
              "Implementing complex business logic where a sub-step failure should only undo part of the work.",
              "Simulating nested transactions in databases that don't support true nesting.",
              "Testing different scenarios within a single transaction by rolling back to savepoints."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Rolling back to a savepoint that doesn't exist",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: "BEGIN;\nUPDATE accounts SET balance = 0;\nROLLBACK TO sp1; -- sp1 not defined",
                    explanation: "The savepoint name must be defined earlier in the transaction."
                  },
                  {
                    description: 'Correct',
                    code: "BEGIN;\nSAVEPOINT sp1;\nUPDATE accounts SET balance = 0;\nROLLBACK TO sp1;",
                    explanation: "Define the savepoint before using it."
                  }
                ]
              },
              {
                description: "Using ROLLBACK TO savepoint after commit",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: "BEGIN;\nSAVEPOINT sp1;\nUPDATE accounts SET balance = 0;\nCOMMIT;\nROLLBACK TO sp1; -- error, transaction already ended",
                    explanation: "Savepoints are only valid within an active transaction."
                  },
                  {
                    description: 'Correct',
                    code: "Only use savepoints before COMMIT or ROLLBACK.",
                    explanation: "Once transaction ends, savepoints are gone."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "PostgreSQL Documentation - Savepoints - https://www.postgresql.org/docs/current/sql-savepoint.html",
              "MySQL Documentation - SAVEPOINT - https://dev.mysql.com/doc/refman/8.0/en/savepoint.html",
              "SQL Server Documentation - Savepoints - https://docs.microsoft.com/en-us/sql/t-sql/language-elements/save-transaction-transact-sql",
              "Oracle Documentation - SAVEPOINT - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SAVEPOINT.html"
            ]
          }
        ]
      },

      // Core Concept 5: Autocommit Mode and Transaction Boundaries
      {
        title: "Autocommit Mode and Transaction Boundaries",
        definitions: [
          "Autocommit mode is a database session setting that determines whether each SQL statement is automatically committed as its own transaction, or whether transactions must be explicitly started and committed.",
          "In SQL, when autocommit is enabled (default in many databases), every individual DML statement (INSERT, UPDATE, DELETE) is treated as a separate transaction and immediately committed upon successful execution. When autocommit is disabled, statements are part of an ongoing transaction until explicitly committed or rolled back.",
          "Autocommit is like sending text messages one by one: each message is sent immediately. If you turn it off, you can write a whole draft, review it, and then send it all at once (or discard)."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Checking and setting autocommit in MySQL",
                  code: "SELECT @@autocommit; -- returns 1 if ON\nSET autocommit = 0; -- turn off\n-- now need explicit COMMIT/ROLLBACK\nSET autocommit = 1; -- turn back on",
                  explanations: [
                    "MySQL uses session variable autocommit.",
                    "When off, you must use BEGIN/COMMIT/ROLLBACK."
                  ]
                },
                {
                  description: "Using JDBC to set autocommit (Java)",
                  code: "Connection conn = DriverManager.getConnection(url, user, password);\nconn.setAutoCommit(false); // disable autocommit\n// execute statements\nconn.commit(); // commit transaction\nconn.setAutoCommit(true); // re-enable",
                  explanations: [
                    "In JDBC, setAutoCommit(false) starts a transaction implicitly.",
                    "commit() makes changes permanent.",
                    "setAutoCommit(true) re-enables autocommit mode."
                  ]
                }
              ],
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Effect of autocommit on multiple statements",
                codeExample: {
                  code: "-- MySQL example\nSET autocommit = 0;\nUPDATE accounts SET balance = balance - 100 WHERE id=1;\nUPDATE accounts SET balance = balance + 100 WHERE id=2;\n-- Without COMMIT, changes are not permanent and may be rolled back on disconnect\nCOMMIT;",
                  explanations: [
                    "With autocommit off, both updates are part of one transaction.",
                    "If the second update fails, the first can be rolled back.",
                    "COMMIT ensures both are saved together."
                  ]
                },
                outputExample: {
                  outputCode: "After COMMIT, both updates are durable.",
                  explanations: [
                    "Without COMMIT, the changes would be lost if the session ends."
                  ]
                }
              },
              {
                description: "Accidental loss of changes due to autocommit off and no commit",
                codeExample: {
                  code: "SET autocommit = 0;\nUPDATE accounts SET balance = 0 WHERE id=1;\n-- forget to COMMIT\n-- session closes; changes are rolled back",
                  explanations: [
                    "Because autocommit is off and no COMMIT was issued, the database rolls back the update when the connection closes.",
                    "This can be surprising if the developer expected the change to persist."
                  ]
                },
                outputExample: {
                  outputCode: "Account balance remains unchanged after reconnecting.",
                  explanations: [
                    "The update was not durable."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Web applications often use connection pooling with autocommit off to manage transactions explicitly.",
              "Batch processing scripts may turn autocommit off to improve performance by reducing commit frequency.",
              "Reporting tools may use autocommit on for simple read-only queries.",
              "ETL processes use explicit transactions to ensure data consistency during loading.",
              "Stored procedures often rely on the caller's autocommit setting to manage transaction boundaries."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Forgetting to commit after disabling autocommit",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: "SET autocommit = 0;\nINSERT INTO orders (customer_id) VALUES (1);\n-- no COMMIT; connection closes",
                    explanation: "The insert is rolled back when the connection closes because it was not committed."
                  },
                  {
                    description: 'Correct',
                    code: "SET autocommit = 0;\nINSERT INTO orders (customer_id) VALUES (1);\nCOMMIT;",
                    explanation: "Explicitly commit to persist the change."
                  }
                ]
              },
              {
                description: "Assuming autocommit is off when it is on",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: "-- Developer thinks they are in a transaction, but autocommit is on\nUPDATE accounts SET balance = balance - 100 WHERE id=1;\nUPDATE accounts SET balance = balance + 100 WHERE id=2;\n-- Second update fails, but first already committed automatically",
                    explanation: "Because autocommit is on, each statement committed separately, so the transfer is not atomic."
                  },
                  {
                    description: 'Correct',
                    code: "SET autocommit = 0; -- or BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id=1;\nUPDATE accounts SET balance = balance + 100 WHERE id=2;\nCOMMIT;",
                    explanation: "Disable autocommit or use BEGIN to group the two updates into one transaction."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "PostgreSQL Documentation - Transactions - https://www.postgresql.org/docs/current/tutorial-transactions.html",
              "MySQL Documentation - Autocommit - https://dev.mysql.com/doc/refman/8.0/en/server-system-variables.html#sysvar_autocommit",
              "SQL Server Documentation - Autocommit Mode - https://docs.microsoft.com/en-us/sql/odbc/reference/develop-app/autocommit-mode",
              "Oracle Documentation - Transaction Management - https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/transactions.html"
            ]
          }
        ]
      }
    ]
  }, {
        title: "Practical End-to-End Example: Bank Transfer System", definition: "This example transfers $200 from Account A (ID: 101) to Account B (ID: 102) with balance verification and a rollback checkpoint.", examples: [
            {
                description: "Setup Tables", codeExample: {
                    code: `CREATE TABLE accounts (\n    account_id INT PRIMARY KEY,\n    account_holder VARCHAR(50),\n    balance DECIMAL(10, 2)
);\n\nINSERT INTO accounts (account_id, account_holder, balance)\nVALUES (101, 'Alice', 500.00), (102, 'Bob', 150.00);`
                }
            }, {
                description: "Complete Transaction Script (PostgreSQL / MySQL Syntax)", codeExamples: [
                    {description: "Step 1: Start explicit transaction", code: `BEGIN;`, 
                        explanation: "BEGIN;: Acquires lock context and disables automatic execution saving."},
                    {description: "Step 2: Deduct $200 from Alice's account", code: `UPDATE accounts \nSET balance = balance - 200.00 \nWHERE account_id = 101;`, 
                        explanation: "UPDATE accounts... (101): Alice’s balance drops from $500.00 to $300.00. Changes exist only in private transaction memory (uncommitted)."},
                    {description: "Step 3: Establish a savepoint after the deduction", code: `SAVEPOINT after_deduction;`, 
                        explanation: "SAVEPOINT after_deduction;: Creates a marker named after_deduction."},
                    {description: "Step 4: Credit $200 to Bob's account", code: `UPDATE accounts\nSET balance = balance + 200.00 \nWHERE account_id = 102;`, 
                        explanation: "UPDATE accounts... (102): Bob’s balance increases from $150.00 to $350.00."},
                    {description: "Step 5: Verify constraints (e.g., balance cannot be negative)", code: `-- If Alice's balance drops below 0, roll back to savepoint or entire transaction\nSELECT balance FROM accounts WHERE account_id = 101;`, 
                        explanation: "Validation check: If Bob's account ID was invalid, we could issue ROLLBACK TO SAVEPOINT after_deduction; to preserve the first step or issue ROLLBACK; to undo everything."},
                    {description: "Step 6: Finalize changes", code: `COMMIT;`, 
                        explanation: "COMMIT;: Persists both account updates to disk and releases row locks."},
                ]
            }
        ]
    }
]

/*
Dialect Quick ReferenceActionPostgreSQLMySQL (InnoDB)Microsoft SQL ServerOracle
StartBEGIN; or START TRANSACTION;START TRANSACTION;BEGIN TRANSACTION;
Automatic (First DML)CommitCOMMIT;COMMIT;COMMIT;COMMIT;
RollbackROLLBACK;ROLLBACK;ROLLBACK;ROLLBACK;
SavepointSAVEPOINT sp1;SAVEPOINT sp1;SAVEPOINT sp1;SAVEPOINT sp1;
Auto-CommitDefaults to ONDefaults to ONDefaults to ONDefaults to ON6

Best Practices
Keep Transactions Short: Acquire locks, update rows, and commit immediately. Long-running transactions cause blocking and deadlocks.
Never Put External Network Calls Inside Transactions: Don't call third-party APIs or wait for user input between BEGIN and COMMIT.
Consistently Order Locks: Always update tables/rows in the exact same sequential order across stored procedures to prevent deadlocks.
Explicitly Roll Back on Error: Relying on auto-abort setting variations can lead to partial updates or dangling locks. Always implement explicit TRY...CATCH blocks.
*/