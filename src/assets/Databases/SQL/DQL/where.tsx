import { type Components } from "../../../../components/Documentation"
import { code, codeExample, keyTakeways, links, outputExample, syntax, table, TD, TDE, TDList, TDSCOE } from "../../../../components/Reusable"

export const SQLWhere: Components[] = [TD(
    'What is SQL Filtering Data?', [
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
), {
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
}, TDE('Sample Database Table', 'For the following examples, assume that a database contains a table named `students`.', {
        ...outputExample(
            `| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 1          | John  | 20  | BSIT   | 90    | Angeles     |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 3          | Pedro | 21  | BSIT   | 75    | Angeles     |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |
| 5          | Mark  | 22  | BSIT   | 80    | Manila      |`,
            'This sample table will be used to demonstrate how the WHERE clause filters database records.'
        )
    }
), {
    title: 'SQL WHERE with Comparison Operators', lists: [
        TDSCOE('Equal To (`=`)', 'The equal operator checks whether a column value is exactly equal to a specified value.',
            `SELECT *\nFROM table_name\nWHERE column_name = value;`,
            `SELECT *\nFROM students\nWHERE course = 'BSIT';`,
            `| student_id | name  | age | course | grade | city    |
| ---------- | ----- | --- | ------ | ----- | ------- |
| 1          | John  | 20  | BSIT   | 90    | Angeles |
| 3          | Pedro | 21  | BSIT   | 75    | Angeles |
| 5          | Mark  | 22  | BSIT   | 80    | Manila  |`, [
                'The query retrieves students whose course is exactly `BSIT`.',
                'The database checks every record and returns only those with a matching course value.'
            ]
        ), TDSCOE('Not Equal To (`<>` or `!=`)', 'The not-equal operator retrieves records whose values are different from the specified value.',
            `SELECT *\nFROM table_name\nWHERE column_name <> value;`,
            `SELECT *\nFROM students\nWHERE course <> 'BSIT';`,
            `| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |`, [
                'The query retrieves students whose course is not BSIT.',
                'Both `<>` and `!=` are supported by common database systems such as MySQL and PostgreSQL.'
            ]
        ), TDSCOE('Greater Than (`>`)', 'The greater-than operator retrieves records containing values higher than a specified number.',
            `SELECT *\nFROM table_name\nWHERE column_name > value;`,
            `SELECT *\nFROM students\nWHERE grade > 85;`,
            `| student_id | name | age | course | grade | city        |
| ---------- | ---- | --- | ------ | ----- | ----------- |
| 1          | John | 20  | BSIT   | 90    | Angeles     |
| 4          | Ana  | 18  | BSCS   | 95    | Quezon City |`,[
                'The query retrieves students whose grades are greater than 85.',
                'Students with grades of 85 or lower are excluded.'
            ]
        ), TDSCOE('Less Than (`<`)', 'The less-than operator retrieves records containing values lower than a specified number.',
            `SELECT *\nFROM table_name\nWHERE column_name < value;`,
            `SELECT *\nFROM students\nWHERE age < 20;`,
            `| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |`,
            'The query retrieves students who are younger than 20 years old.'
        ), TDSCOE('Greater Than or Equal To (`>=`)', 'Retrieves records with values greater than or equal to a specified value.',
            `SELECT *\nFROM table_name\nWHERE column_name >= value;`,
            `SELECT *\nFROM students\nWHERE grade >= 85;`,
            `| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 1          | John  | 20  | BSIT   | 90    | Angeles     |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |`,
            'The query retrieves students with grades of 85 or higher. A grade of exactly 85 is included.'
        ), TDSCOE('Less Than or Equal To (`<=`)', 'Retrieves records with values lower than or equal to a specified value.',
            `SELECT *\nFROM table_name\nWHERE column_name <= value;`,
            `SELECT *\nFROM students\nWHERE age <= 20;`,
            `| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 1          | John  | 20  | BSIT   | 90    | Angeles     |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |`,
            'The query retrieves students whose ages are 20 or below.'
        ), 
    ]
}, {
    title: 'SQL WHERE with Logical Operators', lists: [
        TDSCOE('AND Operator', 'The `AND` operator combines two or more conditions. All conditions must be TRUE for a record to be included in the result.',
            `SELECT *\nFROM table_name\nWHERE condition1 AND condition2;`,
            `SELECT *\nFROM students\nWHERE course = 'BSIT' AND grade >= 80;`,
            `| student_id | name | age | course | grade | city    |
| ---------- | ---- | --- | ------ | ----- | ------- |
| 1          | John | 20  | BSIT   | 90    | Angeles |
| 5          | Mark | 22  | BSIT   | 80    | Manila  |`, [
                <ol>The query retrieves students who satisfy both conditions:<li>Their course must be BSIT.</li><li>Their grade must be 80 or higher.</li></ol>,
                'A student must meet both requirements to appear in the result.'
            ]
        ), TDSCOE('OR Operator', 'The `OR` operator combines two or more conditions. At least one condition must be TRUE for a record to be included.', 
            `SELECT *\nFROM table_name\nWHERE condition1 OR condition2;`,
            `SELECT *\nFROM students\nWHERE course = 'BSIT' OR city = 'Manila';`,
            `| student_id | name  | age | course | grade | city    |
| ---------- | ----- | --- | ------ | ----- | ------- |
| 1          | John  | 20  | BSIT   | 90    | Angeles |
| 2          | Maria | 19  | BSCS   | 85    | Manila  |
| 3          | Pedro | 21  | BSIT   | 75    | Angeles |
| 5          | Mark  | 22  | BSIT   | 80    | Manila  |`, [
                'The query retrieves students who are taking BSIT or living in Manila.',
                'A student can satisfy either condition or both conditions.'
            ]
        ), TDSCOE('NOT Operator', 'The `NOT` operator reverses a condition. It retrieves records that do not satisfy the specified condition.', 
            `SELECT *\nFROM table_name\nWHERE NOT condition;`,
            `SELECT *\nFROM students\nWHERE NOT course = 'BSIT';`,
            `| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |`, [
                'The query retrieves students whose course is not BSIT.',
                'The `NOT` operator reverses the result of the specified condition.'
            ]
        )
    ]
}, {
    title: 'SQL WHERE with Advanced Operators', lists: [
        TDE('BETWEEN Operator', 'The `BETWEEN` operator retrieves records whose values fall within a specified range. The starting and ending values are included.', {
                ...syntax(`SELECT *\nFROM table_name\nWHERE column_name BETWEEN value1 AND value2;`),
                ...codeExample(`SELECT *\nFROM students\nWHERE age BETWEEN 19 AND 21;`),
                ...outputExample(`| student_id | name  | age | course | grade | city    |
| ---------- | ----- | --- | ------ | ----- | ------- |
| 1          | John  | 20  | BSIT   | 90    | Angeles |
| 2          | Maria | 19  | BSCS   | 85    | Manila  |
| 3          | Pedro | 21  | BSIT   | 75    | Angeles |`, [
                    'The query retrieves students whose ages range from 19 to 21, including both 19 and 21.',
                    'The BETWEEN operator is useful when filtering numerical values, dates, or other comparable values.'
                ])
            }
        ), TDE('IN Operator', 'The `IN` operator checks whether a column value matches any value in a specified list.', {
                ...syntax(`SELECT *\nFROM table_name\nWHERE column_name IN (value1, value2, value3);`),
                ...codeExample(`SELECT *\nFROM students\nWHERE city IN ('Angeles', 'Manila');`),
                ...outputExample(`| student_id | name  | age | course | grade | city    |
| ---------- | ----- | --- | ------ | ----- | ------- |
| 1          | John  | 20  | BSIT   | 90    | Angeles |
| 2          | Maria | 19  | BSCS   | 85    | Manila  |
| 3          | Pedro | 21  | BSIT   | 75    | Angeles |
| 5          | Mark  | 22  | BSIT   | 80    | Manila  |`, [
                    'The query retrieves students whose city is either Angeles or Manila.',
                    'Instead of writing multiple OR conditions, the IN operator allows several possible values to be specified in one condition.'
                ]),
            }
        ), TDE('LIKE Operator', [
                'The `LIKE` operator searches for a specific pattern in a character-based column, such as a name or address.',
                <ul>It commonly uses two wildcard characters:
                    <li>`%` - Represents zero or more characters.</li>
                    <li>`_` - Represents exactly one character.  </li>
                </ul>,
                'Note: Case sensitivity of `LIKE` depends on the database system and its collation settings.'
            ], [syntax(`SELECT *\nFROM table_name\nWHERE column_name LIKE 'pattern';`),
            {
                description: 'Names starting with A',
                ...codeExample(`SELECT *\nFROM students\nWHERE name LIKE 'A%';`),
                ...outputExample(`| student_id | name | age | course | grade | city        |
| ---------- | ---- | --- | ------ | ----- | ----------- |
| 4          | Ana  | 18  | BSCS   | 95    | Quezon City |`, '`A%` searches for names beginning with the letter A. The `%` wildcard allows any number of characters after A.'),
            }, {
                description: 'Names ending with a',
                ...codeExample(`SELECT *\nFROM students\nWHERE name LIKE '%a';`),
                ...outputExample(`| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |`, '`%a` searches for names ending with the letter a.'),
            }, {
                description: 'Names containing the letter a',
                ...codeExample(`SELECT *\nFROM students\nWHERE name LIKE '%a%';`),
                ...outputExample(`| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |
| 5          | Mark  | 22  | BSIT   | 80    | Manila      |`, '`%a%` searches for names containing the letter a anywhere in the text.'),
            }]
        ), TDE(
            'IS NULL Operator', 'The `IS NULL` operator checks whether a column contains a NULL value, meaning the value is missing or unknown.', {
                ...syntax(`SELECT *\nFROM table_name\nWHERE column_name IS NULL;`),
                codeExamples: [
                    code(`| student_id | name  | phone       |\n| ---------- | ----- | ----------- |\n| 1          | John  | 09123456789 |
| 2          | Maria | NULL        |\n| 3          | Pedro | 09987654321 |
| 4          | Ana   | NULL        |`, null, 'Assume the students table contains an additional column named `phone`.'),
                    code(`SELECT *\nFROM students\nWHERE phone IS NULL;`, null, 'SQL statement')
                ],
                ...outputExample(`| student_id | name  | phone |\n| ---------- | ----- | ----- |\n| 2          | Maria | NULL  |\n| 4          | Ana   | NULL  |`, [
                    'The query retrieves students who do not have a recorded phone value.',
                    'Important: NULL is not the same as zero or an empty string. Use `IS NULL`, not `= NULL`.'
                ])
            }
        ), TDSCOE('IS NOT NULL Operator', 'The `IS NOT NULL` operator retrieves records whose specified column contains a value other than NULL.', 
                `SELECT *\nFROM table_name\nWHERE column_name IS NOT NULL;`,
                `SELECT *\nFROM students\nWHERE phone IS NOT NULL;`,
                `| student_id | name  | phone       |\n| ---------- | ----- | ----------- |
| 1          | John  | 09123456789 |\n| 3          | Pedro | 09987654321 |`,
                'The query retrieves students who have a recorded phone value and excludes those whose phone field is NULL.'
        )
    ]
}, TDE(
    'Combining Multiple WHERE Conditions', 'SQL allows multiple conditions to be combined using logical operators such as AND, OR, and NOT.', {
        ...codeExample(`SELECT *\nFROM students\nWHERE course = 'BSIT'\nAND (grade >= 80 OR city = 'Angeles');`),
        ...outputExample(`| student_id | name | age | course | grade | city    |\n| ---------- | ---- | --- | ------ | ----- | ------- |
| 1          | John | 20  | BSIT   | 90    | Angeles |\n| 5          | Mark | 22  | BSIT   | 80    | Manila  |`, [
            <ol>The query checks two main requirements:
                <li>The student must be enrolled in BSIT.</li>
                <li>The student must have a grade of at least 80 or live in Angeles.</li>
            </ol>,
            'The parentheses group the OR conditions together. The student must satisfy the BSIT condition and at least one of the conditions inside the parentheses.'
        ]),
    }
), TDList('Using WHERE with Other SQL Statements', 'The WHERE clause is not limited to SELECT. It can also be used with UPDATE and DELETE.', [
        TDSCOE('A. WHERE with SELECT', 'Retrieves records that match a specified condition.',
                `SELECT column_name\nFROM table_name\nWHERE condition;`,
                `SELECT *\nFROM students\nWHERE city = 'Manila';`,
                `| student_id | name  | age | course | grade | city   |
| ---------- | ----- | --- | ------ | ----- | ------ |
| 2          | Maria | 19  | BSCS   | 85    | Manila |
| 5          | Mark  | 22  | BSIT   | 80    | Manila |`,
                'Displays only the students who live in Manila.'
        ), TDSCOE('B. WHERE with UPDATE', 'Modifies existing records that satisfy a specified condition.', 
                `UPDATE table_name\nSET column_name = new_value\nWHERE condition;`,
                `UPDATE students\nSET grade = 90\nWHERE student_id = 1;`,
                `1 row affected\n\n| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 1          | John  | 20  | BSIT   | 90    | Angeles     |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 3          | Pedro | 21  | BSIT   | 75    | Angeles     |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |
| 5          | Mark  | 22  | BSIT   | 80    | Manila      |`,
                ['The query changes John\'s grade to 90 because his student ID is 1.',
                    'The WHERE clause ensures that only the matching record is updated.']
        ), TDSCOE('C. WHERE with DELETE', 'Deletes records that satisfy a specified condition.',
            `DELETE FROM table_name\nWHERE condition;`,
            `DELETE FROM students\nWHERE student_id = 5;`,
            `1 row affected\n\n| student_id | name  | age | course | grade | city        |
| ---------- | ----- | --- | ------ | ----- | ----------- |
| 1          | John  | 20  | BSIT   | 90    | Angeles     |
| 2          | Maria | 19  | BSCS   | 85    | Manila      |
| 3          | Pedro | 21  | BSIT   | 75    | Angeles     |
| 4          | Ana   | 18  | BSCS   | 95    | Quezon City |`,
            ['The query deletes the student whose ID is 5, which belongs to Mark.',
                '**Important:** Always check the WHERE condition before executing UPDATE or DELETE. Omitting WHERE can cause the operation to affect every row in the table.']    
        )
    ]
), {
    ...TD('SQL WHERE Cheat Sheet – Quick Reference', 'The following table summarizes the operators discussed above.'), 
    ...table(['Operator', 'Purpose', 'Example'], 
        [['=', 'Equal to', 'WHERE age = 20'],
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
        ['IS NOT NULL', 'Checks for non-NULL values', 'WHERE phone IS NOT NULL']])
}, {
    ...TD('Difference Between WHERE and HAVING', [
        'The WHERE clause filters rows before grouping, while HAVING filters groups after grouping.',
        'Both WHERE and HAVING filter data, but they are used at different stages of a query.'
    ]), ...table(['WHERE', 'HAVING'], [
        ['Filters individual rows.', 'Filters groups of records.'],
        ['Used before GROUP BY.', 'Used after GROUP BY.'],
        ['Commonly used with ordinary column conditions.', 'Commonly used with aggregate conditions.'],
        ['Does not directly filter aggregate results.', 'Can filter aggregate results such as COUNT and AVG.'],
    ]), lists: [{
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
}, keyTakeways([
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
]), links([
    '[PostgreSQL – SELECT and WHERE Clause Documentation](https://www.postgresql.org/docs/current/sql-select.html?utm_source=chatgpt.com)',
    '[PostgreSQL – Table Expressions and WHERE Clause](https://www.postgresql.org/docs/18/queries-table-expressions.html?utm_source=chatgpt.com)',
    '[PostgreSQL – The SQL Language Tutorial](https://www.postgresql.org/files/documentation/pdf/18/postgresql-18-US.pdf?utm_source=chatgpt.com#page=52)',
    '[PostgreSQL – SELECT Syntax and Query Processing](https://www.postgresql.org/docs/current/sql-select.htm?utm_source=chatgpt.com)'
])]

/*
## **Conclusion**
The SQL WHERE clause is an important part of database management because it allows users to filter and manipulate specific records based on given conditions.
It is commonly used with SELECT, UPDATE, and DELETE statements to ensure that only the intended records are retrieved, modified, or removed.
Understanding comparison operators, logical operators, and special operators such as BETWEEN, IN, LIKE, and IS NULL helps developers write more accurate and efficient SQL queries.
*/
