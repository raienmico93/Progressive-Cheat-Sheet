import type { Components } from "../../../../components/Documentation";

export const Intro: Components[] = [
    {
        title: 'What is JDBC?', definitions: [
            'JDBC (Java Database Connectivity) is the standard Java API for connecting Java applications to relational databases.',
            'It provides a database-independent way for Java programs to interact with databases such as MySQL, PostgreSQL, Oracle, SQL Server, SQLite, and many others.',
            <>JDBC enables developers to:<ul>
                <li>Establish connections to databases.</li><li>Execute SQL statements and stored procedures.</li><li>Retrieve and process query results.</li>
                <li>Insert, update, and delete records.</li><li>Manage transactions and database metadata.</li><li>Handle database exceptions efficiently.</li>
            </ul></>,
            'JDBC acts as a bridge between Java applications and database management systems (DBMS), allowing developers to write portable database-access code.'
        ]
    }, {
        title: 'Why JDBC?', nestedDefinition: {
            name: 'Before JDBC, applications often depended on database-specific APIs. JDBC provides:', list: [
                {name: <><strong>Database Independence</strong> – Write code once and connect to different databases using appropriate JDBC drivers.</>},
                {name: <><strong>Platform Independence</strong> – Works across all platforms that support Java.</>},
                {name: <><strong>Standardized API</strong> – Consistent programming model for database access.</>},
                {name: <><strong>Scalability</strong> – Supports both small desktop applications and large enterprise systems.</>},
                {name: <><strong>Security and Reliability</strong> – Supports prepared statements, transactions, and connection pooling.</>},
            ]
        }
    }, {
        title: 'Applications That Use JDBC', nestedDefinition: {
            name: 'Any Java-based application can use JDBC, including:', list: [
                {name: 'Java Desktop Applications'}, {name: 'Java Web Applications'}, {name: 'Jakarta EE Applications'}, {name: 'Spring and Spring Boot Applications'},
                {name: 'Microservices'},             {name: 'Enterprise Systems'},    {name: 'REST APIs'},               {name: 'Cloud-Native Java Applications'},
            ]
        }
    }, {
        title: 'Prerequisites', nestedDefinition: {
            name: 'Before learning JDBC, you should have a basic understanding of:', list: [
                {name: '1. Core Java Programming'},        {name: '2. SQL (Structured Query Language)'},
                {name: '3. Relational Database Concepts'}, {name: '4. Database Management Systems (MySQL, PostgreSQL, Oracle, etc.)'},
            ]
        }
    }, {
        title: 'JDBC Architecture', definitions: [
            'JDBC follows a layered architecture that enables communication between Java applications and databases.',
            <><strong>Main Layers</strong><ul><li>JDBC API Layer</li><li>JDBC Driver Layer</li></ul></>
        ], lists: [
            {
                title: '1. JDBC API Layer', definitions: [
                    'Provides interfaces and classes that application developers use.',
                    <>Examples:<ul><li>Connection</li><li>Statement</li><li>PreparedStatement</li><li>CallableStatement</li><li>ResultSet</li></ul></>
                ]
            }, {
                title: '2. JDBC Driver Layer', definition: 'Contains database-specific JDBC drivers that translate JDBC calls into commands understood by the target database.',
                example: {
                    description: 'JDBC Architecture Flow',
                    codeExample: {
                        isDark: true,
                        code: `   Java Application\n         │\n         ▼\n      JDBC API\n         │\n         ▼\nDriverManager / DataSource
         │\n         ▼\n     JDBC Driver\n         │\n         ▼\n      Database`
                    },
                    explanations: [
                        '1. The Java application requests a database connection.',
                        '2. DriverManager or DataSource identifies the appropriate JDBC driver.',
                        '3. The JDBC driver establishes communication with the database.',
                        '4. SQL statements are executed.',
                        '5. Results are returned as ResultSet objects.',
                        '6. The application processes the results.'
                    ]
                }
            }
        ]
    }, {
        title: 'JDBC Processing Models', definition: 'JDBC supports two common architectures:',
        lists: [
            {
                title: '1. Two-Tier Architecture', definitions: [
                    'Client directly communicates with the database.', 'Suitable for desktop and small-scale applications.'
                ],
                example: {codeExample: {isDark: true, code: 'Client Application\n       │\n       ▼\n    Database'}}
            }, {
                title: '2. Three-Tier Architecture', definitions: [
                    'Business logic resides in the middle tier.', 'Common in enterprise and web applications.', 
                    'Improves scalability, security, and maintainability.'
                ],
                example: {codeExample: {isDark: true, code: '     Client\n       │\n       ▼\nApplication Server\n       │\n       ▼\n Database Server'}}
            }
        ]
    }, {
        title: 'Core JDBC Components', lists: [
            {
                title: 'DriverManager', definition: 'The DriverManager class manages JDBC drivers and establishes database connections.',
                example: {codeExample:{code: 'Connection con = DriverManager.getConnection(url, user, password);'}}
            }, {
                title: 'Driver', definitions: [
                    'A JDBC Driver is a database-specific implementation that enables communication between Java applications and databases.',
                    <>Examples:<ul><li>MySQL JDBC Driver</li><li>PostgreSQL JDBC Driver</li><li>Oracle JDBC Driver</li><li>Microsoft SQL Server JDBC Driver</li></ul></>,
                    'Modern JDBC drivers are automatically discovered using the Service Provider mechanism, eliminating the need for explicit driver loading in most cases.'
                ],
            }, {
                title: 'Connection', definitions: [
                    'Represents an active connection between a Java application and a database.',
                    <>Responsibilities:<ul><li>Execute SQL statements</li><li>Manage transactions</li><li>Create Statement objects</li></ul></>
                ],
                example: {codeExample:{code: 'Connection conn = DriverManager.getConnection(url, user, password);'}}
            }, {
                title: 'Statement', definition: 'Executes static SQL.',
                example: {codeExample:{code: 'Statement stmt = conn.createStatement();'}}
            }, {
                title: 'PreparedStatement', definitions: [
                    'Executes parameterized SQL statements.',
                    <>Advantages:<ul><li>Better performance</li><li>Protection against SQL Injection</li><li>Reusable queries</li></ul></>
                ],
                example: {codeExample:{code: 'PreparedStatement ps =\n    conn.prepareStatement(\n        "SELECT * FROM users WHERE id = ?");'}}
            }, {
                title: 'CallableStatement', definition: 'Used to execute stored procedures.',
                example: {codeExample:{code: 'CallableStatement cs = conn.prepareCall("{call getUser(?)}");'}}
            }, {
                title: 'ResultSet', definitions: [
                    'Stores data returned from SQL queries.',
                    <>Features:<ul><li>Cursor-based navigation</li><li>Access column data by name or index</li><li>Supports scrolling and updating (when configured)</li></ul></>
                ],
                example: {codeExample:{code: 'ResultSet rs = stmt.executeQuery("SELECT * FROM users");'}}
            }, {
                title: 'SQLException', definitions: [
                    'Represents database access errors.',
                    <>Useful methods:<ul><li>e.getMessage();</li><li>e.getErrorCode();</li><li>e.getSQLState();</li></ul></>
                ],
                example: {codeExample:{code: 'try {\n    // JDBC Code\n}\ncatch(SQLException e) {\n    e.printStackTrace();\n}'}}
            }, 
        ]
    }, {
        title: 'JDBC Driver Types', 
        definition: 'Historically, JDBC defined four driver types:',
        nestedDefinitions: [
            {name: <><strong>Type 1</strong> – JDBC-ODBC Bridge Driver</>, list: [
                {name: 'Converts JDBC calls into ODBC calls.'},
                {name: 'Deprecated and removed from Java 8 onward.'}
            ]},{name: <><strong>Type 2</strong> – Native API Driver</>, list: [
                {name: 'Uses database vendor native libraries.'},
            ]},{name: <><strong>Type 3</strong> – Network Protocol Driver</>, list: [
                {name: 'Uses middleware server for database communication.'},
            ]},{name: <><strong>Type 4</strong> – Thin Driver</>, list: [
                {name: 'Pure Java implementation.'}, {name: 'Directly communicates with the database.'}, {name: 'Most widely used today.'}
            ]}, {name: 'Examples:', list: [
                {name: 'MySQL Connector/J'}, {name: 'PostgreSQL JDBC Driver'}, {name: 'Oracle JDBC Driver'}
            ]},
        ],
    }, {
        title: 'Modern JDBC Features (JDBC 4.0 – JDBC 4.3)', definition: 'Recent JDBC versions introduced several improvements:',
        lists: [
            {title: 'Automatic Driver Loading', definition: <>No need for: <strong>Class.forName("com.mysql.jdbc.Driver");</strong> in most environments.</>},
            {title: 'Try-With-Resources Support', definition: 'Automatic resource management.', example: {codeExample: {code: `try(Connection conn = DriverManager.getConnection(url,user,password)) {\n    // Database Operations\n}`}}}, 
            {title: 'Improved Exception Handling', definition: 'More detailed diagnostics and error reporting.',}, 
            {title: 'Enhanced BLOB/CLOB Support', nestedDefinition: {name: 'Better handling of:', list: [{name: 'Large text data'}, {name: 'Images'}, {name: 'Multimedia content'}]},}, 
            {title: 'SQL XML Support', definition: 'Support for SQL XML data types.',}, 
            {title: 'RowId Support', definition: 'Efficient row identification.',}, 
            {title: 'National Character Set Support', definition: 'Improved internationalization and Unicode support.',}, 
            {title: 'Connection Pooling Support', definition: 'Works seamlessly with DataSource implementations and enterprise frameworks.',}, 
            {title: 'Large Object Handling', definition: 'Efficient processing of large datasets and binary objects.',}
        ]
    }, {
        title: 'Best Practices in Modern JDBC', definitions: [
            'Use PreparedStatement instead of Statement.',
            'Use connection pooling (HikariCP, Apache DBCP, etc.).',
            'Close resources using try-with-resources.',
            'Avoid hardcoding credentials.',
            'Use transactions where necessary.',
            'Handle exceptions properly.',
            'Validate user inputs.',
            'Follow secure coding practices to prevent SQL Injection.'
        ]
    }
]

/*
# Summary

JDBC is the standard Java technology for database connectivity. 
It provides a uniform API that allows Java applications to communicate with various relational databases efficiently and securely. 
Modern JDBC versions offer automatic driver loading, improved resource management, enhanced data type support, and better integration with enterprise frameworks, making JDBC a foundational technology for Java database development.

*/