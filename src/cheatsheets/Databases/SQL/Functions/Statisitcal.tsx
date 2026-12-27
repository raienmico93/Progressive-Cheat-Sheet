import { type Components } from "../../../../components/Documentation"

export const SQLStatFunc: Components[] = [
    {
        title: "SQL Statistical Functions",
        definitions: [
            "SQL statistical functions are built-in routines that perform statistical calculations on data sets. They include aggregate functions for summarizing data, functions for measuring dispersion (variance, standard deviation), functions for correlation and covariance, and functions for percentiles and distributions.",
            "A set of scalar and aggregate functions defined by the SQL standard (ISO/IEC 9075) that operate on numeric data to produce statistical summaries. They are implemented with dialect-specific variations across relational database management systems (RDBMS), including MySQL, PostgreSQL, SQL Server, Oracle, and SQLite. Statistical functions can be used with GROUP BY for grouped statistics or as window functions for moving or partitioned statistics.",
            "Think of statistical functions as your database's built-in data analysis toolkit. Instead of pulling raw data into Excel or Python, you can ask the database to compute averages, standard deviations, correlations, and percentiles directly in the query."
        ]
    },
    {
        title: "Aggregate Statistical Functions",
        definitions: [
            "Aggregate statistical functions compute a single summary value from a set of rows. They are the foundation of descriptive statistics in SQL.",
            "Functions such as SUM, AVG, COUNT, MIN, and MAX that operate on a group of rows defined by GROUP BY or on the entire result set. They return one value per group. When used as window functions with OVER, they return a value for each row based on a defined window.",
            "These are the most common statistical tools: adding up numbers, finding the average, counting rows, and finding the smallest or largest value in a group."
        ],
        lists: [
            {
                title: "AVG",
                definitions: [
                    "Returns the arithmetic mean of a numeric column.",
                    "AVG([DISTINCT] expression) calculates the sum of non-NULL values divided by the count of non-NULL values. If DISTINCT is specified, duplicates are ignored before averaging. The result type is usually a decimal or floating-point to preserve fractional parts.",
                    "It's the 'typical' value: add up all numbers and divide by how many there are. If you have scores 80, 90, and 100, AVG gives 90."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `AVG([DISTINCT] expression)`,
                            explanations: [
                                "expression: A numeric column or expression.",
                                "DISTINCT is optional; if present, only unique values are averaged.",
                                "NULL values are ignored.",
                                "Returns a numeric value, often DECIMAL or FLOAT."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Average salary per department",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT department, AVG(salary) AS avg_salary\nFROM employees\nGROUP BY department;`,
                                explanations: [
                                    "Groups rows by department and computes average salary for each."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `department | avg_salary\n-----------|------------\nHR         | 60000\nIT         | 75000\nSales      | 55000`,
                            explanations: [
                                "Each department's average is displayed."
                            ]
                        },
                        explanations: [
                            "Common for comparing performance across groups."
                        ]
                    },
                    {
                        description: "Average with DISTINCT",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT AVG(DISTINCT score) AS avg_distinct\nFROM test_scores;`,
                                explanations: [
                                    "Averages only unique score values, ignoring duplicates."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `avg_distinct\n-------------\n85.0`,
                            explanations: [
                                "If scores are 80, 80, 90, 100, the distinct set is 80,90,100; average = 90."
                            ]
                        },
                        explanations: [
                            "Useful when duplicates should not influence the mean."
                        ]
                    }
                ],
                commonCases: [
                    "Computing average order value per customer.",
                    "Tracking average daily temperature over a month.",
                    "Comparing average test scores between classes."
                ]
            },
            {
                title: "SUM",
                definitions: [
                    "Returns the sum of all non-NULL values in a numeric column.",
                    "SUM([DISTINCT] expression) adds all non-NULL values. If DISTINCT is used, only unique values are summed. The result type may be wider (e.g., INTEGER to BIGINT).",
                    "Adds up all the numbers in a group. If you sold 10, 20, 30 items, SUM gives 60."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `SUM([DISTINCT] expression)`,
                            explanations: [
                                "expression: Numeric column or expression.",
                                "DISTINCT is optional; if present, only distinct values are summed.",
                                "NULLs are ignored."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Total sales by product category",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT category, SUM(amount) AS total_sales\nFROM sales\nGROUP BY category;`,
                                explanations: [
                                    "Computes total sales for each category."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `category | total_sales\n---------|-------------\nElectronics | 15000\nClothing   | 8000\nBooks      | 3000`,
                            explanations: [
                                "Each row shows category and its total sales."
                            ]
                        },
                        explanations: [
                            "Essential for financial reporting."
                        ]
                    },
                    {
                        description: "SUM with DISTINCT",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT SUM(DISTINCT salary) AS sum_unique\nFROM employees;`,
                                explanations: [
                                    "Sums only unique salary values, ignoring duplicates."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `sum_unique\n-----------\n150000`,
                            explanations: [
                                "If salaries are 50000, 50000, 60000, 70000, the distinct sum is 180000."
                            ]
                        },
                        explanations: [
                            "Rarely used; sometimes for count-distinct-like scenarios."
                        ]
                    }
                ],
                commonCases: [
                    "Calculating total revenue per quarter.",
                    "Summing quantities in inventory.",
                    "Computing total time spent on tasks."
                ]
            },
            {
                title: "COUNT",
                definitions: [
                    "Returns the number of rows in a group, or the number of non-NULL values in a column.",
                    "COUNT(*) counts all rows, including those with NULLs. COUNT(expression) counts rows where expression is not NULL. COUNT(DISTINCT expression) counts unique non-NULL values.",
                    "Counts how many items are in a group. If you have 10 orders, COUNT(*) gives 10."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `COUNT(*)\nCOUNT(expression)\nCOUNT(DISTINCT expression)`,
                            explanations: [
                                "COUNT(*) counts all rows.",
                                "COUNT(expression) counts non-NULL values of expression.",
                                "COUNT(DISTINCT expression) counts unique non-NULL values."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Number of orders per customer",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT customer_id, COUNT(*) AS order_count\nFROM orders\nGROUP BY customer_id;`,
                                explanations: [
                                    "Counts all orders for each customer."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `customer_id | order_count\n------------|-------------\n101         | 5\n102         | 3\n103         | 8`,
                            explanations: [
                                "Each customer's order count is displayed."
                            ]
                        },
                        explanations: [
                            "Common for customer segmentation."
                        ]
                    },
                    {
                        description: "Counting distinct values",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT COUNT(DISTINCT country) AS unique_countries\nFROM customers;`,
                                explanations: [
                                    "Counts how many different countries appear."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `unique_countries\n-----------------\n12`,
                            explanations: [
                                "There are 12 distinct countries in the data."
                            ]
                        },
                        explanations: [
                            "Useful for cardinality estimation."
                        ]
                    }
                ],
                commonCases: [
                    "Counting number of users registered per day.",
                    "Counting distinct products sold.",
                    "Determining the number of rows in a table (COUNT(*))."
                ]
            },
            {
                title: "MIN and MAX",
                definitions: [
                    "MIN returns the smallest value; MAX returns the largest value in a set.",
                    "MIN(expression) and MAX(expression) evaluate the expression over all non-NULL values in the group and return the minimum or maximum, respectively. They work with numeric, date, and string data types.",
                    "Find the lowest or highest value in a group. For example, the cheapest product price or the most recent order date."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `MIN(expression)\nMAX(expression)`,
                            explanations: [
                                "expression: Column or expression of any comparable type.",
                                "NULL values are ignored.",
                                "Returns the same data type as input."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Price range of products",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT MIN(price) AS min_price, MAX(price) AS max_price\nFROM products;`,
                                explanations: [
                                    "Gets the lowest and highest product prices."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `min_price | max_price\n----------|-----------\n9.99      | 499.99`,
                            explanations: [
                                "Shows the span of prices."
                            ]
                        },
                        explanations: [
                            "Useful for understanding data spread."
                        ]
                    },
                    {
                        description: "Earliest and latest order dates",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT MIN(order_date) AS first_order, MAX(order_date) AS last_order\nFROM orders;`,
                                explanations: [
                                    "Finds the first and last order dates."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `first_order | last_order\n------------|------------\n2023-01-01  | 2023-12-31`,
                            explanations: [
                                "Indicates the time range of data."
                            ]
                        },
                        explanations: [
                            "Common for time-based summaries."
                        ]
                    }
                ],
                commonCases: [
                    "Finding the highest salary in a department.",
                    "Identifying the first registration date.",
                    "Determining the lowest stock price."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using aggregate functions in WHERE clause",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT * FROM orders WHERE SUM(amount) > 1000;`,
                                explanations: [
                                    "Aggregate functions cannot be used directly in WHERE; they operate after filtering."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT customer_id, SUM(amount) AS total\nFROM orders\nGROUP BY customer_id\nHAVING SUM(amount) > 1000;`,
                                explanations: [
                                    "Use HAVING for filtering on aggregates."
                                ]
                            }
                        ],
                        explanations: [
                            "Remember SQL logical order: FROM → WHERE → GROUP BY → HAVING → SELECT."
                        ]
                    },
                    {
                        description: "Mixing aggregated and non-aggregated columns without GROUP BY",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT department, AVG(salary) FROM employees;`,
                                explanations: [
                                    "department is not aggregated; database may error or return arbitrary value."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT department, AVG(salary) FROM employees GROUP BY department;`,
                                explanations: [
                                    "Group by the non-aggregated column."
                                ]
                            }
                        ],
                        explanations: [
                            "All non-aggregated columns must appear in GROUP BY."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "MySQL Aggregate Functions - https://dev.mysql.com/doc/refman/8.0/en/aggregate-functions.html",
                    "PostgreSQL Aggregate Functions - https://www.postgresql.org/docs/current/functions-aggregate.html",
                    "SQL Server Aggregate Functions - https://learn.microsoft.com/en-us/sql/t-sql/functions/aggregate-functions-transact-sql",
                    "Oracle Aggregate Functions - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Aggregate-Functions.html",
                    "SQLite Aggregate Functions - https://www.sqlite.org/lang_aggfunc.html"
                ]
            }
        ]
    },
    {
        title: "Dispersion Functions",
        definitions: [
            "Dispersion functions measure how spread out the values in a dataset are. They include variance and standard deviation, which are essential for understanding data variability.",
            "Statistical functions that compute the spread of numeric data: VARIANCE, STDDEV, and their population/sample variants. They are aggregate functions that operate on a group of values and return a single number. The formulas use the mean and squared deviations.",
            "These functions tell you whether numbers are close together or widely scattered. A low standard deviation means the data points are near the average; a high one means they are spread out."
        ],
        lists: [
            {
                title: "VARIANCE / VAR_POP / VAR_SAMP",
                definitions: [
                    "Variance measures the average squared deviation of each number from the mean. Population variance uses all data points; sample variance divides by (n-1).",
                    "VAR_POP(expression) computes population variance: sum((x - mean)^2) / n. VAR_SAMP(expression) computes sample variance: sum((x - mean)^2) / (n-1). VARIANCE is an alias often for VAR_SAMP (e.g., MySQL, PostgreSQL) or VAR_POP (check dialect).",
                    "It's a way to quantify how 'spread out' numbers are. If everyone earns the same salary, variance is 0. If salaries vary wildly, variance is large."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax (varies by DBMS)",
                            code: `VARIANCE(expression)       -- often sample variance\nVAR_POP(expression)        -- population variance\nVAR_SAMP(expression)       -- sample variance`,
                            explanations: [
                                "expression: Numeric column or expression.",
                                "NULLs are ignored.",
                                "Returns a numeric value; if fewer than 2 rows (for sample) or 1 row (for population), may return NULL."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Population variance of salaries",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT VAR_POP(salary) AS salary_variance\nFROM employees;`,
                                explanations: [
                                    "Computes population variance of all salaries."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `salary_variance\n----------------\n125000000`,
                            explanations: [
                                "The output represents the average squared deviation from the mean."
                            ]
                        },
                        explanations: [
                            "Used in risk analysis and quality control."
                        ]
                    },
                    {
                        description: "Sample variance per group",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT department, VAR_SAMP(salary) AS sample_var\nFROM employees\nGROUP BY department;`,
                                explanations: [
                                    "Computes sample variance within each department."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `department | sample_var\n-----------|------------\nHR         | 100000000\nIT         | 50000000`,
                            explanations: [
                                "Sample variance uses n-1 denominator, appropriate when data is a sample."
                            ]
                        },
                        explanations: [
                            "Common in inferential statistics."
                        ]
                    }
                ],
                commonCases: [
                    "Analyzing stock price volatility.",
                    "Measuring quality control consistency in manufacturing.",
                    "Comparing variability of test scores across classes."
                ]
            },
            {
                title: "STDDEV / STDDEV_POP / STDDEV_SAMP",
                definitions: [
                    "Standard deviation is the square root of variance. It is expressed in the same units as the original data, making it more interpretable.",
                    "STDDEV_POP(expression) returns population standard deviation = sqrt(VAR_POP). STDDEV_SAMP(expression) returns sample standard deviation = sqrt(VAR_SAMP). STDDEV is an alias, often for sample standard deviation.",
                    "It tells you, on average, how far each value is from the mean. If the standard deviation is small, most values are close to the average."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `STDDEV(expression)        -- often sample stddev\nSTDDEV_POP(expression)     -- population stddev\nSTDDEV_SAMP(expression)    -- sample stddev`,
                            explanations: [
                                "expression: Numeric column.",
                                "NULLs are ignored.",
                                "Returns a non-negative numeric value."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Standard deviation of test scores",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT STDDEV_SAMP(score) AS score_stddev\nFROM test_scores;`,
                                explanations: [
                                    "Computes sample standard deviation of scores."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `score_stddev\n-------------\n12.5`,
                            explanations: [
                                "Indicates average distance from mean is 12.5 points."
                            ]
                        },
                        explanations: [
                            "Helps understand score distribution."
                        ]
                    },
                    {
                        description: "Population standard deviation per product category",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT category, STDDEV_POP(price) AS price_stddev\nFROM products\nGROUP BY category;`,
                                explanations: [
                                    "Shows price variability within each category."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `category | price_stddev\n---------|-------------\nElectronics | 200\nClothing   | 15\nBooks      | 5`,
                            explanations: [
                                "Electronics prices vary widely, books do not."
                            ]
                        },
                        explanations: [
                            "Useful for pricing strategy."
                        ]
                    }
                ],
                commonCases: [
                    "Quality control: monitoring process variation.",
                    "Finance: measuring portfolio risk.",
                    "Education: analyzing test score spread."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Confusing sample and population functions",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT STDDEV(salary) FROM employees; -- user expects population, but gets sample`,
                                explanations: [
                                    "STDDEV may default to sample; if the entire population is being analyzed, this underestimates variability."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT STDDEV_POP(salary) FROM employees;`,
                                explanations: [
                                    "Explicitly use population function when analyzing the whole population."
                                ]
                            }
                        ],
                        explanations: [
                            "Always know whether your data is a sample or entire population."
                        ]
                    },
                    {
                        description: "Calculating variance on a single row",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT VAR_SAMP(value) FROM data WHERE id = 1; -- only one row`,
                                explanations: [
                                    "Sample variance requires at least 2 rows; returns NULL."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT VAR_POP(value) FROM data WHERE id = 1; -- population variance returns 0`,
                                explanations: [
                                    "Use population variance for a single observation, or handle NULLs."
                                ]
                            }
                        ],
                        explanations: [
                            "Understand minimum row requirements."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "MySQL Aggregate Functions - https://dev.mysql.com/doc/refman/8.0/en/aggregate-functions.html",
                    "PostgreSQL Aggregate Functions - https://www.postgresql.org/docs/current/functions-aggregate.html",
                    "SQL Server Statistical Functions - https://learn.microsoft.com/en-us/sql/t-sql/functions/statistical-functions-transact-sql",
                    "Oracle Aggregate Functions - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Aggregate-Functions.html",
                    "SQLite Aggregate Functions - https://www.sqlite.org/lang_aggfunc.html"
                ]
            }
        ]
    },
    {
        title: "Correlation and Covariance Functions",
        definitions: [
            "Correlation and covariance functions measure the relationship between two numeric variables. Covariance indicates the direction of the linear relationship; correlation standardizes this to a value between -1 and 1.",
            "Statistical aggregate functions that compute the covariance or correlation coefficient between two numeric columns. COVAR_POP and COVAR_SAMP compute population and sample covariance. CORR returns the Pearson correlation coefficient. These functions require two columns of equal length (same grouping).",
            "They help you answer: when one number goes up, does the other also go up? Correlation gives a score from -1 (opposite) to 1 (perfectly in sync), with 0 meaning no linear relationship."
        ],
        lists: [
            {
                title: "COVAR_POP and COVAR_SAMP",
                definitions: [
                    "Covariance measures how much two variables change together. Population covariance divides by n; sample covariance divides by n-1.",
                    "COVAR_POP(y, x) computes population covariance = sum((y - mean_y)*(x - mean_x))/n. COVAR_SAMP(y, x) computes sample covariance = sum((y - mean_y)*(x - mean_x))/(n-1). Both ignore rows where either y or x is NULL.",
                    "If both variables tend to be above their means together, covariance is positive. If one is high when the other is low, covariance is negative."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `COVAR_POP(y, x)\nCOVAR_SAMP(y, x)`,
                            explanations: [
                                "y: dependent numeric column.",
                                "x: independent numeric column.",
                                "Both must be numeric.",
                                "Rows where either y or x is NULL are ignored.",
                                "Returns a numeric value; sign indicates direction."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Population covariance between height and weight",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT COVAR_POP(height, weight) AS covar\nFROM measurements;`,
                                explanations: [
                                    "Computes population covariance between height and weight."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `covar\n------\n250.5`,
                            explanations: [
                                "Positive covariance indicates taller people tend to weigh more."
                            ]
                        },
                        explanations: [
                            "Used in exploratory data analysis."
                        ]
                    }
                ],
                commonCases: [
                    "Analyzing the relationship between advertising spend and sales.",
                    "Examining the relationship between temperature and energy consumption.",
                    "Checking dependencies in financial asset returns."
                ]
            },
            {
                title: "CORR",
                definitions: [
                    "Returns the Pearson correlation coefficient between two numeric columns, ranging from -1 to 1.",
                    "CORR(y, x) computes the correlation coefficient as covariance(y,x) divided by the product of their standard deviations. The result is a dimensionless number between -1 and 1 inclusive.",
                    "A score of 1 means perfect positive linear relationship, -1 means perfect negative, 0 means no linear relationship. It's a standardized version of covariance."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `CORR(y, x)`,
                            explanations: [
                                "y: first numeric column.",
                                "x: second numeric column.",
                                "NULL pairs are ignored.",
                                "Returns a value between -1 and 1."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Correlation between study hours and exam scores",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT CORR(hours_studied, exam_score) AS correlation\nFROM student_performance;`,
                                explanations: [
                                    "Computes Pearson correlation between study hours and scores."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `correlation\n-------------\n0.85`,
                            explanations: [
                                "Strong positive correlation: more study hours associated with higher scores."
                            ]
                        },
                        explanations: [
                            "Useful in educational research."
                        ]
                    }
                ],
                commonCases: [
                    "Analyzing the relationship between price and demand.",
                    "Finding correlations in stock market data.",
                    "Identifying relationships in medical data (e.g., dosage vs response)."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using covariance when correlation is needed for comparability",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT COVAR_POP(weight, height) FROM people; -- can't compare with other scales`,
                                explanations: [
                                    "Covariance magnitude depends on units; cannot easily interpret."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT CORR(weight, height) FROM people; -- unitless, comparable`,
                                explanations: [
                                    "Use correlation for standardized measure."
                                ]
                            }
                        ],
                        explanations: [
                            "Choose correlation for interpretability across different data."
                        ]
                    },
                    {
                        description: "Forgetting to handle NULL pairs",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT CORR(col1, col2) FROM table_with_nulls;`,
                                explanations: [
                                    "Rows where either column is NULL are ignored, which may reduce sample size unintentionally."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT CORR(col1, col2) FROM table_with_nulls WHERE col1 IS NOT NULL AND col2 IS NOT NULL;`,
                                explanations: [
                                    "Explicitly filter to complete pairs if needed."
                                ]
                            }
                        ],
                        explanations: [
                            "Be aware of how NULLs affect the computation."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "MySQL Aggregate Functions - https://dev.mysql.com/doc/refman/8.0/en/aggregate-functions.html",
                    "PostgreSQL Aggregate Functions - https://www.postgresql.org/docs/current/functions-aggregate.html",
                    "SQL Server Statistical Functions - https://learn.microsoft.com/en-us/sql/t-sql/functions/statistical-functions-transact-sql",
                    "Oracle SQL Functions - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SQL-Functions.html",
                    "SQLite Aggregate Functions - https://www.sqlite.org/lang_aggfunc.html"
                ]
            }
        ]
    },
    {
        title: "Percentile and Distribution Functions",
        definitions: [
            "Percentile and distribution functions compute the value at a given percentile, the rank of a value, or the cumulative distribution. They are essential for understanding data distribution and outliers.",
            "Functions that return a value corresponding to a given percentile (PERCENTILE_CONT, PERCENTILE_DISC) or compute the percentile rank or cumulative distribution (PERCENT_RANK, CUME_DIST). These can be used as aggregate functions (returning a single value per group) or as window functions (returning a value per row).",
            "These functions answer questions like: what score separates the top 10% from the rest? What percentage of values are below 50? They help you find cutoffs and understand position."
        ],
        lists: [
            {
                title: "PERCENTILE_CONT",
                definitions: [
                    "Returns an interpolated value corresponding to a specified percentile within a group, assuming a continuous distribution.",
                    "PERCENTILE_CONT(fraction) WITHIN GROUP (ORDER BY column) computes a value such that the given fraction of values are less than or equal to it, using linear interpolation between adjacent values if necessary. The fraction must be between 0 and 1.",
                    "It gives you a smooth estimate of a percentile. For example, the median (0.5 percentile) is the middle value, or if there is an even number of values, it's halfway between the two middle values."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `PERCENTILE_CONT(fraction) WITHIN GROUP (ORDER BY column)`,
                            explanations: [
                                "fraction: A numeric literal between 0 and 1 (e.g., 0.5 for median).",
                                "ORDER BY column: The numeric column to sort and compute percentile on.",
                                "Usually used as an aggregate function with GROUP BY."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Median salary per department",
                        codeExamples: [
                            {
                                description: "SQL code (PostgreSQL)",
                                code: `SELECT department,\n       PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY salary) AS median_salary\nFROM employees\nGROUP BY department;`,
                                explanations: [
                                    "Computes the median salary for each department."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `department | median_salary\n-----------|---------------\nHR         | 55000\nIT         | 70000\nSales      | 60000`,
                            explanations: [
                                "Median is interpolated if even number of salaries."
                            ]
                        },
                        explanations: [
                            "Median is more robust to outliers than average."
                        ]
                    },
                    {
                        description: "90th percentile of response times",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT PERCENTILE_CONT(0.9) WITHIN GROUP (ORDER BY response_time) AS p90\nFROM api_logs;`,
                                explanations: [
                                    "Returns the response time below which 90% of observations fall."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `p90\n----\n250`,
                            explanations: [
                                "90% of response times are ≤ 250 ms."
                            ]
                        },
                        explanations: [
                            "Common in performance monitoring."
                        ]
                    }
                ],
                commonCases: [
                    "Calculating median, quartiles, and other percentiles.",
                    "Setting service level agreement (SLA) thresholds.",
                    "Identifying data distribution for reporting."
                ]
            },
            {
                title: "PERCENTILE_DISC",
                definitions: [
                    "Returns the actual value from the dataset that corresponds to a specified percentile, without interpolation.",
                    "PERCENTILE_DISC(fraction) WITHIN GROUP (ORDER BY column) returns the smallest value in the sorted set such that the cumulative distribution is at least the given fraction. It always returns an existing data value.",
                    "Like PERCENTILE_CONT but instead of smoothing, it picks the nearest actual data point. If you ask for the 50th percentile, it gives the middle value (or the lower of the two middle values if even count)."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `PERCENTILE_DISC(fraction) WITHIN GROUP (ORDER BY column)`,
                            explanations: [
                                "fraction: Between 0 and 1.",
                                "ORDER BY column: The column to sort.",
                                "Returns a value from the column itself."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Discrete median of salaries",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT PERCENTILE_DISC(0.5) WITHIN GROUP (ORDER BY salary) AS discrete_median\nFROM employees;`,
                                explanations: [
                                    "Returns the actual middle salary value."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `discrete_median\n----------------\n58000`,
                            explanations: [
                                "If salaries sorted are 50k, 55k, 58k, 60k, 70k, median is 58k (the third value)."
                            ]
                        },
                        explanations: [
                            "Useful when you need an actual data point, not an interpolated value."
                        ]
                    }
                ],
                commonCases: [
                    "Finding the most typical value at a given percentile.",
                    "Creating bin boundaries for histograms.",
                    "Determining cutoff scores for pass/fail."
                ]
            },
            {
                title: "PERCENT_RANK and CUME_DIST (Window Functions)",
                definitions: [
                    "PERCENT_RANK returns the relative rank of a row as a percentage (0 to 1). CUME_DIST returns the cumulative distribution (proportion of rows ≤ current).",
                    "These are window functions that require an OVER clause with ORDER BY. PERCENT_RANK = (rank - 1)/(rows - 1). CUME_DIST = count of rows preceding or equal / total rows. They are used to understand where a value stands in the distribution.",
                    "These functions tell you the standing of a particular row. For a student, PERCENT_RANK might be 0.8, meaning they are better than 80% of classmates. CUME_DIST might be 0.9, meaning 90% scored at or below them."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General syntax",
                            code: `PERCENT_RANK() OVER ( [PARTITION BY ...] ORDER BY column )\nCUME_DIST() OVER ( [PARTITION BY ...] ORDER BY column )`,
                            explanations: [
                                "ORDER BY is required.",
                                "PARTITION BY is optional.",
                                "Return values between 0 and 1."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Percentile rank of sales reps",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT rep_name, sales,\n       PERCENT_RANK() OVER (ORDER BY sales) AS pct_rank\nFROM sales_reps;`,
                                explanations: [
                                    "Shows each rep's relative standing."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `rep_name | sales | pct_rank\n---------|-------|----------\nJohn     | 100   | 0\nMary     | 150   | 0.25\nBob      | 200   | 0.5\nAlice    | 250   | 0.75\nEve      | 300   | 1`,
                            explanations: [
                                "John is at the bottom (0), Eve at top (1)."
                            ]
                        },
                        explanations: [
                            "Useful for performance evaluation."
                        ]
                    },
                    {
                        description: "Cumulative distribution of test scores",
                        codeExamples: [
                            {
                                description: "SQL code",
                                code: `SELECT student, score,\n       CUME_DIST() OVER (ORDER BY score) AS cum_dist\nFROM students;`,
                                explanations: [
                                    "Shows fraction of students scoring at or below each score."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `student | score | cum_dist\n--------|-------|----------\nDave    | 60    | 0.2\nEve     | 70    | 0.4\nFrank   | 80    | 0.6\nAlice   | 90    | 1.0\nBob     | 90    | 1.0`,
                            explanations: [
                                "Alice and Bob both at 90; cum_dist = 1.0 because all scores ≤90."
                            ]
                        },
                        explanations: [
                            "Good for creating cumulative frequency charts."
                        ]
                    }
                ],
                commonCases: [
                    "Computing student percentiles.",
                    "Identifying the percentage of customers below a spending threshold.",
                    "Creating rank-based segments."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using PERCENTILE_CONT without WITHIN GROUP",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT PERCENTILE_CONT(0.5) FROM employees;`,
                                explanations: [
                                    "Syntax requires WITHIN GROUP (ORDER BY column) to define the percentile calculation."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY salary) FROM employees;`,
                                explanations: [
                                    "Include WITHIN GROUP clause."
                                ]
                            }
                        ],
                        explanations: [
                            "Follow the specific syntax for percentile functions."
                        ]
                    },
                    {
                        description: "Using PERCENT_RANK as an aggregate without OVER",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `SELECT PERCENT_RANK(salary) FROM employees;`,
                                explanations: [
                                    "PERCENT_RANK is a window function; requires OVER with ORDER BY."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `SELECT salary, PERCENT_RANK() OVER (ORDER BY salary) FROM employees;`,
                                explanations: [
                                    "Use as window function."
                                ]
                            }
                        ],
                        explanations: [
                            "Distinguish between aggregate and window functions."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "PostgreSQL Aggregate Functions - https://www.postgresql.org/docs/current/functions-aggregate.html",
                    "SQL Server PERCENTILE_CONT - https://learn.microsoft.com/en-us/sql/t-sql/functions/percentile-cont-transact-sql",
                    "Oracle PERCENTILE_CONT - https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/PERCENTILE_CONT.html",
                    "MySQL Window Functions - https://dev.mysql.com/doc/refman/8.0/en/window-functions.html",
                    "SQLite Window Functions - https://www.sqlite.org/windowfunctions.html"
                ]
            }
        ]
    }
]