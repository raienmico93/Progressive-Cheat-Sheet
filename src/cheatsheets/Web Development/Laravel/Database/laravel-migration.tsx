import { type Components } from "../../../../components/Documentation"

export const LaravelMigration: Components[] = [
    {
        title: 'What is Laravel Migration?', definitions: [
            '**Laravel Migration** is a feature of the Laravel framework that allows developers to create, modify, and manage database structures using PHP code instead of manually writing SQL statements.',
            'Migrations act as a form of **version control for databases**. They allow developers to track changes to database structures and share those changes with other developers working on the same project.',
            'Laravel uses the `Schema` facade and `Blueprint` class to define database tables, columns, indexes, and relationships.',
            <ul>Main purposes of Laravel Migration:
                <li>Create new database tables.</li>
                <li>Add new columns to existing tables.</li>
                <li>Modify existing database structures.</li>
                <li>Delete tables and columns.</li>
                <li>Establish relationships between tables.</li>
                <li>Reverse database changes when necessary.</li>
                <li>Maintain consistent database structures across development environments.</li>
            </ul>
        ]
    }, {
        title: 'Important Laravel Migration Components', table: {
            th: ['Component', 'Definition'], td: [
                ['Migration', 'A PHP file containing database structure instructions.'],
                ['Artisan', 'Laravel\'s command-line interface for generating and managing migrations.'],
                ['Schema', 'A Laravel facade used to create and modify database structures.'],
                ['Blueprint', 'A class used to define table columns, indexes, and constraints.'],
                ['up()', 'Method that applies database changes.'],
                ['down()', 'Method that reverses database changes.'],
                ['Database', 'Stores the actual tables and records.'],
                ['Migration table', 'Laravel\'s database table that tracks executed migrations.'],
            ],
        }, lists: [{
            example: {
                codeExample: {code: `<?php\n\nuse Illuminate\\Database\\Migrations\\Migration;\nuse Illuminate\\Database\\Schema\\Blueprint;\nuse Illuminate\\Support\\Facades\\Schema;\n
return new class extends Migration
{
    public function up(): void\n    {\n        Schema::create('students', function (Blueprint $table) {\n            $table->id();\n            $table->string('name');\n            $table->timestamps();\n        });\n    }\n
    public function down(): void\n    {\n        Schema::dropIfExists('students');\n    }
};`},
                explanations: [
                    '`<?php` – Starts the PHP code.',
                    '`use Illuminate\\Database\\Migrations\\Migration;` – Imports the Migration class.',
                    '`use Illuminate\\Database\\Schema\\Blueprint;` – Imports the Blueprint class.',
                    '`use Illuminate\\Support\\Facades\\Schema;` – Imports the Schema facade.',
                    '`return new class extends Migration` – Creates an anonymous migration class.',
                    '`up()` – Contains instructions for creating the database structure.',
                    '`Schema::create()` – Creates a new database table.',
                    '`Blueprint $table` – Provides methods for defining table columns.',
                    '`down()` – Contains instructions for reversing the migration.',
                    '`Schema::dropIfExists()` – Deletes the specified table if it exists.'
                ]
            }
        }]
    }, {
        title: 'Laravel Migration Artisan Commands', definition: 'Artisan commands are used to generate, execute, inspect, and reverse migrations.', lists: [
            {
                title: 'A. `make:migration` – Create a Migration', definition: 'Generates a new migration file in the `database/migrations` directory.', example: {
                    syntax: {codeSyntax: `php artisan make:migration migration_name`},
                    codeExample: {code: `php artisan make:migration create_students_table`},
                    outputExample: {outputCode: `INFO Migration [database/migrations/xxxx_xx_xx_xxxxxx_create_students_table.php] created successfully.`},
                    explanations: [
                        '`php artisan` executes a Laravel command.',
                        '`make:migration` generates a migration file.',
                        '`create_students_table` identifies the migration\'s purpose.',
                        'Laravel generates a timestamped filename.',
                        'The timestamp helps Laravel determine the order in which migrations should execute.'
                    ]
                }
            }, {
                title: 'B. `migrate` – Execute Migrations', definition: 'Executes all outstanding migrations and applies their database changes.', example: {
                    codeExample: {code: `php artisan migrate`},
                    outputExample: {outputCode: `INFO Running migrations.\n\n2026_12_13_000000_create_students_table ... DONE`},
                    explanations: [
                        'Laravel reads the migration files that have not yet been executed and applies their instructions to the configured database.',
                        'For example, if the migration creates a `students` table, that table will appear in the database after successful execution.'
                    ]
                }
            }, {
                title: 'C. `migrate:status` – Check Migration Status', definition: 'Displays the migration files that have already been executed and those that are still pending.', example: {
                    codeExample: {code: `php artisan migrate:status`},
                    outputExample: {outputCode: `Migration name                         Batch / Status
----------------------------------------------------
create_users_table                     Ran
create_students_table                  Ran
create_subjects_table                  Pending`},
                    explanations: [
                        '`Ran` means the migration has already been executed.',
                        '`Pending` means the migration has not yet been executed.',
                        'This command is useful for checking the current migration status.'
                    ]
                }
            }, {
                title: 'D. `migrate:rollback` – Reverse the Latest Migration Batch', definition: 'Reverses the most recently executed migration batch by running the corresponding `down()` methods.', example: {
                    codeExample: {code: `php artisan migrate:rollback`},
                    outputExample: {outputCode: `INFO Rolling back migrations.\n\n2026_12_13_000000_create_students_table ... DONE`},
                    explanations: [
                        'If the latest migration created a `students` table, its `down()` method can remove that table.',
                        '**Important:** Rolling back can remove database structures and potentially data stored in those structures.'
                    ]
                }
            }, {
                title: 'E. `migrate:reset` – Roll Back All Migrations', definition: 'Rolls back all executed migrations in the application.', example: {
                    codeExample: {code: `php artisan migrate:reset`},
                    outputExample: {outputCode: `INFO Rolling back migrations.\n\n2026_12_13_000000_create_students_table ... DONE\n2026_12_12_000000_create_users_table ... DONE`},
                    explanation: 'Laravel executes the `down()` method of each executed migration, reversing the database changes.'
                }
            }, {
                title: 'F. `migrate:refresh` – Roll Back and Re-run Migrations', definition: 'Rolls back all migrations and then executes them again.', example: {
                    codeExample: {code: `php artisan migrate:refresh`},
                    outputExample: {outputCode: `INFO Rolling back migrations.\n\nINFO Running migrations.\n\ncreate_users_table ... DONE\ncreate_students_table ... DONE`},
                    explanations: [
                        'This command rebuilds the database structures by reversing and re-executing migrations.',
                        'It is useful during development when testing changes to migration files.'
                    ]
                }
            }, {
                title: 'G. `migrate:fresh` – Drop All Tables and Re-run Migrations', definition: 'Drops all tables from the selected database connection and executes all migrations again.', example: {
                    codeExample: {code: `php artisan migrate:fresh`},
                    outputExample: {outputCode: `INFO Dropping all tables.\n\nINFO Running migrations.\n\ncreate_users_table ... DONE\ncreate_students_table ... DONE`},
                    explanations: [
                        'Unlike `migrate:refresh`, which rolls back migrations through their `down()` methods, `migrate:fresh` directly drops all tables and rebuilds them.',
                        '**Destructive command**: Do not use this on a database containing important data. It can permanently delete existing tables and their records.'
                    ]
                }
            }, {
                title: 'H. `migrate:rollback --step` – Roll Back a Specific Number of Migrations', definition: 'Rolls back a specified number of migration batches.', example: {
                    syntax: {codeSyntax: `php artisan migrate:rollback --step=number`},
                    codeExample: {code: `php artisan migrate:rollback --step=1`},
                    outputExample: {outputCode: `INFO Rolling back migrations.\n\ncreate_students_table ... DONE`},
                    explanations: [
                        'The `--step=1` option rolls back one migration batch.',
                        'Note that a batch may contain multiple migration files. The number refers to batches, not necessarily individual migration files.'
                    ]
                }
            }, 
        ]
    }, {
        title: 'Laravel Schema Methods', definition: 'Schema methods are used inside migration files to create, modify, rename, and delete database tables.', lists: [
            {
                title: 'A. `Schema::create()` – Create a Table', definition: 'Creates a new database table with specified columns.', example: {
                    syntax: {codeSyntax: `Schema::create('table_name', function (Blueprint $table) {\n    // Define columns\n});`},
                    codeExample: {code: `Schema::create('students', function (Blueprint $table) {
    $table->id();\n    $table->string('name');\n    $table->integer('age');\n    $table->timestamps();\n});`},
                    outputExample: {outputCode: `| Column     | Data type    | Description                    |
| ---------- | ------------ | ------------------------------ |
| id         | BIGINT       | Primary key, auto-incrementing |
| name       | VARCHAR(255) | Student name                   |
| age        | INTEGER      | Student age                    |
| created_at | TIMESTAMP    | Record creation date           |
| updated_at | TIMESTAMP    | Record modification date       |`},
                    explanations: [
                        '`Schema::create()` creates the table.',
                        '`\'students\'` specifies the table name.',
                        '`Blueprint $table` defines the columns.',
                        '`id()` creates an auto-incrementing primary key.',
                        '`string()` creates a string column.',
                        '`integer()` creates an integer column.',
                        '`timestamps()` creates `created_at` and `updated_at`.'
                    ]
                }
            }, {
                title: 'B. `Schema::table()` – Modify an Existing Table', definition: 'Modifies an existing database table by adding or changing columns and other table structures.', example: {
                    syntax: {codeSyntax: `Schema::table('table_name', function (Blueprint $table) {\n    // Modify existing table\n});`},
                    codeExample: {
                        description: 'Suppose the `students` table already exists. Add an email column', 
                        code: `Schema::table('students', function (Blueprint $table) {\n    $table->string('email');\n});`
                    }, outputExample: {outputCode: `| Column     | Data type    |
| ---------- | ------------ |\n| id         | BIGINT       |\n| name       | VARCHAR(255) |\n| age        | INTEGER      |
| created_at | TIMESTAMP    |\n| updated_at | TIMESTAMP    |\n| email      | VARCHAR(255) |`},
                    explanation: '`Schema::table()` modifies the existing `students` table instead of creating an entirely new table.'
                }
            }, {
                title: 'C. `Schema::rename()` – Rename a Table', definition: 'Changes the name of an existing database table.', example: {
                    syntax: {codeSyntax: `Schema::rename('old_name', 'new_name');`},
                    codeExample: {code: `Schema::rename('students', 'learners');`},
                    outputExamples: [
                        {outputCode: `Table renamed successfully.`},
                        {description: 'Before', outputCode: `students`},
                        {description: 'After', outputCode: `learners`}
                    ], explanation: 'The table name changes from `students` to `learners`, while its existing records are retained, subject to database constraints.'
                }
            }, {
                title: 'D. `Schema::drop()` – Delete a Table', definition: 'Deletes an existing database table.', example: {
                    syntax: {codeSyntax: `Schema::drop('table_name');`},
                    codeExample: {code: `Schema::drop('students');`},
                    outputExample: {outputCode: `Table dropped successfully.`},
                    explanation: 'The `students` table is removed from the database. Its records are also deleted.'
                }
            }, {
                title: 'E. `Schema::dropIfExists()` – Delete a Table If It Exists', definition: 'Deletes a table only if the specified table exists.', example: {
                    syntax: {codeSyntax: `Schema::dropIfExists('table_name');`},
                    codeExample: {code: `Schema::dropIfExists('students');`},
                    outputExample: {outputCode: `Table dropped successfully if it existed.`},
                    explanation: 'This method avoids an error caused solely by attempting to drop a nonexistent table.'
                }
            }, 
        ]
    }, {
        title: 'Laravel Column Data Types', definitions: [
            'Column data types specify what kind of information a database column can store.',
            'Laravel provides several column methods through the `Blueprint` class.'
        ],     table: {
            th: ['Column method', 'Description', 'Example'], td: [
                ['id()', 'Auto-incrementing primary key', '$table->id();'],
                ['string()', 'Variable-length string', '$table->string(\'name\');'],
                ['char()', 'Fixed-length string', '$table->char(\'code\', 5);'],
                ['text()', 'Text data', '$table->text(\'description\');'],
                ['integer()', 'Integer number', '$table->integer(\'age\');'],
                ['bigInteger()', 'Large integer', '$table->bigInteger(\'views\');'],
                ['tinyInteger()', 'Small integer', '$table->tinyInteger(\'rating\');'],
                ['smallInteger()', 'Small-range integer', '$table->smallInteger(\'score\');'],
                ['boolean()', 'True or false', '$table->boolean(\'is_active\');'],
                ['decimal()', 'Fixed-precision decimal', '$table->decimal(\'price\', 8, 2);'],
                ['float()', 'Floating-point number', '$table->float(\'average\');'],
                ['double()', 'Double-precision number', '$table->double(\'amount\');'],
                ['date()', 'Date value', '$table->date(\'birth_date\');'],
                ['time()', 'Time value', '$table->time(\'start_time\');'],
                ['dateTime()', 'Date and time', '$table->dateTime(\'event_date\');'],
                ['timestamp()', 'Timestamp value', '$table->timestamp(\'published_at\');'],
                ['year()', 'Year value', '$table->year(\'birth_year\');'],
                ['json()', 'JSON data', '$table->json(\'details\');'],
                ['binary()', 'Binary data', '$table->binary(\'file_data\');'],
                ['uuid()', 'UUID value', '$table->uuid(\'identifier\');'],
                ['foreignId()', 'Foreign key-compatible column', '$table->foreignId(\'user_id\');'],
            ],
        }, lists: [{
            example: {
                codeExample: {code: `Schema::create('products', function (Blueprint $table) {
    $table->id();
    $table->string('product_name');
    $table->text('description');
    $table->integer('quantity');
    $table->decimal('price', 10, 2);
    $table->boolean('is_available');
    $table->date('expiration_date');
    $table->timestamps();
});`},
                outputExample: {outputCode: `| Column          | Data type     |
| --------------- | ------------- |\n| id              | BIGINT        |\n| product_name    | VARCHAR(255)  |\n| description     | TEXT          |\n| quantity        | INTEGER       |
| price           | DECIMAL(10,2) |\n| is_available    | BOOLEAN       |\n| expiration_date | DATE          |\n| created_at      | TIMESTAMP     |\n| updated_at      | TIMESTAMP     |`},
                explanations: [
                    'The migration creates a `products` table with different column types appropriate for product information.',
                    'For example, `price` uses `decimal(10, 2)` to store values with two decimal places.'
                ]
            }
        }]
    }, {
        title: 'Laravel Column Modifiers', 
        definition: 'Column modifiers are additional methods chained to column definitions to specify extra properties or restrictions.',
        table: {
            caption: 'Common column modifiers', th: ['Modifier', 'Purpose', 'Example'], td: [
                ['nullable()', 'Allows NULL values', '$table->string(\'middle_name\')->nullable();'],
                ['default()', 'Sets a default value', '$table->string(\'status\')->default(\'active\');'],
                ['unique()', 'Requires unique values', '$table->string(\'email\')->unique();'],
                ['primary()', 'Defines a primary key', '$table->integer(\'student_no\')->primary();'],
                ['unsigned()', 'Prevents negative values on supported integer types', '$table->integer(\'age\')->unsigned();'],
                ['index()', 'Creates an index', '$table->string(\'name\')->index();'],
                ['comment()', 'Adds a column comment', '$table->string(\'name\')->comment(\'Student name\');'],
                ['after()', 'Places a column after another column on supported databases', '$table->string(\'nickname\')->after(\'name\');'],
            ],
        }, lists: [
            {
                title: 'A. `nullable()` – Allow Empty Database Values', example: {
                    codeExample: {code: `$table->string('middle_name')->nullable();`},
                    outputExample: {outputCode: `| id | name | middle_name |\n| -- | ---- | ----------- |\n| 1  | John | NULL        |\n| 2  | Mary | Anne        |`},
                    explanation: 'The `middle_name` column can contain a NULL value if the user does not have a middle name.'
                }
            }, {
                title: 'B. `default()` – Set a Default Value', example: {
                    codeExample: {code: `$table->string('status')->default('active');`},
                    outputExample: {outputCode: `| id | name | status   |\n| -- | ---- | -------- |\n| 1  | John | active   |\n| 2  | Mary | inactive |`},
                    explanation: 'When a record is inserted without a specified status, the database uses `active` as the default value.'
                }
            }, {
                title: 'C. `unique()` – Prevent Duplicate Values', example: {
                    codeExample: {code: `$table->string('email')->unique();`},
                    outputExample: {outputCode: `| id | email           |\n| -- | --------------- |\n| 1  | john\@gmail.com |\n| 2  | mary\@gmail.com |`},
                    explanation: 'The database enforces uniqueness for the email column. Attempting to insert another record with `john@gmail.com` will violate the unique constraint.'
                }
            }, {
                title: 'D. `index()` – Create a Database Index', example: {
                    codeExample: {code: `$table->string('last_name')->index();`},
                    outputExample: {outputCode: `Index created on the last_name column.`},
                    explanation: 'An index can improve database lookup performance for queries that filter or search using the indexed column. It also uses additional storage.'
                }
            }, {
                title: 'E. `comment()` – Add a Column Description', example: {
                    codeExample: {code: `$table->string('name')->comment('Student full name');`},
                    outputExample: {outputCode: `Column: name\nType: VARCHAR(255)\nComment: Student full name`},
                    explanation: 'The comment provides additional information about the purpose of the column. Database support varies by driver.'
                }
            }, 
        ]
    }, {
        title: 'Adding, Renaming, and Dropping Columns', definition: 'These methods allow developers to modify existing database tables.', lists: [
            {
                title: 'A. Add a Column', example: {
                    syntax: {codeSyntax: `Schema::table('table_name', function (Blueprint $table) {\n    $table->string('column_name');\n});`},
                    codeExample: {code: `Schema::table('students', function (Blueprint $table) {\n    $table->string('address');\n});`},
                    outputExample: {outputCode: `Column address added to students table.`},
                    explanation: 'Adds an `address` column to the existing table.'
                }
            }, {
                title: 'B. Rename a Column', example: {
                    syntax: {codeSyntax: `$table->renameColumn('old_name', 'new_name');`},
                    codeExample: {code: `Schema::table('students', function (Blueprint $table) {\n    $table->renameColumn('name', 'full_name');\n});`},
                    outputExample: {outputCode: `name renamed to full_name.`},
                    explanation: 'Changes the column name while retaining its existing data, subject to database support.'
                }
            }, {
                title: 'C. Drop a Column', example: {
                    syntax: {codeSyntax: `$table->dropColumn('column_name');`},
                    codeExample: {code: `Schema::table('students', function (Blueprint $table) {\n    $table->dropColumn('address');\n});`},
                    outputExample: {outputCode: `Column address dropped successfully.`},
                    explanation: 'Removes the specified column and its stored values.'
                }
            }, {
                title: 'D. Drop Multiple Columns', example: {
                    syntax: {codeSyntax: `$table->dropColumn(['column1', 'column2']);`},
                    codeExample: {code: `Schema::table('students', function (Blueprint $table) {\n    $table->dropColumn(['address', 'age']);\n});`},
                    outputExample: {outputCode: `Columns address and age dropped successfully.`},
                    explanation: 'Removes multiple columns in one migration operation.'
                }
            }, 
        ]
    }, {
        title: 'Laravel Timestamps and Special Columns', definition: 'Laravel provides convenient methods for creating commonly used database columns.', table: {
            th: ['Method', 'Definition', 'Example'], td: [
                ['timestamps()', 'Creates created_at and updated_at', '$table->timestamps();'],
                ['softDeletes()', 'Creates a deleted_at column for soft deletion', '$table->softDeletes();'],
                ['rememberToken()', 'Creates a nullable remember token column', '$table->rememberToken();'],
                ['timestampsTz()', 'Creates timezone-aware timestamp columns', '$table->timestampsTz();'],
                ['softDeletesTz()', 'Creates a timezone-aware soft-delete column', '$table->softDeletesTz();'],
            ],
        }, lists: [{
            example: {
                codeExample: {code: `Schema::create('students', function (Blueprint $table) {\n    $table->id();\n    $table->string('name');\n    $table->timestamps();\n    $table->softDeletes();\n});`},
                outputExample: {outputCode: `| Column     | Purpose                          |\n| ---------- | -------------------------------- |\n| id         | Student ID                       |
| name       | Student name                     |\n| created_at | Date the record was created      |\n| updated_at | Date the record was updated      |\n| deleted_at | Date the record was soft-deleted |`},
                explanations: [
                    '`timestamps()` automatically creates two timestamp columns.',
                    '`softDeletes()` creates a `deleted_at` column.',
                    'Soft deletion allows Laravel applications to mark records as deleted without immediately removing them from the database.'
                ]
            }
        }]
    }, {
        title: 'Laravel Primary Keys, Foreign Keys, and Relationships', lists: [
            {
                title: 'A. Primary Key', definition: 'A primary key uniquely identifies each record in a database table.', example: {
                    syntax: {codeSyntax: `$table->id();`},
                    codeExample: {code: `Schema::create('students', function (Blueprint $table) {\n    $table->id();\n    $table->string('name');\n});`},
                    outputExample: {outputCode: `| id | name  |\n| -- | ----- |\n| 1  | John  |\n| 2  | Mary  |\n| 3  | Peter |`},
                    explanation: 'The `id()` method creates an auto-incrementing primary key. Each record receives a unique identifier.'
                }
            }, {
                title: 'B. Foreign Key', definition: 'A foreign key is a column that references a key in another table. It establishes a relationship between database tables and helps maintain referential integrity.', 
                example: {
                    syntax: {codeSyntax: `$table->foreignId('user_id')->constrained();`},
                    codeExamples: [
                        {description: 'First, create the users table', code: `Schema::create('users', function (Blueprint $table) {
    $table->id();\n    $table->string('name');\n    $table->timestamps();\n});`},
                        {description: 'Next, create the posts table', code: `Schema::create('posts', function (Blueprint $table) {
    $table->id();\n    $table->foreignId('user_id')->constrained();\n    $table->string('title');\n    $table->timestamps();\n});`}
                    ], outputExamples: [
                        {description: 'Users table', outputCode: `| id | name |\n| -- | ---- |\n| 1  | John |\n| 2  | Mary |`},
                        {description: 'Posts table', outputCode: `| id | user_id | title                 |
| -- | ------- | --------------------- |\n| 1  | 1       | Laravel Basics        |\n| 2  | 1       | PHP Introduction      |\n| 3  | 2       | Database Fundamentals |`}
                    ],
                    explanations: [
                        '`foreignId(\'user_id\')` creates an unsigned big integer column.',
                        '`constrained()` establishes a foreign key constraint.',
                        'Laravel conventionally references the `id` column of the `users` table.',
                        '`user_id` identifies which user owns each post.',
                        'In this example, John owns two posts, while Mary owns one.'
                    ]
                }
            }, {
                title: 'C. Foreign Key with Cascade Delete', definition: 'Cascade delete automatically deletes related child records when their referenced parent record is deleted.', example: {
                    syntax: {codeSyntax: `$table->foreignId('user_id')\n    ->constrained()\n    ->cascadeOnDelete();`},
                    codeExample: {code: `Schema::create('posts', function (Blueprint $table) {
    $table->id();

    $table->foreignId('user_id')
        ->constrained()
        ->cascadeOnDelete();

    $table->string('title');
});`},
                    outputExamples: [
                        {description: 'Before deleting user ID 1', outputCode: `| Post ID | User ID | Title                 |
| ------- | ------- | --------------------- |\n| 1       | 1       | Laravel Basics        |
| 2       | 1       | PHP Introduction      |\n| 3       | 2       | Database Fundamentals |`},
                        {description: 'After deleting user ID 1', outputCode: `| Post ID | User ID | Title                 |
| ------- | ------- | --------------------- |\n| 3       | 2       | Database Fundamentals |`}
                    ],
                    explanation: 'The posts associated with user ID 1 are automatically deleted when that user is deleted.'
                }, table: {
                    caption: 'Other foreign key actions:', th: ['Method', 'Purpose'], td: [
                        ['cascadeOnDelete()', 'Automatically deletes related records.'],
                        ['restrictOnDelete()', 'Prevents deleting a parent with related records.'],
                        ['nullOnDelete()', 'Sets the foreign key to NULL when the parent is deleted.'],
                        ['cascadeOnUpdate()', 'Updates related foreign key values when the parent key changes.'],
                        ['restrictOnUpdate()', 'Prevents changes that would violate the relationship.'],
                    ], explanation: 'For `nullOnDelete()`, the foreign key column must be nullable.'
                },
            }, 
        ]
    }, {
        title: 'Laravel Indexes', definitions: [
            'An index is a database structure that helps improve the speed of data retrieval.',
            'Laravel supports different types of database indexes.'
        ], table: {
            th: ['Index method', 'Purpose', 'Syntax'], td: [
                ['index()', 'Creates a regular index', '$table->index(\'name\');'],
                ['unique()', 'Creates a unique index', '$table->unique(\'email\');'],
                ['primary()', 'Creates a primary key', '$table->primary(\'id\');'],
                ['fullText()', 'Creates a full-text index on supported databases', '$table->fullText(\'description\');'],
                ['spatialIndex()', 'Creates a spatial index on supported databases', '$table->spatialIndex(\'location\');'],
            ],
        }, lists: [
            {
                examples: [
                    {
                        description: 'Unique Index',
                        codeExample: {code: `Schema::create('users', function (Blueprint $table) {\n    $table->id();\n    $table->string('email')->unique();\n});`},
                        outputExample: {outputCode: `Unique index created on email.`},
                        explanation: 'The database prevents duplicate email values from being stored in the table.'
                    }, {
                        description: 'Composite Index: it is an index created using two or more columns.',
                        syntax: {codeSyntax: `$table->index(['column1', 'column2']);`},
                        codeExample: {code: `Schema::create('students', function (Blueprint $table) {
    $table->id();
    $table->string('first_name');
    $table->string('last_name');

    $table->index(['first_name', 'last_name']);
});`},
                        outputExample: {outputCode: `Composite index created on: first_name, last_name`},
                        explanation: 'The index covers both columns and can improve queries that filter using the indexed column combination, particularly when the query follows the index\'s column order.'
                    }
                ]
            }
        ]
    }, {
        title: 'Complete Laravel Migration Example', definition: '**Scenario:** Create a Student Management System database containing two related tables: `students` and `courses`.', lists: [
            {
                header: 'Step 1. Create the students migration', example: {
                    codeExamples: [
                        {description: 'Run', code: `php artisan make:migration create_students_table`},
                        {description: '`database/migrations/xxxx_create_students_table.php`', code: `<?php\n
use Illuminate\\Database\\Migrations\\Migration;\nuse Illuminate\\Database\\Schema\\Blueprint;\nuse Illuminate\\Support\\Facades\\Schema;\n
return new class extends Migration
{
    public function up(): void
    {
        Schema::create('students', function (Blueprint $table) {
            $table->id();\n            $table->string('first_name');\n            $table->string('last_name');
            $table->string('email')->unique();\n            $table->integer('age')->nullable();\n            $table->timestamps();
        });
    }\n
    public function down(): void
    {
        Schema::dropIfExists('students');
    }
};`, explanation: <><ul>The migration creates a `students` table with:
                            <li>An auto-incrementing primary key.</li>
                            <li>First and last name columns.</li>
                            <li>A unique email column.</li>
                            <li>A nullable age column.</li>
                            <li>Automatic timestamps.</li>
                        </ul></>}
                    ]
                }
            }, {
                header: 'Step 2. Create the courses migration', example: {
                    codeExamples: [
                        {description: 'Run', code: `php artisan make:migration create_courses_table`},
                        {description: '**File:** `database/migrations/xxxx_create_courses_table.php`', code: `<?php

use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('courses', function (Blueprint $table) {
            $table->id();

            $table->foreignId('student_id')
                ->constrained('students')
                ->cascadeOnDelete();

            $table->string('course_name');
            $table->string('course_code')->unique();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('courses');
    }
};`, explanation: <><ul>The courses table contains:
    <li>Its own primary key.</li>
    <li>A `student_id` foreign key referencing the students table.</li>
    <li>A course name.</li>
    <li>A unique course code.</li>
    <li>Automatic timestamps.</li>
</ul></>}
                    ]
                }
            }, {
                header: 'Step 3. Execute the migrations', example: {
                    codeExample: {description: 'Run', code: `php artisan migrate`},
                    outputExample: {outputCode: `INFO Running migrations.\n\ncreate_students_table ... DONE\ncreate_courses_table ... DONE`},
                    explanation: 'Laravel executes the migration files and creates both database tables.'
                }
            }, {
                header: 'Step 4. Expected database output', example: {
                    codeExamples: [
                        {description: 'students table', code: `| id | first_name | last_name | email           | age |
| -- | ---------- | --------- | --------------- | --- |
| 1  | John       | Smith     | john\@gmail.com | 20  |
| 2  | Mary       | Cruz      | mary\@gmail.com | 21  |`},
                        {description: 'courses table', code: `| id | student_id | course_name      | course_code |
| -- | ---------- | ---------------- | ----------- |
| 1  | 1          | Web Development  | WD101       |
| 2  | 1          | Database Systems | DB101       |
| 3  | 2          | Programming      | PR101       |`}
                    ], explanations: [
                        'John is enrolled in Web Development and Database Systems.',
                        'Mary is enrolled in Programming.',
                        '`student_id` connects each course record to a student.',
                        'The foreign key ensures that a course cannot reference a nonexistent student.'
                    ]
                }
            }, {
                header: 'Step 5. Check migration status', example: {
                    codeExample: {description: 'Run', code: `php artisan migrate:status`},
                    outputExample: {outputCode: `Migration name                  Status\n--------------------------------------\ncreate_students_table           Ran\ncreate_courses_table            Ran`},
                    explanation: 'Both migration files have successfully executed.'
                }
            }
        ]
    }, {
        title: 'Laravel Migration Quick Reference Cheat Sheet', definition: 'This section summarizes the most important commands and methods.',
        tables: [
            {
                caption: 'Artisan commands', th: ['Command', 'Function'], td: [
                    ['php artisan make:migration name', 'Create a migration'],
                    ['php artisan migrate', 'Execute pending migrations'],
                    ['php artisan migrate:status', 'Check migration status'],
                    ['php artisan migrate:rollback', 'Roll back the latest batch'],
                    ['php artisan migrate:rollback --step=1', 'Roll back one batch'],
                    ['php artisan migrate:reset', 'Roll back all migrations'],
                    ['php artisan migrate:refresh', 'Roll back and rerun migrations'],
                    ['php artisan migrate:fresh', 'Drop all tables and rerun migrations'],
                    ['php artisan migrate --step', 'Run each migration as a separate batch'],
                    ['php artisan schema:dump', 'Generate a database schema dump'],
                ],
            }, {
                caption: 'Schema methods', th: ['Method', 'Function'], td: [
                    ['Schema::create()', 'Create a table'],
                    ['Schema::table()', 'Modify an existing table'],
                    ['Schema::rename()', 'Rename a table'],
                    ['Schema::drop()', 'Delete a table'],
                    ['Schema::dropIfExists()', 'Delete a table if it exists'],
                    ['Schema::hasTable()', 'Check whether a table exists'],
                    ['Schema::hasColumn()', 'Check whether a column exists'],
                ],
            }, {
                caption: 'Column methods', th: ['Method', 'Function'], td: [
                    ['$table->id()', 'Create a primary key'],
                    ['$table->string()', 'Create a string column'],
                    ['$table->integer()', 'Create an integer column'],
                    ['$table->text()', 'Create a text column'],
                    ['$table->boolean()', 'Create a Boolean column'],
                    ['$table->decimal()', 'Create a decimal column'],
                    ['$table->date()', 'Create a date column'],
                    ['$table->timestamps()', 'Create timestamp columns'],
                    ['$table->softDeletes()', 'Create a soft-delete column'],
                    ['$table->foreignId()', 'Create a foreign key-compatible column'],
                    ['$table->renameColumn()', 'Rename a column'],
                    ['$table->dropColumn()', 'Delete a column'],
                ],
            },
        ]
    }, {
        title: 'Important Differences Between Migration Commands', table: {
            th: ['Command', 'What happens?'], td: [
                ['migrate', 'Runs pending migrations only.'],
                ['migrate:rollback', 'Reverses the latest migration batch.'],
                ['migrate:reset', 'Reverses all executed migrations.'],
                ['migrate:refresh', 'Reverses all migrations and runs them again.'],
                ['migrate:fresh', 'Drops all tables and runs migrations again.'],
            ], explanations: [
                '`migrate` adds database changes.',
                '`rollback` reverses the latest batch.',
                '`reset` reverses all migration batches.',
                '`refresh` rebuilds through migration rollback and execution.',
                '`fresh` drops tables directly and rebuilds them.',
                <><ul>Important safety reminder
                    <li>Commands such as `migrate:reset`, `migrate:refresh`, and `migrate:fresh` can result in data loss.</li>
                    <li>Always understand their effects and use an appropriate development database or backup before executing them.</li>
                </ul></>
            ]
        },
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'Laravel Migration manages database structures using PHP code.',
            'Migrations serve as database version control.',
            '`make:migration` generates migration files.',
            '`up()` applies database changes.',
            '`down()` reverses database changes.',
            '`Schema::create()` creates database tables.',
            '`Schema::table()` modifies existing tables.',
            '`Blueprint` defines columns, indexes, and constraints.',
            'Column types determine the kinds of data a column stores.',
            'Column modifiers add properties such as `nullable`, `default`, and `unique`.',
            'Primary keys uniquely identify records.',
            'Foreign keys establish relationships between tables.',
            'Indexes can improve database query performance.',
            '`php artisan migrate` executes pending migrations.',
            'Rollback commands reverse previously executed migrations.'
        ]
    }, {
        title: 'References', references: [
            '[Laravel 13 – Database Migrations](https://laravel.com/php/docs/13.x/migrations?utm_source=chatgpt.com) – Migration creation, execution, rollback, tables, columns, indexes, and foreign keys.',
            '[Laravel Documentation on GitHub](https://github.com/laravel/docs/blob/13.x/migrations.md?utm_source=chatgpt.com) – Migration structure and source documentation.',
            '[Laravel Schema Builder Documentation](https://laravel.com/php/docs/migrations?utm_source=chatgpt.com) – Table creation, column types, modifiers, and schema operations.'
        ]
    }
]

export const LaravelTables: Components[] = [
    {
        title: 'What is Migration Tables?', definition: [
            'Laravel migrations serve as version control for database schemas. They allow developers to define, modify, and share database structures using expressive PHP code rather than writing raw, database-specific SQL scripts.',
            'The Schema Builder is Laravel’s tool for managing database structures such as tables, columns, indexes, and keys. Commonly used inside migrations.'
        ],
    }, {
        title: 'Importing Schema', definition: 'Schema must be imported to be used in migrations.', example: {
            codeExample: {code: `use Illuminate\\Support\\Facades\\Schema;\nuse Illuminate\\Database\\Schema\\Blueprint;`},
            explanation: 'Provides access to all schema methods. Required at the top of migration files.'
        }
    }, {
        title: 'Creating Tables', definition: 'Creates new database tables.', example: {
            codeExample: {code: `Schema::create('users', function (Blueprint $table) {\n    $table->id();\n    $table->string('name');\n    $table->timestamps();\n});`}, 
            explanations: ['Schema::create() → creates a new table','`users` → table name','Blueprint $table → object used to define columns','$table-&gt;id() → auto-increment primary key','$table-&gt;timestamps() → adds created_at, updated_at']
        }
    }, {
        title: 'Dropping Tables', definition: 'Deletes tables from the database.', example: {
            codeExample: {code: `Schema::drop('posts');`},
            explanation: `Completely removes table and data. Use with caution.`
        }
    }, {
        title: 'Dropping Tables If They Exist', definition: 'Safely removes tables only if they exist.', example: {
            codeExample: {code: `Schema::dropIfExists('posts');`},
            explanation: `Prevents migration errors. Commonly used in rollback (down) methods.`
        }
    }, {
        title: 'Renaming Tables', definition: 'Changes the name of an existing table.', example: {
            codeExample: {code: `Schema::rename('old_posts', 'posts');`},
            explanation: `Keeps table data intact. Useful for refactoring.`
        }
    }, {
        title: 'Checking Table Existance', definition: 'Checks if a table exists before performing actions.', example: {
            codeExample: {code: `if (Schema::hasTable('users')) {\n    // ...\n}`},
            explanation: `Prevents runtime errors. Helpful in large or legacy databases.`
        }
    }, {
        title: 'Checking Column Existance', definition: 'Verifies column existence before modifying.', example: {
            codeExample: {code: `if (Schema::hasColumn('users', 'email')) {\n    // ...\n}`},
            explanation: `Prevents migration errors. Helpful in large or legacy applications.`
        }
    }
]

export const LaravelColumns: Components[] = [
    {
        title: 'What is Migration Columns?', definitions: [
            `Migration columns define the structure of each field in a database table, including data type, size, default values, and constraints.`,
            `Columns are defined using the Blueprint $table object.`,
            `Laravel provides expressive methods that map to SQL types.`
        ]
    }, {
        title: 'Adding Columns to Table', definition: 'Adds new columns to an existing table.', example: {
            codeExample: {code: `Schema::table('users', function (Blueprint $table) {\n    $table->string('username')->after('name');\n});`}
        }
    }, {
        title: 'Dropping Columns',definition: 'Removes columns from a table.',example: {
            codeExample: {code: `$table->dropColumn('username');`}
        }
    } , {
        title: 'Renaming Columns',definition: 'Changes the name of a column. Keeps existing data.',example: {
            codeExample: {code: `$table->renameColumn('fullname', 'name');`}
        }
    }, {
        title: 'Changing Column Type',definition: 'Modifies an existing column’s data type. change() updates column type or length.',example: {
            codeExample: {code: `$table->string('email', 150)->change();`}
        }
    }, {
        title: "Common Column Types", lists: [
            {
                title: 'ID Columns',definition: 'Primary key columns used to uniquely identify records.',table: {
                    equalWidth: true,th: ['Type', 'Description'],td: [
                        [<code>{`$table->id();`}</code>, 'Auto-incrementing UNSIGNED BIGINT (the modern standard).'],
                        [<code>{`$table->bigIncrements('id');`}</code>, 'Alias for id() used in older versions.'],
                        [<code>{`$table->increment('id')`}</code>, 'Auto-incrementing UNSIGNED INTEGER.'],
                        [<code>{`$table->uuid('id');`}</code>, 'Adds a UUID equivalent column.'],
                        [<code>{`$table->ulid('id');`}</code>, 'Adds a ULID equivalent column.'],
                    ]
                }
            }, {
                title: 'String & Text Columns',definition: 'Used for text-based data.',
                table: {
                    equalWidth: true,th: ['Type', 'Description'],td: [
                        [<code>{`$table->string('name');`}</code>, 'VARCHAR equivalent (default length is 255).'],
                        [<code>{`$table->string('email', 150);`}</code>, 'VARCHAR equivalent with specific length'],
                        [<code>{`$table->char('name', $length);`}</code>, 'CHAR equivalent with a fixed length'],
                        [<code>{`$table->text('description');`}</code>, 'TEXT equivalent'],
                        [<code>{`$table->mediumText('content');`}</code>, 'MEDIUMTEXT equivalent'],
                        [<code>{`$table->longText('content');`}</code>, 'LONGTEXT equivalent'],
                    ]
                }
            }, {
                title: 'Numeric Columns',definition: 'Used for numbers and calculations.',table: {
                    equalWidth: true,th: ['Type', 'Description'],td: [
                        [<code>{`$table->integer('age');`}</code>, 'standard INTEGER'],
                        [<code>{`$table->bigInteger('views');`}</code>, 'BIGINT equivalent'],
                        [<code>{`$table->tinyInteger('');`}</code>, 'TINYINT equivalent'],
                        [<code>{`$table->smallInteger('');`}</code>, 'SMALLINT equivalent'],
                        [<code>{`$table->decimal('price', 8, 2);`}</code>, 'Fixed-point number with precision and scale.'],
                        [<code>{`$table->float('rating', 2, 1);`}</code>, 'FLOAT equivalent'],
                        [<code>{`$table->double('price');`}</code>, 'DOUBLE equivalent'],
                    ]
                }
            }, {
                title: 'Boolean Columns',definition: 'Used for true/false values. Stored as 0 or 1 in database. Common for status flags.',table: {
                    equalWidth: true,th: ['Type', 'Description'],td: [[<code>{`$table->boolean('is_active');`}</code>, 'BOOLEAN'],]
                }
            }, {
                title: 'Date & Time Columns',definition: 'Used for date and time values. Timezone handling depends on database configuration.',table: {
                    equalWidth: true,th: ['Type', 'Description'],td: [
                        [<code>{`$table->date('birthdate');`}</code>, 'DATE equivalent'],
                        [<code>{`$table->time('start_time');`}</code>, 'TIME equivalent'],
                        [<code>{`$table->dateTime('published_at');`}</code>, 'DATETIME equivalent'],
                        [<code>{`$table->timestamp('created_at');`}</code>, 'TIMESTAMP equivalent'],
                        [<code>{`$table->timestamps();`}</code>, 'Adds both created_at and updated_at columns.'],
                        [<code>{`$table->softDeletes();`}</code>, 'Adds a nullable deleted_at column for soft delete functionality.'],
                    ]
                }
            }, {
                title: 'Specialized & Relationship Columns',definition: '',table: {
                    equalWidth: true,
                    th: ['Type', 'Description'],
                    td: [
                        [<code>{`$table->binary('photo');`}</code>, 'Defines a BLOB or BYTEA column designed to hold binary data, such as images, files, or serialized objects.'],
                        [<code>{`$table->json('options');`}</code>, 'Creates a JSON column, allowing for unstructured or semi-structured data storage.'],
                        [<code>{`$table->jsonb('options');`}</code>, 'Creates a Binary JSON column (PostgreSQL-specific) that supports indexing and faster processing of JSON data.'],
                        [<code>{`$table->geography('coordinates', subtype: 'point', srid: 4326);`}</code>, 'Stores spatial data with reference to geographic coordinates (typically for PostGIS).'],
                        [<code>{`$table->geometry('positions', subtype: 'point', srid: 0);`}</code>, 'Stores spatial data representing points, lines, or polygons.'],
                        [<code>{`$table->enum('difficulty', ['easy', 'hard']);`}</code>, 'Stores a value from a predefined list of string values.'],
                        [<code>{`$table->set('flavors', ['strawberry', 'vanilla']);`}</code>, 'Stores a set of zero or more values from a predefined list (primarily MySQL).'],
                        [<code>{`$table->macAddress('device');`}</code>, 'Stores a MAC address in a VARCHAR column.'],
                        [<code>{`$table->ipAddress('visitor');`}</code>, 'Stores an IPv4 or IPv6 address in a VARCHAR column.'],
                        [<code>{`$table->rememberToken();`}</code>, 'Adds a nullable VARCHAR(100) column to store token for "remember me" functionality.'],
                        [<code>{`$table->vector('embedding', dimensions: 100);`}</code>, 'Creates a column to hold vector embeddings (requires pgvector package for PostgreSQL) to support AI-powered semantic search.'],
                    ]
                }
            }
        ]
    }, {
        title: 'Column Modifiers',definition: 'You can chain modifiers to further define column behavior.',example: {
            codeExample: {code: `use Illuminate\\Database\\Schema\\Blueprint;\nuse Illuminate\\Support\\Facades\\Schema;\nSchema::table('users', function (Blueprint $table) {\n    $table->string('email')->nullable();\n});`}
        },
        lists: [
            {
                table: {
                    caption: 'Value & Constraint Modifiers',equalWidth: true,th: ['Type', 'Description'],td: [
                        [<code>{`->default($value)`}</code>, 'Sets a static default value.'],
                        [<code>{`->nullable()`}</code>, 'Allows the column to contain NULL values.'],
                        [<code>{`->unsigned()`}</code>, 'Restricts integer columns to positive values (MySQL/MariaDB).'],
                        [<code>{`->autoIncrement()`}</code>, ': Configures the column to increment automatically. '],
                    ]
                }
            },{
                table: {
                    caption: 'Database-Specific Positioning (MySQL/MariaDB)',equalWidth: true,th: ['Type', 'Description'],td: [
                        [<code>{`->after('column')`}</code>, 'Moves the column to a specific position.'],
                        [<code>{`->first()`}</code>, ': Places the column at the very beginning of the table.'],
                    ]
                }
            },{
                table: {
                    caption: 'Timestamp Modifiers',equalWidth: true,th: ['Type', 'Description'],td: [
                        [<code>{`->useCurrent()`}</code>, 'Automatically sets the current time on record creation.'],
                        [<code>{`->useCurrentOnUpdate()`}</code>, ': Automatically updates the timestamp when the row is modified.'],
                    ]
                }
            },{
                table: {
                    caption: 'Generated & Virtual Columns',equalWidth: true,th: ['Type', 'Description'],td: [
                        [<code>{`->virtualAs($expression)`}</code>, 'The value is calculated on-the-fly when read.'],
                        [<code>{`->storedAs($expression)`}</code>, 'The value is calculated and physically stored when data is written.'],
                        [<code>{`->generatedAs($expression)`}</code>, ': Specifically for PostgreSQL identity columns. '],
                    ]
                }
            },{
                table: {
                    caption: 'Index & Metadata',equalWidth: true,th: ['Type', 'Description'],td: [
                        [<code>{`->comment('...')`}</code>, 'Adds a description to the column within the database schema.'],
                        [<code>{`->charset()`}</code>, 'Defines character encoding at the column level.'],
                        [<code>{`->collation()`}</code>, 'Defines character encoding at the column level.'],
                        [<code>{`->invisible()`}</code>, ': Hides the column from SELECT * results unless specifically named. '],
                    ]
                }
            }
        ]
    }
]
