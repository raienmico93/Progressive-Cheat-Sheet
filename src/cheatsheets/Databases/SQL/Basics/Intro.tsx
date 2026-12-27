import { type Components } from "../../../../components/Documentation"

export const SQLIntro: Components[] = [
    {
        title: 'What is SQL?', definitions: [
            `SQL stands for Structured Query Language, which is a computer language specifically designed for storing, manipulating, and retrieving data stored in a relational database.`,
            `Rather than telling the computer *how* to locate data step-by-step, SQL is *declarative*: you state *what* data you need, and the database engine calculates the most efficient execution plan.`,
        ]
    }, {
        title: 'Key Milestones', definitions: [
            "**1970**: Dr. Edgar F. Codd published his paper introducing the **relational model**, proposing that data be organized into tables (relations) made of rows and columns.",
            "**1974**: Donald Chamberlin and Raymond Boyce at IBM developed **SEQUEL** (*Structured English Query Language*) to query data in Codd's model.",
            "**1979**: Relational Software (now **Oracle Corporation**) released the first commercially available SQL database management system (Oracle V2).",
            "**1986**: The American National Standards Institute (**ANSI**) and the International Organization for Standardization (**ISO**) officially standardized SQL."
        ]
    }, {
        title: 'SQL vs. NoSQL: When to Use Which', definition: 'Databases are broadly categorized into **SQL** (Relational) and **NoSQL** (Non-relational) systems.', table: {
            equalWidth: true, th: ['Feature', 'SQL (Relational)', 'NoSQL (Non-Relational)'], td: [
                ['Data Structure', 'Structured tables (rows & columns)', 'Unstructured/semi-structured (JSON documents, key-value pairs, graphs, wide-columns)'],
                ['Schema', 'Rigid, predefined schema', 'Flexible, dynamic schema (*schema-on-read*)'],
                ['Scaling', 'Vertical (*scaling up* with faster CPU/RAM)', 'Horizontal (*scaling out* across distributed server clusters)'],
                ['Transactions', 'Strong **ACID** compliance (Atomicity, Consistency, Isolation, Durability — rules ensuring reliable transactions)', '**BASE** model (Basically Available, Soft-state, Eventual consistency)'],
                ['Primary Examples', 'PostgreSQL, MySQL, SQL Server, Oracle', 'MongoDB, Redis, Cassandra, Neo4j'],
            ], explanation: <>Rule of Thumb:<ul>
                <li>Choose **SQL** when your data has clear relationships, requires strict transactional accuracy (e.g., financial ledgering, e-commerce orders), or needs complex multi-table joins.</li>
                <li>Choose **NoSQL** when managing rapidly changing schemas, massive unstructured streams (e.g., social feeds, IoT sensor logs), or real-time caching.</li>
            </ul></>
        }
    }, {
        title: '3. SQL Standards (1986 – Present)', definition: 'Although database vendors add custom syntax, ISO/ANSI standards maintain cross-compatibility across engines.', definitions: [
            "**SQL-86 & SQL-89**: Initial standard releases establishing core syntax for `SELECT`, `INSERT`, `UPDATE`, and `DELETE`.",
            "**SQL-92**: A major revision introducing explicit join syntax (`INNER JOIN`, `LEFT JOIN`), subqueries in `WHERE` clauses, and `CASE` statements.",
            "**SQL:1999**: Added **Triggers**, **Recursive Queries** (Common Table Expressions using `WITH RECURSIVE`), and Object-Relational features.",
            "**SQL:2003**: Introduced **Window Functions** (such as `ROW_NUMBER()` and `OVER()`), XML features, and sequence generators.",
            "**SQL:2006**: Standardized SQL/XML extensions to query and store XML documents alongside relational tables.",
            "**SQL:2008**: Introduced `TRUNCATE TABLE`, the `FETCH FIRST` clause, and enhanced `MERGE` statements.",
            "**SQL:2011**: Added **Temporal Data** support, allowing queries over system-versioned and valid-time history tables.",
            "**SQL:2016**: Introduced native **JSON** data support, JSON path expressions, and polymorphic table functions.",
            "**SQL:2019**: Added multidimensional array handling and improvements to SQL/JSON."
        ]
    }, {
        title: 'Popular SQL Dialects', definition: 'While all SQL database engines follow core standards, each vendor implements proprietary extensions, optimizations, and syntax variations (called *dialects*).', lists: [
            {
                title: 'PostgreSQL (Extensible, Standards-Strict)', definitions: [
                    "**Best For**: Complex analytics, geospatial data, object-relational workloads.</>",
                    "**Key Traits**: Extremely compliant with ANSI SQL standards; strong native JSON and GIS (PostGIS) capabilities. Open-source."
                ]
            }, {
                title: 'MySQL (Web Standard, LAMP Stack)', definitions: [
                    "**Best For**:Web applications, content management systems (WordPress, Drupal), microservices. ",
                    "**Key Traits**: Highly popular, fast read operations, power behind the traditional LAMP web stack. Maintained by Oracle."
                ]
            }, {
                title: 'SQLite (Embedded, Zero-Config)', definitions: [
                    "**Best For**: Mobile applications (iOS/Android), desktop software, local development, embedded systems.",
                    "**Key Traits**: Serverless, zero-configuration database contained entirely within a single `.sqlite` file on disk."
                ]
            }, {
                title: 'MS SQL Server (Enterprise Windows, T-SQL)', definitions: [
                    "**Best For**: Enterprise environments integrated with the Microsoft tech stack (.NET, Azure).",
                    "**Key Traits**: Uses **T-SQL** (Transact-SQL) dialect; offers rich tooling (SSMS) and enterprise security features."
                ]
            }, {
                title: 'Oracle DB (High-Throughput Enterprise, PL/SQL)', definitions: [
                    "**Best For**: Massive enterprise financial applications and high-throughput transactional systems.",
                    "**Key Traits**: Uses **PL/SQL** dialect; highly scalable with complex partitioning and memory management capabilities."
                ]
            }, 
        ]
    }, {
        title: 'DBMS Architecture & Client-Server Model (The 3-Schema Architecture)', 
        definition: 'Database Management Systems separate the user view from the physical disk storage using three distinct levels of abstraction:', definitions: [
            <><strong>External Level (View Level)</strong>: What the end-user or application sees. Customized views and permission masks obscure underlying database complexity.</>,
            <><strong>Conceptual Level (Logical Level)</strong>: What data is stored and how entities relate. Defines tables, primary/foreign keys, datatypes, and constraints.</>,
            <><strong>Internal Level (Physical Level)</strong>: How data is stored on physical disks (file structures, B-tree indexes, page blocks, data compression).</>
        ], example: {
            codeExample: {
                code: `+--------------------------------------------------------------------+
|                      3-TIER ARCHITECTURE                           |
|                                                                    |
|  [ Client Tier ]    ───>   [ Application Tier ] ───> [ Database ]  |
|  Web / Mobile UI           Business Logic / API      RDBMS Engine  |
+--------------------------------------------------------------------+`
            }
        }, lists: [
            {
                title: 'Client-Server Architecture', 
                definition: 'Modern databases operate primarily under a **Client-Server** model across network connections:',
                definitions: [
                    <><strong>1-Tier (Embedded)</strong>: The application, business logic, and database run inside a single executable process (e.g., an app reading directly from an embedded **SQLite** file).</>,
                    <><strong>2-Tier (Direct Client-Server)</strong>: The client user interface communicates directly over a network connection to the database server.</>,
                    <><strong>3-Tier (Modern Application Stack)</strong>: <ol>
                        <li><strong>Client Tier</strong>: Web browser or mobile user interface.</li>
                        <li><strong>Application Tier</strong>: Web server running application code (Node.js, Python/Django, Java) that enforces business logic and constructs SQL queries.</li>
                        <li><strong>Database Tier</strong>: Isolated RDBMS engine processing incoming queries, managing locks, and persisting data to disk.</li>
                    </ol></>
                ]
            }
        ]
    }, {
        title: 'Setup & Installation Guide', definition: 'The fastest ways to get a SQL database running on your local machine:', examples: [
            {
                description: 'Option A: Embedded (Zero Setup): If you have **Python** installed on your system, SQLite is already built-in:', 
                codeExample: {
                    code: `import sqlite3\n
# Creates a database file automatically if it doesn't exist
conn = sqlite3.connect("my_database.db")
cursor = conn.cursor()
cursor.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)")
print("SQLite database ready!")`
                }
            }, {
                description: 'Option B: Docker Containers (Recommended for PostgreSQL/MySQL) Using Docker avoids installing database services directly on your host operating system.', 
                codeExample: {
                    description: 'CMD',
                    code: `# Run PostgreSQL container\ndocker run --name postgres-dev -e POSTGRES_PASSWORD=secret -p 5432:5432 -d postgres\n
# Run MySQL container\ndocker run --name mysql-dev -e MYSQL_ROOT_PASSWORD=secret -p 3306:3306 -d mysql`
                }
            }, {
                description: 'Option C: Package Managers (Native Installation)', 
                codeExamples: [
                    {description: 'macOS (Homebrew)', code: `brew install postgresql@16\nbrew services start postgresql@16`},
                    {description: 'Ubuntu/Debian Linux', code: `sudo apt update\nsudo apt install postgresql postgresql-contrib\nsudo systemctl start postgresql`}
                ]
            }, 
        ]
    }
]
