import { type Components } from "../../../../components/Documentation"

export const SQLStoredProcedure: Components[] = [
    {
        title: 'What is SQL Stored Procedure?', definitions: [
            'A **Stored Procedure** is a collection of SQL statements that is saved and stored in a database so that it can be executed whenever needed.',
            'It is a database object designed to perform specific operations, such as retrieving records, inserting data, updating information, deleting records, and performing calculations.',
            'Instead of repeatedly writing the same SQL statements, developers can create a stored procedure once and execute it whenever necessary.',
            '**Example of a real-world application:** In a school management system, a stored procedure can be created to retrieve all students enrolled in a particular course. Instead of repeatedly writing the SQL query, the application can simply call the stored procedure.',
            <ol>Other definitions
                <li><code>Database perspective</code>: A stored procedure is a named collection of SQL statements stored in a database server for later execution.</li>
                <li><code>Programming perspective</code>: A stored procedure is a reusable block of SQL code that can accept parameters, execute instructions, and produce results.</li>
                <li><code>Practical perspective</code>: A stored procedure is a way to automate and organize database operations using predefined SQL instructions.</li>
            </ol>
        ]
    }, {
        title: 'Purpose of SQL Stored Procedures', definition: 'Stored procedures are used for several purposes:', definitions: [
            '**Code reusability:** Allows SQL statements to be reused without rewriting them.',
            '**Data manipulation:** Performs INSERT, UPDATE, and DELETE operations.',
            '**Data retrieval:** Retrieves records from database tables.',
            '**Automation:** Executes multiple SQL statements through one procedure call.',
            '**Maintainability:** Organizes database operations into reusable routines.',
            '**Security:** Can provide controlled access to database operations through permissions.',
            '**Consistency:** Helps standardize how specific database operations are performed.'
        ]
    }, {
        title: 'Basic SQL Stored Procedure Syntax', definition: 'The following syntax uses **MySQL 8.4**.', example: {
            syntax: {codeSyntax: `DELIMITER //\n
CREATE PROCEDURE procedure_name()
BEGIN
    SQL_statement_1;
    SQL_statement_2;
    SQL_statement_3;
END //\n
DELIMITER ;`, explanations: [
                '**`DELIMITER //`** - Temporarily changes the statement delimiter in the MySQL command-line client.',
                '**`CREATE`** - SQL command used to create a database object.',
                '**`PROCEDURE`** - Specifies that the database object being created is a stored procedure.',
                '**`procedure_name`** - The name assigned to the stored procedure.',
                '**`()`** - Holds the parameters of the procedure. It remains empty if there are no parameters.',
                '**`BEGIN`** - Marks the beginning of the procedure\'s executable statements.',
                '**`SQL_statement`** - Contains the SQL instructions that the procedure executes.',
                '**`END`** - Marks the end of the procedure body.',
                '**`//`** - Marks the end of the complete procedure definition in this example.',
                '**`DELIMITER ;`** - Restores the default statement delimiter.'
            ]}, 
            explanation: '**Important:** `DELIMITER` is a command interpreted by MySQL client tools, not an SQL statement sent to the database server. It prevents the semicolons inside the procedure from prematurely ending the procedure definition.'
        }
    }, {
        title: 'Types of Stored Procedure Parameters', definition: 'Stored procedures can accept parameters to receive information or return results. MySQL supports three parameter modes:',
        lists: [
            {
                title: 'IN Parameter', definition: 'An `IN` parameter passes a value into a stored procedure. It is used when the procedure needs information from the user or application.', example: {
                    syntax: {codeSyntax: `CREATE PROCEDURE procedure_name(\n    IN parameter_name datatype\n)
BEGIN\n    SQL_statement;\nEND;`},
                    codeExamples: [
                        {code: `DELIMITER //\n
CREATE PROCEDURE GetStudent(
    IN student_id INT
)
BEGIN
    SELECT *
    FROM students
    WHERE id = student_id;
END //\n
DELIMITER ;`},
                        {description: 'Calling the procedure', code: `CALL GetStudent(1);`},
                        {description: 'Sample table: `students`', code: `| id | name  | course |\n| -- | ----- | ------ |\n| 1  | John  | BSIT   |\n| 2  | Maria | BSCS   |\n| 3  | James | BSIT   |`},
                    ],
                    outputExample: {outputCode: `| id | name | course |\n| -- | ---- | ------ |\n| 1  | John | BSIT   |`},
                    explanations: [
                        '`GetStudent` is the name of the stored procedure.',
                        '`IN student_id INT` accepts an integer value.',
                        '`CALL GetStudent(1)` passes the value `1`.',
                        'The `SELECT` statement searches the students table.',
                        'Only the student whose ID is `1` is returned.',
                        'Key point: An `IN` parameter supplies information to the stored procedure.'
                    ]
                }
            }, {
                title: 'B. OUT Parameter', definition: 'An `OUT` parameter returns a value from a stored procedure to the calling program or SQL session.', example: {
                    syntax: {codeSyntax: `CREATE PROCEDURE procedure_name(
    OUT parameter_name datatype
)
BEGIN
    SQL_statement;
END;`},
                    codeExamples: [
                        {code: `DELIMITER //

CREATE PROCEDURE CountStudents(
    OUT total INT
)
BEGIN
    SELECT COUNT(*)
    INTO total
    FROM students;
END //

DELIMITER ;`, explanations: [
    '`OUT total INT` declares an output parameter.',
    '`COUNT(*)` counts the records in the students table.',
    '`INTO total` stores the calculated count in the output parameter.'
]}, 
                        {description: 'Calling the procedure', code: `CALL CountStudents(@result);\n\nSELECT @result;`, explanations: [
                            '`CALL CountStudents(@result)` executes the procedure.',
                            '`SELECT @result` displays the returned value.'
                        ]}, 
                        {description: 'Sample table: `students`', code: `| id | name  | course |
| -- | ----- | ------ |
| 1  | John  | BSIT   |
| 2  | Maria | BSCS   |
| 3  | James | BSIT   |`}, 
                    ],
                    outputExample: {outputCode: `+---------+\n| @result |\n+---------+\n| 3       |\n+---------+`},
                    explanation: 'Key point: An `OUT` parameter returns information from the stored procedure.'
                }
            }, {
                title: 'C. INOUT Parameter', definition: 'An `INOUT` parameter accepts an initial value, allows the stored procedure to modify it, and returns the updated value.', example: {
                    syntax: {codeSyntax: `CREATE PROCEDURE procedure_name(\n    INOUT parameter_name datatype\n)\nBEGIN\n    SQL_statement;\nEND;`},
                    codeExamples: [
                        {code: `DELIMITER //

CREATE PROCEDURE AddBonus(
    INOUT salary INT
)
BEGIN
    SET salary = salary + 5000;
END //

DELIMITER ;`, explanation: '`INOUT salary INT` declares a parameter that receives and returns a value.'}, 
                        {description: `Calling the procedure`, code: `SET @salary = 20000;\n\nCALL AddBonus(@salary);\n\nSELECT @salary;`, explanations: [
                            '`SET @salary = 20000` initializes the variable.',
                            '`CALL AddBonus(@salary)` executes the stored procedure.',
                            '`salary + 5000` adds 5,000 to the original value.',
                            '`SELECT @salary` displays the updated value of 25,000.'
                        ]}, 
                    ],
                    outputExample: {outputCode: `+---------+\n| @salary |\n+---------+\n| 25000   |\n+---------+`},
                    explanation: 'Key point: An `INOUT` parameter receives an initial value and returns its modified value.'
                }, 
            }, {
                title: 'Comparison of parameter types', table: {
                    th: ['Parameter', 'Receives input', 'Returns output', 'Main purpose'], td: [
                        ['IN', 'Yes', 'No', 'Pass data into a procedure'],
                        ['OUT', 'No', 'Yes', 'Return data from a procedure'],
                        ['INOUT', 'Yes', 'Yes', 'Receive and modify data']
                    ]
                }
            }
        ]
    }, {
        title: 'Common SQL Stored Procedure Commands', definition: 'Aside from creating procedures, SQL provides commands for executing, viewing, and deleting stored procedures.',
        lists: [
            {
                title: 'A. CALL – Execute a Stored Procedure', definition: 'The `CALL` statement executes an existing stored procedure.', example: {
                    syntax: {codeSyntax: `CALL procedure_name();`},
                    codeExample: {code: `CALL GetStudent(1);`},
                    outputExample: {outputCode: `| id | name | course |\n| -- | ---- | ------ |\n| 1  | John | BSIT   |`},
                    explanations: [
                        '`CALL` instructs MySQL to execute a stored procedure.',
                        '`GetStudent` identifies the procedure.',
                        '`(1)` passes the student ID as an argument.'
                    ]
                }
            }, {
                title: 'B. DROP PROCEDURE – Delete a Stored Procedure', definition: 'The `DROP PROCEDURE` statement permanently removes an existing stored procedure from the database.', example: {
                    syntax: {codeSyntax: `DROP PROCEDURE procedure_name;`},
                    codeExample: {code: `DROP PROCEDURE GetStudent;`},
                    outputExample: {outputCode: `Query OK, 0 rows affected`},
                    explanations: [
                        'The `GetStudent` stored procedure is removed from the database. Its associated SQL instructions can no longer be executed by calling that procedure.',
                        'To avoid an error when the procedure does not exist, use: `DROP PROCEDURE IF EXISTS GetStudent;`'
                    ]
                }
            }, {
                title: 'C. SHOW PROCEDURE STATUS – View Stored Procedures', definition: 'Displays information about stored procedures registered in the database server.', example: {
                    syntax: {codeSyntax: `SHOW PROCEDURE STATUS;`},
                    codeExample: {code: `SHOW PROCEDURE STATUS\nWHERE Db = 'school_db';`},
                    outputExample: {description: 'Expected output (illustrative)', outputCode: `| Db        | Name          | Type      |
| --------- | ------------- | --------- |
| school_db | GetStudent    | PROCEDURE |
| school_db | CountStudents | PROCEDURE |
| school_db | AddBonus      | PROCEDURE |`},
                    explanation: 'The command displays stored procedures associated with the specified database. It can help developers identify procedures that have already been created.'
                }
            }, {
                title: 'D. SHOW CREATE PROCEDURE – View Procedure Definition', definition: 'Displays the SQL statement used to create a particular stored procedure.', example: {
                    syntax: {codeSyntax: `SHOW CREATE PROCEDURE procedure_name;`},
                    codeExample: {code: `SHOW CREATE PROCEDURE GetStudent;`},
                    outputExample: {description: 'Expected output (simplified)', 
                        outputCode: `CREATE PROCEDURE GetStudent(IN student_id INT)\nBEGIN\n    SELECT *\n    FROM students\n    WHERE id = student_id;\nEND`},
                    explanation: 'This command is useful when developers need to inspect the actual SQL instructions stored inside a procedure.'
                }
            }
        ]
    }, {
        title: 'Practical SQL Stored Procedure Examples', definitions: [
            'The following examples demonstrate how stored procedures perform common database operations.',
            'For consistency, assume that the following table exists.'
        ], examples: [{
            codeExamples: [
                {description: 'Table name: `students`', code: `CREATE TABLE students (\n    id INT PRIMARY KEY AUTO_INCREMENT,\n    name VARCHAR(100),\n    course VARCHAR(50),\n    age INT\n);`},
                {description: 'Insert sample records', code: `INSERT INTO students \n    (name, course, age)
VALUES\n    ('John', 'BSIT', 20),\n    ('Maria', 'BSCS', 21),\n    ('James', 'BSIT', 22),\n    ('Anna', 'BSHM', 19);`},
            ], outputExample: {
                description: 'Sample table contents', outputCode: `| id | name  | course | age |
| -- | ----- | ------ | --- |
| 1  | John  | BSIT   | 20  |
| 2  | Maria | BSCS   | 21  |
| 3  | James | BSIT   | 22  |
| 4  | Anna  | BSHM   | 19  |`
            }
        }, {
            description: 'Retrieve All Student Records: Create a stored procedure that displays all students.', codeExamples: [
                {description: 'SQL code', code: `DELIMITER //

CREATE PROCEDURE GetAllStudents()
BEGIN
    SELECT * FROM students;
END //

DELIMITER ;`, explanations: [
                    '`CREATE PROCEDURE` creates a stored procedure named `GetAllStudents`.',
                    '`()` indicates that the procedure does not require parameters.',
                    '`BEGIN` starts the procedure body.',
                    'SELECT * FROM students` retrieves every column and record.',
                    '`END` closes the procedure.'
                ]}, {description: 'Execute the procedure', code: `CALL GetAllStudents();`, explanation: '`CALL GetAllStudents()` executes the procedure.'}
            ], outputExample: {outputCode: `| id | name  | course | age |\n| -- | ----- | ------ | --- |\n| 1  | John  | BSIT   | 20  |
| 2  | Maria | BSCS   | 21  |\n| 3  | James | BSIT   | 22  |\n| 4  | Anna  | BSHM   | 19  |`},
            explanation: 'The result is a list of all student records stored in the table.'
        }, {
            description: 'Insert a New Student: Create a stored procedure that inserts a new student record.', codeExamples: [
                {description: 'SQL code', code: `DELIMITER //

CREATE PROCEDURE AddStudent(
    IN p_name VARCHAR(100),
    IN p_course VARCHAR(50),
    IN p_age INT
)
BEGIN
    INSERT INTO students (name, course, age)
    VALUES (p_name, p_course, p_age);
END //

DELIMITER ;`, explanations: [
                    '`AddStudent` is the procedure name.',
                    '`p_name`, `p_course`, and `p_age` are input parameters.',
                    '`INSERT INTO` specifies the table where the new record will be added.',
                    '`VALUES` supplies the information received through the parameters.'
                ]}, {description: 'Execute the procedure', code: `CALL AddStudent('Peter', 'BSIT', 20);`,
                    explanation: '`CALL AddStudent(...)` executes the procedure and inserts Peter\'s information.'
                }
            ], outputExamples: [
                {outputCode: `Query OK, 1 row affected`},
                {description: 'Updated table', outputCode: `| id | name  | course | age |
| -- | ----- | ------ | --- |
| 1  | John  | BSIT   | 20  |
| 2  | Maria | BSCS   | 21  |
| 3  | James | BSIT   | 22  |
| 4  | Anna  | BSHM   | 19  |
| 5  | Peter | BSIT   | 20  |`}
            ], explanation: 'The database now contains a new student record.'
        }, {
            description: 'Update an Existing Student: Create a stored procedure that updates a student\'s course.', codeExamples: [
                {description: 'SQL code', code: `DELIMITER //

CREATE PROCEDURE UpdateStudentCourse(
    IN p_id INT,
    IN p_course VARCHAR(50)
)
BEGIN
    UPDATE students
    SET course = p_course
    WHERE id = p_id;
END //

DELIMITER ;`, explanations: [
                    '`p_id` receives the ID of the student to update.',
                    '`p_course` receives the new course.',
                    '`UPDATE students` identifies the table to modify.',
                    '`SET course = p_course` changes the course value.',
                    '`WHERE id = p_id` ensures that only the specified student is updated.'
                ]}, {description: 'Execute the procedure', code: `CALL UpdateStudentCourse(1, 'BSCS');`}
            ], outputExamples: [
                {outputCode: `Query OK, 1 row affected`},
                {description: 'Before updating', outputCode: `| id | name | course |\n| -- | ---- | ------ |\n| 1  | John | BSIT   |`},
                {description: 'After updating', outputCode: `| id | name | course |\n| -- | ---- | ------ |\n| 1  | John | BSCS   |`}
            ], explanation: 'The student\'s course changes from BSIT to BSCS.'
        }, {
            description: 'Delete a Student Record: Create a stored procedure that deletes a student based on their ID.', codeExamples: [
                {description: 'SQL code', code: `DELIMITER //

CREATE PROCEDURE DeleteStudent(
    IN p_id INT
)
BEGIN
    DELETE FROM students
    WHERE id = p_id;
END //

DELIMITER ;`, explanations: [
                    '`DeleteStudent` is the procedure name.',
                    '`p_id` receives the ID of the student to delete.',
                    '`DELETE FROM students` removes a record from the table.',
                    '`WHERE id = p_id` identifies the specific record.'
                ]}, {description: 'Execute the procedure', code: `CALL DeleteStudent(4);`, explanation: '`CALL DeleteStudent(4)` executes the procedure and removes Anna\'s record.'}
            ], outputExamples: [
                {outputCode: `Query OK, 1 row affected`},
                {description: 'Before deleting', outputCode: `| id | name | course |\n| -- | ---- | ------ |\n| 4  | Anna | BSHM   |`},
                {description: 'After deleting', outputCode: `| id | name  | course |\n| -- | ----- | ------ |\n| 1  | John  | BSIT   |\n| 2  | Maria | BSCS   |\n| 3  | James | BSIT   |`}
            ], explanation: '**Important:** The `WHERE` clause is essential here. Without it, the DELETE statement would remove all records from the table.'
        }, {
            description: 'Count Students by Course: Create a stored procedure that counts the students enrolled in a particular course.', codeExamples: [
                {description: 'SQL code', code: `DELIMITER //

CREATE PROCEDURE CountByCourse(
    IN p_course VARCHAR(50),
    OUT p_total INT
)
BEGIN
    SELECT COUNT(*)
    INTO p_total
    FROM students
    WHERE course = p_course;
END //

DELIMITER ;`, explanations: [
                    '`p_course` receives the course name.',
                    '`p_total` is an output parameter that returns the count.',
                    '`COUNT(*)` counts the matching student records.',
                    '`WHERE course = p_course` filters the records based on the specified course.',
                    '`INTO p_total` stores the calculated result.'
                ]}, {description: 'Execute the procedure', code: `CALL CountByCourse('BSIT', @total);\n\nSELECT @total;`, explanation: '`SELECT @total` displays the returned count.'}
            ], outputExample: {outputCode: `+--------+\n| @total |\n+--------+\n| 2      |\n+--------+`, explanation: 'The output is `2` because John and James are enrolled in BSIT in the original sample dataset.'},
            explanation: 'Note: This example assumes the original four sample records before running the update and insert examples.'
        }]
    }, {
        title: 'Advantages and Disadvantages of Stored Procedures', tables: [
            {
                caption: 'Advantages', th: ['Advantage', 'Explanation'], td: [
                    ['Reusability', 'Procedures can be executed multiple times.'],
                    ['Efficiency', 'Reduces repeated SQL statements sent by applications.'],
                    ['Maintainability', 'Database operations can be organized into named routines.'],
                    ['Security', 'Permissions can restrict which users may execute procedures.'],
                    ['Consistency', 'Standardizes database operations.'],
                    ['Automation', 'Multiple SQL statements can be executed through one call.']
                ]
            }, {
                caption: 'Disadvantages', th: ['Disadvantage', 'Explanation'], td: [
                    ['Complexity', 'Large procedures can become difficult to understand and maintain.'],
                    ['Debugging', 'Debugging database-side code can be more challenging than debugging application code.'],
                    ['Portability', 'Stored procedure syntax differs between database management systems.'],
                    ['Dependency', 'Applications may depend on specific database procedures.'],
                    ['Performance considerations', 'Poorly designed procedures can cause slow queries and database resource problems.']
                ]
            }
        ]
    }, {
        title: 'Difference Between Stored Procedure and Stored Function', definition: 'Although both are stored database routines, they have different purposes.', table: {
            th: ['Stored Procedure', 'Stored Function'], td: [
                ['Created using `CREATE PROCEDURE`.', 'Created using `CREATE FUNCTION`.'],
                ['Executed using `CALL`.', 'Called within an SQL expression.'],
                ['Can use `IN`, `OUT`, and `INOUT` parameters in MySQL.', 'Parameters are treated as `IN`.'],
                ['Does not have a direct function return value.', 'Must declare a return type and return a value.'],
                ['Can perform multiple database operations.', 'Commonly used to calculate and return a value.']
            ]
        }, lists: [{
            example: {
                codeExamples: [
                    {description: 'Stored procedure example', code: `CALL GetAllStudents();`},
                    {description: 'Stored function example', code: `SELECT CalculateTotal(100, 50);`}
                ], explanation: 'A stored procedure is generally used to execute a series of database operations, while a stored function is designed to return a value that can be used in an SQL expression.'
            }
        }]
    }, {
        title: 'Important Stored Procedure Syntax Cheat Sheet', definition: 'This table summarizes the most important commands and keywords.', table: {
            th: ['Command / Keyword', 'Syntax', 'Purpose'], td: [
                ['CREATE PROCEDURE', '`CREATE PROCEDURE name()`', 'Creates a procedure'],
                ['BEGIN', '`BEGIN`', 'Starts the procedure body'],
                ['END', '`END`', 'Ends the procedure body'],
                ['CALL', '`CALL name()`', 'Executes a procedure'],
                ['IN', '`IN parameter INT`', 'Receives input'],
                ['OUT', '`OUT parameter INT`', 'Returns output'],
                ['INOUT', '`INOUT parameter INT`', 'Receives and returns data'],
                ['SELECT', '`SELECT * FROM table`', 'Retrieves records'],
                ['INSERT', '`INSERT INTO table VALUES (...)`', 'Adds records'],
                ['UPDATE', '`UPDATE table SET column = value`', 'Modifies records'],
                ['DELETE', '`DELETE FROM table WHERE id = 1`', 'Removes records'],
                ['SET', '`SET variable = value`', 'Assigns a value'],
                ['DROP PROCEDURE', '`DROP PROCEDURE name`', 'Deletes a procedure'],
                ['SHOW PROCEDURE STATUS', '`SHOW PROCEDURE STATUS`', 'Lists procedure information'],
                ['SHOW CREATE PROCEDURE', '`SHOW CREATE PROCEDURE name`', 'Displays procedure definition']
            ]
        }
    }, {
        title: 'Best Practices When Using Stored Procedures', definitionsOrderly: [
            'Use meaningful procedure names, such as `GetAllStudents` or `AddStudent`.',
            'Use parameters instead of hardcoding values.',
            'Apply appropriate validation to incoming data.',
            'Always use appropriate `WHERE` conditions when updating or deleting records.',
            'Avoid unnecessarily complicated procedures.',
            'Use transactions when multiple database operations must succeed or fail together.',
            'Apply appropriate database permissions to protect sensitive information.',
            'Test stored procedures before using them in a production application.'
        ]
    }, {
        title: 'Key Takeaways', definitions: [
            'A stored procedure is a reusable collection of SQL statements saved in a database.',
            '`CREATE PROCEDURE` creates a stored procedure.',
            '`CALL` executes a stored procedure.',
            '`IN` receives information from the caller.',
            '`OUT` returns information to the caller.',
            '`INOUT` receives and modifies information.',
            '`BEGIN` and `END` define the procedure body.',
            'Stored procedures can perform SELECT, INSERT, UPDATE, and DELETE operations.',
            '`DROP PROCEDURE` removes an existing stored procedure.',
            'Stored procedures help organize, reuse, and manage database operations.'
        ]
    }, {
        title: 'References', references: [
            'MySQL – [MySQL 8.4: CREATE PROCEDURE and CREATE FUNCTION Statements](https://dev.mysql.com/doc/refman/8.4/en/create-procedure.html?utm_source=chatgpt.com).',
            'MySQL – [CALL Statement](https://dev.mysql.com/doc/refman/26.7/en/call.html?utm_source=chatgpt.com).',
            'MySQL – [Defining Stored Programs](https://dev.mysql.com/doc/refman/8.0/en/stored-programs-defining.html?utm_source=chatgpt.com).',
            'MySQL – [Stored Routine Syntax](https://dev.mysql.com/doc/refman/26.7/en/stored-routines-syntax.html?utm_source=chatgpt.com).',
            'MySQL – [Stored Objects](https://dev.mysql.com/doc/refman/8.0/en/stored-objects.html?utm_source=chatgpt.com).'
        ]
    }
]

/*
Technical note: Stored procedure syntax varies across MySQL, SQL Server, PostgreSQL, and Oracle. This research focuses on MySQL 8.4, so examples should be adapted when using a different database management system.

**Recommended next topic:** SQL Triggers – their definitions, syntax, components, BEFORE and AFTER triggers, practical examples, expected outputs, and explanations. This is a useful topic to study alongside stored procedures because both are important database programming concepts.
*/