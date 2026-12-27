import { type Components } from "../../../../components/Documentation"
import { links } from "../../../../components/Reusable"

export const SQLAggregateFunctions: Components[] = [{
    title: 'What are the SQL Aggregate Functions?', definitions: [
        '**SQL Aggregate Functions** are built-in SQL functions that perform calculations on a collection of values from multiple rows in a database table and return a single summarized result.',
        'They are commonly used to calculate totals, averages, minimum values, maximum values, and the number of records in a table.',
        'Aggregate functions help users analyze large amounts of database information without having to examine each record individually.',
        <ul>Common purposes:
            <li>Calculate the total amount of sales.</li>
            <li>Determine the average salary of employees.</li>
            <li>Count the number of students in a class.</li>
            <li>Identify the highest and lowest product prices.</li>
            <li>Summarize information based on categories or groups.</li>
        </ul>,
        'According to the official PostgreSQL documentation, aggregate functions compute a single result from a set of input rows.'
    ]
}, {
    title: 'Common SQL Aggregate Functions', definition: 'There are five fundamental SQL aggregate functions:', definitions: [
        '**SUM()** - Calculates the total of numeric values.',
        '**AVG()** - Calculates the average of numeric values.',
        '**COUNT()** - Counts rows or non-NULL values.',
        '**MAX()** - Finds the highest value.',
        '**MIN()** - Finds the lowest value.'
    ], example: {
        description: 'For the examples below, we will use a sample database table named `students`.',
        codeExample: {
            description: 'Sample table: students',
            code: `| student_id | name  | course | grade |
| ---------- | ----- | ------ | ----- |
| 1          | John  | BSIT   | 90    |
| 2          | Mary  | BSCS   | 85    |
| 3          | James | BSIT   | 95    |
| 4          | Anna  | BSCS   | 80    |
| 5          | Peter | BSIT   | 88    |`,
            explanation: 'This table will serve as the basis for understanding each aggregate function.'
        }
    }, lists: [
        {
            title: 'A. SUM() Function', definitions: [
                'The `SUM()` function calculates the total sum of all numeric values in a specified column.',
                'It is commonly used to calculate total sales, expenses, salaries, grades, and other numerical data.'
            ], example: {
                syntax: {codeSyntax: `SELECT SUM(column_name)\nFROM table_name;`},
                codeExample: {code: `SELECT SUM(grade) AS total_grade\nFROM students;`},
                outputExample: {outputCode: `| total_grade |\n| ----------- |\n| 438         |`},
                explanations: [
                    'The `SUM()` function adds all the values in the `grade` column.',
                    'Calculation: **90 + 85 + 95 + 80 + 88 = 438**',
                    'Therefore, the total grade of all five students is **438**.'
                ]
            }
        }, {
            title: 'B. AVG() Function', definitions: [
                'The `AVG()` function calculates the arithmetic average of numeric values in a specified column.',
                'It is commonly used to determine average grades, salaries, sales, and other numerical measurements.'
            ], example: {
                syntax: {codeSyntax: `SELECT AVG(column_name)\nFROM table_name;`},
                codeExample: {code: `SELECT AVG(grade) AS average_grade\nFROM students;`},
                outputExample: {outputCode: `| average_grade |\n| ------------- |\n| 87.6000       |`},
                explanations: [
                    'The `AVG()` function adds all the grades and divides the total by the number of non-NULL grade values.',
                    'Calculation: **(90 + 85 + 95 + 80 + 88) / 5 = 87.6**',
                    'Therefore, the average grade of the five students is **87.6**.'
                ]
            }
        }, {
            title: 'C. COUNT() Function', definitions: [
                'The `COUNT()` function counts the number of rows or non-NULL values in a specified column.',
                'It is commonly used to determine the number of students, employees, products, customers, or records stored in a database.',
            ], examples: [{
                syntax: {description: 'Count all rows', codeSyntax: `SELECT COUNT(*)\nFROM table_name;`}, 
                description: 'Count all students',
                codeExample: {code: `SELECT COUNT(*) AS total_students\nFROM students;`},
                outputExample: {outputCode: `| total_students |\n| -------------- |\n| 5              |`},
                explanations: [
                    'The `COUNT(*)` function counts every row in the `students` table.',
                    'Since there are five student records, the result is **5**.'
                ]
            }, {
                syntax: {description: 'Count non-NULL values in a column', codeSyntax: `SELECT COUNT(column_name)\nFROM table_name;`},
                description: 'Count student names',
                codeExample: {code: `SELECT COUNT(name) AS total_names\nFROM students;`},
                outputExample: {outputCode: `| total_names |\n| ----------- |\n| 5           |`},
                explanations: [
                    'The `COUNT(name)` function counts the non-NULL values in the `name` column.',
                    'Since all five students have names, the result is **5**.',
                    <>Important distinction:<ul>
                        <li>`COUNT(*)` counts all rows.</li>
                        <li>`COUNT(column_name)` counts non-NULL values in a particular column.</li>
                        <li>`COUNT(DISTINCT column_name)` counts unique, non-NULL values.</li>
                    </ul></>
                ]
            }]
        }, {
            title: 'D. MAX() Function', definitions: [
                'The `MAX()` function retrieves the highest value from a specified column.',
                'It is commonly used to identify the highest grade, largest salary, most expensive product, or greatest sales amount.'
            ], example: {
                syntax: {codeSyntax: `SELECT MAX(column_name)\nFROM table_name;`, explanation: ''},
                codeExample: {code: `SELECT MAX(grade) AS highest_grade\nFROM students;`},
                outputExample: {outputCode: `| highest_grade |\n| ------------- |\n| 95            |`},
                explanations: [
                    'The `MAX()` function examines all values in the `grade` column and returns the highest value.',
                    'The grades are: 90, 85, 95, 80, 88',
                    'The highest grade is **95**, which belongs to James.'
                ]
            }
        }, {
            title: 'E. MIN() Function', definitions: [
                'The `MIN()` function retrieves the lowest value from a specified column.',
                'It is commonly used to identify the lowest grade, smallest salary, cheapest product, or lowest sales amount.'
            ], example: {
                syntax: {codeSyntax: `SELECT MIN(column_name)\nFROM table_name;`},
                codeExample: {code: `SELECT MIN(grade) AS lowest_grade\nFROM students;`},
                outputExample: {outputCode: `| lowest_grade |\n| ------------ |\n| 80           |`},
                explanations: [
                    'The `MIN()` function examines all values in the `grade` column and returns the lowest value.',
                    'The grades are: 90, 85, 95, 80, 88',
                    'The lowest grade is **80**, which belongs to Anna.'
                ]
            }
        }
    ]
}, {
    title: 'Additional SQL Aggregate Function Examples', definition: 'Aside from the five fundamental aggregate functions, SQL also supports other aggregate operations depending on the database management system (DBMS).', lists: [
        {
            title: 'A. COUNT(DISTINCT) – Count Unique Values', definition: 'Counts the number of different, non-NULL values in a specified column.',
            example: {
                syntax: {codeSyntax: `SELECT COUNT(DISTINCT column_name)\nFROM table_name;`},
                codeExample: {code: `SELECT COUNT(DISTINCT course) AS total_courses\nFROM students;`},
                outputExample: {outputCode: `| total_courses |\n| ------------- |\n| 2             |`},
                explanations: [
                    <ul>The `course` column contains the following values:<li>BSIT</li><li>BSCS</li><li>BSIT</li><li>BSCS</li><li>BSIT</li></ul>,
                    'There are only two unique courses: BSIT and BSCS.',
                    'Therefore, the result is **2**.'
                ]
            }
        }, {
            title: 'B. GROUP_CONCAT() – Combine Values into a String', definitions: [
                'Combines values from multiple rows into a single string.',
                'This function is available in MySQL and is useful for displaying multiple values in one result.'
            ], example: {
                syntax: {codeSyntax: `SELECT GROUP_CONCAT(column_name)\nFROM table_name;`},
                codeExample: {code: `SELECT GROUP_CONCAT(name) AS student_names\nFROM students;`},
                outputExample: {outputCode: `| student_names              |\n| -------------------------- |\n| John,Mary,James,Anna,Peter |`},
                explanations: [
                    'The `GROUP_CONCAT()` function combines the student names into one comma-separated string.',
                    'Note: GROUP_CONCAT() is MySQL-specific syntax. Other DBMSs provide different functions, such as STRING_AGG() in PostgreSQL.'
                ]
            }
        }
    ]
}, {
    title: 'GROUP BY Clause', definitions: [
        'The `GROUP BY` clause groups rows that have the same values in one or more columns.',
        'It is commonly used with aggregate functions to calculate summaries for each group.'
    ], example: {
        syntax: {codeSyntax: `SELECT column_name, AGGREGATE_FUNCTION(column_name)
FROM table_name
GROUP BY column_name;`},
            codeExample: {code: `SELECT course, AVG(grade) AS average_grade
FROM students
GROUP BY course;`},
            outputExample: {outputCode: `| course | average_grade |\n| ------ | ------------- |\n| BSCS   | 82.5          |\n| BSIT   | 91.0          |`},
        explanations: [
            'The `GROUP BY course` clause separates students according to their courses.',
            'The `AVG(grade)` function then calculates the average grade for each group.',
            <ul>Calculations:<li>BSIT: (90 + 95 + 88) / 3 = <b>91</b></li><li>BSCS: (85 + 80) / 2 = <b>82.5</b></li></ul>,
            'Therefore, the query displays the average grade of each course instead of calculating the average of all students.'
        ]
    }
}, {
    title: 'HAVING Clause', definitions: [
        'The `HAVING` clause filters grouped results based on a specified condition. It is commonly used with `GROUP BY` and aggregate functions.',
        'Unlike `WHERE`, which filters individual rows before grouping, `HAVING` filters groups after aggregation.'
    ], example: {
        syntax: {codeSyntax: `SELECT column_name, AGGREGATE_FUNCTION(column_name)
FROM table_name
GROUP BY column_name
HAVING AGGREGATE_FUNCTION(column_name) condition;`},
            codeExample: {code: `SELECT course, AVG(grade) AS average_grade
FROM students
GROUP BY course
HAVING AVG(grade) >= 85;`},
        outputExample: {outputCode: `| course | average_grade |\n| ------ | ------------- |\n| BSIT   | 91.0          |`},
        explanations: [
            'The query first groups students according to their courses and calculates the average grade of each group.',
            <ul>The `HAVING AVG(grade) {'>'}= 85` condition then displays only groups with an average grade of at least 85.
                <li>BSIT has an average of 91, so it is included.</li>
                <li>BSCS has an average of 82.5, so it is excluded.</li>
            </ul>,
            'Therefore, only BSIT appears in the output.'
        ]
    }
}, {
    title: 'Differences Between SQL Aggregate Functions', table: {
        th: ['Function', 'Purpose', 'Example result'], td: [
            ['`SUM()`', 'Calculates the total.', '438'], ['`AVG()`', 'Calculates the average.', '87.6'],
            ['`COUNT()`', 'Counts records or non-NULL values.', '5'], ['`MAX()`', 'Finds the highest value.', '95'],
            ['`MIN()`', 'Finds the lowest value.', '80'], ['`COUNT(DISTINCT)`', 'Counts unique values.', '2'],
            ['`GROUP_CONCAT()`', 'Combines values into a string.', 'John,Mary,...']
        ]
    }
}, {
    title: 'Differences Between WHERE and HAVING', definition: 'Both clauses filter data, but they serve different purposes.', table: {
        th: ['WHERE', 'HAVING'], td: [
            ['Filters individual rows.', 'Filters groups of rows.'],
            ['Applied before grouping.', 'Applied after grouping.'],
            ['Commonly used without aggregate conditions.', 'Commonly used with aggregate functions.'],
            ['Can be used without GROUP BY.', 'Commonly used with GROUP BY.']
        ]
    }, lists: [{examples: [{
        description: 'using WHERE',
        codeExample: {code: `SELECT *\nFROM students\nWHERE grade >= 85;`},
        outputExample: {outputCode: `| student_id | name  | course | grade |\n| ---------- | ----- | ------ | ----- |\n| 1          | John  | BSIT   | 90    |
| 2          | Mary  | BSCS   | 85    |\n| 3          | James | BSIT   | 95    |\n| 5          | Peter | BSIT   | 88    |`},
        explanation: 'Only students whose grades are at least 85 are retrieved.'
    }, {
        description: 'using HAVING',
        codeExample: {code: `SELECT course, AVG(grade) AS average_grade\nFROM students\nGROUP BY course\nHAVING AVG(grade) >= 85;`},
        outputExample: {outputCode: `| course | average_grade |\n| ------ | ------------- |\n| BSIT   | 91.0          |`},
        explanation: 'Only course groups with an average grade of at least 85 are displayed.'
    }]}]
}, {
    title: 'Important Rules When Using SQL Aggregate Functions', definitionsOrderly: [
        'Aggregate functions generally ignore `NULL` values, except `COUNT(*)`, which counts all rows.',
        '`SUM()` and `AVG()` are intended for numeric values.',
        '`MAX()` and `MIN()` can also work with dates and text values, according to the database\'s comparison rules.',
        'Aggregate functions can be used without `GROUP BY` to calculate one result for the entire selected set of rows.',
        'Aggregate functions can be combined with `GROUP BY` to calculate results for individual groups.',
        '`HAVING` is used to filter aggregated groups.',
        '`WHERE` filters records before aggregate calculations.',
        '`DISTINCT` can be used inside aggregate functions to eliminate duplicate values before calculation.'
    ], example: {
        description: 'Important example',
        codeExample: {code: `SELECT
    COUNT(*) AS total_students,
    COUNT(grade) AS students_with_grades,
    AVG(grade) AS average_grade
FROM students;`}, 
            outputExample: {outputCode: `| total_students | students_with_grades | average_grade |
| -------------- | -------------------- | ------------- |
| 5              | 5                    | 87.6          |`},
        explanation: 'The query calculates three different results in one SQL statement.'
    }
}, {
    title: 'Complete SQL Aggregate Functions Cheat Sheet', definition: 'This is a quick-reference summary of the most important syntax.', table: {
        th: ['Function / Clause', 'Syntax'], td: [
            ['SUM', '`SELECT SUM(column) FROM table;`'],
            ['AVG', '`SELECT AVG(column) FROM table;`'],
            ['COUNT', '`SELECT COUNT(*) FROM table;`'],
            ['MAX', '`SELECT MAX(column) FROM table;`'],
            ['MIN', '`SELECT MIN(column) FROM table;`'],
            ['COUNT DISTINCT', '`SELECT COUNT(DISTINCT column) FROM table;`'],
            ['GROUP_CONCAT', '`SELECT GROUP_CONCAT(column) FROM table;`'],
            ['GROUP BY', '`SELECT column, SUM(amount) FROM table GROUP BY column;`'],
            ['HAVING', '`SELECT column, AVG(amount) FROM table GROUP BY column HAVING AVG(amount) > 100;`']
        ]
    }
}, links([
    '[MySQL 8.4 – Aggregate Function Descriptions](https://dev.mysql.com/doc/refman/26.7/en/aggregate-functions.html?utm_source=chatgpt.com) – Explains aggregate functions, including COUNT, SUM, AVG, MIN, and MAX.',
    '[PostgreSQL – Aggregate Functions Tutorial](https://www.postgresql.org/docs/current/tutorial-agg.html?utm_source=chatgpt.com) – Explains aggregate functions and their use with GROUP BY.',
    '[PostgreSQL – Aggregate Expressions](https://www.postgresql.org/docs/current/sql-expressions.html?utm_source=chatgpt.com) – Discusses aggregate syntax, DISTINCT, and NULL handling.',
    '[PostgreSQL – Aggregate Function Reference](https://www.postgresql.org/docs/current/functions-aggregate.html?utm_source=chatgpt.com) – Provides additional aggregate functions and their descriptions.'
])]
/*
## **Conclusion**
SQL Aggregate Functions are important database operations used to summarize and analyze information stored in tables. They allow developers and database administrators to perform calculations without manually processing individual records.
The five fundamental aggregate functions are:
- **SUM()** – Calculates the total.
- **AVG()** – Calculates the average.
- **COUNT()** – Counts records or values.
- **MAX()** – Finds the highest value.
- **MIN()** – Finds the lowest value.
Furthermore, `GROUP BY` and `HAVING` make aggregate functions more useful by allowing users to organize records into groups and filter summarized results.
Understanding these functions is essential for database management, reporting, data analysis, and developing applications that retrieve meaningful information from databases.

Compatibility note: The fundamental examples use SQL syntax supported by common relational database systems such as MySQL and PostgreSQL. Some additional functions and output formatting vary by DBMS.
**Recommended next topic:** SQL Scalar Functions vs. Aggregate Functions, including definitions, syntax, components, examples, outputs, and differences. This will help clarify how SQL functions process individual values versus groups of records.
*/