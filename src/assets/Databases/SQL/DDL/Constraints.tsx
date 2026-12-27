import { type Components } from "../../../../components/Documentation"

export const SQLConstraints: Components[] = [
    {
        title: 'What is SQL Constraints?', definitions: [
            '**SQL Constraints** are rules applied to columns or tables in a relational database to control the type, validity, and consistency of data that can be stored.',
            'They help prevent invalid, duplicate, missing, or inconsistent information from being inserted into a database.',
            'Constraints are commonly used when creating tables through the SQL `CREATE TABLE` statement or when modifying existing tables using `ALTER TABLE`.',
            <ul>Main purposes of SQL Constraints:
                <li>Maintain data accuracy and integrity.</li>
                <li>Prevent duplicate records.</li>
                <li>Ensure required fields contain values.</li>
                <li>Establish relationships between tables.</li>
                <li>Restrict values according to specific conditions.</li>
                <li>Maintain consistency across related database tables.</li>
            </ul>,
            'According to the official PostgreSQL documentation, constraints enforce rules on data and generate an error when an attempted database operation violates those rules.'
        ]
    }, {
        title: 'Types of SQL Constraints', definition: 'There are six commonly taught SQL constraints:', definitionsOrderly: [
            '**PRIMARY KEY** - Uniquely identifies each record.',
            '**FOREIGN KEY** - Establishes relationships between tables.',
            '**UNIQUE** - Prevents duplicate values.',
            '**NOT NULL** - Prevents missing (NULL) values.',
            '**CHECK** - Enforces specified conditions.',
            '**DEFAULT** - Provides a value when none is supplied.'
        ], lists: [
            {definition: 'Note: DEFAULT is commonly taught alongside constraints, although technically it is a default-value specification rather than a standard integrity constraint.'},
            {
                title: 'A. PRIMARY KEY Constraint', definitions: [
                    'A PRIMARY KEY constraint uniquely identifies each record in a database table. It does not allow duplicate or NULL values.',
                    'A table can have only one primary key constraint, but that primary key can consist of multiple columns (composite primary key).'
                ], examples: [{
                    syntax: {codeSyntax: `CREATE TABLE table_name (\n    column_name datatype PRIMARY KEY\n);`, explanations: [
                        '**`CREATE TABLE`** - Creates a new table.',
                        '**`table_name`** - Name of the table.',
                        '**`column_name`** - Name of the column.',
                        '**`datatype`** - Defines the type of data.',
                        '**`PRIMARY KEY`** - Makes the column a unique identifier.'
                    ]}, codeExamples: [
                        {description: 'Create Table', code: `CREATE TABLE Students (\n    student_id INT PRIMARY KEY,\n    name VARCHAR(50),\n    age INT\n);`},
                        {description: 'Insert records', code: `INSERT INTO Students\nVALUES\n(1, 'John', 20),\n(2, 'Maria', 21),\n(3, 'Peter', 19);`}
                    ], outputExample: {
                        outputCode: `3 records inserted\n\n| student_id | name  | age |\n| ---------- | ----- | --- |\n| 1          | John  | 20  |\n| 2          | Maria | 21  |\n| 3          | Peter | 19  |`
                    }, explanations: [
                        '`student_id` is the primary key.',
                        'Every student must have a unique student ID.',
                        'Duplicate student IDs are not allowed.',
                        'A NULL student ID is not allowed.'
                    ]
                }, {
                    description: 'Example of an invalid insertion', codeExample: {code: `INSERT INTO Students\nVALUES (1, 'Alex', 22);`},
                    outputExample: {outputCode: `ERROR: Duplicate key value violates\nunique constraint.`},
                    explanation: 'The insertion fails because student ID `1` already exists.'
                }]
            }, {
                title: 'B. FOREIGN KEY Constraint', definitions: [
                    'A FOREIGN KEY constraint establishes a relationship between two tables. It ensures that a value in one table corresponds to an existing referenced key in another table, maintaining referential integrity.',
                    'The table containing the foreign key is called the *child table*, while the referenced table is called the *parent table*.'
                ], examples: [{
                    syntax: {codeSyntax: `CREATE TABLE child_table (\n    column_name datatype,\n    FOREIGN KEY (column_name)\n    REFERENCES parent_table (column_name)\n);`, explanations: [
                        '**`child_table`** - Table containing the foreign key. ',
                        '**`column_name`** - Column that references another table.',
                        '**`FOREIGN KEY`** - Defines the foreign key constraint.',
                        '**`REFERENCES`** - Specifies the referenced table.',
                        '**`parent_table`** - Table containing the referenced key.'
                    ]}, codeExamples: [
                        {description: 'Create a parent table', code: `CREATE TABLE Departments (\n    department_id INT PRIMARY KEY,\n    department_name VARCHAR(50)\n);`},
                        {description: 'Create a child table', code: `CREATE TABLE Employees (\n    employee_id INT PRIMARY KEY,\n    employee_name VARCHAR(50),\n    department_id INT,
    FOREIGN KEY (department_id)\n    REFERENCES Departments(department_id)\n);`},
                        {description: 'Insert parent records', code: `INSERT INTO Departments\nVALUES\n(1, 'IT'),\n(2, 'HR'),\n(3, 'Finance');`},
                        {description: 'Insert child records', code: `INSERT INTO Employees\nVALUES\n(101, 'John', 1),\n(102, 'Maria', 2),\n(103, 'Peter', 3);`},
                    ], outputExamples: [
                        {description: 'Departments table', outputCode: `| department_id | department_name |
| ------------- | --------------- |
| 1             | IT              |
| 2             | HR              |
| 3             | Finance         |`},
                        {description: 'Employees table', outputCode: `| employee_id | employee_name | department_id |
| ----------- | ------------- | ------------- |
| 101         | John          | 1             |
| 102         | Maria         | 2             |
| 103         | Peter         | 3             |`}
                    ], explanations: [
                        '`Departments` is the parent table.',
                        '`Employees` is the child table.',
                        '`department_id` in Employees references `department_id` in Departments.',
                        'Every non-NULL department ID in Employees must correspond to an existing department.'
                    ]
                }, {
                    description: 'Example of an invalid insertion', codeExample: {code: `INSERT INTO Employees\nVALUES (104, 'Alex', 5);`},
                    outputExample: {outputCode: `ERROR: Foreign key constraint violation.`},
                    explanation: 'The insertion fails because department ID `5` does not exist in the Departments table.'
                }]
            }, {
                title: 'C. UNIQUE Constraint', definitions: [
                    'A UNIQUE constraint ensures that all non-NULL values in a specified column or combination of columns are different from one another.',
                    'Unlike PRIMARY KEY, a table can have multiple UNIQUE constraints. NULL handling varies between database systems.'
                ], examples: [{
                    syntax: {codeSyntax: `CREATE TABLE table_name (\n    column_name datatype UNIQUE\n);`, explanations: [
                        '**`CREATE TABLE`** - Creates a table.',
                        '**`table_name`** - Name of the table.',
                        '**`column_name`** - Column that must contain unique values.',
                        '**`datatype`** - Data type of the column.',
                        '**`UNIQUE`** - Prevents duplicate values.'
                    ]}, codeExamples: [
                        {code: `CREATE TABLE Users (\n    user_id INT PRIMARY KEY,\n    username VARCHAR(50) UNIQUE,\n    email VARCHAR(100) UNIQUE\n);`},
                        {description: 'Insert records', code: `INSERT INTO Users\nVALUES\n(1, 'john123', 'john@gmail.com'),\n(2, 'maria456', 'maria@gmail.com'),\n(3, 'peter789', 'peter@gmail.com');`}
                    ], outputExample: {
                        outputCode: `3 records inserted\n
| user_id | username | email            |
| ------- | -------- | ---------------- |
| 1       | john123  | john\@gmail.com  |
| 2       | maria456 | maria\@gmail.com |
| 3       | peter789 | peter\@gmail.com |`
                    }, explanations: [
                        '`user_id` is the primary key.',
                        '`username` must be unique.',
                        '`email` must also be unique.',
                        'Different users cannot register using the same username or email address.'
                    ]
                }, {
                    description: 'Example of an invalid insertion',
                    codeExample: {code: `INSERT INTO Users\nVALUES (4, 'john123', 'alex@gmail.com');`},
                    outputExample: {outputCode: `ERROR: Duplicate username.`},
                    explanation: 'The insertion fails because `john123` already exists.'
                }]
            }, {
                title: 'D. NOT NULL Constraint', definitions: [
                    'A NOT NULL constraint ensures that a column cannot contain a NULL value. ',
                    'It requires a value to be provided for that column when inserting a record, unless a default value or other database behavior supplies one.'
                ], examples: [{
                    syntax: {codeSyntax: `CREATE TABLE table_name (\n    column_name datatype NOT NULL\n);`, explanations: [
                        '**`CREATE TABLE`** - Creates a new table.',
                        '**`table_name`** - Name of the table.',
                        '**`column_name`** - Column that requires a value.',
                        '**`datatype`** - Defines the data type.',
                        '**`NOT NULL`** - Prevents NULL values.'
                    ]}, codeExamples: [
                        {code: `CREATE TABLE Customers (\n    customer_id INT PRIMARY KEY,\n    customer_name VARCHAR(50) NOT NULL,\n    address VARCHAR(100)\n);`},
                        {description: 'Insert records', code: `INSERT INTO Customers\nVALUES\n(1, 'John', 'Manila'),\n(2, 'Maria', 'Angeles City'),\n(3, 'Peter', 'Quezon City');`}
                    ], outputExample: {outputCode: `3 records inserted

| customer_id | customer_name | address      |
| ----------- | ------------- | ------------ |
| 1           | John          | Manila       |
| 2           | Maria         | Angeles City |
| 3           | Peter         | Quezon City  |`},
                    explanations: [
                        '`customer_name` is required.',
                        'The database does not accept NULL for `customer_name`.',
                        '`address` can contain NULL because it has no NOT NULL constraint.'
                    ]
                }, {
                    description: 'Example of an invalid insertion',
                    codeExample: {code: `INSERT INTO Customers\nVALUES (4, NULL, 'Cebu');`},
                    outputExample: {outputCode: `ERROR: NOT NULL constraint violation.`},
                    explanation: 'The insertion fails because the customer name is NULL.'
                }]
            }, {
                title: 'E. CHECK Constraint', definitions: [
                    'A CHECK constraint ensures that values inserted into a table satisfy a specified condition or logical expression.',
                    'It is useful for restricting values within an acceptable range or enforcing conditions between columns.'
                ], examples: [{
                    syntax: {codeSyntax: `CREATE TABLE table_name (\n    column_name datatype,\n    CHECK (condition)\n);`, explanations: [
                        '**`CREATE TABLE`** - Creates a table.',
                        '**`table_name`** - Name of the table.',
                        '**`column_name`** - Column being checked.',
                        '**`datatype`** - Defines the data type.',
                        '**`CHECK`** - Defines a condition that must be satisfied.',
                        '**`condition`** - Logical expression that evaluates to TRUE or UNKNOWN.'
                    ]}, codeExamples: [
                        {code: `CREATE TABLE Products (\n    product_id INT PRIMARY KEY,\n    product_name VARCHAR(50),\n    price DECIMAL(10,2),\n    CHECK (price > 0)\n);`},
                        {description: 'Insert records', code: `INSERT INTO Products\nVALUES\n(1, 'Laptop', 35000.00),\n(2, 'Mouse', 500.00),\n(3, 'Keyboard', 1200.00);`}
                    ], outputExample: {
                        outputCode: `3 records inserted\n
| product_id | product_name | price    |
| ---------- | ------------ | -------- |
| 1          | Laptop       | 35000.00 |
| 2          | Mouse        | 500.00   |
| 3          | Keyboard     | 1200.00  |`
                    }, explanations: [
                        '`CHECK (price > 0)` requires the price to be positive.',
                        'Prices greater than zero are accepted.',
                        'Zero and negative prices are rejected.',
                        'CHECK alone does not prohibit NULL; combine it with NOT NULL when necessary.'
                    ]
                }, {
                    description: 'Example of an invalid insertion',
                    codeExample: {code: `INSERT INTO Products\nVALUES (4, 'Monitor', -500.00);`},
                    outputExample: {outputCode: `ERROR: CHECK constraint violation.`},
                    explanation: 'The insertion fails because the price is negative.'
                }]
            }, {
                title: 'F. DEFAULT Constraint', definitions: [
                    'A DEFAULT constraint specifies a predefined value that the database automatically uses when an INSERT statement does not provide a value for a particular column.',
                    'It helps reduce repetitive input and provides consistent initial values.'
                ], example: {
                    syntax: {codeSyntax: `CREATE TABLE table_name (\n    column_name datatype DEFAULT default_value\n);`, explanations: [
                        '**`CREATE TABLE`** - Creates a table.',
                        '**`table_name`** - Name of the table.',
                        '**`column_name`** - Column receiving the default value.',
                        '**`datatype`** - Defines the data type.',
                        '**`DEFAULT`** - Specifies the automatic value.',
                        '**`default_value`** - Value supplied when the column is omitted.'
                    ]}, codeExamples: [
                        {code: `CREATE TABLE Orders (\n    order_id INT PRIMARY KEY,\n    product_name VARCHAR(50),\n    status VARCHAR(20) DEFAULT 'Pending'\n);`},
                        {description: 'Insert records', code: `INSERT INTO Orders\n(order_id, product_name)\nVALUES\n(1, 'Laptop'),\n(2, 'Mouse'),\n(3, 'Keyboard');`}
                    ], outputExample: {
                        outputCode: `3 records inserted\n
| order_id | product_name | status  |
| -------- | ------------ | ------- |
| 1        | Laptop       | Pending |
| 2        | Mouse        | Pending |
| 3        | Keyboard     | Pending |`
                    }, explanations: [
                        '`status` has a default value of `\'Pending\'`.',
                        'The INSERT statement does not specify a status.',
                        'Therefore, the database automatically supplies `\'Pending\'` for each record.',
                        '**Important:** Inserting an explicit NULL is not necessarily the same as omitting a column. A DEFAULT value generally applies when the column is omitted or the `DEFAULT` keyword is specified.'
                    ]
                }
            }
        ]
    }, {
        title: 'Additional SQL Constraint Concepts', lists: [
            {
                title: 'A. Composite PRIMARY KEY', definition: ['A composite primary key is a primary key consisting of two or more columns.',
                    'The combination of values must be unique, even if individual column values are repeated.'],
                example: {
                    syntax: {codeSyntax: `CREATE TABLE table_name (\n    column1 datatype,\n    column2 datatype,\n    PRIMARY KEY (column1, column2)\n);`},
                    codeExamples: [
                        {code: `CREATE TABLE Enrollments (\n    student_id INT,\n    course_id INT,\n    enrollment_date DATE,\n    PRIMARY KEY (student_id, course_id)\n);`},
                        {description: 'Insert records', code: `INSERT INTO Enrollments\nVALUES\n(1, 101, '2026-01-10'),\n(1, 102, '2026-01-11'),\n(2, 101, '2026-01-12');`}
                    ], outputExample: {outputCode: `| student_id | course_id | enrollment_date |\n| ---------- | --------- | --------------- |
| 1          | 101       | 2026-01-10      |\n| 1          | 102       | 2026-01-11      |\n| 2          | 101       | 2026-01-12      |`},
                    explanations: [
                        'The combination of `student_id` and `course_id` identifies each enrollment.',
                        'Student ID `1` can appear more than once because the student can enroll in different courses. However, the same student cannot enroll in the same course twice under this constraint.'
                    ]
                }
            }, {
                title: 'B. Named Constraints', definition: 'A named constraint is a constraint given a specific name using the `CONSTRAINT` keyword. It makes constraints easier to identify, modify, and remove.',
                examples: [{
                    syntax: {codeSyntax: `CONSTRAINT constraint_name\nconstraint_type (column_name)`},
                    codeExamples: [
                        {code: `CREATE TABLE Employees (
    employee_id INT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    salary DECIMAL(10,2),\n
    CONSTRAINT positive_salary
    CHECK (salary > 0)
);`}, {description: 'A valid record', code: `INSERT INTO Employees\nVALUES (1, 'John', 25000.00);`}
                    ], outputExample: {outputCode: `| employee_id | name | salary   |
| ----------- | ---- | -------- |
| 1           | John | 25000.00 |`},
                }, {
                    description: 'Invalid record', codeExample: {code: `INSERT INTO Employees\nVALUES (2, 'Maria', -5000.00);`},
                    outputExample: {outputCode: `ERROR: Check constraint 'positive_salary' violated.`},
                    explanation: 'The constraint name `positive_salary` identifies the rule that requires an employee\'s salary to be greater than zero.'
                }]
            }, {
                title: 'C. ON DELETE and ON UPDATE Actions', definitions: [
                    'These clauses are commonly used with FOREIGN KEY constraints.',
                    'They determine what happens to related child records when a referenced parent record is deleted or updated.',
                    <ul>
                        <li><code>CASCADE</code> - Automatically deletes or updates related child records.</li>
                        <li><code>SET NULL</code> - Changes the foreign key value in child records to NULL.</li>
                        <li><code>SET DEFAULT</code> - Changes the foreign key value to its default value.</li>
                        <li><code>RESTRICT</code> - Prevents the operation when dependent records exist.</li>
                        <li><code>NO ACTION</code> - Prevents the operation if referential integrity would be violated, subject to the database's constraint-checking rules.</li>
                    </ul>
                ], example: {
                    syntax: {codeSyntax: `FOREIGN KEY (column_name)\nREFERENCES parent_table (column_name)\nON DELETE CASCADE\nON UPDATE CASCADE`},
                    codeExamples: [
                        {code: `CREATE TABLE Departments (
    department_id INT PRIMARY KEY,
    department_name VARCHAR(50)
);

CREATE TABLE Employees (
    employee_id INT PRIMARY KEY,
    employee_name VARCHAR(50),
    department_id INT,

    FOREIGN KEY (department_id)
    REFERENCES Departments(department_id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
);`},
                        {description: 'Insert records', code: `INSERT INTO Departments
VALUES (1, 'IT'), (2, 'HR');

INSERT INTO Employees
VALUES
(101, 'John', 1),
(102, 'Maria', 1),
(103, 'Peter', 2);`},   
                        {description: 'Initial Employees table', code: `| employee_id | employee_name | department_id |
| ----------- | ------------- | ------------- |
| 101         | John          | 1             |
| 102         | Maria         | 1             |
| 103         | Peter         | 2             |`},
                        {description: 'Execute', code: `DELETE FROM Departments\nWHERE department_id = 1;`}
                    ], outputExample: {description: 'Employees table after deletion', outputCode: `1 parent record deleted

| employee_id | employee_name | department_id |
| ----------- | ------------- | ------------- |
| 103         | Peter         | 2             |`},
                    explanations: [
                        'Because `ON DELETE CASCADE` is specified, deleting department `1` automatically deletes employees associated with department `1`.',
                        'This maintains referential integrity without requiring a separate DELETE statement for the child records.'
                    ]
                }
            }, 
        ]
    }, {
        title: 'General Syntax for Adding and Removing Constraints', definition: 'Constraints can also be added to or removed from an existing table using `ALTER TABLE`.', lists: [
            {
                title: 'A. Adding a constraint', example: {
                    syntax: {codeSyntax: `ALTER TABLE table_name\nADD CONSTRAINT constraint_name\nconstraint_type (column_name);`},
                    codeExample: {code: `ALTER TABLE Students\nADD CONSTRAINT unique_email\nUNIQUE (email);`},
                    outputExample: {outputCode: `Table altered successfully.`},
                    explanation: 'This adds a UNIQUE constraint named `unique_email` to the existing Students table. Existing duplicate values can prevent the operation from succeeding.'
                }
            }, {
                title: 'B. Removing a constraint', example: {
                    syntax: {codeSyntax: `ALTER TABLE table_name\nDROP CONSTRAINT constraint_name;`},
                    codeExample: {code: `ALTER TABLE Students\nDROP CONSTRAINT unique_email;`},
                    outputExample: {outputCode: `Table altered successfully.`},
                    explanations: [
                        'The UNIQUE constraint named `unique_email` is removed. The column can now accept duplicate values, provided no other constraint prevents them.',
                        '**Database compatibility note:** The exact syntax for dropping constraints differs across database systems. For example, MySQL commonly uses `DROP FOREIGN KEY` for foreign keys and `DROP INDEX` for UNIQUE indexes. Always check the syntax for your database engine.'
                    ]
                }
            }, 
        ]
    }, {
        title: 'SQL Constraints Summary Cheat Sheet', definition: 'This table summarizes the six commonly taught SQL constraints.', table: {
            th: ['Constraint', 'Main purpose', 'Example syntax'], td: [
                ['PRIMARY KEY', 'Uniquely identifies each record', '`id INT PRIMARY KEY`'],
                ['FOREIGN KEY', 'Connects related tables', '`FOREIGN KEY (id) REFERENCES Parent(id)`'],
                ['UNIQUE', 'Prevents duplicate values', '`email VARCHAR(100) UNIQUE`'],
                ['NOT NULL', 'Prevents NULL values', '`name VARCHAR(50) NOT NULL`'],
                ['CHECK', 'Enforces a condition', '`CHECK (age >= 18)`'],
                ['DEFAULT', 'Supplies a predefined value', '`status VARCHAR(20) DEFAULT \'Pending\'`']
            ]
        }
    }, {
        title: 'Comparison of SQL Constraints', table: {
            th: ['Feature', 'PRIMARY KEY', 'FOREIGN KEY', 'UNIQUE', 'NOT NULL', 'CHECK', 'DEFAULT'], td: [
                ['Prevents duplicates', 'Yes', 'No, not by itself', 'Yes', 'No', 'Depends on condition', 'No'],
                ['Prevents NULL', 'Yes', 'Not necessarily', 'Depends on DBMS', 'Yes', 'Not necessarily', 'No'],
                ['Creates table relationships', 'No', 'Yes', 'No', 'No', 'No', 'No'],
                ['Automatically supplies values', 'No', 'No', 'No', 'No', 'No', 'Yes'],
                ['Can have multiple per table', 'No', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes']
            ]
        }
    }, {
        title: 'Complete SQL Constraints Example', definition: 'The following example combines several constraints in a simple school database.', lists: [
            {
                header: 'Step 1: Create the Departments table', example: {
                    codeExample: {code: `CREATE TABLE Departments (
    department_id INT PRIMARY KEY,
    department_name VARCHAR(50) NOT NULL UNIQUE
);`}
                }
            }, {
                header: 'Step 2: Create the Students table', example: {
                    codeExample: {code: `CREATE TABLE Students (
    student_id INT PRIMARY KEY,
    student_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE,
    age INT CHECK (age >= 15),
    department_id INT,
    status VARCHAR(20) DEFAULT 'Active',

    FOREIGN KEY (department_id)
    REFERENCES Departments(department_id)
);`}
                }
            }, {
                header: 'Step 3: Insert departments', example: {
                    codeExample: {code: `INSERT INTO Departments
VALUES
(1, 'Information Technology'),
(2, 'Computer Science'),
(3, 'Information Systems');`}
                }
            }, {
                header: 'Step 4: Insert students', example: {
                    codeExample: {code: `INSERT INTO Students
(student_id, student_name, email, age, department_id)
VALUES
(101, 'John', 'john@gmail.com', 20, 1),
(102, 'Maria', 'maria@gmail.com', 21, 2),
(103, 'Peter', 'peter@gmail.com', 19, 3);`}
                }
            }, {
                header: 'Step 5: Expected output', example: {
                    outputExample: {outputCode: `3 records inserted successfully\n
| student_id | student_name | email            | age | department_id | status |
| ---------- | ------------ | ---------------- | --- | ------------- | ------ |
| 101        | John         | john\@gmail.com  | 20  | 1             | Active |
| 102        | Maria        | maria\@gmail.com | 21  | 2             | Active |
| 103        | Peter        | peter\@gmail.com | 19  | 3             | Active |`, explanations: [
                        '`PRIMARY KEY` ensures every student has a unique student ID.',
                        '`NOT NULL` requires every student to have a name.',
                        '`UNIQUE` prevents students from having duplicate email addresses.',
                        '`CHECK` ensures that the student\'s age is at least 15.',
                        '`FOREIGN KEY` ensures that the department ID exists in the Departments table.',
                        '`DEFAULT` automatically assigns the status `Active` when no status is provided.'
                    ]}, explanation: 'This example demonstrates how multiple constraints work together to maintain data integrity in a relational database.'
                }
            }
        ]
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'SQL constraints are rules that control the validity and integrity of database information.',
            'PRIMARY KEY uniquely identifies each record.',
            'FOREIGN KEY establishes relationships between tables.',
            'UNIQUE prevents duplicate values.',
            'NOT NULL ensures that a column cannot contain NULL.',
            'CHECK validates data based on specified conditions.',
            'DEFAULT automatically supplies a predefined value when one is omitted.',
            'Composite primary keys use multiple columns to identify records.',
            'Named constraints make database rules easier to manage.',
            'ALTER TABLE allows developers to add or remove constraints from existing tables.'
        ]
    }, {
        title: 'References', references: [
            '[PostgreSQL – Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html?utm_source=chatgpt.com) — Covers CHECK, NOT NULL, UNIQUE, PRIMARY KEY, and FOREIGN KEY.',
            '[PostgreSQL – CREATE TABLE](https://www.postgresql.org/docs/current/sql-createtable.html?utm_source=chatgpt.com) — Explains table creation and constraint syntax.',
            '[MySQL 8.4 – CREATE TABLE](https://dev.mysql.com/doc/refman/8.4/en/create-table.html?utm_source=chatgpt.com) — Covers MySQL table definitions and constraints.',
            '[MySQL 8.4 – ALTER TABLE](https://dev.mysql.com/doc/refman/8.4/en/alter-table.html?utm_source=chatgpt.com) — Explains modifying existing tables.'
        ]
    }
]
/*
Technical note: SQL syntax and behavior can vary between MySQL, PostgreSQL, SQL Server, and SQLite. The examples above use broadly supported SQL syntax, with some behavior depending on the selected DBMS. The displayed outputs are illustrative rather than results from an executed database.
*/