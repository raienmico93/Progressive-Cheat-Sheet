import type { Components } from "../../../../components/Documentation";

export const SQLKeys: Components[] = [
    {
        title: "SQL Keys — Topic Overview",
        definitions: [
            "Core Definition: SQL keys are columns or combinations of columns used to identify rows, enforce uniqueness, establish relationships between tables, and maintain data integrity in a relational database.",
            "Technical Definition: A key is a relational-database attribute set that participates in tuple identification, uniqueness enforcement, candidate-key selection, or inter-table referential relationships. Different key types describe different logical or physical roles rather than entirely different SQL data types.",
            "Beginner-Friendly Explanation: A key is like an identification system for database records. A primary key tells the database which row is which, while a foreign key connects one table to another."
        ]
    },
    {
        title: "Primary Key",
        definitions: [
            "Core Definition: A primary key is the designated key that uniquely identifies each row in a table.",
            "Technical Definition: A PRIMARY KEY constraint defines the table's principal unique row identifier. Its constituent columns must contain unique values and cannot contain NULL values.",
            "Beginner-Friendly Explanation: A primary key is the table's official ID for each record. For example, student_id can distinguish one student from every other student."
        ],
        lists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "Column-level primary key syntax",
                            code: `CREATE TABLE students (
    student_id INT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL
);`,
                            explanations: [
                                "student_id is the column chosen as the row identifier.",
                                "PRIMARY KEY creates the primary-key constraint.",
                                "Because it is the primary key, student_id cannot contain duplicate or NULL values."
                            ]
                        },
                        {
                            description: "Table-level composite primary key syntax",
                            code: `CREATE TABLE enrollments (
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    enrolled_at DATE NOT NULL,
    PRIMARY KEY (student_id, course_id)
);`,
                            explanations: [
                                "student_id and course_id together form the primary key.",
                                "The combination must be unique.",
                                "A student can therefore enroll in many courses while each student-course combination can occur only once."
                            ]
                        }
                    ],
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Example 1 — Simple integer primary key",
                        codeExample: {
                            code: `CREATE TABLE students (
    student_id INT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL
);

INSERT INTO students VALUES
(1, 'Ana Cruz'),
(2, 'Ben Santos');

SELECT * FROM students;`,
                            explanations: [
                                "The table uses student_id as the primary key.",
                                "Each inserted row receives a distinct identifier.",
                                "SELECT returns both records."
                            ]
                        },
                        outputExample: {
                            outputCode: `student_id | full_name
-----------+------------
1          | Ana Cruz
2          | Ben Santos`,
                            explanations: [
                                "The database stores two unique rows identified by 1 and 2."
                            ]
                        }
                    },
                    {
                        description: "Example 2 — Automatically generated identifier",
                        codeExample: {
                            code: `CREATE TABLE products (
    product_id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL
);

INSERT INTO products (product_name)
VALUES ('Keyboard'), ('Mouse');

SELECT * FROM products;`,
                            explanations: [
                                "AUTO_INCREMENT generates identifiers in MySQL.",
                                "PRIMARY KEY makes product_id the unique row identifier.",
                                "The inserted products do not need explicit product_id values."
                            ]
                        },
                        outputExample: {
                            outputCode: `product_id | product_name
-----------+------------
1          | Keyboard
2          | Mouse`,
                            explanations: [
                                "MySQL assigns the generated identifiers to the two inserted rows."
                            ]
                        }
                    }
                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "A university uses student_id to uniquely identify students.",
                    "An online store uses product_id to identify products.",
                    "A banking system uses account_id to identify accounts.",
                    "A hospital system uses patient_id to identify patient records."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Duplicate primary-key value",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `INSERT INTO students VALUES (1, 'Maria Reyes');
INSERT INTO students VALUES (1, 'John Lee');`,
                                explanation: "The second row attempts to reuse an existing primary-key value."
                            },
                            {
                                description: "Correct",
                                code: `INSERT INTO students VALUES (1, 'Maria Reyes');
INSERT INTO students VALUES (2, 'John Lee');`,
                                explanation: "Each row receives a distinct primary-key value."
                            }
                        ]
                    },
                    {
                        description: "NULL primary-key value",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `INSERT INTO students (student_id, full_name)
VALUES (NULL, 'Maria Reyes');`,
                                explanation: "A primary-key column cannot contain NULL."
                            },
                            {
                                description: "Correct",
                                code: `INSERT INTO students (student_id, full_name)
VALUES (3, 'Maria Reyes');`,
                                explanation: "The row supplies a valid non-null primary-key value."
                            }
                        ]
                    }
                ]
            },
        ]
    },

    {
        title: "Foreign Key",
        definitions: [
            "Core Definition: A foreign key is a column or set of columns in one table that references a key in another table or, where supported, the same table.",
            "Technical Definition: A FOREIGN KEY constraint enforces referential integrity by requiring referencing values to correspond to acceptable values in the referenced key according to the DBMS rules and referential actions.",
            "Beginner-Friendly Explanation: A foreign key is a link between tables. It says, in effect, 'this value must refer to a real record over there.'"
        ],
        lists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic foreign-key syntax",
                            code: `CREATE TABLE customers (
    customer_id INT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL
);

CREATE TABLE orders (
    order_id INT PRIMARY KEY,
    customer_id INT NOT NULL,
    CONSTRAINT fk_orders_customer
        FOREIGN KEY (customer_id)
        REFERENCES customers(customer_id)
);`,
                            explanations: [
                                "customers is the parent table.",
                                "orders is the child table.",
                                "orders.customer_id references customers.customer_id.",
                                "The foreign-key constraint prevents an order from referencing a nonexistent customer."
                            ]
                        },
                        {
                            description: "Foreign key with referential action",
                            code: `CREATE TABLE orders (
    order_id INT PRIMARY KEY,
    customer_id INT,
    CONSTRAINT fk_orders_customer
        FOREIGN KEY (customer_id)
        REFERENCES customers(customer_id)
        ON DELETE SET NULL
);`,
                            explanations: [
                                "When the referenced customer is deleted, the child foreign-key value becomes NULL if the DBMS supports the action and the column permits NULL.",
                                "The action is a data-model decision and should be chosen carefully."
                            ]
                        }
                    ],
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Example 1 — Orders reference customers",
                        codeExample: {
                            code: `CREATE TABLE customers (
    customer_id INT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL
);

CREATE TABLE orders (
    order_id INT PRIMARY KEY,
    customer_id INT NOT NULL,
    CONSTRAINT fk_orders_customer
        FOREIGN KEY (customer_id)
        REFERENCES customers(customer_id)
);

INSERT INTO customers VALUES
(1, 'Ana');

INSERT INTO orders VALUES
(1001, 1);

SELECT o.order_id, c.customer_name
FROM orders o
JOIN customers c
    ON o.customer_id = c.customer_id;`,
                            explanations: [
                                "Customer 1 is created first.",
                                "Order 1001 references customer 1.",
                                "The JOIN follows the foreign-key relationship to display the customer's name."
                            ]
                        },
                        outputExample: {
                            outputCode: `order_id | customer_name
---------+--------------
1001     | Ana`,
                            explanations: [
                                "The order is successfully associated with the existing customer."
                            ]
                        }
                    },
                    {
                        description: "Example 2 — Foreign key rejects an orphan reference",
                        codeExample: {
                            code: `INSERT INTO orders (order_id, customer_id)
VALUES (1002, 999);`,
                            explanations: [
                                "The database searches for customer 999 in the referenced key.",
                                "Because customer 999 does not exist, the foreign-key constraint is violated."
                            ]
                        },
                        outputExample: {
                            outputCode: `ERROR: insert or update violates foreign key constraint`,
                            explanations: [
                                "The exact error text varies between DBMS products."
                            ]
                        }
                    }
                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "Orders reference customers.",
                    "Course enrollments reference students and courses.",
                    "Invoices reference customers and payment accounts.",
                    "Employees may reference managers within the same employees table."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Child row references a missing parent",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `INSERT INTO orders VALUES (1003, 999);`,
                                explanation: "No parent record with customer_id = 999 exists."
                            },
                            {
                                description: "Correct",
                                code: `INSERT INTO customers VALUES (999, 'Existing Customer');
INSERT INTO orders VALUES (1003, 999);`,
                                explanation: "The referenced parent now exists before the child row is inserted."
                            }
                        ]
                    },
                    {
                        description: "Incompatible referenced columns",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `CREATE TABLE customers (
    customer_id INT PRIMARY KEY
);

CREATE TABLE orders (
    customer_id VARCHAR(50),
    FOREIGN KEY (customer_id)
        REFERENCES customers(customer_id)
);`,
                                explanation: "The column definitions may not satisfy the DBMS's compatibility requirements."
                            },
                            {
                                description: "Correct",
                                code: `CREATE TABLE orders (
    customer_id INT,
    FOREIGN KEY (customer_id)
        REFERENCES customers(customer_id)
);`,
                                explanation: "The example uses matching INT definitions."
                            }
                        ]
                    }
                ]
            },
        ]
    },

    {
        title: "Candidate Key",
        definitions: [
            "Core Definition: A candidate key is a minimal set of attributes that can uniquely identify each row.",
            "Technical Definition: A candidate key is a superkey with no unnecessary attribute; removing any attribute from it would cause it to lose uniqueness.",
            "Beginner-Friendly Explanation: A candidate key is any smallest possible combination of columns that could serve as the table's unique identifier."
        ],
        lists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "Two candidate keys implemented as primary and unique constraints",
                            code: `CREATE TABLE users (
    user_id INT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE
);`,
                            explanations: [
                                "user_id is the chosen primary key.",
                                "username and email are alternative uniqueness constraints.",
                                "Under the stated model, each could be a candidate key if each value is guaranteed to be unique and minimal."
                            ]
                        }
                    ],
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Possible candidate keys: user_id, username, and email",
                        codeExample: {
                            code: `CREATE TABLE users (
    user_id INT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE
);

SELECT user_id, username, email
FROM users;`,
                            explanations: [
                                "The primary key is user_id.",
                                "username and email are also constrained to be unique.",
                                "In data-modeling terms, each can represent a candidate identifier if each is minimal and guaranteed unique."
                            ]
                        },
                        outputExample: {
                            outputCode: `user_id | username | email
--------+----------+-------------------`,
                            explanations: [
                                "The SELECT shows the columns that may participate in unique identification."
                            ]
                        }
                    }
                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "A user account may have both a generated user_id and a unique email address.",
                    "An employee table may have employee_id and a government-issued employee number under appropriate business rules.",
                    "A product may have an internal product_id and a unique SKU."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Calling a non-minimal superkey a candidate key",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `-- Suppose user_id alone is already unique.
-- Treating (user_id, email) as a candidate key is incorrect.`,
                                explanation: "The combination is not minimal because user_id already uniquely identifies the row."
                            },
                            {
                                description: "Correct",
                                code: `-- user_id is a candidate key
-- email is a candidate key only if it is independently unique
PRIMARY KEY (user_id),
UNIQUE (email)`,
                                explanation: "Each key is considered independently for minimal uniqueness."
                            }
                        ]
                    }
                ]
            }
        ]
    },

    {
        title: "Alternate Key",
        definitions: [
            "Core Definition: An alternate key is a candidate key that was not selected as the primary key.",
            "Technical Definition: After one candidate key is designated as the primary key, the remaining candidate keys become alternate keys and are typically enforced through UNIQUE constraints.",
            "Beginner-Friendly Explanation: An alternate key is another valid unique identifier that the table could have used, but did not choose as its main primary key."
        ],
        lists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "Primary key plus alternate key",
                            code: `CREATE TABLE employees (
    employee_id INT PRIMARY KEY,
    employee_number VARCHAR(20) NOT NULL UNIQUE,
    employee_name VARCHAR(100) NOT NULL
);`,
                            explanations: [
                                "employee_id is the primary key.",
                                "employee_number is enforced as unique and can act as an alternate key."
                            ]
                        }
                    ],
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Employee ID and employee number",
                        codeExample: {
                            code: `CREATE TABLE employees (
    employee_id INT PRIMARY KEY,
    employee_number VARCHAR(20) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL
);

INSERT INTO employees
VALUES (1, 'EMP-001', 'Ana Cruz');

SELECT employee_id, employee_number, name
FROM employees;`,
                            explanations: [
                                "employee_id is the primary key.",
                                "employee_number is a separately enforced unique identifier.",
                                "The application can use employee_number for human-facing identification without changing the database's primary key."
                            ]
                        },
                        outputExample: {
                            outputCode: `employee_id | employee_number | name
------------+-----------------+---------
1           | EMP-001         | Ana Cruz`,
                            explanations: [
                                "The row has two distinct identifiers with different design roles."
                            ]
                        }
                    }
                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "A company uses an internal integer ID as the primary key and a human-readable employee number as an alternate key.",
                    "An e-commerce product may use product_id as the primary key and SKU as an alternate key.",
                    "A library system may use a generated member_id as the primary key and a unique membership number as an alternate key."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Forgetting to enforce the alternate identifier",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `CREATE TABLE employees (
    employee_id INT PRIMARY KEY,
    employee_number VARCHAR(20),
    name VARCHAR(100)
);`,
                                explanation: "employee_number is not protected from duplicates."
                            },
                            {
                                description: "Correct",
                                code: `CREATE TABLE employees (
    employee_id INT PRIMARY KEY,
    employee_number VARCHAR(20) NOT NULL UNIQUE,
    name VARCHAR(100)
);`,
                                explanation: "UNIQUE enforces the intended alternate identifier."
                            }
                        ]
                    }
                ]
            },
        ]
    },

    {
        title: "Composite Key",
        definitions: [
            "Core Definition: A composite key is a key consisting of two or more columns whose combined values uniquely identify a row.",
            "Technical Definition: A composite candidate, primary, or foreign key is a multi-attribute key in which the combination of participating attributes provides the required uniqueness or referential relationship.",
            "Beginner-Friendly Explanation: A composite key uses several columns together instead of one column alone to identify a record."
        ],
        lists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "Composite primary key",
                            code: `CREATE TABLE enrollments (
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    enrolled_at DATE NOT NULL,
    PRIMARY KEY (student_id, course_id)
);`,
                            explanations: [
                                "The pair (student_id, course_id) is the identifier.",
                                "The same student cannot be enrolled in the same course twice under this model."
                            ]
                        },
                        {
                            description: "Composite foreign key",
                            code: `CREATE TABLE products (
    category_id INT NOT NULL,
    product_id INT NOT NULL,
    PRIMARY KEY (category_id, product_id)
);

CREATE TABLE order_items (
    order_id INT NOT NULL,
    category_id INT NOT NULL,
    product_id INT NOT NULL,
    FOREIGN KEY (category_id, product_id)
        REFERENCES products(category_id, product_id)
);`,
                            explanations: [
                                "Both foreign-key columns are required to identify the corresponding parent row.",
                                "The column order matches in the child and parent key definitions."
                            ]
                        }
                    ],
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Many-to-many bridge table",
                        codeExample: {
                            code: `CREATE TABLE students (
    student_id INT PRIMARY KEY,
    name VARCHAR(100)
);

CREATE TABLE courses (
    course_id INT PRIMARY KEY,
    title VARCHAR(100)
);

CREATE TABLE enrollments (
    student_id INT,
    course_id INT,
    PRIMARY KEY (student_id, course_id),
    FOREIGN KEY (student_id) REFERENCES students(student_id),
    FOREIGN KEY (course_id) REFERENCES courses(course_id)
);

INSERT INTO enrollments VALUES
(1, 101),
(1, 102);

SELECT * FROM enrollments;`,
                            explanations: [
                                "The bridge table connects students and courses.",
                                "student_id alone is not unique in enrollments.",
                                "course_id alone is not unique in enrollments.",
                                "Together, student_id and course_id uniquely identify each enrollment."
                            ]
                        },
                        outputExample: {
                            outputCode: `student_id | course_id
-----------+----------
1          | 101
1          | 102`,
                            explanations: [
                                "The same student appears more than once because different courses produce different composite keys."
                            ]
                        }
                    }
                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "Student-course enrollment is identified by student_id plus course_id.",
                    "Order-product line items may use order_id plus product_id when the business model guarantees one line per product per order.",
                    "A regional inventory system may identify an item using warehouse_id plus product_id."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using only one component of a composite relationship",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `FOREIGN KEY (student_id)
REFERENCES enrollments(student_id);`,
                                explanation: "This does not reproduce a required composite relationship when the parent key is (student_id, course_id)."
                            },
                            {
                                description: "Correct",
                                code: `FOREIGN KEY (student_id, course_id)
REFERENCES enrollments(student_id, course_id);`,
                                explanation: "The entire composite relationship is represented."
                            }
                        ]
                    }
                ]
            }
        ]
    },

    {
        title: "Natural Key",
        definitions: [
            "Core Definition: A natural key is an identifier whose value comes from meaningful real-world or business data.",
            "Technical Definition: A natural key is a candidate key derived from attributes with domain meaning rather than from an artificially generated surrogate identifier.",
            "Beginner-Friendly Explanation: A natural key is an ID that already exists because the real-world object has a meaningful identifier, such as an ISBN or a carefully governed product SKU."
        ],
        lists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "ISBN-style natural key",
                            code: `CREATE TABLE books (
    isbn CHAR(13) PRIMARY KEY,
    title VARCHAR(200) NOT NULL
);`,
                            explanations: [
                                "isbn has business meaning outside the database.",
                                "It is selected directly as the primary identifier in this model."
                            ]
                        },
                        {
                            description: "Natural alternate key with surrogate primary key",
                            code: `CREATE TABLE products (
    product_id BIGINT PRIMARY KEY,
    sku VARCHAR(50) NOT NULL UNIQUE,
    product_name VARCHAR(100) NOT NULL
);`,
                            explanations: [
                                "product_id is the surrogate primary key.",
                                "sku remains a natural business identifier enforced as UNIQUE."
                            ]
                        }
                    ],
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Natural key as primary key",
                        codeExample: {
                            code: `CREATE TABLE countries (
    iso_code CHAR(2) PRIMARY KEY,
    country_name VARCHAR(100) NOT NULL
);

INSERT INTO countries VALUES
('PH', 'Philippines'),
('JP', 'Japan');

SELECT * FROM countries;`,
                            explanations: [
                                "iso_code is meaningful domain data.",
                                "The schema uses the business identifier directly as the primary key."
                            ]
                        },
                        outputExample: {
                            outputCode: `iso_code | country_name
---------+-------------
PH       | Philippines
JP       | Japan`,
                            explanations: [
                                "The key is meaningful and directly recognizable."
                            ]
                        }
                    }
                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "ISBN can identify books when the chosen ISBN semantics fit the application.",
                    "A governed ISO-style country code can identify countries.",
                    "A company-controlled SKU can act as a natural business identifier when it is guaranteed unique and stable."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using a mutable field such as name as a natural key",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `CREATE TABLE customers (
    customer_name VARCHAR(100) PRIMARY KEY
);`,
                                explanation: "Names are generally not guaranteed to be unique and can change."
                            },
                            {
                                description: "Correct",
                                code: `CREATE TABLE customers (
    customer_id BIGINT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL
);`,
                                explanation: "A stable generated identifier handles row identity while the name remains ordinary data."
                            }
                        ]
                    }
                ]
            }
        ]
    },

    {
        title: "Surrogate Key",
        definitions: [
            "Core Definition: A surrogate key is an artificial identifier introduced specifically to identify a row.",
            "Technical Definition: A surrogate key has no intrinsic business meaning and is commonly generated by a database sequence, identity mechanism, auto-increment mechanism, UUID, or another identifier-generation strategy.",
            "Beginner-Friendly Explanation: A surrogate key is a database-generated ID whose main job is to identify a row, such as customer_id = 1001."
        ],
        lists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "MySQL AUTO_INCREMENT surrogate key",
                            code: `CREATE TABLE customers (
    customer_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    full_name VARCHAR(100) NOT NULL
);`,
                            explanations: [
                                "customer_id is generated automatically by MySQL.",
                                "email remains a separate business uniqueness rule."
                            ]
                        },
                        {
                            description: "PostgreSQL identity-style surrogate key",
                            code: `CREATE TABLE customers (
    customer_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    full_name VARCHAR(100) NOT NULL
);`,
                            explanations: [
                                "GENERATED ALWAYS AS IDENTITY is PostgreSQL's standard-style identity mechanism.",
                                "customer_id is the technical primary identifier.",
                                "email remains independently unique."
                            ]
                        }
                    ],
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Generated surrogate key with unique email",
                        codeExample: {
                            code: `CREATE TABLE users (
    user_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL
);

INSERT INTO users (email, name)
VALUES
('ana@example.com', 'Ana'),
('ben@example.com', 'Ben');

SELECT * FROM users;`,
                            explanations: [
                                "The database generates user_id.",
                                "email remains unique independently of the surrogate ID."
                            ]
                        },
                        outputExample: {
                            outputCode: `user_id | email             | name
--------+-------------------+------
1       | ana@example.com   | Ana
2       | ben@example.com   | Ben`,
                            explanations: [
                                "The surrogate keys are generated while the meaningful email values are preserved as an alternate unique identifier."
                            ]
                        }
                    }
                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "Large web applications often use generated numeric or UUID-style identifiers for database rows.",
                    "Customer databases may use internal generated IDs while retaining email or customer numbers as business identifiers.",
                    "Distributed systems may prefer generated globally unique identifiers when records are created across multiple services."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Assuming a surrogate key enforces business uniqueness",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `CREATE TABLE users (
    user_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255)
);`,
                                explanation: "Multiple rows may contain the same email because no UNIQUE constraint exists."
                            },
                            {
                                description: "Correct",
                                code: `CREATE TABLE users (
    user_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE
);`,
                                explanation: "The surrogate key identifies rows while UNIQUE enforces the business rule."
                            }
                        ]
                    }
                ]
            }
        ]
    },

    {
        title: "Unique Key",
        definitions: [
            "Core Definition: A unique key is a database constraint that prevents duplicate values across the constrained column or column combination.",
            "Technical Definition: UNIQUE is a SQL integrity constraint used to require uniqueness for one or more columns other than the table's designated primary key.",
            "Beginner-Friendly Explanation: A unique key says, 'No two rows can use the same value here.'"
        ],
        lists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "Column-level UNIQUE",
                            code: `CREATE TABLE users (
    user_id INT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE
);`,
                            explanations: [
                                "email cannot contain duplicate non-null values.",
                                "user_id remains the primary key."
                            ]
                        },
                        {
                            description: "Table-level composite UNIQUE",
                            code: `CREATE TABLE room_bookings (
    booking_id INT PRIMARY KEY,
    room_id INT NOT NULL,
    booking_date DATE NOT NULL,
    CONSTRAINT uq_room_date
        UNIQUE (room_id, booking_date)
);`,
                            explanations: [
                                "The combination of room_id and booking_date must be unique.",
                                "The same room cannot have multiple rows for the same date under this model."
                            ]
                        }
                    ],
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Unique email address",
                        codeExample: {
                            code: `CREATE TABLE users (
    user_id INT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE
);

INSERT INTO users VALUES
(1, 'ana@example.com');

INSERT INTO users VALUES
(2, 'ana@example.com');`,
                            explanations: [
                                "The first row creates the email value.",
                                "The second row attempts to reuse that unique value.",
                                "The UNIQUE constraint rejects the second insertion."
                            ]
                        },
                        outputExample: {
                            outputCode: `ERROR: duplicate value violates unique constraint`,
                            explanations: [
                                "Exact wording is DBMS-specific."
                            ]
                        }
                    }
                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "Email addresses may be unique within a user-account system.",
                    "SKUs may be unique within an inventory system.",
                    "A room_id plus booking_date combination may be unique in a daily booking model."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Duplicate data prevents UNIQUE constraint creation",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `ALTER TABLE users
ADD CONSTRAINT uq_email UNIQUE (email);`,
                                explanation: "This fails when existing rows already contain duplicate email values."
                            },
                            {
                                description: "Correct",
                                code: `SELECT email, COUNT(*)
FROM users
GROUP BY email
HAVING COUNT(*) > 1;

/* Resolve duplicates first, then add UNIQUE. */

ALTER TABLE users
ADD CONSTRAINT uq_email UNIQUE (email);`,
                                explanation: "Duplicate data is identified before the constraint is introduced."
                            }
                        ]
                    }
                ]
            }
        ]
    },

    {
        title: "Super Key",
        definitions: [
            "Core Definition: A super key is any set of one or more attributes that uniquely identifies each row.",
            "Technical Definition: A superkey is a relation attribute set whose values uniquely determine a tuple; it may contain unnecessary attributes and therefore need not be minimal.",
            "Beginner-Friendly Explanation: A super key is any column combination that can identify a row, even when it contains extra columns that are not actually needed."
        ],
        lists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "SQL illustration of a superkey",
                            code: `CREATE TABLE students (
    student_id INT PRIMARY KEY,
    email VARCHAR(255) UNIQUE,
    name VARCHAR(100)
);

/*
(student_id) is a superkey.
(student_id, email) is also a superkey.
(student_id, name) is also a superkey.

But only student_id is minimal among these examples.
*/`,
                            explanations: [
                                "The SQL database does not require a separate SUPER KEY keyword.",
                                "Super key is primarily a relational-design concept.",
                                "Uniqueness comes from the fact that student_id alone uniquely identifies the row."
                            ]
                        }
                    ],
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Distinguishing super keys from candidate keys",
                        codeExample: {
                            code: `CREATE TABLE employees (
    employee_id INT PRIMARY KEY,
    email VARCHAR(255) UNIQUE,
    name VARCHAR(100)
);

/*
Super keys:
1. (employee_id)
2. (employee_id, email)
3. (employee_id, name)
4. (employee_id, email, name)

Candidate keys under this model:
1. (employee_id)
2. (email)
*/`,
                            explanations: [
                                "All listed superkeys contain employee_id, which is unique.",
                                "email is also unique, so it is a candidate key if it is non-null and minimal under the logical model.",
                                "Combinations containing unnecessary attributes are still superkeys."
                            ]
                        },
                        outputExample: {
                            outputCode: `Super key = uniquely identifying set
Candidate key = minimal super key`,
                            explanations: [
                                "The distinction is based on minimality."
                            ]
                        }
                    }
                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "Database designers enumerate superkeys to reason about candidate keys.",
                    "Normalization exercises use superkeys and candidate keys to define functional dependencies.",
                    "Schema design tools may reason about unique attribute sets even though SQL exposes PRIMARY KEY and UNIQUE constraints instead of a SUPER KEY command."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Confusing all super keys with candidate keys",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `-- (student_id, email) is called a candidate key
-- when student_id is already unique.`,
                                explanation: "The set is not minimal."
                            },
                            {
                                description: "Correct",
                                code: `-- (student_id, email) is a super key.
-- (student_id) is a candidate key if student_id alone is unique.`,
                                explanation: "Removing email still preserves uniqueness, so the larger set is not minimal."
                            }
                        ]
                    }
                ]
            }
        ]
    },

    {
        title: "Key Selection Principles",
        definitions: [
            "Core Definition: Key selection principles are design rules used to choose identifiers that remain unique, stable, maintainable, performant, and semantically appropriate.",
            "Technical Definition: Key selection evaluates candidate and surrogate identifiers according to uniqueness, minimality, stability, dependency, width, indexing cost, integration requirements, and business semantics.",
            "Beginner-Friendly Explanation: Choosing a key is not just choosing a column that looks unique; you should choose an identifier that will remain reliable as the database grows and changes."
        ],
        lists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "Balanced surrogate-key design",
                            code: `CREATE TABLE customers (
    customer_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_number VARCHAR(30) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    full_name VARCHAR(100) NOT NULL
);`,
                            explanations: [
                                "customer_id provides compact technical identity.",
                                "customer_number preserves a meaningful business identifier.",
                                "email remains uniquely constrained where the business rule requires it.",
                                "This separates row identity from business uniqueness."
                            ]
                        },
                        {
                            description: "Composite key design",
                            code: `CREATE TABLE enrollment (
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    PRIMARY KEY (student_id, course_id)
);`,
                            explanations: [
                                "A composite primary key is appropriate when the relationship itself is naturally identified by the two participating entities.",
                                "The design prevents duplicate student-course relationships."
                            ]
                        }
                    ],
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Example 1 — Natural primary key",
                        codeExample: {
                            code: `CREATE TABLE countries (
    iso_code CHAR(2) PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);`,
                            explanations: [
                                "The natural identifier is short, meaningful, and governed by a standards-based domain in the application model.",
                                "A natural key is suitable when the identifier is reliably stable for the required scope."
                            ]
                        },
                        outputExample: {
                            outputCode: `iso_code | name
---------+-------------
PH       | Philippines
JP       | Japan`,
                            explanations: [
                                "The primary key directly represents the domain identifier."
                            ]
                        }
                    },
                    {
                        description: "Example 2 — Surrogate primary key plus natural alternate key",
                        codeExample: {
                            code: `CREATE TABLE products (
    product_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    sku VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL
);`,
                            explanations: [
                                "product_id is optimized for internal row identity.",
                                "sku preserves business uniqueness.",
                                "The two constraints solve different design problems."
                            ]
                        },
                        outputExample: {
                            outputCode: `product_id | sku      | name
-----------+----------+---------
1          | SKU-1001 | Keyboard
2          | SKU-1002 | Mouse`,
                            explanations: [
                                "The generated key is compact, while the business identifier remains unique."
                            ]
                        }
                    },
                    {
                        description: "Example 3 — Composite key where the relationship is the identity",
                        codeExample: {
                            code: `CREATE TABLE student_course (
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    PRIMARY KEY (student_id, course_id)
);`,
                            explanations: [
                                "Neither column is sufficient alone if a student takes multiple courses and each course has multiple students.",
                                "The pair identifies the association."
                            ]
                        },
                        outputExample: {
                            outputCode: `student_id | course_id
-----------+----------
1          | 101
1          | 102
2          | 101`,
                            explanations: [
                                "Every student-course pair is unique."
                            ]
                        }
                    },
                    {
                        description: "Example 4 — Key decision comparison",
                        codeExample: {
                            code: `/*
Decision checklist:

1. Is there a stable, guaranteed unique natural identifier?
2. Is it minimal?
3. Is it compact enough for frequent foreign-key use?
4. Can it change?
5. Does it reveal business information?
6. Will the application expose it publicly?
7. Is a composite relationship the real identity?
*/`,
                            explanations: [
                                "The checklist helps the designer evaluate a natural key, surrogate key, or composite key before implementation."
                            ]
                        },
                        outputExample: {
                            outputCode: `Stable + unique + compact + low-change
        → Strong candidate

Mutable or wide business identifier
        → Consider surrogate primary key

Relationship identified by multiple entities
        → Consider composite key`,
                            explanations: [
                                "The result depends on the actual domain rules rather than a one-size-fits-all rule."
                            ]
                        }
                    }
                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "An e-commerce system commonly separates internal product identity from SKU uniqueness.",
                    "A university commonly uses a composite identifier for a student-course association or a surrogate enrollment ID depending on reporting and relationship requirements.",
                    "A distributed service may use generated identifiers because records can be created independently across nodes.",
                    "A regulated enterprise may retain a domain identifier as a UNIQUE alternate key while using a technical primary key internally."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Choosing a mutable name as the primary key",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `CREATE TABLE customers (
    customer_name VARCHAR(100) PRIMARY KEY
);`,
                                explanation: "Names are usually mutable and may not be unique."
                            },
                            {
                                description: "Correct",
                                code: `CREATE TABLE customers (
    customer_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL
);`,
                                explanation: "The surrogate key handles identity while the name remains descriptive data."
                            }
                        ]
                    },
                    {
                        description: "Using a surrogate key without enforcing business uniqueness",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `CREATE TABLE products (
    product_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    sku VARCHAR(50)
);`,
                                explanation: "The database allows duplicate SKUs."
                            },
                            {
                                description: "Correct",
                                code: `CREATE TABLE products (
    product_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    sku VARCHAR(50) NOT NULL UNIQUE
);`,
                                explanation: "The surrogate key identifies the row and UNIQUE enforces the business identifier."
                            }
                        ]
                    },
                    {
                        description: "Overly wide composite primary key",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `PRIMARY KEY (
    country_code,
    department_code,
    customer_type,
    customer_number,
    registration_year,
    region_code
)`,
                                explanation: "A very wide key can increase index size and make every referencing foreign key more expensive."
                            },
                            {
                                description: "Correct",
                                code: `PRIMARY KEY (customer_id),
UNIQUE (
    country_code,
    department_code,
    customer_type,
    customer_number,
    registration_year,
    region_code
)`,
                                explanation: "A compact surrogate key can serve row identity while the business combination remains uniquely constrained when required."
                            }
                        ]
                    }
                ]
            }
        ]
    },

    {
        title: "SQL Keys — Complete Comparison",
        definitions: [
            "Primary Key: The designated principal identifier for rows.",
            "Foreign Key: A reference from one table to a key in another table or a supported self-reference.",
            "Candidate Key: A minimal unique identifier that could serve as the primary key.",
            "Alternate Key: A candidate key that was not chosen as the primary key.",
            "Composite Key: A key consisting of multiple columns.",
            "Natural Key: A meaningful business/domain identifier.",
            "Surrogate Key: An artificial technical identifier.",
            "Unique Key: A SQL uniqueness constraint for one or more columns.",
            "Super Key: Any attribute set that uniquely identifies rows, whether minimal or not."
        ],
        lists: [
            {
                header: "Key Features",
                definitions: [
                    "Primary Key → one designated principal row identifier.",
                    "Foreign Key → inter-table or self-referencing relationship.",
                    "Candidate Key → minimal unique identifier.",
                    "Alternate Key → non-primary candidate key.",
                    "Composite Key → multi-column key.",
                    "Natural Key → business-meaningful identifier.",
                    "Surrogate Key → artificial technical identifier.",
                    "Unique Key → database uniqueness enforcement.",
                    "Super Key → any unique attribute set, including non-minimal sets."
                ]
            }
        ]
    },

    {
        title: "References",
        references: [
            "ISO — ISO/IEC 9075 Database Languages — SQL — https://www.iso.org/standard/76583.html",
            "PostgreSQL Documentation — Constraints — https://www.postgresql.org/docs/current/ddl-constraints.html",
            "PostgreSQL Documentation — CREATE TABLE — https://www.postgresql.org/docs/current/sql-createtable.html",
            "MySQL 8.4 Reference Manual — PRIMARY KEY and UNIQUE Index Constraints — https://dev.mysql.com/doc/refman/8.4/en/constraint-primary-key.html",
            "MySQL 8.4 Reference Manual — FOREIGN KEY Constraints — https://dev.mysql.com/doc/refman/8.4/en/create-table-foreign-keys.html",
            "MySQL 8.4 Reference Manual — How MySQL Deals with Constraints — https://dev.mysql.com/doc/refman/8.4/en/constraints.html",
            "MySQL 8.4 Reference Manual — Primary Key Optimization — https://dev.mysql.com/doc/refman/8.4/en/primary-key-optimization.html",
            "Microsoft Learn — Primary and Foreign Key Constraints — https://learn.microsoft.com/en-us/sql/relational-databases/tables/primary-and-foreign-key-constraints",
            "Microsoft Learn — Unique Constraints and Check Constraints — https://learn.microsoft.com/en-us/sql/relational-databases/tables/unique-constraints-and-check-constraints",
            "Oracle Database Documentation — Constraints — https://docs.oracle.com/en/database/oracle/oracle-database/",
            "Silberschatz, Korth, Sudarshan — Database System Concepts — https://www.db-book.com/",
            "Ramakrishnan and Gehrke — Database Management Systems — https://www.cs.utexas.edu/~lorenzo/corsi/cs380d/"
        ]
    }
]