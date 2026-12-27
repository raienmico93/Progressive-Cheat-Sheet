import { type Components } from "../../../../components/Documentation"

export const RDBMSConcepts: Components[] = [
    {
        title: "Entity-Relationship (ER) Modeling", 
        definition: "ER modeling is the conceptual blueprinting stage of database design. It maps real-world entities, their attributes, and how they interact before any SQL code is written.", definitions: [
            <><strong>Entities</strong>: A real-world object or concept (e.g., `User`, `Product`, `Order`). Represented as tables.</>,
            <><strong>Attributes</strong>: Characteristics describing an entity (e.g., `User.Email`, `Product.Price`).</>,
            <><strong>Relationships & Cardinality</strong>: Defines numerical mapping between entities: <ul>
                <li><strong>1:1 (One-to-One)</strong>: A user has one user profile.</li>
                <li><strong>1:N (One-to-Many)</strong>: A customer places many orders.</li>
                <li><strong>N:M (Many-to-Many)</strong>: A student registers for many courses, and a course has many students. *(Requires a junction/associative table with foreign keys to resolve into two 1:N relationships).*</li>
            </ul></>,
        ]
    }, {
        title: 'Data Integrity Constraints', definition: 'Data integrity guarantees that information remains accurate, consistent, and reliable across its lifecycle.', table: {
            th: ['Constraint Type', 'Rule', 'Enforced By'],
            td: [
                ['Entity Integrity', 'Every row must be uniquely identifiable. Primary Keys cannot contain `NULL` values.', 'PRIMARY KEY'],
                ['Referential Integrity', 'Foreign keys must either match an existing Primary Key in the parent table or be `NULL`. Prevents orphan records.', 'FOREIGN KEY ... REFERENCES'],
                ['Domain Integrity', 'Columns can only store values of a valid type, format, or range.', '`NOT NULL`, `CHECK`, Data Types'],
            ], 
            rowHeaders: true
        }
    }, {
        title: 'Normalization (1NF to 5NF)', definition: 'Normalization structures database tables to eliminate redundant data and prevent insert, update, and delete anomalies.', lists: [
            {
                title: 'Normal Forms Breakdown', definitions: [
                    <>
                        <strong>1NF (First Normal Form) — Atomicity</strong>: <ul>
                            <li>Every column cell must hold a single, indivisible value (no arrays or comma-separated lists).</li>
                            <li>Each table must have a Primary Key.</li>
                        </ul>
                    </>, <>
                        <strong>2NF (Second Normal Form) — No Partial Dependencies</strong>: <ul>
                            <li>Must be in 1NF.</li>
                            <li>All non-key columns must depend on the **entire** Primary Key, not just part of a composite key.</li>
                        </ul>
                    </>, <>
                        <strong>3NF (Third Normal Form) — No Transitive Dependencies</strong>: <ul>
                            <li>Must be in 2NF.</li>
                            <li>Non-key columns must depend *only* on the Primary Key, not on other non-key columns.</li>
                            <li>"Every field must depend on the key, the whole key, and nothing but the key."</li>
                        </ul>
                    </>, <>
                        <strong>BCNF (Boyce-Codd Normal Form)</strong>: <ul>
                            <li>A stricter version of 3NF.</li>
                            <li>For every functional dependency X -&gt; Y, X must be a superkey. Eliminates anomalies when candidate keys overlap.</li>
                        </ul>
                    </>, <>
                        <strong>4NF (Fourth Normal Form) — No Multi-Valued Dependencies</strong>: <ul>
                            <li>Must be in BCNF.</li>
                            <li>Eliminates independent 1:N relationships stored in the same table (X -&gt;&gt; Y).</li>
                        </ul>
                    </>, <>
                        <strong>5NF (Fifth Normal Form / Project-Join)</strong>: <ul>
                            <li>Must be in 4NF.</li>
                            <li>Ensures a table cannot be broken down into smaller tables and rejoined without losing or inventing information.</li>
                        </ul>
                    </>,
                ]
            }
        ]
    }, {
        title: 'Denormalization: When and Why', definitions: [
            `While normalization minimizes redundancy, high-traffic systems often suffer from join overhead when assembling data across dozens of tables.`,
            `**Denormalization** intentionally reintroduces redundant data to boost read speed.`
        ], lists: [
            {
                title: 'When to Denormalize', definitions: [
                    <><strong>Read-Heavy Applications</strong>: Dashboards and analytics reporting where $O(1)$ lookups beat complex multi-table `JOIN` operations.</>,
                    <><strong>Aggregated Counters</strong>: Pre-calculating fields like `order_count` on a `User` table to avoid `COUNT(*)` scans on millions of rows.</>
                ]
            }, {
                title: 'The Trade-off', 
                definition: <>Denormalization trades <strong>read latency for write complexity and storage</strong> When data is duplicated, updates must write to multiple locations, requiring application-level logic or database triggers to prevent data drift.</>
            }
        ]
    }, {
        title: 'ACID Properties', definition: 'ACID properties ensure that database transactions execute reliably even during hardware failures, power outages, or concurrent requests.', definitions: [
            <><strong>Atomicity ("All or Nothing")</strong>: A transaction completes entirely or rolls back completely.</>,
            <><strong>Consistency</strong>: A transaction can only transition the database from one valid state to another, enforcing all constraints and rules.</>,
            <><strong>Isolation</strong>: Concurrent transactions execute without interfering with one another.</>,
            <><strong>Durability</strong>: Once committed, changes are permanently written to non-volatile storage and survive system crashes.</>,
        ]
    }, {
        title: 'Transaction Isolation Levels', definition: 'Isolation levels dictate how isolation is balanced against concurrent performance. Lower isolation increases concurrency but exposes the system to data anomalies:', definitions: [
            <><strong>Dirty Read</strong>: Reading uncommitted data from another active transaction.</>,
            <><strong>Non-Repeatable Read</strong>: Re-reading a row within the same transaction and finding changed data because another transaction committed an `UPDATE`.</>,
            <><strong>Phantom Read</strong>: Re-running a query and finding new rows inserted by another committed transaction.</>,
        ], lists: [{
            title: 'Isolation Matrix', table: {
                th: ['Isolation Level', 'Dirty Read', 'Non-Repeatable Read', 'Phantom Read', 'Concurrency Performance'],
                td: [
                    ['Read Uncommitted',                           'Allowed',   'Allowed',   'Allowed',   'Maximum'],
                    ['Read Committed (PostgreSQL/Oracle Default)', 'Prevented', 'Allowed',   'Allowed',   'High'],
                    ['Repeatable Read (MySQL InnoDB Default)',     'Prevented', 'Prevented', 'Allowed',   'Moderate'],
                    ['Serializable',                               'Prevented', 'Prevented', 'Prevented', 'Lowest (Strict Locking)'],
                ]
            }
        }]
    }, {
        title: 'CAP Theorem in Distributed Databases', nestedDefinitions: [
            {name: 'In distributed database architecture, the CAP Theorem dictates that a system can simultaneously guarantee at most **two** of three properties:', list: [
                {name: <><strong>Consistency (C)</strong>: Every read receives the most recent write or an error.</>},
                {name: <><strong>Availability (A)</strong>: Every non-failing node returns a successful response without guaranteeing it contains the latest write.</>},
                {name: <><strong>Partition Tolerance (P)</strong>: The system operates despite network drops or delays between nodes.</>},
            ]}, 
            {name: 'The Distributed Reality: Network partitions (P) are inevitable in distributed hardware. Therefore, distributed database design is fundamentally a trade-off between Consistency (CP) and Availability (AP):', list: [
                {name: <><strong>CP Systems (e.g., CockroachDB, Spanner)</strong>: Reject reads/writes if consensus cannot be reached, preserving strict data accuracy over uptime.</>},
                {name: <><strong>AP Systems (e.g., Cassandra, DynamoDB)</strong>: Accept writes on partition sides, allowing temporary data divergence resolved later via eventual consistency.</>}
            ]}
        ], 
    }, {
        title: 'Database Schemas (Data Warehousing)', definition: 'Analytics and Data Warehousing (OLAP) use specialized schemas to optimize high-volume aggregation queries over transactional (OLTP) models.',
        nestedDefinitions: [
            {name: <><strong>Star Schema</strong>: </>, list: [
                {name: 'Features a central **Fact table** (containing numerical measurements like revenue) surrounded by flat, denormalized **Dimension tables** (e.g., Time, Store, Customer).'},
                {name: <><strong>Pros</strong>: Simple SQL queries, minimal `JOIN` operations, maximum read performance.</>}
            ]}, {name: <><strong>Snowflake Schema</strong>: </>, list: [
                {name: 'A variation where **Dimension tables are normalized** into secondary sub-dimensions.'},
                {name: <><strong>Pros</strong>: Reduced data redundancy and smaller storage footprint.</>},
                {name: <><strong>Cons</strong>: Slower query performance due to multi-level `JOIN` chains.</>}
            ]}, {name: <><strong>Galaxy Schema (Fact Constellation)</strong>: </>, list: [
                {name: 'Contains **multiple Fact tables** sharing normalized or denormalized **Dimension tables** (e.g., `Sales_Fact` and `Inventory_Fact` sharing `Date_Dimension` and `Product_Dimension`). '},
                {name: 'Used for enterprise-wide analytical modeling.'}
            ]}
        ] 
    }
]
