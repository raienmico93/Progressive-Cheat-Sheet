import { type Components } from "../../../../../components/Documentation"

export const SQLMembership: Components[] = [
    {
        title: "SQL Set Membership Operators",
        definitions: [
            "SQL set membership operators are used to test whether a value is a member of a set, or whether a subquery returns any rows. They are primarily used in WHERE and HAVING clauses to filter data based on membership conditions.",
            "Set membership operators in SQL include IN, NOT IN, EXISTS, NOT EXISTS, ANY, SOME, and ALL. These operators implement set-theoretic membership tests and quantified comparisons as defined by the SQL standard (ISO/IEC 9075). IN checks if a value matches any value in a list or subquery; EXISTS checks if a subquery returns at least one row; ANY/SOME and ALL compare a value to a set of values with a comparison operator.",
            "Think of these operators as ways to ask questions like 'Is this value in this list?' or 'Does this customer have any orders?'. They help you filter rows based on whether certain conditions are met by a set of other rows or values."
        ]
    },
    {
        title: "IN and NOT IN Operators",
        definitions: [
            "The IN operator checks if a value matches any value in a list or subquery. NOT IN checks if a value does not match any value in the list or subquery.",
            "IN is a SQL predicate defined by ISO/IEC 9075. Syntax: expression IN (value1, value2, ...) or expression IN (subquery). It returns TRUE if expression equals any value in the list or subquery result; FALSE if none match; UNKNOWN if expression is NULL or if no match and list contains NULL. NOT IN is the negation, returning TRUE only if all comparisons are FALSE; any NULL in the list causes UNKNOWN, which is treated as FALSE in WHERE.",
            "Imagine you have a list of allowed colors: 'red', 'blue', 'green'. IN tells you if a given color is in that list. NOT IN tells you if it's not in the list. But be careful with NULLs; they act like 'unknown' and can confuse the logic."
        ],
        lists: [
            {
                title: "IN Operator",
                definitions: [
                    "IN checks if a value is equal to any value in a provided list or returned by a subquery.",
                    "expr IN (val1, val2, ...) or expr IN (SELECT col FROM table). It evaluates to TRUE if any equality comparison is TRUE. NULL in the list leads to UNKNOWN unless a match is found.",
                    "It's like asking: 'Is this item in this set?' The answer is yes if it matches at least one member."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax with list",
                            code: `SELECT * FROM table WHERE column IN (value1, value2, value3);`,
                            explanations: [
                                "column: The column to compare.",
                                "value1, value2, value3: List of values to compare against.",
                                "Returns rows where column equals any of the listed values."
                            ]
                        },
                        {
                            description: "General syntax with subquery",
                            code: `SELECT * FROM table WHERE column IN (SELECT column FROM other_table WHERE condition);`,
                            explanations: [
                                "The subquery must return a single column.",
                                "The outer query returns rows where column matches any value returned by the subquery."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Select employees from specific departments",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT name, department_id\nFROM employees\nWHERE department_id IN (10, 20, 30);`,
                                explanations: [
                                    "Returns employees whose department_id is 10, 20, or 30.",
                                    "Equivalent to department_id = 10 OR department_id = 20 OR department_id = 30."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `name  | department_id\n------|---------------\nAlice | 10\nBob   | 20\nCarol | 30`,
                            explanations: [
                                "Only rows with matching department IDs are shown."
                            ]
                        },
                        explanations: [
                            "Common for filtering on a fixed set of categories."
                        ]
                    },
                    {
                        description: "Select products that have been ordered",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT product_id, product_name\nFROM products\nWHERE product_id IN (SELECT product_id FROM order_items);`,
                                explanations: [
                                    "Subquery returns all product_ids that appear in order_items.",
                                    "Outer query returns products that have at least one order."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `product_id | product_name\n-----------|--------------\n1          | Laptop\n2          | Mouse\n3          | Keyboard`,
                            explanations: [
                                "Only products that are in order_items are returned."
                            ]
                        },
                        explanations: [
                            "Equivalent to an INNER JOIN but often more readable."
                        ]
                    }
                ],
                commonCases: [
                    "Filtering rows based on a list of IDs.",
                    "Checking if a value exists in another table.",
                    "Replacing multiple OR conditions."
                ]
            },
            {
                title: "NOT IN Operator",
                definitions: [
                    "NOT IN checks if a value does not match any value in a list or subquery.",
                    "expr NOT IN (list/subquery) is the negation of IN. It returns TRUE only if all comparisons are FALSE (i.e., expr is not equal to any value). If any value in the list is NULL, the result is UNKNOWN (because a comparison with NULL yields UNKNOWN, and NOT IN requires all FALSE). In WHERE, UNKNOWN is filtered out, so NOT IN with NULL in subquery often returns no rows.",
                    "It's like asking: 'Is this item NOT in this set?' The answer is yes only if we are sure it doesn't match anything. If there's any unknown (NULL) in the set, we can't be sure, so it returns 'maybe' which becomes false."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `SELECT * FROM table WHERE column NOT IN (value1, value2, ...);\n-- or with subquery\nSELECT * FROM table WHERE column NOT IN (SELECT column FROM other_table);`,
                            explanations: [
                                "Returns rows where column is not equal to any listed value or any value returned by subquery.",
                                "If the list or subquery contains NULL, no rows may be returned."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Customers without any orders (using NOT IN - caution with NULLs)",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT customer_id, name\nFROM customers\nWHERE customer_id NOT IN (SELECT customer_id FROM orders);`,
                                explanations: [
                                    "Subquery returns customer_id from orders. If any order has NULL customer_id (shouldn't if FK, but possible), NOT IN returns empty.",
                                    "For this example, assume no NULLs."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `customer_id | name\n------------|------\n5           | Eve\n7           | Frank`,
                            explanations: [
                                "Customers with no orders are returned."
                            ]
                        },
                        explanations: [
                            "Works if subquery has no NULLs."
                        ]
                    },
                    {
                        description: "Exclude specific statuses",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT * FROM tickets WHERE status NOT IN ('closed', 'cancelled');`,
                                explanations: [
                                    "Returns tickets that are not closed or cancelled.",
                                    "No NULL issues if status is non-nullable."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `ticket_id | status\n----------|---------\n1         | open\n2         | pending`,
                            explanations: [
                                "Only active statuses are shown."
                            ]
                        },
                        explanations: [
                            "Safe for constant lists without NULL."
                        ]
                    }
                ],
                commonCases: [
                    "Excluding rows with specific values.",
                    "Finding records not present in another table (prefer NOT EXISTS).",
                    "Filtering out categories."
                ]
            },
            {
                title: "NULL Handling in IN/NOT IN",
                definitions: [
                    "NULLs in the IN list or subquery result cause UNKNOWN outcomes, which are treated as FALSE in WHERE clauses. This leads to surprising results, especially for NOT IN.",
                    "For IN: if expr is NULL, result is UNKNOWN. If expr is not NULL and list contains NULL, then if no match found, result is UNKNOWN. For NOT IN: if any NULL is in the list, and expr is not equal to any non-NULL value, the result is UNKNOWN because it cannot be determined whether expr equals the NULL. Thus NOT IN with NULL in subquery typically returns no rows.",
                    "If you have a list with an unknown value, you can't be 100% sure whether your item is in the list or not. That uncertainty becomes 'false' in filters, so rows are dropped."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Illustrative example",
                            code: `-- If orders.customer_id contains NULL:\nSELECT * FROM customers\nWHERE customer_id NOT IN (SELECT customer_id FROM orders);\n-- This returns no rows because NULL in subquery makes all comparisons UNKNOWN.`,
                            explanations: [
                                "The subquery returns a set including NULL.",
                                "For each customer, customer_id NOT IN (...) cannot be TRUE if NULL is in the set."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Demonstrating NOT IN with NULL",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT 1 WHERE 1 NOT IN (2, NULL);  -- returns empty set`,
                                explanations: [
                                    "1 NOT IN (2, NULL) evaluates to UNKNOWN, not TRUE.",
                                    "Because NULL comparison yields UNKNOWN, and NOT IN needs all FALSE."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `(empty)`,
                            explanations: [
                                "No row returned because condition is UNKNOWN."
                            ]
                        },
                        explanations: [
                            "Classic pitfall."
                        ]
                    },
                    {
                        description: "Correct approach with NOT EXISTS",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT customer_id FROM customers c\nWHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id);`,
                                explanations: [
                                    "NOT EXISTS checks for absence of matching rows, unaffected by NULLs in orders.customer_id if the correlation is on the outer column.",
                                    "If orders.customer_id is NULL, it won't match any customer_id, so customers with no orders are returned."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `customer_id\n------------\n5\n7`,
                            explanations: [
                                "Works correctly even if NULLs exist in orders."
                            ]
                        },
                        explanations: [
                            "Recommended alternative."
                        ]
                    }
                ],
                commonCases: [
                    "Replacing NOT IN with NOT EXISTS for robust NULL handling.",
                    "Adding IS NOT NULL filter in subquery before using NOT IN."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using NOT IN with subquery that returns NULL",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM products WHERE category_id NOT IN (SELECT category_id FROM categories WHERE active = 1);`,
                                explanations: [
                                    "If subquery returns NULL category_id, NOT IN becomes UNKNOWN for all rows, so empty result."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT * FROM products p\nWHERE NOT EXISTS (SELECT 1 FROM categories c WHERE c.category_id = p.category_id AND c.active = 1);`,
                                explanations: [
                                    "Use NOT EXISTS for NULL-safe anti-join."
                                ]
                            }
                        ],
                        explanations: [
                            "Always consider NULLs in subqueries for IN/NOT IN."
                        ]
                    },
                    {
                        description: "Using IN with a list that contains NULL, expecting to match NULL",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM t WHERE col IN (1, 2, NULL); -- does not match NULL col`,
                                explanations: [
                                    "NULL IN (1,2,NULL) is UNKNOWN, so rows with col=NULL are not returned."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT * FROM t WHERE col IN (1, 2) OR col IS NULL;`,
                                explanations: [
                                    "Explicitly include NULL check."
                                ]
                            }
                        ],
                        explanations: [
                            "NULL never equals NULL."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PostgreSQL IN - https://www.postgresql.org/docs/current/functions-subquery.html",
                    "MySQL IN - https://dev.mysql.com/doc/refman/8.0/en/comparison-operators.html#operator_in",
                    "SQL Server IN - https://learn.microsoft.com/en-us/sql/t-sql/language-elements/in-transact-sql",
                    "Oracle IN - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/IN-Condition.html"
                ]
            }
        ]
    },
    {
        title: "EXISTS and NOT EXISTS Operators",
        definitions: [
            "EXISTS checks if a subquery returns at least one row. NOT EXISTS checks if a subquery returns no rows.",
            "EXISTS (subquery) returns TRUE if the subquery yields one or more rows, FALSE otherwise. The subquery is typically correlated with the outer query. Unlike IN, EXISTS is NULL-safe; it only cares about row existence, not values. NOT EXISTS is the negation. Both are defined in the SQL standard.",
            "These operators answer the question: 'Is there any row that satisfies this condition?' It's like checking if a box is non-empty (EXISTS) or empty (NOT EXISTS), without caring what's inside."
        ],
        lists: [
            {
                title: "EXISTS Operator",
                definitions: [
                    "EXISTS returns TRUE if the subquery produces at least one row.",
                    "EXISTS (subquery) evaluates to TRUE if the subquery returns one or more rows; FALSE if zero rows. The subquery is often correlated with columns from the outer query. The select list of the subquery is irrelevant; commonly SELECT 1 or SELECT * is used.",
                    "It's a yes/no question: does this subquery have any results? If yes, the row passes the filter."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `SELECT *\nFROM table t\nWHERE EXISTS (SELECT 1 FROM other_table o WHERE o.key = t.key);`,
                            explanations: [
                                "The subquery is correlated: it references t.key from the outer query.",
                                "If the subquery returns any row for a given t, EXISTS is TRUE.",
                                "The outer query returns only rows where the subquery finds a match."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Find departments that have employees",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT department_id, department_name\nFROM departments d\nWHERE EXISTS (SELECT 1 FROM employees e WHERE e.department_id = d.department_id);`,
                                explanations: [
                                    "For each department, checks if there is at least one employee.",
                                    "If yes, department is included."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `department_id | department_name\n--------------|-----------------\n10            | Sales\n20            | IT`,
                            explanations: [
                                "Departments without employees are excluded."
                            ]
                        },
                        explanations: [
                            "Common for filtering based on existence of related records."
                        ]
                    },
                    {
                        description: "Find customers who have placed orders",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT customer_id, name\nFROM customers c\nWHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id);`,
                                explanations: [
                                    "Semi-join: returns customers with at least one order.",
                                    "No duplicates because each customer appears once."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `customer_id | name\n------------|------\n1           | Alice\n2           | Bob`,
                            explanations: [
                                "Only customers with orders."
                            ]
                        },
                        explanations: [
                            "More efficient than JOIN when only existence is needed."
                        ]
                    }
                ],
                commonCases: [
                    "Checking if a related record exists before inserting/updating.",
                    "Filtering master records based on existence of child records.",
                    "Replacing IN with EXISTS when subquery may contain NULLs or many duplicates."
                ]
            },
            {
                title: "NOT EXISTS Operator",
                definitions: [
                    "NOT EXISTS returns TRUE if the subquery returns no rows.",
                    "NOT EXISTS (subquery) is the negation of EXISTS. It is TRUE if the subquery returns zero rows, FALSE otherwise. It is often used to find records that do not have a matching record in another table.",
                    "It's like asking: 'Is this box empty?' If the subquery has no results, the answer is yes."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `SELECT *\nFROM table t\nWHERE NOT EXISTS (SELECT 1 FROM other_table o WHERE o.key = t.key);`,
                            explanations: [
                                "Returns rows where no matching row exists in other_table.",
                                "Safe with NULLs because it doesn't compare values, only checks existence."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Customers without orders",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT customer_id, name\nFROM customers c\nWHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id);`,
                                explanations: [
                                    "Finds customers who have never placed an order.",
                                    "Works correctly even if orders.customer_id is NULL."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `customer_id | name\n------------|------\n5           | Eve\n7           | Frank`,
                            explanations: [
                                "Only customers with no matching order."
                            ]
                        },
                        explanations: [
                            "Preferred over NOT IN."
                        ]
                    },
                    {
                        description: "Products never ordered",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT product_id, product_name\nFROM products p\nWHERE NOT EXISTS (SELECT 1 FROM order_items oi WHERE oi.product_id = p.product_id);`,
                                explanations: [
                                    "Identifies products that have never been sold."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `product_id | product_name\n-----------|--------------\n4          | Monitor\n5          | Printer`,
                            explanations: [
                                "Unsold products."
                            ]
                        },
                        explanations: [
                            "Useful for inventory analysis."
                        ]
                    }
                ],
                commonCases: [
                    "Finding missing relationships.",
                    "Cleaning up orphaned records.",
                    "Validating that no duplicates exist before insertion."
                ]
            },
            {
                title: "EXISTS with Correlated Subqueries",
                definitions: [
                    "A correlated subquery references columns from the outer query, causing the subquery to be evaluated for each row of the outer query.",
                    "In EXISTS, the subquery is typically correlated, meaning it uses outer table columns in its WHERE clause. For each row in the outer query, the subquery is evaluated. This allows checking conditions that depend on the current row.",
                    "It's like going row by row and asking a question that depends on that row. For each customer, we ask 'does this customer have any orders?'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Example of correlated EXISTS",
                            code: `SELECT employee_id, name\nFROM employees e\nWHERE EXISTS (SELECT 1 FROM salaries s WHERE s.employee_id = e.employee_id AND s.amount > 100000);`,
                            explanations: [
                                "For each employee, checks if there is a salary record with amount > 100000.",
                                "Correlation on employee_id."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Employees with high salary records",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT employee_id, name\nFROM employees e\nWHERE EXISTS (SELECT 1 FROM salaries s WHERE s.employee_id = e.employee_id AND s.amount > 100000);`,
                                explanations: [
                                    "Returns employees who have at least one salary entry > 100k."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `employee_id | name\n------------|------\n1           | Alice\n3           | Carol`,
                            explanations: [
                                "Only employees meeting the condition."
                            ]
                        },
                        explanations: [
                            "Useful for complex conditions on related tables."
                        ]
                    }
                ],
                commonCases: [
                    "Checking conditions across multiple related tables.",
                    "Implementing business rules that involve existence of specific related records."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using EXISTS with non-correlated subquery expecting correlation",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = 123);`,
                                explanations: [
                                    "The subquery is not correlated to c; it either returns rows or not for all outer rows. This will either return all customers or none, not intended."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT * FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id);`,
                                explanations: [
                                    "Correlate on c.customer_id."
                                ]
                            }
                        ],
                        explanations: [
                            "Ensure subquery references outer query columns when correlation is needed."
                        ]
                    },
                    {
                        description: "Using EXISTS in SELECT list as a column",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT customer_id, EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id) FROM customers c;`,
                                explanations: [
                                    "EXISTS is a predicate, not a function returning a value; some databases may allow it in CASE but not directly as a column."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT customer_id, CASE WHEN EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id) THEN 'Yes' ELSE 'No' END AS has_orders FROM customers c;`,
                                explanations: [
                                    "Wrap EXISTS in CASE to produce a boolean-like column."
                                ]
                            }
                        ],
                        explanations: [
                            "Use EXISTS in WHERE or conditional expressions."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PostgreSQL EXISTS - https://www.postgresql.org/docs/current/functions-subquery.html#FUNCTIONS-SUBQUERY-EXISTS",
                    "MySQL EXISTS - https://dev.mysql.com/doc/refman/8.0/en/exists-and-not-exists-subqueries.html",
                    "SQL Server EXISTS - https://learn.microsoft.com/en-us/sql/t-sql/language-elements/exists-transact-sql",
                    "Oracle EXISTS - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/EXISTS-Condition.html"
                ]
            }
        ]
    },
    {
        title: "ANY, SOME, and ALL Operators",
        definitions: [
            "ANY, SOME, and ALL are quantified comparison operators that compare a single value to a set of values produced by a subquery or list. ANY and SOME are synonyms; ALL requires the comparison to be true for every value in the set.",
            "Syntax: expression operator ANY (subquery/list) or expression operator ALL (subquery/list). For ANY, if any comparison (e.g., > ANY) is TRUE, the result is TRUE; otherwise FALSE. For ALL, all comparisons must be TRUE. NULLs in the set affect results similarly to three-valued logic.",
            "They let you ask questions like 'Is this value greater than any of these values?' or 'Is this value greater than all of these values?'. It's like comparing a number to a group of numbers."
        ],
        lists: [
            {
                title: "ANY / SOME Operator",
                definitions: [
                    "ANY (or SOME) returns TRUE if the comparison is TRUE for at least one value in the set.",
                    "expr op ANY (subquery/list) evaluates expr op each value from the set. If any comparison is TRUE, the result is TRUE; if all are FALSE, result is FALSE; if no comparison is TRUE and at least one is UNKNOWN, result is UNKNOWN. SOME is a synonym for ANY.",
                    "If you have a list of numbers and want to know if your number is greater than at least one of them, use > ANY."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `SELECT * FROM table WHERE column > ANY (SELECT column FROM other_table);\n-- or with list\nSELECT * FROM table WHERE column = ANY (value1, value2);`,
                            explanations: [
                                "column is compared to each value from subquery/list using the operator.",
                                "Returns rows where any comparison is TRUE."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Find employees whose salary is greater than any salary in department 10",
                        codeExamples: [
                            {
                                description: "SQL code (PostgreSQL)",
                                code: `SELECT name, salary\nFROM employees\nWHERE salary > ANY (SELECT salary FROM employees WHERE department_id = 10);`,
                                explanations: [
                                    "Compares each employee's salary to all salaries in dept 10.",
                                    "Returns those with salary greater than at least one dept 10 salary."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `name  | salary\n------|--------\nCarol | 90000\nDave  | 80000`,
                            explanations: [
                                "Assuming dept 10 has salaries 50000 and 60000, Carol (90000) and Dave (80000) are greater than at least one."
                            ]
                        },
                        explanations: [
                            "Useful for comparative queries across groups."
                        ]
                    }
                ],
                commonCases: [
                    "Comparing a value against a distribution of values.",
                    "Finding rows that exceed at least one threshold from a set."
                ]
            },
            {
                title: "ALL Operator",
                definitions: [
                    "ALL returns TRUE if the comparison is TRUE for every value in the set.",
                    "expr op ALL (subquery/list) evaluates expr op each value. If all comparisons are TRUE, result is TRUE; if any is FALSE, result is FALSE; if no FALSE and at least one UNKNOWN, result is UNKNOWN.",
                    "If you want to know if your number is greater than all numbers in a list, use > ALL. It's like checking against the maximum."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `SELECT * FROM table WHERE column > ALL (SELECT column FROM other_table);\n-- or with list\nSELECT * FROM table WHERE column >= ALL (value1, value2);`,
                            explanations: [
                                "Returns rows where column is greater than every value in the set.",
                                "Equivalent to comparing with the maximum."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Find highest salary employee",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT name, salary\nFROM employees\nWHERE salary >= ALL (SELECT salary FROM employees);`,
                                explanations: [
                                    "Checks if salary is >= all salaries in the table, i.e., the maximum."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `name  | salary\n------|--------\nCarol | 90000`,
                            explanations: [
                                "Only the highest salary is returned."
                            ]
                        },
                        explanations: [
                            "Alternative to MAX with group by."
                        ]
                    }
                ],
                commonCases: [
                    "Finding rows with extreme values.",
                    "Comparing against a set of thresholds."
                ]
            },
            {
                title: "Comparison Operators with ANY/ALL",
                definitions: [
                    "ANY and ALL require a comparison operator before them, such as =, <, >, <=, >=, <>.",
                    "The full syntax: value op ANY (subquery) or value op ALL (subquery). The operator defines the comparison logic. Common uses: = ANY (equivalent to IN), <> ALL (equivalent to NOT IN but NULL-safe?), > ANY, < ALL, etc.",
                    "You can mix different operators with ANY/ALL to create various conditions. For example, = ANY is the same as IN, and != ALL is like NOT IN but handles NULLs differently."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Common patterns",
                            code: `-- = ANY is equivalent to IN\ncolumn = ANY (SELECT col FROM t)\n-- <> ALL is NOT IN but safer with NULLs\ncolumn <> ALL (SELECT col FROM t)\n-- > ALL: greater than all\ncolumn > ALL (SELECT col FROM t)`,
                            explanations: [
                                "Each combines a comparison operator with ANY or ALL.",
                                "Be aware of NULL semantics."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "= ANY as alternative to IN",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT * FROM employees WHERE department_id = ANY (SELECT department_id FROM departments WHERE location = 'NY');`,
                                explanations: [
                                    "Equivalent to IN (SELECT ...).",
                                    "Returns employees in departments located in NY."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `name | department_id\n-----|--------------\nAlice| 10\nBob  | 20`,
                            explanations: [
                                "Departments in NY are 10 and 20."
                            ]
                        },
                        explanations: [
                            "Demonstrates equivalence to IN."
                        ]
                    },
                    {
                        description: "> ALL for maximum",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT product_name, price FROM products WHERE price > ALL (SELECT price FROM products WHERE category = 'Electronics');`,
                                explanations: [
                                    "Finds products more expensive than every electronics product."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `product_name | price\n-------------|-------\nLuxury Watch | 5000`,
                            explanations: [
                                "Only products exceeding all electronics prices."
                            ]
                        },
                        explanations: [
                            "Extreme value comparison."
                        ]
                    }
                ],
                commonCases: [
                    "Comparing against set of values for extreme checks.",
                    "Alternative syntax for IN/NOT IN."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using ANY/ALL without subquery where not supported",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM t WHERE col > ANY (1,2,3); -- SQL Server error; only subquery allowed`,
                                explanations: [
                                    "In SQL Server, ANY/ALL require a subquery, not a list."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT * FROM t WHERE col > ANY (SELECT val FROM (VALUES (1),(2),(3)) AS v(val));`,
                                explanations: [
                                    "Use a derived table to simulate list."
                                ]
                            }
                        ],
                        explanations: [
                            "Check DBMS support for list syntax."
                        ]
                    },
                    {
                        description: "Misunderstanding NULL handling with ANY/ALL",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM t WHERE col > ANY (SELECT NULL); -- expecting TRUE if col > NULL, but UNKNOWN`,
                                explanations: [
                                    "col > NULL is UNKNOWN, so ANY with only NULL yields UNKNOWN, not TRUE."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT * FROM t WHERE col > ANY (SELECT val FROM other WHERE val IS NOT NULL);`,
                                explanations: [
                                    "Filter out NULLs in the subquery to avoid UNKNOWN."
                                ]
                            }
                        ],
                        explanations: [
                            "Handle NULLs explicitly when using ANY/ALL."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PostgreSQL ANY/ALL - https://www.postgresql.org/docs/current/functions-subquery.html#FUNCTIONS-SUBQUERY-ANY-SOME",
                    "MySQL ANY/SOME/ALL - https://dev.mysql.com/doc/refman/8.0/en/any-some-all-subqueries.html",
                    "SQL Server ANY/ALL - https://learn.microsoft.com/en-us/sql/t-sql/language-elements/some-any-transact-sql",
                    "Oracle ANY/ALL - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Comparison-Conditions.html"
                ]
            }
        ]
    }
]