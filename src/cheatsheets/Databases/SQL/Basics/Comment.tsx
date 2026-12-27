import { type Components } from "../../../../components/Documentation"

export const SQLComments: Components[] = [
    {
        title: 'What is SQL Comments?',
        definitions: [
            `SQL comments are non-executable text strings within your code. `,
            `Developers use them to explain code logic, document database schemas, and temporarily disable statements during debugging.`
        ]
    }, {
        title: 'Single-Line Comments', definitions: [
            `Single-line comments isolate text on a single line.`,
            `The database engine ignores everything from the comment start indicator to the end of that specific line.`
        ], examples: [
            {
                syntax: {codeSyntax: `-- This is Single Comment`, explanations: ['Two Hyphens before text', 'Requires a space after the second hyphen in many SQL dialects.']},
                codeExample: {
                    description: 'Standard Inline Explanation', code: `SELECT first_name, last_name 
FROM employees
WHERE department_id = 5; -- Filters only for the IT department`
                },
                explanation: 'The database executes the query normally but completely ignores -- Filters only for the IT department. It provides instant context to anyone reading the filtering logic.'
            }, {
                codeExample: {
                    description: 'Disabling Code Elements', code: `SELECT product_name, 
       unit_price, 
       -- discount_rate, 
       units_in_stock
FROM products;`
                },
                explanation: 'The column discount_rate is temporarily skipped during execution. This allows developers to test output formatting without permanently deleting code.'
            }
        ]
    }, {
        title: 'Multi-Line Comments (Block Comments)', definition: 'Multi-line comments span across multiple lines or sit embedded directly within a single line of executable code.', examples: [
            {
                syntax: {codeSyntax: `/* \nThis is\nMultiline Comment\n*/`, explanations: ['Starts with /* and ends with */', 'Cannot be nested within another multi-line comment in most standard SQL engines.']},
                codeExample: {
                    description: 'Header Documentation Block', code: `/*
Author: Maria Santos
Date: June 2, 2026
Purpose: Generate the Q2 financial performance report.
Reviewer: Audit Team
*/

SELECT region, SUM(sales_amount)
FROM regional_sales
GROUP BY region;`
                },
                explanation: 'Everything wrapped between /* and */ is ignored. This format acts as a structural metadata block to track ownership, dates, and intent.'
            }, {
                codeExample: {
                    description: 'Inline Mid-Statement Comment', code: `SELECT user_id, /* active_only */ registration_date\nFROM platform_users;`
                },
                explanation: 'The /* active_only */ block is skipped mid-sentence. The query engine reads this seamlessly as SELECT user_id, registration_date. This is highly useful for embedding inline developer notes.'
            }
        ]
    }, {
        title: 'Dialect-Specific Comments', definition: 'Some database systems support unique commenting structures outside standard ANSI SQL rules.', definitions: [
            `MySQL Hash Indicator: # (Hash symbol)`,
            `Execution Tokens: /*! ... */ (MySQL executable comments)`
        ],
        examples: [
            {
                description: 'MySQL Hash Comment',
                codeExample: {code: `SELECT * FROM inventory; # Retrieves all current warehouse items`},
                explanation: 'MySQL treats # exactly like --. It ignores everything to the right of the symbol. This syntax will throw syntax errors if run on PostgreSQL or SQL Server.'
            }, {
                description: 'MySQL Executable Comment',
                codeExample: {code: `SELECT /*! STRAIGHT_JOIN */ order_id, customer_name 
FROM orders 
JOIN customers ON orders.id = customers.id;`},
                explanation: 'This is a hybrid structure. MySQL parses and executes the code inside /*! ... */ (treating it as an optimization hint), while other SQL platforms safely ignore it as a regular comment'
            }
        ]
    }
]

/*  */