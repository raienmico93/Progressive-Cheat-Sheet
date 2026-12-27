import { type Components } from "../../../../components/Documentation"

export const LaravelDatabaseConfig: Components[] = [
    {
        title: "Overview", definitions: [
            `Laravel database configuration is managed primarily through the config/database.php file and environment variables in .env. `,
            `It sets up connections for MySQL, PostgreSQL, SQLite, and SQL Server, and defines connection pools, read-write splitting, and default drivers`
        ]
    }, {
        title: "Environment-Based Configuration (.env)", definitions: [
            `Environment-based configuration separates database credentials from source code.`,
            `Sensitive credentials (host, username, password) are loaded from the root .env file into Laravel's configuration files via the env() helper function.`
        ], example: {
            codeExamples: [
                {description: '.env', code: `DB_CONNECTION=mysql\nDB_HOST=127.0.0.1\nDB_PORT=3306\nDB_DATABASE=my_app_db\nDB_USERNAME=db_user\nDB_PASSWORD=secret_password`},
                {description: 'config/database.php', code: `<?php\n\nreturn [\n    'default' => env('DB_CONNECTION', 'sqlite'),\n\n    'connections' => [\n        'mysql' => [\n            'driver' => 'mysql',\n            'host' => env('DB_HOST', '127.0.0.1'),
            'port' => env('DB_PORT', '3306'),\n            'database' => env('DB_DATABASE', 'forge'),\n            'username' => env('DB_USERNAME', 'forge'),\n            'password' => env('DB_PASSWORD', ''),\n        ],\n    ],\n];`}
            ], explanations: [
                `DB_CONNECTION: Defines which database driver connection in config/database.php is active by default.`,
                `env('KEY', 'default_value'): Fetches the value from .env. If the key is missing or undefined, it falls back to the second argument.`,
                `Best Practice: Never call env() outside of configuration files (config/*.php). Always use config('database.default') in application logic because configuration caching (php artisan config:cache) clears environment variables during runtime.`
            ]
        }
    }, {
        title: "Default Database Connection & Config Structure", definition: "The config/database.php file acts as the primary configuration repository for all database connections (MySQL, PostgreSQL, SQLite, SQL Server), migration table settings, and cache/Redis connections.", example: {
            codeExample: {description: "config/database.php", code: `<?php\n\nuse Illuminate\\Support\\Str;\n\nreturn [\n\n    /*\n    |--------------------------------------------------------------------------\n    | Default Database Connection Name\n    |--------------------------------------------------------------------------\n    */\n    'default' => env('DB_CONNECTION', 'sqlite'),\n
    /*\n    |--------------------------------------------------------------------------\n    | Database Connections\n    |--------------------------------------------------------------------------\n    */
    'connections' => [\n        'sqlite' => [\n            'driver' => 'sqlite',\n            'url' => env('DB_URL'),\n            'database' => env('DB_DATABASE', database_path('database.sqlite')),\n            'prefix' => '',\n            'foreign_key_constraints' => env('DB_FOREIGN_KEYS', true),\n        ],\n
        'mysql' => [
            'driver' => 'mysql',\n            'url' => env('DB_URL'),\n            'host' => env('DB_HOST', '127.0.0.1'),\n            'port' => env('DB_PORT', '3306'),\n            'database' => env('DB_DATABASE', 'laravel'),\n            'username' => env('DB_USERNAME', 'root'),
            'password' => env('DB_PASSWORD', ''),\n            'unix_socket' => env('DB_SOCKET', ''),\n            'charset' => env('DB_CHARSET', 'utf8mb4'),\n            'collation' => env('DB_COLLATION', 'utf8mb4_unicode_ci'),\n            'prefix' => '',\n            'prefix_indexes' => true,
            'strict' => true,\n            'engine' => null,\n            'options' => extension_loaded('pdo_mysql') ? array_filter([\n                PDO::MYSQL_ATTR_SSL_CA => env('MYSQL_ATTR_SSL_CA'),\n            ]) : [],\n        ],\n    ],\n
    /*\n    |--------------------------------------------------------------------------\n    | Migration Repository Table\n    |--------------------------------------------------------------------------\n    */\n    'migrations' => [\n        'table' => 'migrations',\n        'update_date_on_publish' => true,\n    ],\n];`}, 
            explanations: [
                '**default**: Sets the fallback database connection used by DB::table() and Eloquent models when no connection is specified.',
                '**connections**: An associative array containing key-value configurations for every database driver supported by the application.',
                '**migrations**: Specifies the internal database table used to track executed migration files.'
            ]
        }
    }, {
        title: "Database Driver Configurations", definitions: [
            `Laravel supports several relational database systems out of the box: MySQL/MariaDB, PostgreSQL, SQLite, and Microsoft SQL Server.`,
            `Each driver requires specific PDO options and flags.`
        ], example: {
            codeExamplesWithDropdowns: [
                {description: "A. MySQL / MariaDBPHP", code: `'mysql' => [\n    'driver' => 'mysql',\n    'host' => env('DB_HOST', '127.0.0.1'),\n    'port' => env('DB_PORT', '3306'),\n    'database' => env('DB_DATABASE', 'app'),\n    'username' => env('DB_USERNAME', 'root'),\n    'password' => env('DB_PASSWORD', ''),
    'charset' => 'utf8mb4',\n    'collation' => 'utf8mb4_unicode_ci',\n    'prefix' => '',\n    'strict' => true,\n    'engine' => 'InnoDB',\n],`, 
                    explanation: "MySQL strict => true: Enables MySQL Strict Mode, enforcing SQL standard compliance (rejects invalid dates, zero dates, and implicit truncations)."},
                {description: "B. PostgreSQL", code: `'pgsql' => [\n    'driver' => 'pgsql',\n    'host' => env('DB_HOST', '127.0.0.1'),\n    'port' => env('DB_PORT', '5432'),\n    'database' => env('DB_DATABASE', 'app'),\n    'username' => env('DB_USERNAME', 'postgres'),\n    'password' => env('DB_PASSWORD', ''),
    'charset' => 'utf8',\n    'prefix' => '',\n    'prefix_indexes' => true,\n    'search_path' => 'public',\n    'sslmode' => 'prefer',\n],`, 
                    explanation: "PostgreSQL search_path: Defines the target schema namespace within Postgres (defaults to public)."},
                {description: "C. SQLite", code: `'sqlite' => [\n    'driver' => 'sqlite',\n    'database' => env('DB_DATABASE', database_path('database.sqlite')),\n    'prefix' => '',\n    'foreign_key_constraints' => env('DB_FOREIGN_KEYS', true),\n],`, 
                    explanation: "SQLite database_path(): Resolves the relative path to an SQLite database file. Set DB_DATABASE=:memory: in .env for ultra-fast, in-memory databases during automated testing."},
                {description: "D. Microsoft SQL Server (SQLSRV)", code: `'sqlsrv' => [\n    'driver' => 'sqlsrv',\n    'host' => env('DB_HOST', 'localhost'),\n    'port' => env('DB_PORT', '1433'),\n    'database' => env('DB_DATABASE', 'app'),\n    'username' => env('DB_USERNAME', 'sa'),\n    'password' => env('DB_PASSWORD', ''),
    'charset' => 'utf8',\n    'prefix' => '',\n    'prefix_indexes' => true,\n    'encrypt' => env('DB_ENCRYPT', 'yes'),\n    'trust_server_certificate' => env('DB_TRUST_SERVER_CERTIFICATE', 'false'),\n],`,
                    explanation: "SQL Server encrypt: Ensures data transmitted to Microsoft Azure SQL or SQL Server is encrypted."}
            ]
        }
    }, {
        title: "Read / Write Connection Separation & Sticky Option", definitions: [
            `Laravel allows you to configure dedicated read replicas for SELECT statements and a primary write node for INSERT, UPDATE, and DELETE queries.`,
            `The sticky option ensures that data written during a request cycle can be immediately read back within the same request cycle without replica lag issues.`
        ], example: {
            codeExample: { description: "config/database.php",
                code: `'mysql' => [\n    'driver' => 'mysql',\n    'read' => [\n        'host' => [\n            '192.168.1.1',\n            '192.168.1.2',\n        ],\n    ],\n    'write' => [\n        'host' => [\n            '192.168.1.3',\n        ],\n    ],
    'sticky' => true,\n    'port' => env('DB_PORT', '3306'),\n    'database' => env('DB_DATABASE', 'forge'),\n    'username' => env('DB_USERNAME', 'forge'),\n    'password' => env('DB_PASSWORD', ''),\n    'charset' => 'utf8mb4',\n    'collation' => 'utf8mb4_unicode_ci',\n    'prefix' => '',\n],`
            }, explanations: [
                `'read' & 'write': Define specific hosts for read and write operations.`,
                `Host Randomization: Passing an array of hosts to read.host causes Laravel to pick a random read host per HTTP request for load balancing.`,
                `'sticky' => true: If a write operation occurs during the current request, Laravel instantly switches all subsequent read queries within that same request to the write connection. This guarantees eventual consistency for the active user session.`
            ]
        }
    }, {
        title: "Multiple Connections & Dynamic Switching", definitions: [
            `Applications often need to read or write across multiple databases (e.g., separate analytics, user databases, or legacy software).`,
            `Connections can be pre-configured or modified dynamically at runtime.`
        ], example: {
            codeExamples: [
                {description: "config/database.php", code: `'connections' => [\n    'mysql_main' => [\n        'driver' => 'mysql',\n        'host' => env('DB_HOST', '127.0.0.1'),\n        'database' => 'main_app',\n        'username' => env('DB_USERNAME'),\n        'password' => env('DB_PASSWORD'),\n    ],\n
    'mysql_analytics' => [\n        'driver' => 'mysql',\n        'host' => env('DB_ANALYTICS_HOST', '10.0.0.5'),\n        'database' => 'analytics_app',\n        'username' => env('DB_ANALYTICS_USERNAME'),\n        'password' => env('DB_ANALYTICS_PASSWORD'),\n    ],\n],`},
                {description: "Usage", code: `namespace App\\Http\\Controllers;\n\nuse Illuminate\\Support\\Facades\\DB;\nuse Illuminate\\Support\\Facades\\Config;\nuse App\\Models\\Order;\n\nclass DatabaseController extends Controller\n{
    public function queryMultipleDatabases()\n    {\n        // 1. Querying via DB Facade specifying explicit connection\n        $analyticsData = DB::connection('mysql_analytics')\n            ->table('page_views')\n            ->where('created_at', '>=', now()->subDay())\n            ->get();\n
        // 2. Querying on an Eloquent Model set to a secondary connection\n        $orders = Order::on('mysql_main')->get();\n        // 3. Dynamic runtime database configuration (e.g., Multi-tenancy)\n        Config::set('database.connections.tenant', [\n            'driver' => 'mysql',\n            'host' => '127.0.0.1',
            'database' => 'tenant_company_b',\n            'username' => 'tenant_user',\n            'password' => 'tenant_pass',\n            'charset' => 'utf8mb4',\n            'collation' => 'utf8mb4_unicode_ci',\n        ]);\n
        // Purge and reconnect to re-initialize PDO connection\n        DB::purge('tenant');\n        $tenantUsers = DB::connection('tenant')->table('users')->get();\n        return response()->json([\n            'analytics' => $analyticsData,\n            'orders' => $orders,\n            'tenant_users' => $tenantUsers,\n        ]);\n    }\n}`},
            ], explanations: [
                `DB::connection('name'): Directs a Query Builder statement to execute against a declared named connection.`,
                `Order::on('name'): Overrides the default model connection for a single query chain.`,
                `Config::set() + DB::purge(): Used extensively in multi-tenant architectures to inject dynamic credentials at runtime and clear out old cached PDO instances.`
            ]
        }
    }, {
        title: "Connection Configuration via DSN / URL (DATABASE_URL)", 
        definition: "Instead of maintaining individual environment variables for host, port, user, and password, cloud providers (e.g., Heroku, AWS Elastic Beanstalk, Render) often supply a single connection URL string (DSN).", example: {
            codeExamples: [
                {description: '.env', code: `DATABASE_URL=postgres://user_name:pass_word@127.0.0.1:5432/my_db?sslmode=require`},
                {description: 'config/database.php', code: `'pgsql' => [\n    'driver' => 'pgsql',\n    'url' => env('DATABASE_URL'),\n    'host' => env('DB_HOST', '127.0.0.1'),\n    'port' => env('DB_PORT', '5432'),\n    'database' => env('DB_DATABASE', 'forge'),\n    'username' => env('DB_USERNAME', 'forge'),\n    'password' => env('DB_PASSWORD', ''),\n],`}
            ], explanations: [`When DATABASE_URL is populated, Laravel automatically parses the string via parse_url() and overrides individual settings (host, port, database, username, password, query parameters) defined below it.`,]
        }
    }, {
        title: "Table Prefixing & Index Prefixing", definitions: [
            `Table prefixing automatically prepends a string to every table name in raw queries, Query Builder operations, and Eloquent models.`,
            `Useful when sharing a single database across multiple applications.`
        ], example: {
            codeExamples: [
                { description: "config/database.php",code: `'mysql' => [\n    'driver' => 'mysql',\n    'host' => env('DB_HOST', '127.0.0.1'),\n    'database' => env('DB_DATABASE', 'shared_db'),\n    'username' => env('DB_USERNAME', 'root'),\n    'password' => env('DB_PASSWORD', ''),\n    'prefix' => 'app1_',\n    'prefix_indexes' => true,\n],`},
                {description: "code", code: "// Executing this query:\nDB::table('users')->where('id', 1)->get();\n\n// Outputs this actual SQL:\n// SELECT * FROM `app1_users` WHERE `id` = 1"}
            ], explanations: [
                `'prefix' => 'app1_': Ensures all tables accessed via this connection are prefixed (e.g., app1_users, app1_orders).`,
                `'prefix_indexes' => true: Automatically appends the prefix to index names (e.g., primary keys, foreign keys, unique constraints) to avoid global constraint name collisions.`
            ]
        }
    }, {
        title: "Secure Connections (SSL / TLS Configuration)", definition: "Configuring Transport Layer Security (TLS/SSL) guarantees that traffic passing between your application server and database server is encrypted, protecting against eavesdropping or man-in-the-middle attacks.", example: {
            codeExamples: [
                {description: ".env", code: `MYSQL_ATTR_SSL_CA=/etc/ssl/certs/mysql-ca-cert.pem\nMYSQL_ATTR_SSL_CERT=/etc/ssl/certs/mysql-client-cert.pem\nMYSQL_ATTR_SSL_KEY=/etc/ssl/certs/mysql-client-key.pem`},
                {description: "config/database.php", code: `'mysql' => [\n    'driver' => 'mysql',\n    'host' => env('DB_HOST', '127.0.0.1'),\n    'port' => env('DB_PORT', '3306'),\n    'database' => env('DB_DATABASE', 'secure_db'),\n    'username' => env('DB_USERNAME', 'db_user'),\n    'password' => env('DB_PASSWORD', ''),
    'options' => extension_loaded('pdo_mysql') ? array_filter([\n        PDO::MYSQL_ATTR_SSL_CA => env('MYSQL_ATTR_SSL_CA'),\n        PDO::MYSQL_ATTR_SSL_CERT => env('MYSQL_ATTR_SSL_CERT'),\n        PDO::MYSQL_ATTR_SSL_KEY => env('MYSQL_ATTR_SSL_KEY'),\n        PDO::MYSQL_ATTR_SSL_VERIFY_SERVER_CERT => true,\n    ]) : [],\n],`}
            ], explanations: [
                `PDO::MYSQL_ATTR_SSL_CA: Path to the Certificate Authority (CA) certificate file.`,`PDO::MYSQL_ATTR_SSL_CERT: Path to the client public key certificate file.`,
                `PDO::MYSQL_ATTR_SSL_KEY: Path to the client private key file.`,`PDO::MYSQL_ATTR_SSL_VERIFY_SERVER_CERT: Forces validation of the database server's SSL certificate against the provided CA.`
            ]
        }
    }, {
        title: "PDO Options & Transaction Isolation Levels", definition: "The options key allows you to pass custom PDO connection attributes to fine-tune PHP's database interface behavior, error handling modes, or SQL session settings.", example: {
            codeExamples: [
                {description: "config/database.php", code: `'mysql' => [\n    'driver' => 'mysql',\n    'host' => env('DB_HOST', '127.0.0.1'),\n    'database' => env('DB_DATABASE', 'app'),\n    'options' => [\n        PDO::ATTR_CASE => PDO::CASE_LOWER,\n        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,\n        PDO::ATTR_PERSISTENT => true,\n        PDO::ATTR_EMULATE_PREPARES => false,\n    ],\n],`},
                {description: "Setting Transaction Isolation Levels in AppServiceProvider.php", code: `namespace App\Providers;\n\nuse Illuminate\\Support\\ServiceProvider;\nuse Illuminate\\Support\\Facades\\DB;\n\nclass AppServiceProvider extends ServiceProvider\n{
    public function boot(): void\n    {\n        // Set default isolation level for MySQL session\n        if (config('database.default') === 'mysql') {\n            DB::statement('SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED;');\n        }\n    }\n}`}
            ], explanations: [
                `PDO::ATTR_CASE => PDO::CASE_LOWER: Forces all returned column names to lowercase.`,
                `PDO::ATTR_PERSISTENT => true: Enables persistent database connections (reuses cached database handles across requests instead of opening a new socket per request).`,
                `PDO::ATTR_EMULATE_PREPARES => false: Forces native prepared statements on the database server rather than PHP-level emulation, mitigating SQL injection vectors.`
            ]
        }
    }, {
        title: "Query Logging, Slow Query Monitoring & Memory Optimization", definition: "Laravel captures query execution details at runtime. You can log executed queries, trigger alerts when slow queries exceed a specific threshold, or disable query logging entirely during large batch tasks to prevent memory leaks.", example: {
            codeExamples: [
                {description: "app/Providers/AppServiceProvider.php", code: `namespace App\Providers;\n\nuse Illuminate\\Support\\ServiceProvider;\nuse Illuminate\\Support\\Facades\\DB;\nuse Illuminate\\Support\\Facades\\Log;\nuse Illuminate\\Database\\Connection;\n\nclass AppServiceProvider extends ServiceProvider\n{
    public function boot(): void\n    {\n        // 1. Listen to every executed query (Development Debugging)\n        DB::listen(function ($query) {\n            Log::info("SQL: {$query->sql}", [\n                'bindings' => $query->bindings,\n                'execution_time_ms' => $query->time,\n                'connection' => $query->connectionName,\n            ]);\n        });\n
        // 2. Alert when any single query takes longer than a threshold (e.g., 500ms)\n        DB::whenQueryingForLongerThan(500, function (Connection $connection) {\n            Log::warning("Database slow query detected on connection: {$connection->getName()}");\n        });\n    }\n}`},
                {description: "Memory Management in Artisan Commands / Seeding", code: `namespace App\Console\Commands;\n\nuse Illuminate\\Console\\Command;\nuse Illuminate\\Support\\Facades\\DB;\nuse App\\Models\\User;\n\nclass BulkImportCommand extends Command\n{
    protected $signature = 'import:users';\n\n    public function handle()\n    {\n        // Disable query log to prevent runaway array allocations in memory\n        DB::disableQueryLog();\n        User::chunk(1000, function ($users) {\n            foreach ($users as $user) {\n                // Process users without filling RAM with query logs\n            }\n        });\n
        $this->info('Import completed successfully.');\n    }\n}`}
            ], explanations: [
                `DB::listen(): Receives a closure on every SQL query executed by the framework, providing execution time in milliseconds, SQL text, and bound parameters.`,
                `DB::whenQueryingForLongerThan(): Automatically triggers a callback when a query execution exceeds the specified threshold time (ms), making it ideal for APM tools or log monitoring.`,
                `DB::disableQueryLog(): Prevents Laravel from storing executed SQL strings in RAM during long-running background tasks or heavy seeders.`
            ]
        }
    }
]