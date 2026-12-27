import { type Components } from "../../../../components/Documentation"

export const SQLUpdate: Components[] = [
    {
        title: 'What is SQL UPDATE Statement?', definitions: [
            'The **SQL UPDATE statement** is a Data Manipulation Language (DML) command used to modify or change existing records in a database table.',
            'It allows users to update one or more columns in existing rows without creating a new record or deleting the existing record.',
            <ul>The UPDATE statement is commonly used to:
                <li>Change a student's name or address.</li>
                <li>Update an employee's salary.</li>
                <li>Modify a product's price.</li>
                <li>Change a customer's contact information.</li>
                <li>Update the status of an order.</li>
                <li>Modify multiple records that meet a specified condition.</li>
            </ul>,
            '**Purpose:** The SQL UPDATE statement keeps database records accurate and up to date by modifying existing information.'
        ]
    }, {
        title: 'Basic SQL UPDATE Syntax', example: {syntax: {codeSyntax: `UPDATE table_name
SET column1 = value1,
    column2 = value2
WHERE condition;`, explanations: [
            '**`UPDATE`** - SQL command that specifies that existing records will be modified.',
            '**`table_name`** - Name of the database table containing the records to update.',
            '**`SET`** - Specifies which columns will be modified and their new values.',
            '**`column1`** - Name of the first column to update.',
            '**`value1`** - New value assigned to the first column.',
            '**`column2`** - Name of another column to update.',
            '**`value2`** - New value assigned to the second column.',
            '**`WHERE`** - Specifies the condition that determines which records will be updated.',
            '**`condition`** - Expression used to identify the records that should be modified.',
            '**`;`** - Terminates the SQL statement.'
        ]}, explanation: '**Important:** The `WHERE` clause is optional in SQL syntax, but omitting it updates every row in the specified table.'}
    }, {
        title: 'Examples of SQL UPDATE Statement', definition: 'The following examples demonstrate different ways to use the UPDATE statement.',
        example: {
            description: 'For consistency, the examples use a `students` table, before updating.', outputExample: {
                description: 'Sample table: students',
                outputCode: `| student_id | name  | age | course | city      |
| ---------- | ----- | --- | ------ | --------- |
| 1          | John  | 20  | BSIT   | Angeles   |
| 2          | Maria | 21  | BSCS   | Mabalacat |
| 3          | Peter | 19  | BSIT   | Mexico    |
| 4          | Anna  | 22  | BSBA   | Angeles   |
| 5          | James | 20  | BSCS   | Porac     |`
            }
        }, lists: [
            {
                title: 'A. UPDATE a Single Column', definition: 'Updates only one column in a specific record.', example: {
                    syntax: {codeSyntax: `UPDATE table_name
SET column_name = new_value
WHERE condition;`},
                    codeExample: {code: `UPDATE students
SET city = 'San Fernando'
WHERE student_id = 1;`},
                    outputExample: {outputCode: `| student_id | name  | age | course | city         |
| ---------- | ----- | --- | ------ | ------------ |
| 1          | John  | 20  | BSIT   | San Fernando |
| 2          | Maria | 21  | BSCS   | Mabalacat    |
| 3          | Peter | 19  | BSIT   | Mexico       |
| 4          | Anna  | 22  | BSBA   | Angeles      |
| 5          | James | 20  | BSCS   | Porac        |

1 row affected`, explanations: [
                        '`UPDATE students` identifies the table to modify.',
                        '`SET city = \'San Fernando\'` changes the city column.',
                        '`WHERE student_id = 1` identifies John\'s record.',
                        'Only John\'s city is changed. The other records remain unchanged.'
                    ]}, 
                }
            }, {
                title: 'B. UPDATE Multiple Columns', definition: 'Updates two or more columns in a particular record using a single UPDATE statement.', example: {
                    syntax: {codeSyntax: `UPDATE table_name
SET column1 = value1,
    column2 = value2
WHERE condition;`},
                    codeExample: {code: `UPDATE students
SET age = 22,
    course = 'BSCS'
WHERE student_id = 1;`},
                    outputExample: {outputCode: `| student_id | name  | age | course | city         |
| ---------- | ----- | --- | ------ | ------------ |
| 1          | John  | 22  | BSCS   | San Fernando |
| 2          | Maria | 21  | BSCS   | Mabalacat    |
| 3          | Peter | 19  | BSIT   | Mexico       |
| 4          | Anna  | 22  | BSBA   | Angeles      |
| 5          | James | 20  | BSCS   | Porac        |

1 row affected`, explanations: [
                        '`age = 22` changes John\'s age to 22.',
                        '`course = \'BSCS\'` changes his course to BSCS.',
                        '`WHERE student_id = 1` ensures that only John\'s record is updated.'
                    ]}, explanation: 'Both columns are updated simultaneously through one SQL statement.'
                }
            }, {
                title: 'C. UPDATE Records Using a WHERE Condition', definition: 'Updates records that satisfy a specified condition.', example: {
                    syntax: {codeSyntax: `UPDATE table_name
SET column_name = new_value
WHERE condition;`},
                    codeExample: {code: `UPDATE students
SET city = 'Angeles'
WHERE course = 'BSIT';`},
                    outputExample: {outputCode: `| student_id | name  | age | course | city      |
| ---------- | ----- | --- | ------ | --------- |
| 1          | John  | 20  | BSIT   | Angeles   |
| 2          | Maria | 21  | BSCS   | Mabalacat |
| 3          | Peter | 19  | BSIT   | Angeles   |
| 4          | Anna  | 22  | BSBA   | Angeles   |
| 5          | James | 20  | BSCS   | Porac     |

2 rows affected`, explanations: [
                        '`WHERE course = \'BSIT\'` identifies students enrolled in BSIT.',
                        'John and Peter satisfy the condition.',
                        'Their city values are changed to Angeles.',
                        'Records belonging to other courses remain unchanged.'
                    ]}
                }
            }, {
                title: 'D. UPDATE All Records in a Table', definition: 'Updates a specified column or columns in every record of a table.', example: {
                    syntax: {codeSyntax: `UPDATE table_name
SET column_name = new_value;`},
                    codeExample: {code: `UPDATE students
SET city = 'Angeles';`},
                    outputExample: {outputCode: `| student_id | name  | age | course | city    |
| ---------- | ----- | --- | ------ | ------- |
| 1          | John  | 20  | BSIT   | Angeles |
| 2          | Maria | 21  | BSCS   | Angeles |
| 3          | Peter | 19  | BSIT   | Angeles |
| 4          | Anna  | 22  | BSBA   | Angeles |
| 5          | James | 20  | BSCS   | Angeles |

5 rows affected`, explanation: 'Since there is no `WHERE` clause, SQL updates the `city` column of every student.'}, 
                    explanation: '**Important reminder:** Be careful when omitting the WHERE clause because it can modify all records in the selected table.'
                }
            }, {
                title: 'E. UPDATE Using Comparison Operators', definitions: [
                    'Uses comparison operators to determine which records should be updated.',
                    <ul>Common comparison operators include:
                        <li><strong>`=`</strong> - Equal to</li>
                        <li><strong>`!=` or `{'<>'}`</strong> - Not equal to</li>
                        <li><strong>`{'>'}`</strong> - Greater than</li>
                        <li><strong>`{'<'}`</strong> - Less than</li>
                        <li><strong>`{'>'}=`</strong> - Greater than or equal to</li>
                        <li><strong>`{'<'}=`</strong> - Less than or equal to</li>
                    </ul>
                ], example: {
                    syntax: {codeSyntax: `UPDATE table_name
SET column_name = new_value
WHERE column_name operator value;`},
                    codeExample: {code: `UPDATE students
SET course = 'BSIT'
WHERE age >= 21;`},
                    outputExample: {outputCode: `| student_id | name  | age | course | city      |
| ---------- | ----- | --- | ------ | --------- |
| 1          | John  | 20  | BSIT   | Angeles   |
| 2          | Maria | 21  | BSIT   | Mabalacat |
| 3          | Peter | 19  | BSIT   | Mexico    |
| 4          | Anna  | 22  | BSIT   | Angeles   |
| 5          | James | 20  | BSCS   | Porac     |

2 rows affected`, explanations: [
                        '`age >= 21` selects students whose age is 21 or higher.',
                        'Maria and Anna meet the condition.',
                        'Their course values are changed to BSIT.',
                        'The remaining students are not affected.'
                    ]}
                }
            }, {
                title: 'F. UPDATE Using AND Operator', definition: 'Uses the `AND` logical operator to update records that satisfy all specified conditions.', example: {
                    syntax: {codeSyntax: `UPDATE table_name
SET column_name = new_value
WHERE condition1 AND condition2;`},
                    codeExample: {code: `UPDATE students
SET course = 'BSCS'
WHERE age = 20 AND city = 'Angeles';`},
                    outputExample: {outputCode: `| student_id | name  | age | course | city      |
| ---------- | ----- | --- | ------ | --------- |
| 1          | John  | 20  | BSCS   | Angeles   |
| 2          | Maria | 21  | BSCS   | Mabalacat |
| 3          | Peter | 19  | BSIT   | Mexico    |
| 4          | Anna  | 22  | BSBA   | Angeles   |
| 5          | James | 20  | BSCS   | Porac     |

1 row affected`, explanations: [
                        <ol>The `AND` operator requires both conditions to be true:
                            <li>The student's age must be 20.</li>
                            <li>The student's city must be Angeles.</li>
                        </ol>,
                        'Only John satisfies both conditions, so only his course is updated.',
                    ]}
                }
            }, {
                title: 'G. UPDATE Using OR Operator', definition: 'Uses the `OR` logical operator to update records that satisfy at least one of the specified conditions.', example: {
                    syntax: {codeSyntax: `UPDATE table_name
SET column_name = new_value
WHERE condition1 OR condition2;`},
                    codeExample: {code: `UPDATE students
SET course = 'BSIT'
WHERE city = 'Angeles' OR city = 'Mexico';`},
                    outputExample: {outputCode: `| student_id | name  | age | course | city      |
| ---------- | ----- | --- | ------ | --------- |
| 1          | John  | 20  | BSIT   | Angeles   |
| 2          | Maria | 21  | BSCS   | Mabalacat |
| 3          | Peter | 19  | BSIT   | Mexico    |
| 4          | Anna  | 22  | BSIT   | Angeles   |
| 5          | James | 20  | BSCS   | Porac     |

3 rows affected`, explanations: [
                        <ul>The `OR` operator requires at least one condition to be true.
                            <li>John lives in Angeles.</li>
                            <li>Peter lives in Mexico.</li>
                            <li>Anna lives in Angeles.</li>
                        </ul>,
                        'Their course values are changed to BSIT.'
                    ]}
                }
            }, {
                title: 'H. UPDATE Using Arithmetic Operations', definition: 'Performs mathematical calculations when updating existing numeric values.', example: {
                    syntax: {codeSyntax: `UPDATE table_name
SET numeric_column = numeric_column operator value
WHERE condition;`},
                    description: 'Suppose a table named `employees` contains the following records', 
                    codeExamples: [
                        {description: 'Before updating', code: `| employee_id | name  | salary |
| ----------- | ----- | ------ |
| 1           | John  | 20000  |
| 2           | Maria | 25000  |
| 3           | Peter | 30000  |`},
                        {description: 'SQL statement', code: `UPDATE employees
SET salary = salary + 5000
WHERE employee_id = 1;`}
                    ],
                    outputExample: {outputCode: `| employee_id | name  | salary |
| ----------- | ----- | ------ |
| 1           | John  | 25000  |
| 2           | Maria | 25000  |
| 3           | Peter | 30000  |

1 row affected`, explanations: [
                        '`salary = salary + 5000` adds 5,000 to the existing salary.',
                        '`WHERE employee_id = 1` selects John.',
                        'John\'s original salary of 20,000 becomes 25,000.'
                    ]}, 
                }, table: {
                    caption: 'Other arithmetic operations can also be used:', th: ['Operator', 'Example', 'Function'], td: [
                        ['`+`', '`salary = salary + 5000`', 'Addition'],
                        ['`-`', '`salary = salary - 1000`', 'Subtraction'],
                        ['`*`', '`salary = salary * 2`', 'Multiplication'],
                        ['`/`', '`salary = salary / 2`', 'Division'],
                    ]
                }
            }, {
                title: 'I. UPDATE Using IN Operator', definition: 'Updates records whose column values match any value in a specified list.', example: {
                    syntax: {codeSyntax: `UPDATE table_name
SET column_name = new_value
WHERE column_name IN (value1, value2, value3);`},
                    codeExample: {code: `UPDATE students
SET city = 'Pampanga'
WHERE course IN ('BSIT', 'BSCS');`},
                    outputExample: {outputCode: `| student_id | name  | age | course | city     |
| ---------- | ----- | --- | ------ | -------- |
| 1          | John  | 20  | BSIT   | Pampanga |
| 2          | Maria | 21  | BSCS   | Pampanga |
| 3          | Peter | 19  | BSIT   | Pampanga |
| 4          | Anna  | 22  | BSBA   | Angeles  |
| 5          | James | 20  | BSCS   | Pampanga |

4 rows affected`, explanation: 'The `IN` operator checks whether the course is either BSIT or BSCS. All students enrolled in those courses have their city changed to Pampanga.'},
                }
            }, {
                title: 'J. UPDATE Using LIKE Operator', definition: 'Updates records based on a specified text pattern.', example: {
                    syntax: {codeSyntax: `UPDATE table_name
SET column_name = new_value
WHERE column_name LIKE 'pattern';`},
                    codeExample: {code: `UPDATE students
SET city = 'Pampanga'
WHERE name LIKE 'J%';`},
                    outputExample: {outputCode: `| student_id | name  | age | course | city      |
| ---------- | ----- | --- | ------ | --------- |
| 1          | John  | 20  | BSIT   | Pampanga  |
| 2          | Maria | 21  | BSCS   | Mabalacat |
| 3          | Peter | 19  | BSIT   | Mexico    |
| 4          | Anna  | 22  | BSBA   | Angeles   |
| 5          | James | 20  | BSCS   | Pampanga  |

2 rows affected`, explanations: [
                        '`LIKE` searches for a matching text pattern.',
                        '`\'J%\'` means any name that begins with the letter J.',
                        'John and James match the pattern.',
                        'Their city values are updated to Pampanga.'
                    ]}, explanation: 'The `%` wildcard represents zero or more characters.'
                }
            }, {
                title: 'K. UPDATE Using IS NULL', definition: 'Updates records where a specified column contains a NULL value.', example: {
                    syntax: {codeSyntax: `UPDATE table_name
SET column_name = new_value
WHERE column_name IS NULL;`},
                    codeExamples: [
                        {description: 'Suppose the `students` table contains', code: `| student_id | name  | city    |
| ---------- | ----- | ------- |
| 1          | John  | Angeles |
| 2          | Maria | NULL    |
| 3          | Peter | Mexico  |
| 4          | Anna  | NULL    |`},
                        {description: 'SQL statement', code: `UPDATE students
SET city = 'Pampanga'
WHERE city IS NULL;`}
                    ], outputExample: {outputCode: `| student_id | name  | city     |
| ---------- | ----- | -------- |
| 1          | John  | Angeles  |
| 2          | Maria | Pampanga |
| 3          | Peter | Mexico   |
| 4          | Anna  | Pampanga |

2 rows affected`, explanations: [
                        '`IS NULL` identifies records with missing or NULL values.',
                        'Maria and Anna have NULL city values.',
                        'Their city values are replaced with Pampanga.'
                    ]}, explanation: 'Use `IS NULL` instead of `= NULL` when checking for NULL values.'
                }
            }, {
                title: 'L. UPDATE Using a Subquery', definition: 'Uses a SELECT statement inside an UPDATE statement to determine the new value or identify which records should be updated.', example: {
                    syntax: {codeSyntax: `UPDATE table_name
SET column_name = (
    SELECT column_name
    FROM another_table
    WHERE condition
)
WHERE condition;`},
                    codeExamples: [
                        // Suppose there are two tables.
                        {description: 'Table: employees', code: `| employee_id | name  | department |
| ----------- | ----- | ---------- |
| 1           | John  | NULL       |
| 2           | Maria | NULL       |
| 3           | Peter | NULL       |`},
                        {description: 'Table: employee_details', code: `| employee_id | department |
| ----------- | ---------- |
| 1           | IT         |
| 2           | HR         |
| 3           | Finance    |`},
                        {description: 'SQL statement', code: `UPDATE employees
SET department = (
    SELECT department
    FROM employee_details
    WHERE employee_details.employee_id =
          employees.employee_id
);`}
                    ],
                    outputExample: {outputCode: `| employee_id | name  | department |
| ----------- | ----- | ---------- |
| 1           | John  | IT         |
| 2           | Maria | HR         |
| 3           | Peter | Finance    |`, explanations: [
                        'The subquery retrieves the department from `employee_details`.',
                        'The matching `employee_id` identifies the corresponding employee.',
                        'The retrieved department is assigned to the `employees` table.'
                    ]}, explanation: '**Note:** This example assumes the subquery returns at most one matching row for each employee. Subquery behavior and syntax can vary across database systems.'
                }
            }
        ]
    }, {
        title: 'SQL UPDATE Statement Syntax Summary', definition: 'This table provides a quick reference to the different UPDATE statement syntaxes.', table: {
            th: ['Type', 'Syntax'], td: [
                ['Single column', '`UPDATE table SET column = value WHERE condition;`'],
                ['Multiple columns', '`UPDATE table SET col1 = val1, col2 = val2 WHERE condition;`'],
                ['Conditional update', '`UPDATE table SET column = value WHERE condition;`'],
                ['Update all records', '`UPDATE table SET column = value;`'],
                ['AND operator', '`UPDATE table SET column = value WHERE cond1 AND cond2;`'],
                ['OR operator', '`UPDATE table SET column = value WHERE cond1 OR cond2;`'],
                ['Arithmetic', '`UPDATE table SET column = column + value WHERE condition;`'],
                ['IN operator', '`UPDATE table SET column = value WHERE column IN (...);`'],
                ['LIKE operator', '`UPDATE table SET column = value WHERE column LIKE \'pattern\';`'],
                ['NULL values', '`UPDATE table SET column = value WHERE column IS NULL;`'],
                ['Subquery', '`UPDATE table SET column = (SELECT ...);`']
            ]
        }
    }, {
        title: 'Important SQL UPDATE Concepts', lists: [
            {
                header: 'A. WHERE Clause', definitions: [
                    'The `WHERE` clause identifies which records should be modified.',
                    'Without a WHERE clause, all records in the selected table are updated.'
                ]
            }, {
                header: 'B. SET Clause', definitions: [
                    'The `SET` clause specifies the columns and new values to be assigned.',
                    'Multiple columns can be updated in a single statement by separating assignments with commas.'
                ]
            }, {
                header: 'C. NULL Values', definitions: [
                    'NULL represents missing or unknown information in a database.',
                    'Use `IS NULL` to identify NULL values and `IS NOT NULL` to identify values that are not NULL.'
                ]
            }, {
                header: 'D. Affected Rows', definition: 'After executing an UPDATE statement, database systems may report how many rows were affected.', example: {
                    outputExample: {outputCode: `Query OK, 1 row affected`}, explanations: [
                        'This indicates that one record was changed in a typical MySQL client.',
                        'The exact reporting behavior varies by database system. For example, PostgreSQL reports the number of rows updated, including matched rows whose values did not change.'
                    ]
                }
            }
        ]
    }, {
        title: 'SQL UPDATE vs. INSERT vs. DELETE', definition: 'These three commands are SQL Data Manipulation Language (DML) statements, but they have different purposes.', table: {
            th: ['SQL command', 'Definition', 'Purpose'], td: [
                ['`INSERT`', 'Adds new records to a table.', 'Create new data.'],
                ['`UPDATE`', 'Modifies existing records.', 'Change existing data.'],
                ['`DELETE`', 'Removes existing records.', 'Delete data.']
            ]
        }, lists: [{example: {
            codeExamples: [
                {description: 'INSERT: Add a new student', code: `INSERT INTO students (student_id, name)
VALUES (6, 'Michael');`},
                {description: 'UPDATE: Change an existing student\'s name', code: `UPDATE students
SET name = 'Michael Santos'
WHERE student_id = 6;`},
                {description: 'DELETE: Remove a student\'s record', code: `DELETE FROM students
WHERE student_id = 6;`},
            ]
        }}]
    }, {
        title: 'Best Practices When Using UPDATE', definitionsOrderly: [
            '**Always check the WHERE clause.** Make sure the condition identifies the correct records.',
            '**Preview records before updating.** Use SELECT with the same WHERE condition to check which records will be affected.',
            '**Back up important data.** This provides a recovery option if an update produces unexpected results.',
            '**Use transactions when appropriate.** Transactions allow changes to be committed or rolled back.',
            '**Use appropriate data types.** Make sure the new values are compatible with the column data types.',
            '**Avoid unnecessary updates.** Update only the columns that need modification.'
        ], examples: [
            {
                description: 'Preview Before Updating', codeExamples: [
                    {description: 'Step 1: Check the record', code: `SELECT *
FROM students
WHERE student_id = 1;`, explanation: 'The first SELECT checks the original record.'},
                    {description: 'Step 2: Update the record', code: `UPDATE students
SET city = 'Pampanga'
WHERE student_id = 1;`, explanation: 'UPDATE modifies the selected record.'},
                    {description: 'Step 3: Verify the changes', code: `SELECT *
FROM students
WHERE student_id = 1;`, explanation: 'The second SELECT verifies whether the modification was successful'},
                ]
            }, {
                codeExamples: [
                    {description: 'Using a Transaction', code: `START TRANSACTION;

UPDATE students
SET city = 'Pampanga'
WHERE student_id = 1;

-- Confirm the changes
SELECT *
FROM students
WHERE student_id = 1;

COMMIT;`, explanations: [
    '`START TRANSACTION` begins a transaction.',
    '`UPDATE` performs the modification.',
    '`COMMIT` permanently saves the transaction\'s changes.'
]},
                    {description: 'If you discover an error before committing, you can use', code: `ROLLBACK;`, 
                        explanation: '`ROLLBACK` cancels uncommitted changes.'},
                ], explanation: 'Transaction syntax and behavior depend on the database system and storage engine.'
            }
        ]
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'SQL UPDATE is a DML command used to modify existing database records.',
            'The `UPDATE` keyword identifies the table to modify.',
            'The `SET` keyword specifies the columns and their new values.',
            'The `WHERE` clause identifies which records should be updated.',
            'Multiple columns can be modified in one UPDATE statement.',
            'Comparison and logical operators can be used to identify specific records.',
            'Arithmetic operations can modify numeric values.',
            'Subqueries can retrieve values from other tables.',
            'Omitting WHERE updates all records in the selected table.',
            'SELECT, transactions, and backups help prevent unintended modifications.'
        ]
    }, {
        title: 'References', references: [
            'MySQL – [MySQL 8.4: UPDATE Statement](https://dev.mysql.com/doc/refman/8.4/en/update.html?utm_source=chatgpt.com). Covers UPDATE syntax, SET assignments, WHERE conditions, ORDER BY, and LIMIT.',
            'PostgreSQL – [PostgreSQL: UPDATE Command](https://www.postgresql.org/docs/16/sql-update.html?utm_source=chatgpt.com). Explains updating records, conditions, expressions, and subqueries.',
            'Microsoft SQL Server – [Microsoft SQL Server: UPDATE Statement](https://learn.microsoft.com/en-us/sql/t-sql/queries/update-transact-sql/?utm_source=chatgpt.com). Covers updating columns, conditions, joins, and output clauses.'
        ]
    }
]
/*
Technical note: The basic UPDATE examples use widely supported SQL syntax. Advanced features and exact syntax may differ among MySQL, PostgreSQL, and Microsoft SQL Server.

**Suggested next topic:** SQL DELETE Statement – its definitions, syntax, components, examples, outputs, and explanations.
*/