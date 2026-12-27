import { type Components } from "../../../../components/Documentation"

export const SQLInsert: Components[] = [
    {
        title: 'What is SQL INSERT Statement?', definitions: [
            'The **SQL INSERT statement** is a Data Manipulation Language (DML) command used to add new records or rows of data into an existing database table.',
            'It allows users to store new information in a database, such as student records, employee information, customer details, product information, and transaction records.',
            <ul>The `INSERT` statement can be used to:
                <li>Insert a single row into a table.</li>
                <li>Insert multiple rows in one statement.</li>
                <li>Insert data into selected columns.</li>
                <li>Insert default values into a table.</li>
                <li>Copy data from one table to another using a `SELECT` statement.</li>
            </ul>,
            '**Example:** When a school registers a new student, an SQL INSERT operation can store the student\'s ID, name, course, and year level in the students table.',
            'The SQL INSERT operation is supported by common relational database management systems (RDBMS), including MySQL, PostgreSQL, SQLite, and Microsoft SQL Server.'
        ]
    }, {
        title: 'Basic SQL INSERT Syntax', definition: 'The basic SQL INSERT statement adds one record to an existing table.', example: {
            syntax: {codeSyntax: `INSERT INTO table_name\nVALUES (value1, value2, value3, ...);`, explanations: [
                '**`INSERT INTO`** - SQL keywords that specify the insertion operation and target table.',
                '**`table_name`** - Name of the existing database table where data will be inserted.',
                '**`VALUES`** - Keyword indicating that the values to insert will be provided.',
                '**`value1, value2, value3`** - Actual data values assigned to the table columns.',
                '**`( )`** - Parentheses containing the values to be inserted.',
                '**`,`** - Separates individual values.',
                '**`;`** - Terminates the SQL statement.'
            ]}, explanation: '**Important:** When the column names are omitted, the values must follow the table\'s column order, and the number of values must match the required columns.'
        }
    }, {
        title: 'Types of SQL INSERT Operations', definition: 'There are several ways to perform INSERT operations depending on the amount and source of the data.', lists: [
            {
                title: 'INSERT Single Row', definition: 'The INSERT single-row operation adds one new record to an existing database table.', example: {
                    syntax: {codeSyntax: `INSERT INTO table_name\n(column1, column2, column3)\nVALUES (value1, value2, value3);`, explanations: [
                        '`INSERT INTO` – Specifies that a new record will be inserted.',
                        '`table_name` – Identifies the destination table.',
                        '`(column1, column2, column3)` – Specifies the columns receiving the data.',
                        '`VALUES` – Introduces the data to be inserted.',
                        '`(value1, value2, value3)` – Contains the corresponding values.'
                    ]}, codeExamples: [
                        {description: 'Suppose we have a table named `students` (Before insertion)', code: `| student_id | name  | course | year_level |
| ---------- | ----- | ------ | ---------- |
| 1          | Maria | BSIT   | 1          |
| 2          | James | BSCS   | 2          |`},
                        {
                            description: 'SQL statement', 
                            code: `INSERT INTO students\n(student_id, name, course, year_level)\nVALUES (3, 'John', 'BSIT', 2);`,
                            explanation: <ul>The SQL statement inserts one new student record into the `students` table.
                                <li>`3` is assigned to `student_id`.</li>
                                <li>`'John'` is assigned to `name`.</li>
                                <li>`'BSIT'` is assigned to `course`.</li>
                                <li>`2` is assigned to `year_level`.</li>
                            </ul>
                        }
                    ], outputExample: {
                        description: 'Output after insertion', outputCode: `1 row inserted\n
| student_id | name  | course | year_level |
| ---------- | ----- | ------ | ---------- |
| 1          | Maria | BSIT   | 1          |
| 2          | James | BSCS   | 2          |
| 3          | John  | BSIT   | 2          |`
                    }, explanation: 'The table now contains three student records instead of two.'
                }
            }, {
                title: 'B. INSERT Multiple Rows', definition: 'The INSERT multiple-rows operation adds two or more records into a database table using a single SQL statement.', example: {
                    syntax: {codeSyntax: `INSERT INTO table_name\n    (column1, column2, column3)\nVALUES\n    (value1, value2, value3),\n    (value4, value5, value6),\n    (value7, value8, value9);`, 
                        explanations: [
                        '`INSERT INTO` – Specifies the insertion operation.',
                        '`table_name` – Destination table.',
                        '`column1, column2, column3` – Columns receiving the data.',
                        '`VALUES` – Introduces the records.',
                        'Each parenthesized group – Represents one row of data.',
                        'Commas between groups – Separate the records.'
                    ]},
                    codeExample: {code: `INSERT INTO students\n    (student_id, name, course, year_level)
VALUES\n    (4, 'Anna', 'BSIT', 1),\n    (5, 'Mark', 'BSCS', 2),\n    (6, 'Sophia', 'BSHM', 1);`, explanations: [
                        'The statement inserts three student records into the `students` table.',
                        'Instead of executing three separate INSERT statements, multiple records are inserted using one SQL command.'
                    ]}, outputExample: {outputCode: `3 rows inserted\n
| student_id | name   | course | year_level |
| ---------- | ------ | ------ | ---------- |
| 4          | Anna   | BSIT   | 1          |
| 5          | Mark   | BSCS   | 2          |
| 6          | Sophia | BSHM   | 1          |`},
                    explanation: 'This makes inserting several records more convenient and reduces repetitive SQL statements.'
                }
            }, {
                title: 'C. INSERT Without Specifying Column Names', definitions: [
                    'This operation inserts data into a table without explicitly identifying the column names.',
                    'The values must follow the exact order of the table\'s columns.'
                ], example: {
                    syntax: {codeSyntax: `INSERT INTO table_name\nVALUES (value1, value2, value3, ...);`},
                    description: 'Suppose the `students` table has the following column order',
                    codeExamples: [
                        {code: '1. `student_id`\n2. `name`\n3. `course`\n4. `year_level`'},
                        {description: 'SQL statement', code: `INSERT INTO students\nVALUES (7, 'David', 'BSIT', 3);`, 
                            explanation: <ul>The SQL statement inserts the values according to the predefined column order.
                                <li>`7` goes into `student_id`.</li>
                                <li>`'David'` goes into `name`.</li>
                                <li>`'BSIT'` goes into `course`.</li>
                                <li>`3` goes into `year_level`.</li>
                            </ul> }
                    ], 
                    outputExample: {outputCode: `| student_id | name  | course | year_level |
| ---------- | ----- | ------ | ---------- |
| 7          | David | BSIT   | 3          |`},
                    explanation: '**Note:** Specifying column names is generally recommended because it makes SQL statements easier to understand and maintain.'
                }
            }, {
                title: 'D. INSERT Into Selected Columns', definition: 'This operation inserts data into specific columns of a table while leaving other columns to use their default values or `NULL`, provided the table definition allows it.', example: {
                    syntax: {codeSyntax: `INSERT INTO table_name\n(column1, column2)\nVALUES (value1, value2);`, explanations: [
                        '`table_name` – Name of the destination table.',
                        '`column1, column2` – Specific columns that will receive data.',
                        '`VALUES` – Introduces the values to insert.',
                        '`value1, value2` – Data assigned to the specified columns.'
                    ]}, description: 'Suppose the `students` table contains four columns',
                    codeExamples: [
                        {code: `student_id\nname\ncourse\nyear_level`},
                        {description: 'SQL statement', code: `INSERT INTO students\n    (student_id, name)\nVALUES \n    (8, 'Emily');`, 
                            explanation: 'Only the `student_id` and `name` columns receive explicitly supplied values.'}
                    ], outputExample: {outputCode: `| student_id | name  | course | year_level |
| ---------- | ----- | ------ | ---------- |
| 8          | Emily | NULL   | NULL       |`},
                    explanations: [
                        'The remaining columns contain `NULL` because they have no defined default values and allow `NULL`.',
                        'If a column has a default value, that default will be used instead.'
                    ]
                }
            }, {
                title: 'E. INSERT Using DEFAULT VALUES', definitions: [
                    'This operation inserts a new record using the default values defined for the table\'s columns.',
                    'It is useful when a table has predefined default values or automatically generated column values.'
                ], example: {
                    syntax: {codeSyntax: `INSERT INTO table_name\nDEFAULT VALUES;`, explanations: [
                        '`INSERT INTO` – Specifies the insertion operation.',
                        '`table_name` – Identifies the destination table.',
                        '`DEFAULT VALUES` – Instructs the database to use the default value for every column.'
                    ]}, description: 'Suppose we create an `employees` table', codeExamples: [
                        {code: `CREATE TABLE employees (\n    employee_id INT AUTO_INCREMENT PRIMARY KEY,\n    name VARCHAR(100) DEFAULT 'Unknown',\n    department VARCHAR(50) DEFAULT 'General'\n);`, 
                            explanations: [
                                '`employee_id` automatically receives an ID generated by MySQL.', 
                                '`name` receives its default value, `\'Unknown\'`.', 
                                '`department` receives its default value, `\'General\'`.']}, 
                        {description: 'SQL statement', code: `INSERT INTO employees\nDEFAULT VALUES;`}, 
                    ],
                    outputExample: {outputCode: `1 row inserted\n
| employee_id | name    | department |
| ----------- | ------- | ---------- |
| 1           | Unknown | General    |`},
                    explanations: [
                        'The database creates a new record without requiring the user to manually provide the column values.',
                        '*Note: `AUTO_INCREMENT` is MySQL syntax. Other database systems use different mechanisms for automatically generated IDs.'
                    ]
                }
            }, {
                title: 'F. INSERT Using SELECT', definitions: [
                    'The INSERT SELECT operation copies data retrieved from one table and inserts it into another table.',
                    'It is useful when transferring or copying records between database tables.'
                ], example: {
                    syntax: {codeSyntax: `INSERT INTO destination_table\n(column1, column2, column3)\nSELECT column1, column2, column3\nFROM source_table\nWHERE condition;`, 
                        explanations: [
                        '**`INSERT INTO`** - Specifies the destination table.',
                        '**`destination_table`** - Table where the retrieved records will be stored.',
                        '**`SELECT`** - Retrieves data from the source table.',
                        '**`column1, column2`** - Columns whose data will be retrieved.',
                        '**`FROM`** - Specifies the source table.',
                        '**`source_table`** - Table containing the original records.',
                        '**`WHERE`** - Optional condition used to filter records.'
                    ]}, description: 'Suppose we have two tables: `students` and `honor_students`',
                    codeExamples: [
                        {description: 'Original `students` table', code: `| student_id | name  | grade |\n| ---------- | ----- | ----- |
| 1          | Maria | 95    |\n| 2          | James | 85    |\n| 3          | Anna  | 98    |\n| 4          | Mark  | 88    |`}, 
                        {description: `SQL statement`, code: `INSERT INTO honor_students\n(student_id, name, grade)\nSELECT student_id, name, grade\nFROM students\nWHERE grade >= 90;`}, 
                    ],
                    outputExample: {description: 'Output in honor_students', outputCode: `2 rows inserted\n
| student_id | name  | grade |\n| ---------- | ----- | ----- |\n| 1          | Maria | 95    |\n| 3          | Anna  | 98    |`},
                    explanations: [
                        'The `SELECT` statement retrieves students whose grades are at least 90.',
                        'The `INSERT INTO` statement transfers the retrieved records into the `honor_students` table.',
                        'Only Maria and Anna are inserted because they satisfy the condition `grade >= 90`.'
                    ]
                }
            }, {
                title: 'G. INSERT Using SET (MySQL)', definitions: [
                    'The INSERT SET operation inserts a new record by assigning values directly to individual column names.',
                    'This syntax is supported by MySQL but is not standard SQL syntax across all database systems.'
                ], example: {
                    syntax: {codeSyntax: `INSERT INTO table_name
SET column1 = value1,\n    column2 = value2,\n    column3 = value3;`, explanations: [
                        '`INSERT INTO` – Specifies the insertion operation.',
                        '`table_name` – Destination table.',
                        '`SET` – Introduces the column-value assignments.',
                        '`column1 = value1` – Assigns a value to a specific column.',
                        '`,` – Separates column assignments.',
                        '`;` – Ends the SQL statement.'
                    ]}, codeExample: {code: `INSERT INTO students\nSET student_id = 9,\n    name = 'Michael',\n    course = 'BSIT',\n    year_level = 2;`, 
                        explanation: 'Instead of using the `VALUES` keyword, the `SET` keyword assigns values directly to their corresponding column names.'}, 
                    outputExample: {outputCode: `| student_id | name    | course | year_level |\n| ---------- | ------- | ------ | ---------- |\n| 9          | Michael | BSIT   | 2          |`},
                    explanation: 'This makes it easier to identify which value belongs to which column.'
                }
            }, {
                title: 'H. INSERT Using RETURNING (PostgreSQL)', definitions: [
                    'The INSERT RETURNING operation inserts a new record and immediately displays the inserted data without requiring a separate SELECT statement.',
                    'This syntax is supported by PostgreSQL. Other database systems have their own mechanisms for returning inserted records.'
                ], example: {
                    syntax: {codeSyntax: `INSERT INTO table_name\n(column1, column2)\nVALUES (value1, value2)\nRETURNING column1, column2;`, 
                        explanations: [
                        '`INSERT INTO` – Specifies the target table.',
                        '`column1, column2` – Specifies the columns receiving data.',
                        '`VALUES` – Provides the new data.',
                        '`RETURNING` – Displays selected values from the inserted record.'
                    ]},
                    codeExample: {code: `INSERT INTO students\n(student_id, name, course)\nVALUES (10, 'Olivia', 'BSIT')\nRETURNING student_id, name, course;`, explanations: [
                        'The SQL statement inserts Olivia\'s information into the `students` table.',
                        'The `RETURNING` clause immediately displays the inserted values.'
                    ]}, outputExample: {outputCode: `| student_id | name   | course |\n| ---------- | ------ | ------ |\n| 10         | Olivia | BSIT   |`},
                    explanation: 'This is especially useful when the database generates an ID automatically and the application needs to retrieve it.'
                }
            }
        ]
    }, {
        title: 'SQL INSERT Operations Summary', definition: 'The following table summarizes the different INSERT operations discussed.', table: {
            th: ['Type', 'SQL syntax', 'Purpose'], td: [
                ['Single Row', '`INSERT INTO ... VALUES`', 'Inserts one record.'],
                ['Multiple Rows', '`INSERT INTO ... VALUES (...), (...)`', 'Inserts multiple records.'],
                ['Without Column Names', '`INSERT INTO ... VALUES`', 'Inserts values according to table column order.'],
                ['Selected Columns', '`INSERT INTO ... (columns) VALUES`', 'Inserts data into specified columns.'],
                ['Default Values', '`INSERT INTO ... DEFAULT VALUES`', 'Inserts a record using default values.'],
                ['INSERT SELECT', '`INSERT INTO ... SELECT`', 'Copies records from another table or query.'],
                ['INSERT SET', '`INSERT INTO ... SET`', 'Inserts records using column-value assignments (MySQL).'],
                ['INSERT RETURNING', '`INSERT INTO ... RETURNING`', 'Inserts records and returns their values (PostgreSQL).']
            ]
        }
    }, {
        title: ' INSERT Operation Using a Complete Example', definition: 'This section demonstrates how INSERT operations work in a simple student database.', lists: [
            {
                header: 'Step 1: Create a database', example: {
                    codeExample: {code: `CREATE DATABASE school_db;`},
                    outputExample: {outputCode: `Query OK, 1 row affected`},
                    explanation: 'Creates a new database named `school_db`.'
                }
            }, {
                header: 'Step 2: Select the database', example: {
                    codeExample: {code: `USE school_db;`},
                    outputExample: {outputCode: `Database changed`},
                    explanation: 'Selects `school_db` as the active database.'
                }
            }, {
                header: 'Step 3: Create a table', example: {
                    codeExample: {code: `CREATE TABLE students (\n    student_id INT PRIMARY KEY,\n    name VARCHAR(100),\n    course VARCHAR(50),\n    year_level INT\n);`},
                    outputExample: {outputCode: `Query OK, 0 rows affected`},
                    explanation: 'Creates a table named `students` with four columns.'
                }
            }, {
                header: 'Step 4: Insert a single record', example: {
                    codeExample: {code: `INSERT INTO students\nVALUES (1, 'John', 'BSIT', 1);`},
                    outputExample: {outputCode: `Query OK, 1 row affected`},
                    explanation: 'Adds John\'s student information to the table.'
                }
            }, {
                header: 'Step 5: Insert multiple records', example: {
                    codeExample: {code: `INSERT INTO students\nVALUES\n(2, 'Maria', 'BSCS', 2),\n(3, 'James', 'BSIT', 3),\n(4, 'Anna', 'BSHM', 1);`},
                    outputExample: {outputCode: `Query OK, 3 rows affected`},
                    explanation: 'Adds three additional student records using one INSERT statement.'
                }
            }, {
                header: 'Step 6: Display the inserted records', example: {
                    codeExample: {code: `SELECT * FROM students;`},
                    outputExample: {outputCode: `4 records retrieved\n
| student_id | name  | course | year_level |
| ---------- | ----- | ------ | ---------- |
| 1          | John  | BSIT   | 1          |
| 2          | Maria | BSCS   | 2          |
| 3          | James | BSIT   | 3          |
| 4          | Anna  | BSHM   | 1          |`},
                    explanations: [
                        'The `SELECT * FROM students` statement displays all columns and records in the `students` table.',
                        'The output confirms that all four student records were successfully inserted.'
                    ]
                }
            }
        ]
    }, {
        title: 'Important Rules and Considerations When Using INSERT', 
        definition: 'When performing SQL INSERT operations, the following rules should be considered:', definitionsOrderly: [
            '**Existing table:** The destination table must already exist before inserting records.',
            '**Correct column order:** When column names are omitted, values must follow the table\'s defined column order.',
            '**Matching values:** The number of supplied values must match the specified columns.',
            '**Data types:** Values must be compatible with their corresponding column data types.',
            '**Primary key:** Duplicate primary key values are not allowed.',
            '**NOT NULL constraint:** Columns defined as `NOT NULL` must receive a valid value unless a default or automatic value is provided.',
            '**Foreign key:** Inserted foreign key values must reference valid records in the related table.',
            '**String values:** Text values are generally enclosed in single quotation marks.',
            '**NULL values:** `NULL` represents missing or unknown data; it is different from zero or an empty string.',
            '**Semicolon:** SQL statements conventionally end with a semicolon.'
        ]
    }, {
        title: 'Common INSERT Errors', table: {
            th: ['Error', 'Explanation'], td: [
                ['Duplicate entry', 'A primary key or unique value already exists.'],
                ['Column count doesn\'t match', 'The number of values does not match the specified columns.'],
                ['Data too long', 'The inserted value exceeds the column\'s allowed length.'],
                ['Cannot be null', 'A required column received a NULL value.'],
                ['Foreign key constraint fails', 'The referenced parent record does not exist.'],
                ['Incorrect data type', 'The supplied value is incompatible with the column\'s data type.']
            ]
        }
    }, {
        title: 'Best Practices for SQL INSERT Operations', definitions: [
            'Specify column names when inserting records to avoid mistakes.',
            'Check data types before inserting values.',
            'Use appropriate constraints to maintain data integrity.',
            'Use multiple-row INSERT statements when inserting several records.',
            'Verify inserted records using `SELECT`.',
            'Use transactions when performing related database changes that should succeed or fail together.',
            'Avoid inserting duplicate records when uniqueness is required.',
            'Use parameterized queries in applications instead of directly concatenating user input into SQL statements.'
        ]
    }, {
        title: 'References and Further Reading', references: [
            'MySQL – [MySQL 8.4 Reference Manual: INSERT Statement](https://dev.mysql.com/doc/refman/8.4/en/insert.html?utm_source=chatgpt.com).',
            'PostgreSQL – [PostgreSQL Documentation: INSERT](https://www.postgresql.org/docs/current/sql-insert.html?utm_source=chatgpt.com).',
            'SQLite – [SQLite Documentation: INSERT](https://www.sqlite.org/lang_insert.html?utm_source=chatgpt.com).',
            'Microsoft SQL Server – [Microsoft Learn: INSERT Statement](https://learn.microsoft.com/sql/t-sql/statements/insert-transact-sql/?utm_source=chatgpt.com).'
        ]
    }
]

/*
## **Conclusion**

SQL INSERT operations are essential for database management because they allow users to add new information to existing database tables.
The INSERT statement supports different operations, including inserting single records, multiple records, selected columns, default values, and data retrieved from other tables.
Understanding these operations helps developers manage database records efficiently while maintaining data accuracy and integrity.

Technical note: The examples primarily use MySQL syntax. Some advanced INSERT features differ between MySQL, PostgreSQL, SQLite, and SQL Server. Always check the documentation for the database system being used.
*/