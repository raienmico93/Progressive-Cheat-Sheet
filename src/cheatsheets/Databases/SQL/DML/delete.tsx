import { type Components } from "../../../../components/Documentation"

export const SQLDelete: Components[] = [
    {
        title: 'What is SQL DELETE Statement?', definitions: [
            'The **SQL DELETE statement** is a Data Manipulation Language (DML) command used to remove existing records (rows) from a table in a relational database.',
            <ul>It allows database users to delete:
                <li>A specific record from a table.</li>
                <li>Multiple records that satisfy a given condition.</li>
                <li>All records from a table while keeping the table structure intact.</li>
            </ul>,
            'The `DELETE` statement is commonly used in database management systems such as MySQL, PostgreSQL, Microsoft SQL Server, and SQLite.',
            '**Important:** The `DELETE` statement removes records, not the table itself. The table\'s columns, structure, and indexes remain intact.'
        ]
    }, {
        title: 'Basic SQL DELETE Syntax', example: {syntax: {codeSyntax: `DELETE FROM table_name
WHERE condition;`, explanations: [
            '**`DELETE`** - SQL command that removes records.',
            '**`FROM`** - Specifies the table from which records will be deleted.',
            '**`table_name`** - Name of the table containing the records.',
            '**`WHERE`** - Specifies the condition for selecting records to delete.',
            '**`condition`** - Determines which records will be deleted.',
            '**`;`** - Indicates the end of the SQL statement.'
        ]}, explanation: '**Important note:** The `WHERE` clause is optional. However, omitting it causes all records in the specified table to be deleted.'}
    }, {
        title: 'SQL DELETE Statement Examples', definition: 'For the examples below, assume that we have a table named `Students`.', example: {
            description: 'Before executing DELETE statements', outputExample: {
                description: 'Sample table: Students',
                outputCode: `| StudentID | StudentName | Age | Course |
| --------- | ----------- | --- | ------ |
| 1         | John        | 20  | BSIT   |
| 2         | Maria       | 21  | BSCS   |
| 3         | Pedro       | 22  | BSIT   |
| 4         | Ana         | 19  | BSCS   |
| 5         | Mark        | 23  | BSIT   |`
            }
        }, lists: [
            {
                title: 'A. DELETE a Specific Record', definition: 'Deletes a specific record from a table based on a given condition.', example: {
                    syntax: {codeSyntax: `DELETE FROM table_name
WHERE column_name = value;`},
                    codeExample: {code: `DELETE FROM Students
WHERE StudentID = 1;`},
                    outputExample: {outputCode: `1 row affected
                        
| StudentID | StudentName | Age | Course |
| --------- | ----------- | --- | ------ |
| 2         | Maria       | 21  | BSCS   |
| 3         | Pedro       | 22  | BSIT   |
| 4         | Ana         | 19  | BSCS   |
| 5         | Mark        | 23  | BSIT   |`, explanations: [
                        '`DELETE FROM Students` specifies the table where the record will be deleted.',
                        '`WHERE StudentID = 1` identifies the record with StudentID 1.',
                        'John is removed from the table.',
                        'The remaining records are unaffected.'
                    ]}
                }
            }, {
                title: 'B. DELETE Multiple Records Using WHERE', definition: 'Deletes multiple records that satisfy a specified condition.', example: {
                    syntax: {codeSyntax: `DELETE FROM table_name\nWHERE condition;`},
                    codeExample: {code: `DELETE FROM Students\nWHERE Course = 'BSIT';`},
                    outputExample: {outputCode: `3 rows affected
                        
| StudentID | StudentName | Age | Course |
| --------- | ----------- | --- | ------ |
| 2         | Maria       | 21  | BSCS   |
| 4         | Ana         | 19  | BSCS   |`, explanations: [
                        '`DELETE FROM Students` identifies the target table.',
                        '`WHERE Course = \'BSIT\'` selects all records belonging to BSIT.',
                        'John, Pedro, and Mark are deleted.',
                        'Only students enrolled in BSCS remain.'
                    ]}
                }
            }, {
                title: 'C. DELETE Using Comparison Operators', definition: 'Deletes records based on comparison operators such as greater than, less than, or equal to.', example: {
                    syntax: {codeSyntax: `DELETE FROM table_name\nWHERE column_name operator value;`},
                    codeExample: {code: `DELETE FROM Students\nWHERE Age > 21;`},
                    outputExample: {outputCode: `2 rows affected
                        
| StudentID | StudentName | Age | Course |
| --------- | ----------- | --- | ------ |
| 1         | John        | 20  | BSIT   |
| 2         | Maria       | 21  | BSCS   |
| 4         | Ana         | 19  | BSCS   |`, explanations: [
                        '`Age` identifies the column to evaluate.',
                        '`>` means greater than.',
                        '`21` is the comparison value.',
                        'Pedro (22) and Mark (23) are deleted because their ages are greater than 21.'
                    ]}
                }
            }, {
                title: 'D. DELETE Using AND Operator', definition: 'Deletes records only when all specified conditions are satisfied.', example: {
                    syntax: {codeSyntax: `DELETE FROM table_name\nWHERE condition1 AND condition2;`},
                    codeExample: {code: `DELETE FROM Students\nWHERE Course = 'BSIT' AND Age > 20;`},
                    outputExample: {outputCode: `2 rows affected
                        
| StudentID | StudentName | Age | Course |
| --------- | ----------- | --- | ------ |
| 1         | John        | 20  | BSIT   |
| 2         | Maria       | 21  | BSCS   |
| 4         | Ana         | 19  | BSCS   |`, explanations: [
                        'The first condition checks whether the course is BSIT.',
                        'The second condition checks whether the student\'s age is greater than 20.',
                        'Both conditions must be true.',
                        'Pedro and Mark are deleted.'
                    ]}
                }
            }, {
                title: 'E. DELETE Using OR Operator', definition: 'Deletes records when at least one of the specified conditions is satisfied.', example: {
                    syntax: {codeSyntax: `DELETE FROM table_name\nWHERE condition1 OR condition2;`},
                    codeExample: {code: `DELETE FROM Students\nWHERE Course = 'BSIT' OR Age < 20;`},
                    outputExample: {outputCode: `3 rows affected

| StudentID | StudentName | Age | Course |
| --------- | ----------- | --- | ------ |
| 2         | Maria       | 21  | BSCS   |`, explanations: [
                        'The first condition identifies students enrolled in BSIT.',
                        'The second condition identifies students younger than 20.',
                        'The `OR` operator means that either condition can be true.',
                        'John, Pedro, Ana, and Mark are deleted.'
                    ]}
                }
            }, {
                title: 'F. DELETE Using NOT Operator', definition: 'Deletes records that do not satisfy a specified condition.', example: {
                    syntax: {codeSyntax: `DELETE FROM table_name\nWHERE NOT condition;`},
                    codeExample: {code: `DELETE FROM Students\nWHERE NOT Course = 'BSIT';`},
                    outputExample: {outputCode: `2 rows affected

| StudentID | StudentName | Age | Course |
| --------- | ----------- | --- | ------ |
| 1         | John        | 20  | BSIT   |
| 3         | Pedro       | 22  | BSIT   |
| 5         | Mark        | 23  | BSIT   |`},
                    explanation: 'The `NOT` operator reverses the condition. All students who are not enrolled in BSIT are deleted.'
                }
            }, {
                title: 'G. DELETE Using IN Operator', definition: 'Deletes records whose column values match any value in a specified list.', example: {
                    syntax: {codeSyntax: `DELETE FROM table_name\nWHERE column_name IN (value1, value2);`},
                    codeExample: {code: `DELETE FROM Students\nWHERE StudentID IN (1, 3, 5);`},
                    outputExample: {outputCode: `3 rows affected

| StudentID | StudentName | Age | Course |
| --------- | ----------- | --- | ------ |
| 2         | Maria       | 21  | BSCS   |
| 4         | Ana         | 19  | BSCS   |`, explanation: 'The `IN` operator checks whether StudentID matches 1, 3, or 5. All matching records are deleted.'}
                }
            }, {
                title: 'H. DELETE Using BETWEEN Operator', definition: 'Deletes records whose values fall within a specified range, including both endpoints.', example: {
                    syntax: {codeSyntax: `DELETE FROM table_name\nWHERE column_name BETWEEN value1 AND value2;`},
                    codeExample: {code: `DELETE FROM Students\nWHERE Age BETWEEN 20 AND 22;`},
                    outputExample: {outputCode: `3 rows affected
                        
| StudentID | StudentName | Age | Course |
| --------- | ----------- | --- | ------ |
| 4         | Ana         | 19  | BSCS   |
| 5         | Mark        | 23  | BSIT   |`, explanations: [
                        '`BETWEEN 20 AND 22` specifies the age range.',
                        'The range includes 20, 21, and 22.',
                        'John, Maria, and Pedro are deleted.'
                    ]}
                }
            }, {
                title: 'I. DELETE Using LIKE Operator', definition: 'Deletes records based on a specific text pattern.', example: {
                    syntax: {codeSyntax: `DELETE FROM table_name\nWHERE column_name LIKE 'pattern';`},
                    codeExample: {code: `DELETE FROM Students\nWHERE StudentName LIKE 'A%';`},
                    outputExample: {outputCode: `1 row affected

| StudentID | StudentName | Age | Course |
| --------- | ----------- | --- | ------ |
| 1         | John        | 20  | BSIT   |
| 2         | Maria       | 21  | BSCS   |
| 3         | Pedro       | 22  | BSIT   |
| 5         | Mark        | 23  | BSIT   |`},
                    explanation: '`A%` identifies names that begin with the letter A. Therefore, Ana is deleted.'
                }
            }, {
                title: 'J. DELETE All Records', definition: 'Deletes all records from a table without deleting its structure.', example: {
                    syntax: {codeSyntax: `DELETE FROM table_name;`},
                    codeExample: {code: `DELETE FROM Students;`},
                    outputExample: {outputCode: `5 rows affected
| StudentID    | StudentName | Age | Course |
| ------------ | ----------- | --- | ------ |
| *No records* |             |     |        |`, explanations: [
                        '`DELETE FROM Students` specifies the table.',
                        'There is no `WHERE` clause to limit the deletion.',
                        'All five records are removed.',
                        'The Students table still exists and can accept new records.'
                    ]}, explanation: '**Warning:** This command can remove every record in the table. Always check the target table before executing it.'
                }
            }, {
                title: 'K. DELETE With LIMIT (MySQL)', definition: 'Deletes a limited number of records from a table.', example: {
                    syntax: {codeSyntax: `DELETE FROM table_name
WHERE condition
LIMIT number;`, explanation: 'This syntax is supported by MySQL but is not universal across database systems.'},
                    codeExample: {code: `DELETE FROM Students
WHERE Course = 'BSIT'
LIMIT 2;`},
                    outputExample: {outputCode: `2 rows affected`},
                    explanations: [
                        '`WHERE Course = \'BSIT\'` identifies eligible records.',
                        '`LIMIT 2` restricts the deletion to at most two matching records.',
                        'The exact records selected should not be assumed without an ordering rule.'
                    ]
                }
            }
        ]
    }, {
        title: 'Difference Between DELETE, TRUNCATE, and DROP', definition: 'These SQL commands are often confused because they all remove database data or structures.', table: {
            th: ['Command', 'Function', 'Table structure remains?'], td: [
                ['`DELETE`', 'Removes selected or all rows.', 'Yes'],
                ['`TRUNCATE`', 'Removes all rows from a table.', 'Yes'],
                ['`DROP`', 'Removes the entire table.', 'No']
            ]
        }, lists: [{example: {
            codeExamples: [
                {description: 'Delete selected records', code: `DELETE FROM Students
WHERE StudentID = 1;`, explanation: '`DELETE` can remove selected records using a `WHERE` clause.'},
                {description: 'Remove all records', code: `TRUNCATE TABLE Students;`, explanation: '`TRUNCATE` removes all records without selecting individual rows.'},
                {description: 'Remove the entire table', code: `DROP TABLE Students;`, explanation: '`DROP` removes the table itself, including its structure.'},
            ], explanation: 'The exact transaction, identity-reset, and foreign-key behavior of `TRUNCATE` varies by database system.'
        }}]
    }, {
        title: 'SQL DELETE Statement Cheat Sheet', table: {
            th: ['SQL syntax', 'Purpose'], td: [
                ['`DELETE FROM Students WHERE StudentID = 1;`', 'Delete a specific record'],
                ['`DELETE FROM Students WHERE Age > 21;`', 'Delete records using comparison'],
                ['`DELETE FROM Students WHERE Course = \'BSIT\';`', 'Delete records using equality'],
                ['`DELETE FROM Students WHERE Age > 20 AND Course = \'BSIT\';`', 'Delete using AND'],
                ['`DELETE FROM Students WHERE Course = \'BSIT\' OR Age < 20;`', 'Delete using OR'],
                ['`DELETE FROM Students WHERE StudentID IN (1, 3);`', 'Delete using IN'],
                ['`DELETE FROM Students WHERE Age BETWEEN 20 AND 22;`', 'Delete using BETWEEN'],
                ['`DELETE FROM Students WHERE StudentName LIKE \'A%\';`', 'Delete using LIKE'],
                ['`DELETE FROM Students WHERE NOT Course = \'BSIT\';`', 'Delete using NOT'],
                ['`DELETE FROM Students;`', 'Delete all records']
            ]
        }
    }, {
        title: 'Important Reminders When Using DELETE', definitionsOrderly: [
            'Always identify the correct table before deleting records.',
            'Use the `WHERE` clause when deleting specific records.',
            'Omitting `WHERE` deletes all records in the target table.',
            'Check the condition using a `SELECT` statement before executing DELETE.',
            'Be aware of foreign-key constraints that may prevent deletion or trigger cascading deletions.',
            'Use database transactions when appropriate so that changes can be reviewed and rolled back before committing.'
        ], example: {
            codeExamples: [
                {description: 'Example of checking records before deletion', code: `SELECT *
FROM Students
WHERE StudentID = 1;`},
                {description: 'If the returned record is the intended target, execute', code: `DELETE FROM Students
WHERE StudentID = 1;`}
            ]
        }
    }, {
        title: 'References', references: [
            '[MySQL 8.4 – DELETE Statement](https://dev.mysql.com/doc/refman/26.7/en/delete.html?utm_source=chatgpt.com) — Official MySQL documentation covering syntax, conditions, and deletion limits.',
            '[PostgreSQL – DELETE](https://www.postgresql.org/docs/current/sql-delete.html?utm_source=chatgpt.com) — Official PostgreSQL documentation covering deletion, conditions, and returned rows.',
            '[Microsoft SQL Server – DELETE Statement](https://learn.microsoft.com/en-us/sql/t-sql/statements/delete-transact-sql?utm_source=chatgpt.com) — Official Microsoft documentation covering DELETE syntax and examples.',
            '[W3Schools – SQL DELETE Statement](https://www.w3schools.com/sql/sql_delete.asp?utm_source=chatgpt.com) — Beginner-friendly explanations and sample tables.'
        ]
    }
]
/*
**Conclusion:** The SQL DELETE statement is an important DML command used to remove existing records from database tables. By using conditions and operators such as `WHERE`, `AND`, `OR`, `IN`, and `BETWEEN`, users can control which records are deleted. Understanding its syntax and proper usage helps prevent accidental data loss and supports effective database management.
**Suggested next topic:** SQL UPDATE Statement — its definitions, syntax, components, examples, outputs, and explanations. It complements DELETE because UPDATE modifies existing records instead of removing them.
*/