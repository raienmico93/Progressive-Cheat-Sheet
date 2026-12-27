import { type Components } from "../../../../components/Documentation"

export const SQLWhere: Components[] = [
    {
        title: 'What is SQL Filtering Data?', definitions: [
            '**SQL Filtering Data** refers to the process of retrieving information with filter stored in a database using the SQL `WHERE` statement.',
            'The **WHERE clause** in SQL is used to filter records in a database table based on a specified condition. It allows users to retrieve, update, or delete only the records that meet the given condition.',
            'In simple terms, the WHERE clause tells the database **which records should be selected or affected**.',
            <ul>The WHERE clause is commonly used with the following SQL statements:
                <li>`SELECT` – retrieves records that match a condition.</li>
                <li>`UPDATE` – modifies records that match a condition.</li>
                <li>`DELETE` – removes records that match a condition.</li>
            </ul>,
            'A WHERE condition is evaluated for each row. Only rows for which the condition evaluates to TRUE are retained. Rows evaluating to FALSE or NULL are excluded.'
        ]
    }, {
        title: 'Basic SQL WHERE Syntax', example: {
            syntaxes: [
                {description: 'General syntax', codeSyntax: `SELECT column1, column2\nFROM table_name\nWHERE condition;`},
                {description: 'Syntax with all columns', codeSyntax: `SELECT *\nFROM table_name\nWHERE condition;`}
            ], explanations: [
                '**`SELECT`** - Specifies the columns to retrieve.',
                '**`*`** - Represents all columns in a table.',
                '**`column1, column2`** - Specifies particular columns to display.',
                '**`FROM`** - Specifies the table from which records are retrieved.',
                '**`table_name`** - Name of the database table.',
                '**`WHERE`** - Introduces the filtering condition.',
                '**`condition`** - Specifies the requirement that records must satisfy.',
                '**`;`** - Indicates the end of the SQL statement.'
            ]
        }
    }, {
        title: 'Sample Database Table', definition: 'For the following examples, assume that a database contains a table named `students`.', example: {
            outputExample: {
                outputCode: `| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 1          | John  | 20  | BSIT   | 90    | Angeles     |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 3          | Pedro | 21  | BSIT   | 75    | Angeles     |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |
| 5          | Mark  | 22  | BSIT   | 80    | Manila      |`,
                explanation: 'This sample table will be used to demonstrate how the WHERE clause filters database records.'
            }
        }
    }, {
        title: 'SQL WHERE with Comparison Operators', lists: [
            {
                title: 'Equal To (`=`)', definition: 'The equal operator checks whether a column value is exactly equal to a specified value.', example: {
                    syntax: {codeSyntax: `SELECT *\nFROM table_name\nWHERE column_name = value;`},
                    codeExample: {code: `SELECT *\nFROM students\nWHERE course = 'BSIT';`},
                    outputExample: {outputCode: `| student_id | name  | age | course | grade | city    |
| ---------- | ----- | --- | ------ | ----- | ------- |
| 1          | John  | 20  | BSIT   | 90    | Angeles |
| 3          | Pedro | 21  | BSIT   | 75    | Angeles |
| 5          | Mark  | 22  | BSIT   | 80    | Manila  |`},
                    explanations: [
                        'The query retrieves students whose course is exactly `BSIT`.',
                        'The database checks every record and returns only those with a matching course value.'
                    ]
                }
            }, {
                title: 'Not Equal To (`<>` or `!=`)', definition: 'The not-equal operator retrieves records whose values are different from the specified value.', example: {
                    syntax: {codeSyntax: `SELECT *\nFROM table_name\nWHERE column_name <> value;`},
                    codeExample: {code: `SELECT *\nFROM students\nWHERE course <> 'BSIT';`},
                    outputExample: {outputCode: `| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |`},
                    explanations: [
                        'The query retrieves students whose course is not BSIT.',
                        'Both `<>` and `!=` are supported by common database systems such as MySQL and PostgreSQL.'
                    ]
                }
            }, {
                title: 'Greater Than (`>`)', definition: 'The greater-than operator retrieves records containing values higher than a specified number.', example: {
                    syntax: {codeSyntax: `SELECT *\nFROM table_name\nWHERE column_name > value;`},
                    codeExample: {code: `SELECT *\nFROM students\nWHERE grade > 85;`},
                    outputExample: {outputCode: `| student_id | name | age | course | grade | city        |
| ---------- | ---- | --- | ------ | ----- | ----------- |
| 1          | John | 20  | BSIT   | 90    | Angeles     |
| 4          | Ana  | 18  | BSCS   | 95    | Quezon City |`},
                    explanations: [
                        'The query retrieves students whose grades are greater than 85.',
                        'Students with grades of 85 or lower are excluded.'
                    ]
                }
            }, {
                title: 'Less Than (`<`)', definition: 'The less-than operator retrieves records containing values lower than a specified number.', example: {
                    syntax: {codeSyntax: `SELECT *\nFROM table_name\nWHERE column_name < value;`},
                    codeExample: {code: `SELECT *\nFROM students\nWHERE age < 20;`},
                    outputExample: {outputCode: `| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |`},
                    explanation: 'The query retrieves students who are younger than 20 years old.'
                }
            }, {
                title: 'Greater Than or Equal To (`>=`)', definition: 'Retrieves records with values greater than or equal to a specified value.', example: {
                    syntax: {codeSyntax: `SELECT *\nFROM table_name\nWHERE column_name >= value;`},
                    codeExample: {code: `SELECT *\nFROM students\nWHERE grade >= 85;`},
                    outputExample: {outputCode: `| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 1          | John  | 20  | BSIT   | 90    | Angeles     |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |`},
                    explanation: 'The query retrieves students with grades of 85 or higher. A grade of exactly 85 is included.'
                }
            }, {
                title: 'Less Than or Equal To (`<=`)', definition: 'Retrieves records with values lower than or equal to a specified value.', example: {
                    syntax: {codeSyntax: `SELECT *\nFROM table_name\nWHERE column_name <= value;`},
                    codeExample: {code: `SELECT *\nFROM students\nWHERE age <= 20;`},
                    outputExample: {outputCode: `| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 1          | John  | 20  | BSIT   | 90    | Angeles     |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |`},
                    explanation: 'The query retrieves students whose ages are 20 or below.'
                }
            }, 
        ]
    }, {
        title: 'SQL WHERE with Logical Operators', lists: [
            {
                title: 'AND Operator', definition: 'The `AND` operator combines two or more conditions. All conditions must be TRUE for a record to be included in the result.', example: {
                    syntax: {codeSyntax: `SELECT *\nFROM table_name\nWHERE condition1 AND condition2;`},
                    codeExample: {code: `SELECT *\nFROM students\nWHERE course = 'BSIT' AND grade >= 80;`},
                    outputExample: {outputCode: `| student_id | name | age | course | grade | city    |
| ---------- | ---- | --- | ------ | ----- | ------- |
| 1          | John | 20  | BSIT   | 90    | Angeles |
| 5          | Mark | 22  | BSIT   | 80    | Manila  |`},
                    explanations: [
                        <ol>The query retrieves students who satisfy both conditions:<li>Their course must be BSIT.</li><li>Their grade must be 80 or higher.</li></ol>,
                        'A student must meet both requirements to appear in the result.'
                    ]
                }
            }, {
                title: 'OR Operator', definition: 'The `OR` operator combines two or more conditions. At least one condition must be TRUE for a record to be included.', example: {
                    syntax: {codeSyntax: `SELECT *\nFROM table_name\nWHERE condition1 OR condition2;`},
                    codeExample: {code: `SELECT *\nFROM students\nWHERE course = 'BSIT' OR city = 'Manila';`},
                    outputExample: {outputCode: `| student_id | name  | age | course | grade | city    |
| ---------- | ----- | --- | ------ | ----- | ------- |
| 1          | John  | 20  | BSIT   | 90    | Angeles |
| 2          | Maria | 19  | BSCS   | 85    | Manila  |
| 3          | Pedro | 21  | BSIT   | 75    | Angeles |
| 5          | Mark  | 22  | BSIT   | 80    | Manila  |`},
                    explanations: [
                        'The query retrieves students who are taking BSIT or living in Manila.',
                        'A student can satisfy either condition or both conditions.'
                    ]
                }
            }, {
                title: 'NOT Operator', definition: 'The `NOT` operator reverses a condition. It retrieves records that do not satisfy the specified condition.', example: {
                    syntax: {codeSyntax: `SELECT *\mFROM table_name\mWHERE NOT condition;`},
                    codeExample: {code: `SELECT *\nFROM students\nWHERE NOT course = 'BSIT';`},
                    outputExample: {outputCode: `| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |`},
                    explanations: [
                        'The query retrieves students whose course is not BSIT.',
                        'The `NOT` operator reverses the result of the specified condition.'
                    ]
                }
            }
        ]
    }, {
        title: 'SQL WHERE with Advanced Operators', lists: [
            {
                title: 'BETWEEN Operator', definition: 'The `BETWEEN` operator retrieves records whose values fall within a specified range. The starting and ending values are included.', example: {
                    syntax: {codeSyntax: `SELECT *\nFROM table_name\nWHERE column_name BETWEEN value1 AND value2;`},
                    codeExample: {code: `SELECT *\nFROM students\nWHERE age BETWEEN 19 AND 21;`},
                    outputExample: {outputCode: `| student_id | name  | age | course | grade | city    |
| ---------- | ----- | --- | ------ | ----- | ------- |
| 1          | John  | 20  | BSIT   | 90    | Angeles |
| 2          | Maria | 19  | BSCS   | 85    | Manila  |
| 3          | Pedro | 21  | BSIT   | 75    | Angeles |`},
                    explanations: [
                        'The query retrieves students whose ages range from 19 to 21, including both 19 and 21.',
                        'The BETWEEN operator is useful when filtering numerical values, dates, or other comparable values.'
                    ]
                }
            }, {
                title: 'IN Operator', definition: 'The `IN` operator checks whether a column value matches any value in a specified list.', example: {
                    syntax: {codeSyntax: `SELECT *\nFROM table_name\nWHERE column_name IN (value1, value2, value3);`},
                    codeExample: {code: `SELECT *\nFROM students\nWHERE city IN ('Angeles', 'Manila');`},
                    outputExample: {outputCode: `| student_id | name  | age | course | grade | city    |
| ---------- | ----- | --- | ------ | ----- | ------- |
| 1          | John  | 20  | BSIT   | 90    | Angeles |
| 2          | Maria | 19  | BSCS   | 85    | Manila  |
| 3          | Pedro | 21  | BSIT   | 75    | Angeles |
| 5          | Mark  | 22  | BSIT   | 80    | Manila  |`},
                    explanations: [
                        'The query retrieves students whose city is either Angeles or Manila.',
                        'Instead of writing multiple OR conditions, the IN operator allows several possible values to be specified in one condition.'
                    ]
                }
            }, {
                title: 'LIKE Operator', definitions: [
                    'The `LIKE` operator searches for a specific pattern in a character-based column, such as a name or address.',
                    <ul>It commonly uses two wildcard characters:
                        <li>`%` - Represents zero or more characters.</li>
                        <li>`_` - Represents exactly one character.  </li>
                    </ul>,
                    'Note: Case sensitivity of `LIKE` depends on the database system and its collation settings.'
                ], examples: [{
                    syntax: {codeSyntax: `SELECT *\nFROM table_name\nWHERE column_name LIKE 'pattern';`},
                }, {
                    description: 'Names starting with A',
                    codeExample: {code: `SELECT *\nFROM students\nWHERE name LIKE 'A%';`},
                    outputExample: {outputCode: `| student_id | name | age | course | grade | city        |
| ---------- | ---- | --- | ------ | ----- | ----------- |
| 4          | Ana  | 18  | BSCS   | 95    | Quezon City |`},
                    explanation: '`A%` searches for names beginning with the letter A. The `%` wildcard allows any number of characters after A.'
                }, {
                    description: 'Names ending with a',
                    codeExample: {code: `SELECT *\nFROM students\nWHERE name LIKE '%a';`},
                    outputExample: {outputCode: `| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |`},
                    explanation: '`%a` searches for names ending with the letter a.'
                }, {
                    description: 'Names containing the letter a',
                    codeExample: {code: `SELECT *\nFROM students\nWHERE name LIKE '%a%';`},
                    outputExample: {outputCode: `| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |
| 5          | Mark  | 22  | BSIT   | 80    | Manila      |`},
                    explanation: '`%a%` searches for names containing the letter a anywhere in the text.'
                }]
            }, {
                title: 'IS NULL Operator', definition: 'The `IS NULL` operator checks whether a column contains a NULL value, meaning the value is missing or unknown.', example: {
                    syntax: {codeSyntax: `SELECT *\nFROM table_name\nWHERE column_name IS NULL;`},
                    codeExamples: [
                        {description: 'Assume the students table contains an additional column named `phone`.', code: `| student_id | name  | phone       |
| ---------- | ----- | ----------- |\n| 1          | John  | 09123456789 |\n| 2          | Maria | NULL        |\n| 3          | Pedro | 09987654321 |\n| 4          | Ana   | NULL        |`},
                        {description: 'SQL statement', code: `SELECT *\nFROM students\nWHERE phone IS NULL;`}
                    ],
                    outputExample: {outputCode: `| student_id | name  | phone |\n| ---------- | ----- | ----- |\n| 2          | Maria | NULL  |\n| 4          | Ana   | NULL  |`},
                    explanations: [
                        'The query retrieves students who do not have a recorded phone value.',
                        'Important: NULL is not the same as zero or an empty string. Use `IS NULL`, not `= NULL`.'
                    ]
                }
            }, {
                title: 'IS NOT NULL Operator', definition: 'The `IS NOT NULL` operator retrieves records whose specified column contains a value other than NULL.', example: {
                    syntax: {codeSyntax: `SELECT *\nFROM table_name\nWHERE column_name IS NOT NULL;`},
                    codeExample: {code: `SELECT *\nFROM students\nWHERE phone IS NOT NULL;`},
                    outputExample: {outputCode: `| student_id | name  | phone       |\n| ---------- | ----- | ----------- |
| 1          | John  | 09123456789 |\n| 3          | Pedro | 09987654321 |`},
                    explanation: 'The query retrieves students who have a recorded phone value and excludes those whose phone field is NULL.'
                }
            }
        ]
    }, {
        title: 'Combining Multiple WHERE Conditions', definition: 'SQL allows multiple conditions to be combined using logical operators such as AND, OR, and NOT.',
        example: {
            codeExample: {code: `SELECT *\nFROM students\nWHERE course = 'BSIT'\nAND (grade >= 80 OR city = 'Angeles');`},
            outputExample: {outputCode: `| student_id | name | age | course | grade | city    |\n| ---------- | ---- | --- | ------ | ----- | ------- |
| 1          | John | 20  | BSIT   | 90    | Angeles |\n| 5          | Mark | 22  | BSIT   | 80    | Manila  |`},
            explanations: [
                <ol>The query checks two main requirements:
                    <li>The student must be enrolled in BSIT.</li>
                    <li>The student must have a grade of at least 80 or live in Angeles.</li>
                </ol>,
                'The parentheses group the OR conditions together. The student must satisfy the BSIT condition and at least one of the conditions inside the parentheses.'
            ]
        }
    }, {
        title: 'Using WHERE with Other SQL Statements', definition: 'The WHERE clause is not limited to SELECT. It can also be used with UPDATE and DELETE.', lists: [
            {
                title: 'A. WHERE with SELECT', definition: 'Retrieves records that match a specified condition.', example: {
                    syntax: {codeSyntax: `SELECT column_name
FROM table_name
WHERE condition;`},
                    codeExample: {code: `SELECT *
FROM students
WHERE city = 'Manila';`},
                    outputExample: {outputCode: `| student_id | name  | age | course | grade | city   |
| ---------- | ----- | --- | ------ | ----- | ------ |
| 2          | Maria | 19  | BSCS   | 85    | Manila |
| 5          | Mark  | 22  | BSIT   | 80    | Manila |`},
                    explanation: 'Displays only the students who live in Manila.'
                }
            }, {
                title: 'B. WHERE with UPDATE', definition: 'Modifies existing records that satisfy a specified condition.', example: {
                    syntax: {codeSyntax: `UPDATE table_name
SET column_name = new_value
WHERE condition;`},
                    codeExample: {code: `UPDATE students
SET grade = 90
WHERE student_id = 1;`},
                    outputExamples: [
                        {outputCode: `1 row affected`},
                        {description: 'Updated table', outputCode: `| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 1          | John  | 20  | BSIT   | 90    | Angeles     |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 3          | Pedro | 21  | BSIT   | 75    | Angeles     |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |
| 5          | Mark  | 22  | BSIT   | 80    | Manila      |`}
                    ], explanations: [
                        'The query changes John\'s grade to 90 because his student ID is 1.',
                        'The WHERE clause ensures that only the matching record is updated.'
                    ]
                }
            }, {
                title: 'C. WHERE with DELETE', definition: 'Deletes records that satisfy a specified condition.', example: {
                    syntax: {codeSyntax: `DELETE FROM table_name\nWHERE condition;`},
                    codeExample: {code: `DELETE FROM students\nWHERE student_id = 5;`},
                    outputExamples: [
                        {outputCode: `1 row affected`},
                        {description: 'Remaining table', outputCode: `| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 1          | John  | 20  | BSIT   | 90    | Angeles     |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 3          | Pedro | 21  | BSIT   | 75    | Angeles     |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |`}
                    ],
                    explanations: [
                        'The query deletes the student whose ID is 5, which belongs to Mark.',
                        '**Important:** Always check the WHERE condition before executing UPDATE or DELETE. Omitting WHERE can cause the operation to affect every row in the table.'
                    ]
                }
            }
        ]
    }, {
        title: 'SQL WHERE Cheat Sheet – Quick Reference', definition: 'The following table summarizes the operators discussed above.', 
        table: {
            th: ['Operator', 'Purpose', 'Example'], td: [
                ['=', 'Equal to', 'WHERE age = 20'],
                ['<>', 'Not equal to', 'WHERE age <> 20'],
                ['!=', 'Not equal to', 'WHERE age != 20'],
                ['>', 'Greater than', 'WHERE grade > 85'],
                ['<', 'Less than', 'WHERE age < 20'],
                ['>=', 'Greater than or equal', 'WHERE grade >= 85'],
                ['<=', 'Less than or equal', 'WHERE age <= 20'],
                ['AND', 'All conditions must be true', 'WHERE age > 18 AND grade >= 80'],
                ['OR', 'At least one condition must be true', 'WHERE city = \'Manila\' OR city = \'Angeles\''],
                ['NOT', 'Reverses a condition', 'WHERE NOT course = \'BSIT\''],
                ['BETWEEN', 'Checks a range', 'WHERE age BETWEEN 18 AND 21'],
                ['IN', 'Matches values in a list', 'WHERE city IN (\'Manila\', \'Angeles\')'],
                ['LIKE', 'Searches for a pattern', 'WHERE name LIKE \'A%\''],
                ['IS NULL', 'Checks for missing values', 'WHERE phone IS NULL'],
                ['IS NOT NULL', 'Checks for non-NULL values', 'WHERE phone IS NOT NULL'],
            ],
        }
    }, {
        title: 'Difference Between WHERE and HAVING', definitions: [
            'The WHERE clause filters rows before grouping, while HAVING filters groups after grouping.',
            'Both WHERE and HAVING filter data, but they are used at different stages of a query.'
        ], table: {
            th: ['WHERE', 'HAVING'], td: [
                ['Filters individual rows.', 'Filters groups of records.'],
                ['Used before GROUP BY.', 'Used after GROUP BY.'],
                ['Commonly used with ordinary column conditions.', 'Commonly used with aggregate conditions.'],
                ['Does not directly filter aggregate results.', 'Can filter aggregate results such as COUNT and AVG.'],
            ]
        }, lists: [{
            example: {
                codeExamples: [
                    {description: 'Example using WHERE', code: `SELECT *\nFROM students\nWHERE grade >= 80;`},
                    {
                        description: 'This retrieves individual students whose grades are at least 80. **Example using HAVING:**', 
                        code: `SELECT course, AVG(grade) AS average_grade\nFROM students\nGROUP BY course\nHAVING AVG(grade) >= 85;`
                    }
                ], outputExample: {outputCode: `| course | average_grade |\n| ------ | ------------- |\n| BSCS   | 90            |`},
                explanations: [
                    '`GROUP BY course` groups students according to their courses.',
                    '`AVG(grade)` calculates the average grade of each course.',
                    '`HAVING AVG(grade) >= 85` displays only courses with an average grade of at least 85.'
                ]
            }
        }]
    }, {
        title: 'Important Reminders When Using WHERE', definitionsOrderly: [
            'Always use `WHERE` when you need to filter records based on specific conditions.',
            'Use single quotation marks for text values, such as `\'John\'` or `\'BSIT\'`.',
            'Numeric values generally do not require quotation marks.',
            'Use `AND` when all conditions must be satisfied.',
            'Use `OR` when at least one condition must be satisfied.',
            'Use `BETWEEN` when filtering values within a range.',
            'Use `IN` when checking multiple possible values.',
            'Use `LIKE` when searching for text patterns.',
            'Use `IS NULL` and `IS NOT NULL` when checking missing values.',
            'Be careful when using UPDATE and DELETE without a WHERE clause because all records may be affected.'
        ]
    }, {
        title: 'References', references: [
            '[PostgreSQL – SELECT and WHERE Clause Documentation](https://www.postgresql.org/docs/current/sql-select.html?utm_source=chatgpt.com)',
            '[PostgreSQL – Table Expressions and WHERE Clause](https://www.postgresql.org/docs/18/queries-table-expressions.html?utm_source=chatgpt.com)',
            '[PostgreSQL – The SQL Language Tutorial](https://www.postgresql.org/files/documentation/pdf/18/postgresql-18-US.pdf?utm_source=chatgpt.com#page=52)',
            '[PostgreSQL – SELECT Syntax and Query Processing](https://www.postgresql.org/docs/current/sql-select.htm?utm_source=chatgpt.com)'
        ]
    }
]

/*
## **Conclusion**
The SQL WHERE clause is an important part of database management because it allows users to filter and manipulate specific records based on given conditions.
It is commonly used with SELECT, UPDATE, and DELETE statements to ensure that only the intended records are retrieved, modified, or removed.
Understanding comparison operators, logical operators, and special operators such as BETWEEN, IN, LIKE, and IS NULL helps developers write more accurate and efficient SQL queries.
*/

export const SQLNull: Components[] = [
    {
        title: "IS NULL and IS NOT NULL",
        definitions: [
          "Predicates used to test whether a column value is NULL or not NULL.",
          "IS NULL is a predicate that returns TRUE if the expression evaluates to NULL, FALSE otherwise. IS NOT NULL returns TRUE if the expression does not evaluate to NULL.",
          "In SQL, NULL means 'unknown' or 'missing'. You can't use = NULL; you have to ask 'is this value NULL?' using IS NULL."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Test for NULL.",
                  code: `SELECT columns\nFROM table\nWHERE column IS NULL;`,
                  explanations: [
                    "Returns rows where column value is NULL."
                  ]
                },
                {
                  description: "Test for NOT NULL.",
                  code: `SELECT columns\nFROM table\nWHERE column IS NOT NULL;`,
                  explanations: [
                    "Returns rows where column value is not NULL."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Find employees with missing department assignment.",
                codeExample: {
                  code: `-- Assuming some employees have NULL department_id\nINSERT INTO employees VALUES (4, 'Alice', 'Wonder', NULL, 52000);\nSELECT first_name, department_id FROM employees WHERE department_id IS NULL;`,
                  explanations: [
                    "Inserts an employee with NULL department_id.",
                    "The SELECT retrieves only that employee because department_id is NULL."
                  ]
                },
                outputExample: {
                  outputCode: `first_name | department_id\n-----------|--------------\nAlice      | NULL`,
                  explanations: [
                    "Alice is the only employee with NULL department."
                  ]
                }
              },
              {
                description: "Find employees with a department.",
                codeExample: {
                  code: `SELECT first_name, department_id FROM employees WHERE department_id IS NOT NULL;`,
                  explanations: [
                    "Returns all employees who have a non-NULL department_id."
                  ]
                },
                outputExample: {
                  outputCode: `first_name | department_id\n-----------|--------------\nJohn       | 10\nJane       | 20\nMike       | 10`,
                  explanations: [
                    "Alice is excluded because her department is NULL."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Finding incomplete customer profiles where phone number is NULL.",
              "Selecting orders that have not been shipped (shipped_date IS NULL).",
              "Validating data by identifying rows with missing required fields."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using = NULL instead of IS NULL.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT * FROM employees WHERE department_id = NULL;`,
                    explanation: "This condition evaluates to UNKNOWN for every row, so no rows are returned."
                  },
                  {
                    description: "Correct",
                    code: `SELECT * FROM employees WHERE department_id IS NULL;`,
                    explanation: "Correct syntax for NULL check."
                  }
                ]
              },
              {
                description: "Assuming NULL equals another NULL.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT * FROM employees WHERE department_id = (SELECT department_id FROM employees WHERE first_name = 'Alice');`,
                    explanation: "If the subquery returns NULL (Alice's department is NULL), the outer comparison is NULL = something, which is UNKNOWN, no rows returned."
                  },
                  {
                    description: "Correct",
                    code: `SELECT * FROM employees WHERE department_id IS NOT DISTINCT FROM (SELECT department_id FROM employees WHERE first_name = 'Alice');`,
                    explanation: "Use IS NOT DISTINCT FROM (SQL standard) or <=> in MySQL to handle NULL equality."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "SQL Standard - Null Predicate - https://www.iso.org/standard/63555.html",
              "PostgreSQL Documentation - Comparison Operators (IS NULL) - https://www.postgresql.org/docs/current/functions-comparison.html",
              "MySQL 8.0 Reference Manual - Working with NULL Values - https://dev.mysql.com/doc/refman/8.0/en/working-with-null.html",
              "Oracle Database SQL Language Reference - Null Conditions - https://docs.oracle.com/en/database/oracle/oracle-database/21/sqlrf/Null-Conditions.html"
            ]
          }
        ]
      },
]/*[
    {
        title: "What is NULL in SQL?",
        definitions: [
            'In SQL, NULL is a special marker that indicates the absence of a value in a database field; it is not a value itself.',
            'It is used to represent missing, unknown, or inapplicable information, and is different from a zero or an empty string.',
        ], 
        lists: [
            {
                title: 'NULL',
                definition: `Returns rows where the column contains NULL.`,
                example: {
                    description: `Finds students with no age recorded.`,
                    codeExample: {
                        code: `SELECT * FROM students\nWHERE age IS NULL;`
                    }
                }
            }, {
                title: 'NOT NULL',
                definition: `Returns rows where the column is not NULL (has a value).`,
                example: {
                    description: `Finds students who have a grade value.`,
                    codeExample: {
                        code: `SELECT * FROM students\nWHERE age IS NOT NULL;`
                    }
                }
            }, {
                title: 'Example', example: {
                    "description": "Comparison operators with NULL values",
                    "codeExample": {
                        "code": "-- Add some NULL values\nINSERT INTO employees VALUES\n(6, 'Frank Black', NULL, 62000, NULL),\n(7, 'Grace Lee', 'Finance', NULL, '2023-05-10');\n\n-- Comparison with NULL using = (returns no rows)\nSELECT * FROM employees WHERE department = NULL;\n\n-- Comparison with NULL using IS NULL (correct way)\nSELECT * FROM employees WHERE department IS NULL;\n\n-- Comparison with NULL using IS NOT NULL\nSELECT * FROM employees WHERE hire_date IS NOT NULL;",
                        "explanation": "Comparing a column to NULL using = never returns TRUE—it returns UNKNOWN, so no rows are returned. The correct way to test for NULL is using IS NULL or IS NOT NULL. This is one of the most common mistakes in SQL."
                    },
                    "outputExample": {
                        "outputCode": "-- department = NULL (returns no rows):\n(empty result set)\n\n-- department IS NULL:\nid | name         | department  | salary  | hire_date\n---|--------------|-------------|---------|------------\n6  | Frank Black  | NULL        | 62000.00| NULL\n\n-- hire_date IS NOT NULL:\nid | name         | department  | salary  | hire_date\n---|--------------|-------------|---------|------------\n1  | Alice Chen   | Engineering | 85000.00| 2021-06-15\n2  | Bob Smith    | Marketing   | 65000.00| 2020-03-10\n3  | Carol White  | Engineering | 92000.00| 2019-11-01\n4  | David Brown  | Sales       | 58000.00| 2022-01-20\n5  | Eva Green    | Marketing   | 71000.00| 2021-09-05\n7  | Grace Lee    | Finance     | NULL    | 2023-05-10",
                        "explanation": "The = NULL comparison returns no rows because NULL is not a value—it represents unknown data. IS NULL correctly identifies rows where the department is unknown. IS NOT NULL finds all rows where hire_date has a known value, excluding Frank Black who has a NULL hire_date."
                    }
                }
            }
        ]
    }
]*/

export const SQLIn: Components[] = [
    {
        title: "What is IN in SQL?",
        definitions: [
            'IN operator is a logical operator used in the WHERE clause to filter data by specifying a list of values that a column\'s value can match.',
            'It is a shorthand for using multiple OR conditions, making queries more concise and readable.'
        ],
        lists: [
            {
                title: 'IN', definition: 'Used when you need to match against multiple values.',
                example: {
                    codeExamples: [
                        {description: 'Syntax', code: `SELECT col1, col2, ..., colN\nFROM table_name\nWHERE column_name IN (value1, value2, ...);`},
                        {
                            description: 'Students in Mathematics or Computer Science', 
                            code: `SELECT * FROM students\nWHERE courses IN ('Mathematics', 'Computer Science', 'Engineering'); `},
                    ],
                    explanation: `Same as: WHERE courses = 'Mathematics' OR courses = 'Computer Science OR courses = 'Engineering''`
                }, 
                table: {
                    equalWidth: false, maxheight: 400,
                    "caption": "students", "th": ["student_id", "firstname", "lastname", "age", "course", "grade"],
                    "td": [
                      [101, "Anne", "Smith", 20, "Computer Science", "A"],
                      [102, "Bob", "Johnson", 19, "Mathematics", "B+"],
                      [108, "Hannah", "Moore", 21, "Engineering", "A"],
                      [109, "Ian", "Anderson", 22, "Computer Science", "B+"],
                      [110, "Julia", "Thomas", 20, "Mathematics", "A-"],
                      [116, "Paula", "Garcia", 23, "Engineering", "A"],
                      [117, "Quinn", "Martinez", 19, "Computer Science", "C+"],
                      [118, "Rachel", "Robinson", 21, "Mathematics", "A"],
                      [124, "Xena", "Hall", 22, "Engineering", "B"],
                      [125, "Yosef", "Allen", 20, "Computer Science", "A-"],
                      [126, "Zoe", "Young", 23, "Mathematics", "B+"],
                    ]
                }
            }, {
                title: `NOT IN`,
                definition: `Used when you need to match against excluded multiple values.`,
                example: {
                    codeExamples: [
                        {description: 'Syntax', code: `SELECT col1, col2, ..., colN\nFROM table_name\nWHERE column_name NOT IN (value1, value2, ...);`},
                        {description: 'Example', code: `SELECT * FROM employees\nWHERE grade NOT IN ('A+', 'A-', 'B+', 'B-', 'C+');`}
                    ], nestedExplanation: {name: `Same as: grade != 'A+' OR grade != 'A-' OR grade != 'B+' OR grade != 'B-' OR grade != 'C+' OR`}
                }, table: {
                    equalWidth: false, maxheight: 400,
                    "caption": "students", "th": ["student_id", "firstname", "lastname", "age", "course", "grade"],
                    "td": [
                      [101, "Anne", "Smith", 20, "Computer Science", "A"],
                      [104, "Diana", "Miller", 22, "Biology", "B"],
                      [105, "Ethan", "Davis", 20, "Chemistry", "A"],
                      [107, "George", "Taylor", 19, "History", "B"],
                      [108, "Hannah", "Moore", 21, "Engineering", "A"],
                      [111, "Kevin", "Jackson", 24, "Physics", "C"],
                      [112, "Laura", "White", 19, "Biology", "A"],
                      [113, "Michael", "Harris", 21, "Chemistry", "B"],
                      [116, "Paula", "Garcia", 23, "Engineering", "A"],
                      [118, "Rachel", "Robinson", 21, "Mathematics", "A"],
                      [119, "Sam", "Clark", 22, "Physics", "B"],
                      [122, "Vicky", "Lee", 19, "Literature", "A"],
                      [123, "Will", "Walker", 21, "History", "C"],
                      [124, "Xena", "Hall", 22, "Engineering", "B"],
                      [127, "Aaron", "Hernandez", 19, "Physics", "A"],
                      [128, "Bella", "King", 21, "Biology", "B"],
                    ]
                  }
            }
        ]
    }
]


export const SQLLike: Components[] = [
    {
        title: "LIKE Operator",
        definitions: [
          "A pattern-matching operator used to compare a string to a pattern with wildcards.",
          "LIKE is a predicate that performs pattern matching on character strings. It supports two wildcard characters: % (percent) matches any sequence of zero or more characters, and _ (underscore) matches exactly one character. It returns TRUE if the string matches the pattern.",
          "LIKE is like a simple search box where you can use * and ? (but in SQL it's % and _). For example, 'J%' matches any word starting with J."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic LIKE pattern.",
                  code: `SELECT columns\nFROM table\nWHERE column LIKE 'pattern';`,
                  explanations: [
                    "pattern is a string that may contain % and _ wildcards.",
                    "The column must match the pattern exactly."
                  ]
                },
                {
                  description: "Common patterns.",
                  code: `-- Starts with 'A'\nWHERE name LIKE 'A%'\n-- Ends with 'son'\nWHERE name LIKE '%son'\n-- Contains 'mit'\nWHERE name LIKE '%mit%'\n-- Second character is 'o'\nWHERE name LIKE '_o%'`,
                  explanations: [
                    "Each pattern demonstrates a different use of wildcards."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Finding names starting with 'J'.",
                codeExample: {
                  code: `SELECT first_name FROM employees WHERE first_name LIKE 'J%';`,
                  explanations: [
                    "Matches any first_name beginning with J.",
                    "% matches zero or more characters after J."
                  ]
                },
                outputExample: {
                  outputCode: `first_name\n----------\nJohn\nJane`,
                  explanations: [
                    "John and Jane both start with J.",
                    "Mike does not match."
                  ]
                }
              },
              {
                description: "Finding names with exactly five letters and second letter 'a'.",
                codeExample: {
                  code: `SELECT first_name FROM employees WHERE first_name LIKE '_a___';`,
                  explanations: [
                    "The pattern: first character any (_), second is 'a', then three more any (_ _ _). Total length 5.",
                    "If there is a name like 'Sarah' (5 letters, second 'a'), it would match."
                  ]
                },
                outputExample: {
                  outputCode: `(no rows returned)`,
                  explanations: [
                    "Our sample data has names of length 4 (John, Jane, Mike), so no match."
                  ]
                }
              },
              {
                description: "Using NOT LIKE.",
                codeExample: {
                  code: `SELECT first_name FROM employees WHERE first_name NOT LIKE 'J%';`,
                  explanations: [
                    "Returns names not starting with J."
                  ]
                },
                outputExample: {
                  outputCode: `first_name\n----------\nMike`,
                  explanations: [
                    "Mike does not start with J."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "Searching for customers whose last name starts with 'Sm' using LIKE 'Sm%'.",
              "Finding email addresses ending with '@gmail.com' using LIKE '%@gmail.com'.",
              "Filtering product codes that have a specific pattern, e.g., 'AB_12%'."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using leading wildcard on large tables without considering performance.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT * FROM customers WHERE last_name LIKE '%son';`,
                    explanation: "Leading % prevents index usage, causing a full table scan. On large tables this is slow."
                  },
                  {
                    description: "Correct",
                    code: `-- If frequent suffix searches are needed, consider a reverse index or full-text search.\n-- Alternatively, add a generated column with reversed string and index it.\nCREATE INDEX idx_lastname_rev ON customers (REVERSE(last_name));\nSELECT * FROM customers WHERE REVERSE(last_name) LIKE REVERSE('%son');`,
                    explanation: "This allows an index seek by reversing the search pattern and column."
                  }
                ]
              },
              {
                description: "Forgetting to escape % or _ when searching for literal characters.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: `SELECT * FROM products WHERE product_code LIKE 'AB%';`,
                    explanation: "If you meant to find product codes that literally contain 'AB%', this pattern will match any code starting with 'AB' because % is a wildcard."
                  },
                  {
                    description: "Correct",
                    code: `SELECT * FROM products WHERE product_code LIKE 'AB\\%' ESCAPE '\\';`,
                    explanation: "Use ESCAPE to treat % as a literal character."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "SQL Standard - LIKE Predicate - https://www.iso.org/standard/63555.html",
              "PostgreSQL Documentation - Pattern Matching - https://www.postgresql.org/docs/current/functions-matching.html",
              "MySQL 8.0 Reference Manual - Pattern Matching - https://dev.mysql.com/doc/refman/8.0/en/pattern-matching.html",
              "Microsoft SQL Server Documentation - LIKE (Transact-SQL) - https://learn.microsoft.com/en-us/sql/t-sql/language-elements/like-transact-sql"
            ]
          }
        ]
      }
]/*[
    {
        title: "What is LIKE in SQL?",
        nestedDefinitions: [
            {name: 'Used for pattern-based filtering.'},
            { 
                name: 'Works with wildcards:',
                list: [
                    {name: <span>% → matches <strong>any number of characters</strong> (including zero). finds flexible matches.</span>},
                    {name: <span>_ → matches <strong>exactly one character</strong>. controls exact character length.</span>}
                ]
            }
        ],
        example: {codeExample: {description: "Syntax", code: `SELECT column1, column2, ...\nFROM table_name\nWHERE column_name LIKE pattern;`}},
        lists: [
            {
                title: `Example 1: Start with Pattern`,
                definition: 'Starting with \'A\' in First Name',
                example: {codeExample: {code: `SELECT * FROM students WHERE firstname LIKE 'A%';`}}, 
                table: {
                    equalWidth: false, maxheight: 400,
                    "caption": "students", "th": ["student_id", "firstname", "lastname", "age", "course", "grade"],
                    "td": [
                      [101, "Anne", "Smith", 20, "Computer Science", "A"],
                      [127, "Aaron", "Hernandez", 19, "Physics", "A"],
                    ]
                  }
                }, {
                    title: 'Example 2: End with Pattern',
                    definition: 'Ending with \'son\' in Last Name',
                    example: {codeExample: {code: `SELECT * FROM students\nWHERE lastname LIKE '%son'`}},
                    table: {
                    equalWidth: false, maxheight: 400,
                    "caption": "students", "th": ["student_id", "firstname", "lastname", "age", "course", "grade"],
                    "td": [
                      [102, "Bob", "Johnson", 19, "Mathematics", "B+"],
                      [106, "Fiona", "Wilson", 23, "Literature", "C+"],
                      [109, "Ian", "Anderson", 22, "Computer Science", "B+"],
                      [111, "Kevin", "Jackson", 24, "Physics", "C"],
                      [115, "Oscar", "Thompson", 20, "History", "B+"],
                      [118, "Rachel", "Robinson", 21, "Mathematics", "A"],
                    ]
                  }
                }, {
                    title: 'Example 3: Anywhere with Pattern',
                    definition: 'Contains \'an\' anywhere',
                    example: {codeExample: {code: `SELECT * FROM students\nWHERE firstname LIKE '%an%';`}},
                    table: {
                    equalWidth: false, maxheight: 400,
                    "caption": "students", "th": ["student_id", "firstname", "lastname", "age", "course", "grade"],
                    "td": [
                      [101, "Anne", "Smith", 20, "Computer Science", "A"],
                      [104, "Diana", "Miller", 22, "Biology", "B"],
                      [105, "Ethan", "Davis", 20, "Chemistry", "A"],
                      [108, "Hannah", "Moore", 21, "Engineering", "A"],
                      [109, "Ian", "Anderson", 22, "Computer Science", "B+"],
                    ]
                  }
                }, {
                    title: 'Example 4: Specific length pattern',
                    definition: 'Contains 3 letters and starting with \'B\'',
                    example: {codeExample: {code: `SELECT * FROM students\nWHERE firstname LIKE 'B__';`}},
                    table: {
                    equalWidth: false, maxheight: 400,
                    "caption": "students", "th": ["student_id", "firstname", "lastname", "age", "course", "grade"],
                    "td": [[102, "Bob", "Johnson", 19, "Mathematics", "B+"],]
                }
            }
        ]
    },    
]*/


export const SQLBetween: Components[] = [
    {
        title: "What is BETWEEN in SQL?",
        definition: 'The SQL BETWEEN operator is used to select values within a specified, inclusive range of numbers, text, or dates. It is typically used within the WHERE clause of a SQL query.',
        lists: [
            {
                title: 'BETWEEN', definition: 'BETWEEN used to filter values within a range (inclusive)',
                examples: [
                    {
                        codeExample: {description: 'Syntax', code: `SELECT col1, col2, ..., colN\nFROM table_name\nWHERE column_name BETWEEN val1 AND val2;`},
                    }, {
                        description: 'Example 1: Integers',
                        codeExample: {code: `SELECT * FROM employees\nWHERE salary BETWEEN 3000 AND 6000;`},
                        explanation: 'Equivalent to: salary >= 3000 AND salary <= 6000'
                    }, {
                        description: 'Example 2: Dates',
                        codeExample: {code: `SELECT * FROM employees\nWHERE hire_date\nBETWEEN '2022-01-01' AND '2022-12-31';`},
                    },
                ]
            }, {
                title: 'NOT BETWEEN', definition: 'NOT BETWEEN used to excludes the range',
                examples: [
                    {codeExample: {description: 'Syntax', code: `SELECT col1, col2, ..., colN\nFROM table_name\nWHERE column_name NOT BETWEEN val1 AND val2;`}},
                    {
                        description: 'Example 3: Text using NOT BETWEEN',
                        codeExample: {code: `SELECT firstname FROM students\nWHERE firstname NOT BETWEEN 'A' AND 'M';`},
                    }
                ]
            }
        ]
    }
]
