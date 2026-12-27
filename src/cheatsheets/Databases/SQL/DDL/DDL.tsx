/*
# **SQL DDL (Data Definition Language) – Database Research and Cheat Sheet**

## **1. Definition of SQL DDL**

**SQL DDL (Data Definition Language)** is a category of SQL commands used to create, define, modify, and remove database structures and objects.

DDL focuses on the **structure of a database**, rather than directly managing individual records.

Database structures that DDL can manage include:

- Databases
- Tables
- Columns
- Indexes
- Views
- Schemas
- Constraints

For example, if you want to create a database named `school_db`, create a table named `students`, or add a new column named `address`, you use DDL commands.

According to database documentation, DDL includes commands such as `CREATE`, `ALTER`, `DROP`, and `TRUNCATE`. The exact commands and behavior can vary between database management systems.

[image](https://www.google.com/s2/favicons?domain=https://dev.mysql.com\&sz=32)

MySQL Developer Zone+1



### **Purpose of SQL DDL**

1. Create new databases and tables.
2. Modify existing database structures.
3. Remove database objects.
4. Define relationships between tables.
5. Establish rules and restrictions using constraints.
6. Improve database organization and query performance through indexes.

## **2. Main SQL DDL Commands**

The five commonly taught DDL commands are:

# **CREATE**

Creates a new database object.

# **ALTER**

Modifies an existing database object.

# **DROP**

Removes a database object.

# **TRUNCATE**

Removes all records while keeping the table structure.

# **RENAME**

Changes the name of a database object.

## **3. SQL DDL Commands: Definitions, Syntaxes, Components, Examples, and Outputs**

The following examples use **MySQL 8.4 syntax**. This makes the examples consistent and suitable for practice in MySQL Workbench or a MySQL command-line environment.

### **A. CREATE DATABASE**

**Definition:** The `CREATE DATABASE` command creates a new database where tables and other database objects can be stored.

**Syntax:**

```
CREATE DATABASE database_name;
```

**Syntax components:**

| Component       | Description                                            |
| --------------- | ------------------------------------------------------ |
| `CREATE`        | Command used to create an object.                      |
| `DATABASE`      | Specifies that the object being created is a database. |
| `database_name` | Name assigned to the new database.                     |
| `;`             | Marks the end of the SQL statement.                    |

**Example:**

```
CREATE DATABASE school_db;
```

**Expected output:**

```
Query OK, 1 row affected
```

**Explanation:**

The command creates a database named `school_db`. It provides a location for organizing tables and storing related information.

To check the created database:

```
SHOW DATABASES;
```

**Sample output:**

```
+--------------------+
| Database           |
+--------------------+
| information_schema |
| school_db          |
| mysql              |
| performance_schema |
+--------------------+
```

The displayed databases depend on the MySQL installation.

### **B. USE DATABASE**

**Definition:** The `USE` statement selects an existing database as the default database for subsequent SQL operations.

**Syntax:**

```
USE database_name;
```

**Syntax components:**

| Component       | Description                     |
| --------------- | ------------------------------- |
| `USE`           | Selects a database.             |
| `database_name` | Name of the database to select. |
| `;`             | Ends the statement.             |

**Example:**

```
USE school_db;
```

**Expected output:**

```
Database changed
```

**Explanation:**

The command selects `school_db` as the active database. Subsequent commands, such as `CREATE TABLE`, will operate within that database unless another database is specified.

### **C. CREATE TABLE**

**Definition:** The `CREATE TABLE` command creates a new table inside a database. A table consists of columns and rows and is used to organize related information.

**Syntax:**

```
CREATE TABLE table_name (
    column1 datatype,
    column2 datatype,
    column3 datatype
);
```

**Syntax components:**

| Component            | Description                                     |
| -------------------- | ----------------------------------------------- |
| `CREATE`             | Creates a new database object.                  |
| `TABLE`              | Specifies that a table will be created.         |
| `table_name`         | Name of the new table.                          |
| `column1`, `column2` | Names of the table columns.                     |
| `datatype`           | Defines the type of data each column can store. |
| `( )`                | Contains the column definitions.                |
| `,`                  | Separates column definitions.                   |

**Example:**

```
CREATE TABLE students (
    student_id INT,
    first_name VARCHAR(50),
    last_name VARCHAR(50),
    age INT,
    email VARCHAR(100)
);
```

**Expected output:**

```
Query OK, 0 rows affected
```

**Explanation:**

The command creates a table named `students` containing five columns.

| Column       | Data type    | Purpose                                     |
| ------------ | ------------ | ------------------------------------------- |
| `student_id` | INT          | Stores the student's identification number. |
| `first_name` | VARCHAR(50)  | Stores the first name.                      |
| `last_name`  | VARCHAR(50)  | Stores the last name.                       |
| `age`        | INT          | Stores the student's age.                   |
| `email`      | VARCHAR(100) | Stores the email address.                   |

To view the table structure:

```
DESCRIBE students;
```

**Sample output:**

```
+------------+--------------+------+-----+---------+
| Field      | Type         | Null | Key | Default |
+------------+--------------+------+-----+---------+
| student_id | int          | YES  |     | NULL    |
| first_name | varchar(50)  | YES  |     | NULL    |
| last_name  | varchar(50)  | YES  |     | NULL    |
| age        | int          | YES  |     | NULL    |
| email      | varchar(100) | YES  |     | NULL    |
+------------+--------------+------+-----+---------+
```

The `DESCRIBE` command displays the table structure, including column names, data types, and constraints.

### **D. ALTER TABLE**

**Definition:** The `ALTER TABLE` command modifies the structure of an existing table. It can add, modify, rename, or remove columns and constraints.

**Common syntax:**

Add a column:

```
ALTER TABLE table_name
ADD column_name datatype;
```

Modify a column:

```
ALTER TABLE table_name
MODIFY COLUMN column_name new_datatype;
```

Rename a column:

```
ALTER TABLE table_name
RENAME COLUMN old_name TO new_name;
```

Remove a column:

```
ALTER TABLE table_name
DROP COLUMN column_name;
```

**Syntax components:**

| Component       | Description                      |
| --------------- | -------------------------------- |
| `ALTER`         | Modifies an existing object.     |
| `TABLE`         | Specifies the table to modify.   |
| `table_name`    | Name of the existing table.      |
| `ADD`           | Adds a new column or constraint. |
| `MODIFY COLUMN` | Changes a column definition.     |
| `RENAME COLUMN` | Changes a column name.           |
| `DROP COLUMN`   | Removes a column.                |

**Example 1: Adding a column**

```
ALTER TABLE students
ADD address VARCHAR(150);
```

**Expected output:**

```
Query OK, 0 rows affected
```

**Explanation:**

Adds a new column named `address` with a maximum character length of 150.

**Example 2: Modifying a column**

```
ALTER TABLE students
MODIFY COLUMN first_name VARCHAR(100);
```

**Expected output:**

```
Query OK, 0 rows affected
```

**Explanation:**

Changes the maximum length of the `first_name` column from 50 to 100 characters.

**Example 3: Renaming a column**

```
ALTER TABLE students
RENAME COLUMN address TO home_address;
```

**Expected output:**

```
Query OK, 0 rows affected
```

**Explanation:**

Changes the column name from `address` to `home_address`.

**Example 4: Dropping a column**

```
ALTER TABLE students
DROP COLUMN home_address;
```

**Expected output:**

```
Query OK, 0 rows affected
```

**Explanation:**

Removes the `home_address` column from the table structure. Any data stored in that column is also removed.

### **E. DROP TABLE**

**Definition:** The `DROP TABLE` command permanently removes an existing table, including its structure and stored records.

**Syntax:**

```
DROP TABLE table_name;
```

**Syntax components:**

| Component    | Description                     |
| ------------ | ------------------------------- |
| `DROP`       | Removes a database object.      |
| `TABLE`      | Specifies the object to remove. |
| `table_name` | Name of the table to delete.    |

**Example:**

```
DROP TABLE students;
```

**Expected output:**

```
Query OK, 0 rows affected
```

**Explanation:**

The command completely removes the `students` table from the database. Its columns, structure, and stored records are deleted.

To verify:

```
SHOW TABLES;
```

**Sample output:**

```
Empty set
```

The output indicates that there are no tables remaining in the selected database.

**Important:** `DROP TABLE` is different from `DELETE`. `DROP TABLE` removes the entire table, while `DELETE` removes records without removing the table structure.

### **F. TRUNCATE TABLE**

**Definition:** The `TRUNCATE TABLE` command removes all records from an existing table while preserving its table structure and columns.

**Syntax:**

```
TRUNCATE TABLE table_name;
```

**Syntax components:**

| Component    | Description                       |
| ------------ | --------------------------------- |
| `TRUNCATE`   | Removes all records from a table. |
| `TABLE`      | Specifies the target object.      |
| `table_name` | Name of the table to empty.       |

**Example:**

First, create a table:

```
CREATE TABLE students (
    student_id INT,
    first_name VARCHAR(50),
    age INT
);
```

Insert sample records (this is a DML operation):

```
INSERT INTO students VALUES
(1, 'John', 20),
(2, 'Mary', 21),
(3, 'Peter', 19);
```

Check the records:

```
SELECT * FROM students;
```

**Sample output:**

```
+------------+------------+-----+
| student_id | first_name | age |
+------------+------------+-----+
| 1          | John       | 20  |
| 2          | Mary       | 21  |
| 3          | Peter      | 19  |
+------------+------------+-----+
```

Now execute:

```
TRUNCATE TABLE students;
```

**Expected output:**

```
Query OK, 0 rows affected
```

Check the table again:

```
SELECT * FROM students;
```

**Output:**

```
Empty set
```

**Explanation:**

All three student records have been removed. However, the `students` table still exists with its original columns.

To verify its structure:

```
DESCRIBE students;
```

**Important:** In MySQL, `TRUNCATE TABLE` is a DDL operation, resets an `AUTO_INCREMENT` counter, and causes an implicit commit. It is not equivalent to deleting records individually.

[image](https://www.google.com/s2/favicons?domain=https://dev.mysql.com\&sz=32)

MySQL Developer Zone+1



### **G. RENAME TABLE**

**Definition:** The `RENAME TABLE` command changes the name of an existing table without changing its stored records or column definitions.

**Syntax:**

```
RENAME TABLE old_table_name TO new_table_name;
```

**Syntax components:**

| Component        | Description                             |
| ---------------- | --------------------------------------- |
| `RENAME`         | Changes an object's name.               |
| `TABLE`          | Specifies that a table will be renamed. |
| `old_table_name` | Current name of the table.              |
| `TO`             | Introduces the new name.                |
| `new_table_name` | New name assigned to the table.         |

**Example:**

```
RENAME TABLE students TO college_students;
```

**Expected output:**

```
Query OK, 0 rows affected
```

Check the table names:

```
SHOW TABLES;
```

**Sample output:**

```
+------------------------+
| Tables_in_school_db    |
+------------------------+
| college_students       |
+------------------------+
```

**Explanation:**

The table previously named `students` is now named `college_students`. Its existing records and columns remain intact.

### **H. CREATE INDEX**

**Definition:** The `CREATE INDEX` command creates an index on one or more table columns to help the database locate records more efficiently.

**Syntax:**

```
CREATE INDEX index_name
ON table_name (column_name);
```

**Syntax components:**

| Component     | Description                                     |
| ------------- | ----------------------------------------------- |
| `CREATE`      | Creates a database object.                      |
| `INDEX`       | Specifies an index.                             |
| `index_name`  | Name assigned to the index.                     |
| `ON`          | Specifies the table where the index is created. |
| `table_name`  | Name of the target table.                       |
| `column_name` | Column on which the index is created.           |

**Example:**

```
CREATE INDEX idx_student_name
ON students (first_name);
```

**Expected output:**

```
Query OK, 0 rows affected
```

**Explanation:**

Creates an index named `idx_student_name` on the `first_name` column of the `students` table.

The index can help improve searches involving that column, although the actual performance benefit depends on the query and table size.

To view the index:

```
SHOW INDEX FROM students;
```

**Sample output (simplified):**

```
+-------+-------------------+-------------------+
| Table | Key_name          | Column_name       |
+-------+-------------------+-------------------+
| students | idx_student_name | first_name      |
+-------+-------------------+-------------------+
```

### **I. DROP INDEX**

**Definition:** The `DROP INDEX` command removes an existing index from a table without deleting the table or its records.

**Syntax:**

```
DROP INDEX index_name
ON table_name;
```

**Syntax components:**

| Component    | Description                               |
| ------------ | ----------------------------------------- |
| `DROP`       | Removes an existing database object.      |
| `INDEX`      | Specifies the index to remove.            |
| `index_name` | Name of the index to delete.              |
| `ON`         | Specifies the table containing the index. |
| `table_name` | Name of the target table.                 |

**Example:**

```
DROP INDEX idx_student_name
ON students;
```

**Expected output:**

```
Query OK, 0 rows affected
```

**Explanation:**

Removes the index named `idx_student_name`. The `students` table and its records remain unchanged, but the index is no longer available to assist queries.

### **J. CREATE VIEW**

**Definition:** The `CREATE VIEW` command creates a virtual table based on the result of a SQL query. A view presents selected information from one or more existing tables.

**Syntax:**

```
CREATE VIEW view_name AS
SELECT column1, column2
FROM table_name;
```

**Syntax components:**

| Component   | Description                             |
| ----------- | --------------------------------------- |
| `CREATE`    | Creates a new database object.          |
| `VIEW`      | Specifies that a view will be created.  |
| `view_name` | Name assigned to the view.              |
| `AS`        | Introduces the query defining the view. |
| `SELECT`    | Specifies the columns to display.       |
| `FROM`      | Identifies the source table.            |

**Example:**

Suppose the `students` table contains:

| student_id | first_name | age |
| ---------- | ---------- | --- |
| 1          | John       | 20  |
| 2          | Mary       | 21  |
| 3          | Peter      | 19  |

Create a view:

```
CREATE VIEW student_names AS
SELECT student_id, first_name
FROM students;
```

**Expected output:**

```
Query OK, 0 rows affected
```

To display the view:

```
SELECT * FROM student_names;
```

**Sample output:**

```
+------------+------------+
| student_id | first_name |
+------------+------------+
| 1          | John       |
| 2          | Mary       |
| 3          | Peter      |
+------------+------------+
```

**Explanation:**

The view named `student_names` displays only the `student_id` and `first_name` columns.

It does not create an independent copy of the displayed records. A regular view stores its defining query and retrieves data from its underlying tables.

### **K. DROP VIEW**

**Definition:** The `DROP VIEW` command removes an existing view from the database without deleting its underlying tables.

**Syntax:**

```
DROP VIEW view_name;
```

**Syntax components:**

| Component   | Description                     |
| ----------- | ------------------------------- |
| `DROP`      | Removes a database object.      |
| `VIEW`      | Specifies the object to remove. |
| `view_name` | Name of the view to delete.     |

**Example:**

```
DROP VIEW student_names;
```

**Expected output:**

```
Query OK, 0 rows affected
```

**Explanation:**

Removes the `student_names` view. The original `students` table and its records remain unchanged.

## **4. SQL Constraints Used in DDL**

**Definition:** Constraints are rules applied to database columns or tables to control the type of information that can be stored and maintain data accuracy and integrity.

Constraints are commonly defined when creating or modifying tables.

### **Common SQL Constraints**

| Constraint    | Definition                                                       |
| ------------- | ---------------------------------------------------------------- |
| `PRIMARY KEY` | Uniquely identifies each record in a table.                      |
| `FOREIGN KEY` | Establishes a relationship with a key in another table.          |
| `NOT NULL`    | Prevents a column from storing NULL values.                      |
| `UNIQUE`      | Prevents duplicate values in a column or combination of columns. |
| `DEFAULT`     | Assigns a default value when no value is provided.               |
| `CHECK`       | Restricts values according to a specified condition.             |

### **A. PRIMARY KEY**

**Syntax:**

```
column_name INT PRIMARY KEY
```

**Example:**

```
CREATE TABLE students (
    student_id INT PRIMARY KEY,
    first_name VARCHAR(50)
);
```

**Expected output:**

```
Query OK, 0 rows affected
```

**Explanation:** The `student_id` column uniquely identifies each student. Duplicate or NULL primary key values are not allowed.

### **B. FOREIGN KEY**

**Syntax:**

```
FOREIGN KEY (column_name)
REFERENCES parent_table(parent_column)
```

**Example:**

```
CREATE TABLE courses (
    course_id INT PRIMARY KEY,
    course_name VARCHAR(100)
);

CREATE TABLE enrollments (
    enrollment_id INT PRIMARY KEY,
    course_id INT,
    FOREIGN KEY (course_id)
        REFERENCES courses(course_id)
);
```

**Expected output:**

```
Query OK, 0 rows affected
Query OK, 0 rows affected
```

**Explanation:** The `course_id` in the `enrollments` table references the `course_id` in the `courses` table. This establishes a relationship between the two tables and enforces referential integrity.

### **C. NOT NULL**

**Syntax:**

```
column_name datatype NOT NULL
```

**Example:**

```
CREATE TABLE employees (
    employee_id INT,
    employee_name VARCHAR(100) NOT NULL
);
```

**Expected output:**

```
Query OK, 0 rows affected
```

**Explanation:** The `employee_name` column must contain a value. It cannot be NULL.

### **D. UNIQUE**

**Syntax:**

```
column_name datatype UNIQUE
```

**Example:**

```
CREATE TABLE users (
    user_id INT PRIMARY KEY,
    email VARCHAR(100) UNIQUE
);
```

**Expected output:**

```
Query OK, 0 rows affected
```

**Explanation:** Each email address must be unique. Two users cannot have the same non-NULL email address.

### **E. DEFAULT**

**Syntax:**

```
column_name datatype DEFAULT default_value
```

**Example:**

```
CREATE TABLE products (
    product_id INT PRIMARY KEY,
    product_name VARCHAR(100),
    status VARCHAR(20) DEFAULT 'Available'
);
```

**Expected output:**

```
Query OK, 0 rows affected
```

**Explanation:** If a product is created without specifying its status, MySQL assigns `Available` as the default value.

### **F. CHECK**

**Syntax:**

```
column_name datatype CHECK (condition)
```

**Example:**

```
CREATE TABLE applicants (
    applicant_id INT PRIMARY KEY,
    age INT CHECK (age >= 18)
);
```

**Expected output:**

```
Query OK, 0 rows affected
```

**Explanation:** The `CHECK` constraint requires the age to be at least 18. MySQL enforces this constraint for supported versions and properly enforced definitions.

## **5. Common SQL Data Types Used in DDL**

**Definition:** Data types specify what kind of information a database column can store.

| Data type       | Description                      | Example                 |
| --------------- | -------------------------------- | ----------------------- |
| `INT`           | Whole numbers                    | `25`                    |
| `BIGINT`        | Large whole numbers              | `9000000000`            |
| `DECIMAL(10,2)` | Exact decimal numbers            | `1500.50`               |
| `FLOAT`         | Approximate decimal numbers      | `25.75`                 |
| `CHAR(10)`      | Fixed-length character string    | `'ABC'`                 |
| `VARCHAR(100)`  | Variable-length character string | `'John'`                |
| `TEXT`          | Longer text values               | `'Student information'` |
| `DATE`          | Date values                      | `'2026-12-17'`          |
| `TIME`          | Time values                      | `'14:30:00'`            |
| `DATETIME`      | Date and time values             | `'2026-12-17 14:30:00'` |
| `BOOLEAN`       | True or false representation     | `TRUE`                  |

**Example:**

```
CREATE TABLE employees (
    employee_id INT,
    employee_name VARCHAR(100),
    salary DECIMAL(10,2),
    birth_date DATE,
    is_active BOOLEAN
);
```

**Expected output:**

```
Query OK, 0 rows affected
```

**Explanation:** The command creates an employee table with five columns, each having a different data type based on the information it stores.

## **6. SQL DDL Cheat Sheet – Quick Reference**

This table summarizes the most important DDL commands and their syntax.

| Command         | Syntax                                        | Function             |
| --------------- | --------------------------------------------- | -------------------- |
| CREATE DATABASE | `CREATE DATABASE db_name;`                    | Creates a database.  |
| USE             | `USE db_name;`                                | Selects a database.  |
| CREATE TABLE    | `CREATE TABLE table_name (...);`              | Creates a table.     |
| ALTER TABLE     | `ALTER TABLE table_name ADD column datatype;` | Adds a column.       |
| DROP TABLE      | `DROP TABLE table_name;`                      | Removes a table.     |
| TRUNCATE TABLE  | `TRUNCATE TABLE table_name;`                  | Removes all records. |
| RENAME TABLE    | `RENAME TABLE old_name TO new_name;`          | Renames a table.     |
| CREATE INDEX    | `CREATE INDEX idx ON table_name(column);`     | Creates an index.    |
| DROP INDEX      | `DROP INDEX idx ON table_name;`               | Removes an index.    |
| CREATE VIEW     | `CREATE VIEW view_name AS SELECT ...;`        | Creates a view.      |
| DROP VIEW       | `DROP VIEW view_name;`                        | Removes a view.      |

## **7. Differences Between DDL and Other SQL Languages**

SQL commands are commonly categorized into several groups according to their functions.

| Category | Complete name                | Purpose                                 | Common commands               |
| -------- | ---------------------------- | --------------------------------------- | ----------------------------- |
| DDL      | Data Definition Language     | Defines database structures.            | CREATE, ALTER, DROP, TRUNCATE |
| DML      | Data Manipulation Language   | Inserts, modifies, and deletes records. | INSERT, UPDATE, DELETE        |
| DQL      | Data Query Language          | Retrieves information.                  | SELECT                        |
| DCL      | Data Control Language        | Controls database permissions.          | GRANT, REVOKE                 |
| TCL      | Transaction Control Language | Manages database transactions.          | COMMIT, ROLLBACK, SAVEPOINT   |

**Example comparison:**

```
-- DDL
CREATE TABLE students (
    student_id INT,
    name VARCHAR(50)
);

-- DML
INSERT INTO students
VALUES (1, 'John');

-- DQL
SELECT * FROM students;

-- DML
UPDATE students
SET name = 'Mary'
WHERE student_id = 1;

-- DML
DELETE FROM students
WHERE student_id = 1;
```

**Explanation:**

- `CREATE TABLE` creates the structure.
- `INSERT` adds a record.
- `SELECT` retrieves records.
- `UPDATE` modifies a record.
- `DELETE` removes a record.

The distinction is that DDL manages database structures, while DML manages the actual records stored within those structures.

## **8. Differences Between DROP, TRUNCATE, and DELETE**

These three commands are often confused because they all involve removing data.

| Feature                        | DROP             | TRUNCATE      | DELETE               |
| ------------------------------ | ---------------- | ------------- | -------------------- |
| SQL category                   | DDL              | DDL           | DML                  |
| Removes records                | Yes              | Yes, all      | Yes, selected or all |
| Removes table structure        | Yes              | No            | No                   |
| Supports `WHERE`               | No               | No            | Yes                  |
| Can remove selected records    | No               | No            | Yes                  |
| Resets AUTO_INCREMENT in MySQL | Table is removed | Yes           | Generally no         |
| Main purpose                   | Remove a table   | Empty a table | Remove records       |

**Example:**

```
DROP TABLE students;
```

Removes the entire table.

```
TRUNCATE TABLE students;
```

Removes all records but keeps the table.

```
DELETE FROM students
WHERE student_id = 1;
```

Removes only the record with student ID 1.

**Important:** MySQL DDL statements such as `DROP` and `TRUNCATE` have transaction behavior different from ordinary DML statements. Do not assume that a rollback can restore their effects.

[image](https://www.google.com/s2/favicons?domain=https://dev.mysql.com\&sz=32)

MySQL Developer Zone+1



## **9. Complete SQL DDL Practical Example**

**Scenario:** Create a school database containing a students table, modify its structure, and create an index.

The following SQL script demonstrates the commands in sequence.

```

-- STEP 1: Create a database
CREATE DATABASE school_db;

-- STEP 2: Select the database
USE school_db;

-- STEP 3: Create a students table
CREATE TABLE students (
    student_id INT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    age INT,
    email VARCHAR(100) UNIQUE
);

-- STEP 4: Add a new column
ALTER TABLE students
ADD address VARCHAR(150);

-- STEP 5: Modify a column
ALTER TABLE students
MODIFY COLUMN first_name VARCHAR(100);

-- STEP 6: Create an index
CREATE INDEX idx_last_name
ON students(last_name);

-- STEP 7: Display the table structure
DESCRIBE students;

-- STEP 8: Display the indexes
SHOW INDEX FROM students;

```

### **Expected output for Step 7**

```
+------------+--------------+------+-----+---------+
| Field      | Type         | Null | Key | Default |
+------------+--------------+------+-----+---------+
| student_id | int          | NO   | PRI | NULL    |
| first_name | varchar(100) | NO   |     | NULL    |
| last_name  | varchar(50)  | NO   |     | NULL    |
| age        | int          | YES  |     | NULL    |
| email      | varchar(100) | YES  | UNI | NULL    |
| address    | varchar(150) | YES  |     | NULL    |
+------------+--------------+------+-----+---------+
```

### **Explanation of the final structure**

| Column     | Data type    | Constraint  |
| ---------- | ------------ | ----------- |
| student_id | INT          | PRIMARY KEY |
| first_name | VARCHAR(100) | NOT NULL    |
| last_name  | VARCHAR(50)  | NOT NULL    |
| age        | INT          | None        |
| email      | VARCHAR(100) | UNIQUE      |
| address    | VARCHAR(150) | None        |

The script demonstrates how DDL commands create a database, define a table, modify columns, apply constraints, and create an index.

## **10. Key Takeaways**

1. SQL DDL stands for Data Definition Language.
2. DDL is used to define and manage database structures.
3. `CREATE` creates database objects.
4. `ALTER` modifies existing database structures.
5. `DROP` permanently removes database objects.
6. `TRUNCATE` removes all records while preserving the table structure.
7. `RENAME` changes the name of a table.
8. `CREATE INDEX` creates an index to help improve data retrieval.
9. Constraints enforce rules and maintain data integrity.
10. Data types determine what information a column can store.
11. DDL differs from DML because DDL manages structures, while DML manages records.

## **11. References and Further Reading**

These official documentation sources provide additional information about SQL DDL.

1. [MySQL 8.4 – Data Definition Statements](https://dev.mysql.com/doc/refman/8.4/en/sql-data-definition-statements.html?utm_source=chatgpt.com) — Official MySQL documentation covering CREATE, ALTER, DROP, RENAME, and TRUNCATE.
2. [MySQL 8.4 – SQL Statements](https://dev.mysql.com/doc/refman/8.4/en/sql-statements.html?utm_source=chatgpt.com) — Reference for SQL statement categories and syntax.
3. [Oracle Database – Types of SQL Statements](https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Types-of-SQL-Statements.html?source=:so:tw:or:awr:ocl:+:ow:ms:pt::\&utm_source=chatgpt.com) — Explanation of DDL and other SQL statement categories.
4. [PostgreSQL 18 – SQL Commands](https://www.postgresql.org/docs/current/sql-commands.html?utm_source=chatgpt.com) — Reference for SQL commands and database object management.
*/