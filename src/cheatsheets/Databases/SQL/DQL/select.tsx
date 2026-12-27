import { type Components } from "../../../../components/Documentation"
// import { allEntities } from "../entities"

export const SQLSelect: Components[] = [
    {
        title: 'What is SQL Selecting Data?', definitions: [
            '**SQL Selecting Data** refers to the process of retrieving information stored in a database using the SQL `SELECT` statement.',
            'The `SELECT` statement is one of the most commonly used SQL commands.',
            'It allows users to retrieve specific columns, entire records, or filtered information from one or more database tables without modifying the original stored data.',
            <><ul>Purpose of selecting data:
                <li>Retrieve information from database tables.</li>
                <li>Display specific columns or records.</li>
                <li>Filter records based on conditions.</li>
                <li>Sort retrieved information.</li>
                <li>Group records and calculate summaries.</li>
                <li>Combine information from multiple tables.</li>
            </ul></>,
            'The SQL `SELECT` statement retrieves rows from tables or views.'
        ]
    }, {
        title: 'Basic SQL SELECT Syntax', example: {
            syntax: {description: 'General syntax', codeSyntax: `SELECT column_name\nFROM table_name;`, explanations: [
                '**`SELECT`** - Specifies the data or columns to retrieve.',
                '**`column_name`** - Identifies the column to display.',
                '**`FROM`** - Specifies the source table.',
                '**`table_name`** - Identifies the database table containing the data.',
                '**`;`** - Marks the end of the SQL statement.'
            ]},
            codeExamples: [
                {description: 'Sample table: `students`', code: `| student_id | name  | age |\n| ---------- | ----- | --- |\n| 1          | John  | 20  |
| 2          | Maria | 19  |\n| 3          | James | 21  |\n| 4          | Anna  | 18  |`}, 
                {code: `SELECT name\nFROM students;`}, 
            ],
            outputExample: {outputCode: `| name  |\n| ----- |\n| John  |\n| Maria |\n| James |\n| Anna  |`},
            explanations: [
                '`SELECT name` tells SQL to retrieve only the `name` column.',
                '`FROM students` identifies the table where the information is stored.',
                'The result displays the names of all students without displaying their IDs or ages.'
            ]
        }
    }, {
        title: 'Common SQL SELECT Statements and Clauses', lists: [
            {
                title: 'SELECT * – Retrieve All Columns', definition: 'The asterisk (`*`) is a wildcard that tells SQL to retrieve all columns from a specified table.', example: {
                    syntax: {codeSyntax: `SELECT *\nFROM table_name;`},
                    codeExample: {code: `SELECT *\nFROM students;`},
                    outputExample: {outputCode: `| student_id | name  | age |
| ---------- | ----- | --- |
| 1          | John  | 20  |
| 2          | Maria | 19  |
| 3          | James | 21  |
| 4          | Anna  | 18  |`},
                    explanations: [
                        '`SELECT *` retrieves every column.',
                        '`FROM students` specifies the source table.',
                        'The output contains all columns and records in the table.'
                    ]
                }
            }, {
                title: 'SELECT Specific Columns', definition: 'Retrieves only the selected columns from a database table.', example: {
                    syntax: {codeSyntax: `SELECT column1, column2\nFROM table_name;`},
                    codeExample: {code: `SELECT name, age\nFROM students;`},
                    outputExample: {outputCode: `| name  | age |\n| ----- | --- |\n| John  | 20  |\n| Maria | 19  |\n| James | 21  |\n| Anna  | 18  |`},
                    explanation: 'The query retrieves only the `name` and `age` columns. The `student_id` column is excluded from the result.'
                }
            }, {
                title: 'DISTINCT – Retrieve Unique Values', definition: 'The `DISTINCT` keyword removes duplicate rows from the selected result.', example: {
                    syntax: {codeSyntax: `SELECT DISTINCT column_name\nFROM table_name;`},
                    codeExamples: [
                        {description: 'Suppose a table named `students` contains', code: `| student_id | name  | course |
| ---------- | ----- | ------ |
| 1          | John  | BSIT   |
| 2          | Maria | BSCS   |
| 3          | James | BSIT   |
| 4          | Anna  | BSCS   |`}, 
                        {description: 'SQL statement', code: `SELECT DISTINCT course\nFROM students;`}
                    ], outputExample: {outputCode: `| course |\n| ------ |\n| BSIT   |\n| BSCS   |`},
                    explanation: 'The `DISTINCT` keyword removes duplicate course values. Instead of displaying BSIT and BSCS multiple times, each course appears only once.'
                }
            }, 
        ]
    }, {
        title: 'SQL SELECT Syntax Summary', definition: 'The following table provides a quick reference to the commonly used SQL statements and clauses.', table: {
            th: ['SQL statement / clause', 'Syntax', 'Purpose'], td: [
                ['SELECT', 'SELECT name FROM students;', 'Retrieve selected columns.'],
                ['SELECT *', 'SELECT * FROM students;', 'Retrieve all columns.'],
                ['DISTINCT', 'SELECT DISTINCT course', 'Remove duplicate results.'],
            ]
        }
    }, {
        title: 'Complete SQL SELECT Example', definition: '**Scenario:** A school wants to retrieve student records, identify students with grades of at least 85, and arrange them from highest to lowest grade.', lists: [
            {
                header: 'Step 1: Create a database table', example: {codeExample: {code: `CREATE TABLE students (
    student_id INT,
    name VARCHAR(50),
    course VARCHAR(20),
    age INT,
    grade DECIMAL(5,2)
);`}}
            }, {
                header: 'Step 2: Insert sample records', example: {codeExample: {code: `
INSERT INTO students
    (student_id, name, course, age, grade)
VALUES
    (1, 'John', 'BSIT', 20, 90),
    (2, 'Maria', 'BSCS', 19, 85),
    (3, 'James', 'BSIT', 21, 95),
    (4, 'Anna', 'BSCS', 18, 80),
    (5, 'Peter', 'BSBA', 20, 88);`}}
            }, {
                header: 'Step 3: Retrieve students', 
                example: {
                    codeExample: {code: `SELECT name, course, grade\nFROM students;`, explanations: [
                        '`SELECT name, course, grade` retrieves three specific columns.',
                        '`FROM students` identifies the source table.'
                    ]},
                    outputExample: {outputCode: `| student_id | name  | course | age | grade |
| ---------- | ----- | ------ | --- | ----- |
| 1          | John  | BSIT   | 20  | 90    |
| 2          | Maria | BSCS   | 19  | 85    |
| 3          | James | BSIT   | 21  | 95    |
| 4          | Anna  | BSCS   | 18  | 80    |
| 5          | Peter | BSBA   | 20  | 88    |`},
                    explanation: '**Result:** Anna is excluded because her grade is 80. The remaining four students are displayed in descending grade order.'
                }
            }, 
        ]
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'SQL Selecting Data uses the `SELECT` statement to retrieve information from a database.',
            'The `FROM` clause identifies the table where the data is stored.',
            'The asterisk (`*`) retrieves all columns.',
            'Specific column names retrieve only the information needed.',
            'The `DISTINCT` keyword removes duplicate results.',
        ]
    }, {
        title: 'References', references: [
            '[MySQL 8.4 – SELECT Statement](https://dev.mysql.com/doc/refman/8.4/en/select.html?utm_source=chatgpt.com) – SELECT syntax, WHERE, GROUP BY, HAVING, ORDER BY, and LIMIT.',
            '[PostgreSQL 18 – SELECT](https://www.postgresql.org/docs/current/sql-select.htm?utm_source=chatgpt.com) – Complete SELECT syntax and query processing.',
            '[PostgreSQL – WHERE, GROUP BY, and HAVING](https://www.postgresql.org/docs/current/sql-select.html?utm_source=chatgpt.com) – Filtering and grouping records.'
        ]
    }
]