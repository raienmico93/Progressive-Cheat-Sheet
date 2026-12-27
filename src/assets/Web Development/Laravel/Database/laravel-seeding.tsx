import { type Components } from "../../../../components/Documentation"

export const LaravelSeeding: Components[] = [
    {
        title: 'What is Laravel Database Seeding?', definitions: [
            '**Database Seeding** is the process of inserting sample, default, or predefined data into a database using Laravel\'s database seeder classes.',
            'Laravel provides a feature called **Database Seeding** that allows developers to populate database tables with records without manually entering each record.',
            <><ul>It is commonly used to:
                <li>Insert sample data for development and testing.</li>
                <li>Populate tables with default application data.</li>
                <li>Create predefined user accounts and roles.</li>
                <li>Generate multiple records for testing application functionality.</li>
                <li>Populate related database tables.</li>
                <li>Prepare a database with initial data after migrations.</li>
            </ul></>,
            '**Example scenario:** Suppose you are developing a student management system. Instead of manually inserting student records into the database, you can create a `StudentSeeder` class that automatically inserts sample student information.'
        ], table: {
            caption: 'Important terminology',
            th: ['Term', 'Definition'], td: [
                ['Database Seeding', 'The process of populating database tables with data.'],
                ['Seeder', 'A PHP class responsible for inserting database records.'],
                ['DatabaseSeeder', 'The main seeder class that can execute other seeder classes.'],
                ['Factory', 'A class that generates sample model data.'],
                ['Artisan', "Laravel's command-line interface used to execute framework commands."],
                ['db:seed', 'Artisan command used to execute database seeders.']
            ]
        }
    }, {
        title: 'Basic Laravel Database Seeding Syntax', lists: [
            {
                title: 'A. Create a Seeder', definition: 'Creates a new seeder class using Laravel Artisan.', example: {
                    syntax: {codeSyntax: `php artisan make:seeder SeederName`},
                    codeExample: {code: `php artisan make:seeder StudentSeeder`, explanations: [
                        '**`php`** - Executes the PHP command-line interpreter.',
                        '**`artisan`** - Runs Laravel\'s command-line interface.',
                        '**`make:seeder`** - Generates a new seeder class.',
                        '**`StudentSeeder`** - Name of the seeder being created.'
                    ]},
                    outputExamples: [
                        {outputCode: `INFO  Seeder [database/seeders/StudentSeeder.php] created successfully.`},
                        {description: 'The generated file is located at', outputCode: `database/\n    seeders/\n        StudentSeeder.php`}
                    ]
                }
            }, {
                title: 'B. Basic Seeder Structure', definition: 'A seeder class contains the instructions that Laravel executes when the seeder runs.', example: {
                    codeExample: {code: `<?php

namespace Database\\Seeders;

use Illuminate\\Database\\Seeder;

class SeederName extends Seeder
{
    public function run(): void
    {
        // Insert database records here.
    }
}`, explanations: [
                        '**`namespace Database\\Seeders`** - Defines the namespace of the seeder.',
                        '**`use Illuminate\\Database\\Seeder`** - Imports Laravel\'s base Seeder class.',
                        '**`class SeederName`** - Declares the seeder class.',
                        '**`extends Seeder`** - Inherits functionality from Laravel\'s Seeder class.',
                        '**`run()`** - Method containing the database seeding instructions.',
                        '**`void`** - Indicates that the method does not return a value.'
                    ]},
                    explanation: 'The `run()` method is the main method executed when Laravel runs the corresponding seeder.'
                }
            }, {
                title: 'C. Run a Seeder', definition: 'Executes the database seeder and inserts the specified records into the database.', example: {
                    codeExample: {code: `php artisan db:seed`},
                    outputExample: {outputCode: `INFO  Seeding database.
Database\\Seeders\\DatabaseSeeder ........ RUNNING
Database\\Seeders\\DatabaseSeeder ........ DONE`},
                    explanations: [
                        '`php artisan` executes a Laravel command.',
                        '`db:seed` runs the default `DatabaseSeeder` class.',
                        'Laravel executes the instructions inside its `run()` method.',
                        'The specified data is inserted into the database.',
                        'By default, `DatabaseSeeder` is the main entry point for database seeding.'
                    ]
                }
            }
        ]
    }, {
        title: 'Common Laravel Database Seeding Methods and Syntaxes', lists: [
            {
                title: 'A. Using `DB::table()->insert()` – Insert Records', 
                definition: 'Inserts one or more records directly into a database table using Laravel\'s database query builder.', example: {
                    syntax: {codeSyntax: `DB::table('table_name')->insert([\n    'column1' => 'value1',\n    'column2' => 'value2',\n]);`},
                    codeExample: {
                        description: 'File: `StudentSeeder.php`', 
                        code: `<?php

namespace Database\\Seeders;

use Illuminate\\Database\\Seeder;
use Illuminate\\Support\\Facades\\DB;

class StudentSeeder extends Seeder
{
    public function run(): void
    {
        DB::table('students')->insert([
            'name' => 'John',
            'email' => 'john@gmail.com',
            'age' => 20,
        ]);
    }
}`
                    },
                    outputExample: {outputCode: `| id | name | email           | age |\n| -- | ---- | --------------- | --- |\n| 1  | John | john\@gmail.com | 20  |`},
                    explanations: [
                        '`DB` imports Laravel\'s database facade.',
                        '`table(\'students\')` specifies the destination table.',
                        '`insert()` inserts the specified record.',
                        'The array contains the column names and their corresponding values.',
                        '**Note:** The `students` table must already exist, and any required columns must be supplied.'
                    ]
                }
            }, {
                title: 'B. Insert Multiple Records', definition: 'Allows developers to insert multiple records into a database table using a single `insert()` statement.', example: {
                    syntax: {codeSyntax: `DB::table('table_name')->insert([
    [
        'column1' => 'value1',
        'column2' => 'value2',
    ],
    [
        'column1' => 'value3',
        'column2' => 'value4',
    ],
]);`},
                    codeExample: {code: `DB::table('students')->insert([
    [
        'name' => 'John',
        'email' => 'john@gmail.com',
        'age' => 20,
    ],
    [
        'name' => 'Mary',
        'email' => 'mary@gmail.com',
        'age' => 21,
    ],
    [
        'name' => 'Peter',
        'email' => 'peter@gmail.com',
        'age' => 22,
    ],
]);`},
                    outputExample: {outputCode: `| id | name  | email            | age |
| -- | ----- | ---------------- | --- |
| 1  | John  | john\@gmail.com  | 20  |
| 2  | Mary  | mary\@gmail.com  | 21  |
| 3  | Peter | peter\@gmail.com | 22  |`},
                    explanation: 'The `insert()` method receives an array containing three associative arrays. Each associative array represents one database record.'
                }
            }, {
                title: 'C. Using Eloquent Model `create()`', definition: 'Inserts a new database record using Laravel\'s Eloquent ORM through a model class.', example: {
                    syntax: {codeSyntax: `ModelName::create([
    'column1' => 'value1',
    'column2' => 'value2',
]);`},
                    codeExample: {code: `use App\\Models\\Student;

Student::create([
    'name' => 'John',
    'email' => 'john@gmail.com',
    'age' => 20,
]);`},
                    outputExample: {outputCode: `| id | name | email           | age |
| -- | ---- | --------------- | --- |
| 1  | John | john\@gmail.com | 20  |`},
                    explanations: [
                        '`Student` represents the Eloquent model.',
                        '`create()` creates and saves a new database record.',
                        'The array contains the values to be inserted.',
                        '**Important:** Outside seeding, the model\'s mass-assignment configuration must allow the specified attributes, typically through `$fillable` or `$guarded`. Laravel automatically disables mass-assignment protection during database seeding.'
                    ]
                }
            }, {
                title: 'D. Using `Model::factory()` – Generate Sample Records', definition: 'Uses Laravel Model Factories to automatically generate sample database records with predefined or randomized values.', example: {
                    syntax: {codeSyntax: `ModelName::factory()->create();`},
                    codeExample: {code: `use App\\Models\\Student;\n\nStudent::factory()->create();`},
                    outputExample: {description: 'Illustrative output; actual generated values depend on the factory definition.', outputCode: `| id | name        | email              | age |
| -- | ----------- | ------------------ | --- |
| 1  | Alice Smith | alice\@example.com | 21  |`},
                    explanations: [
                        '`Student` identifies the Eloquent model.',
                        '`factory()` accesses the model\'s factory.',
                        '`create()` generates the data and saves it to the database.',
                        'A factory must be defined for the model before this method can generate records.'
                    ]
                }
            }, {
                title: 'E. Using `count()` – Generate Multiple Records', definition: 'Specifies the number of records that a model factory should generate.', example: {
                    syntax: {codeSyntax: `ModelName::factory()\n    ->count(number)\n    ->create();`},
                    codeExample: {code: `Student::factory()\n    ->count(5)\n    ->create();`},
                    outputExample: {outputCode: `5 student records created.\n
| id | name        | email              |
| -- | ----------- | ------------------ |
| 1  | Alice Smith | alice\@example.com |
| 2  | John Brown  | john\@example.com  |
| 3  | Mary Jones  | mary\@example.com  |
| 4  | Peter Cruz  | peter\@example.com |
| 5  | Anna Garcia | anna\@example.com  |`},
                    explanations: [
                        '`factory()` accesses the factory.',
                        '`count(5)` specifies that five records should be generated.',
                        '`create()` saves all five generated records.',
                        'The displayed names and emails are illustrative, not guaranteed factory output.'
                    ]
                }
            }, {
                title: 'F. Using `call()` – Execute Other Seeders', definitions: [
                    'Allows one seeder class to execute other seeder classes.',
                    'This is useful for organizing database seeding into separate files.'
                ], example: {
                    syntax: {codeSyntax: `$this->call([\n    SeederOne::class,\n    SeederTwo::class,\n]);`},
                    codeExample: {
                        description: 'File: `DatabaseSeeder.php`', 
                        code: `public function run(): void
{
    $this->call([
        StudentSeeder::class,
        TeacherSeeder::class,
        SubjectSeeder::class,
    ]);
}`
                    },
                    outputExample: {outputCode: `INFO  Seeding database.

StudentSeeder ........ RUNNING
StudentSeeder ........ DONE

TeacherSeeder ........ RUNNING
TeacherSeeder ........ DONE

SubjectSeeder ........ RUNNING
SubjectSeeder ........ DONE`},
                    explanations: [
                        '`$this` refers to the current seeder instance.',
                        '`call()` executes the specified seeder classes.',
                        '`::class` references the fully qualified class name.',
                        'The seeders execute in the order listed.',
                        'This is particularly useful when one application has multiple database tables that need separate seeders.'
                    ]
                }
            }, {
                title: 'G. Using `updateOrInsert()` – Insert or Update Records', definition: 'Checks whether a record matching specified conditions exists. If it exists, Laravel updates it; otherwise, Laravel inserts a new record.', example: {
                    syntax: {codeSyntax: `DB::table('table_name')->updateOrInsert(\n    ['condition_column' => 'value'],\n    ['column_to_update' => 'new_value']\n);`},
                    codeExample: {code: `DB::table('students')->updateOrInsert(
    ['email' => 'john@gmail.com'],
    [
        'name' => 'John',
        'age' => 21,
    ]
);`},
                    outputExamples: [
                        {description: 'Expected output if the record does not exist', outputCode: `| id | name | email           | age |
| -- | ---- | --------------- | --- |
| 1  | John | john\@gmail.com | 21  |`},
                        {description: 'Expected output if the record already exists', outputCode: `The matching record is updated rather than creating another record.`}
                    ], explanations: [
                        'The first array identifies the record using its email.',
                        'The second array specifies the values to insert or update.',
                        'This method is useful for maintaining predefined records without unnecessarily creating duplicates.'
                    ]
                }
            }, {
                title: 'H. Using `firstOrCreate()` – Find or Create a Record', definition: 'Searches for a record matching the specified attributes. If no matching record exists, Laravel creates one.', example: {
                    syntax: {codeSyntax: `ModelName::firstOrCreate(\n    ['search_column' => 'value'],\n    ['additional_column' => 'value']\n);`},
                    codeExample: {code: `Student::firstOrCreate(
    ['email' => 'john@gmail.com'],
    [
        'name' => 'John',
        'age' => 20,
    ]
);`},
                    outputExamples: [
                        {description: 'If John exists', outputCode: `Existing student record is returned.`},
                        {description: 'If John does not exist', outputCode: `A new student record is created.`}
                    ],
                    explanations: [
                        'The first array contains the attributes Laravel searches for.',
                        'The second array contains additional attributes used when creating a new record.',
                        '`firstOrCreate()` prevents creating another matching record when one already exists.'
                    ]
                }
            }, {
                title: 'I. Using `HasFactory` – Enable Model Factories', definition: 'The `HasFactory` trait allows an Eloquent model to access its corresponding model factory.', example: {
                    syntax: {codeSyntax: `use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;\n\nclass ModelName extends Model\n{\n    use HasFactory;\n}`},
                    codeExample: {description: 'File: `app/Models/Student.php`', code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;
use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;

class Student extends Model
{
    use HasFactory;
}`},
                    explanations: [
                        '`HasFactory` is a Laravel trait.',
                        '`use HasFactory` enables factory functionality in the model.',
                        'This allows you to use `Student::factory()`.',
                    ]
                }
            }
        ]
    }, {
        title: 'Laravel Database Seeding Artisan Commands Cheat Sheet', 
        definition: 'These are the important commands used when working with database seeders.', table: {
            th: ['Command', 'Description'], td: [
                ['php artisan make:seeder StudentSeeder', 'Creates a new seeder.'],
                ['php artisan db:seed', 'Runs the default DatabaseSeeder.'],
                ['php artisan db:seed --class=StudentSeeder', 'Runs a specific seeder.'],
                ['php artisan migrate --seed', 'Runs pending migrations and database seeding.'],
                ['php artisan migrate:fresh --seed', 'Drops all tables, reruns migrations, and seeds the database.'],
                ['php artisan migrate:fresh --seed --seeder=StudentSeeder', 'Rebuilds the database and runs a specified seeder.'],
                ['php artisan db:seed --force', 'Runs seeders in production without the confirmation prompt.']
            ]
        }, lists: [ // Important command explanations:
            {
                title: 'Run a specific seeder', example: {
                    codeExample: {code: `php artisan db:seed --class=StudentSeeder`},
                    outputExample: {outputCode: `StudentSeeder ........ RUNNING\nStudentSeeder ........ DONE`},
                    explanation: 'This executes only the specified seeder rather than the default DatabaseSeeder.'
                }
            }, {
                title: 'Run migrations and seeders', example: {
                    codeExample: {code: `php artisan migrate --seed`},
                    outputExample: {outputCode: `INFO  Running migrations.\n\nINFO  Seeding database.`},
                    explanation: 'This runs pending migrations and then executes the default database seeder.'
                }
            }, {
                title: 'Completely rebuild the database', example: {
                    codeExample: {code: `php artisan migrate:fresh --seed`},
                    outputExample: {outputCode: `Dropping all tables ........ DONE\nRunning migrations ......... DONE\nSeeding database ........... DONE`},
                    explanation: 'Important warning: `migrate:fresh` drops all tables in the selected database connection before recreating them. Existing records can be permanently lost. Use this command only with a database you are authorized to reset, such as a development or test database.'
                }
            }
        ]
    }, {
        title: 'Laravel Model Factory Example', definition: 'A Model Factory defines how sample data should be generated.', lists: [
            {
                header: 'Step 1: Create a factory', example: {
                    codeExample: {code: `php artisan make:factory StudentFactory`},
                    outputExample: {outputCode: `Factory [database/factories/StudentFactory.php]\ncreated successfully.`}
                }
            }, {
                header: 'Step 2: Define the factory', example: {
                    codeExample: {description: 'File: `database/factories/StudentFactory.php`', code: `<?php\n
namespace Database\\Factories;\n
use Illuminate\\Database\\Eloquent\\Factories\\Factory;\n
class StudentFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'age' => fake()->numberBetween(18, 25),
        ];
    }
}`, explanations: [
                        '**`Factory`** - Laravel\'s base factory class.',
                        '**`definition()`** - Defines the attributes of generated records.',
                        '**`fake()`** - Generates fake sample data.',
                        '**`name()`** - Generates a random person\'s name.',
                        '**`unique()`** - Ensures generated values are unique within the Faker generator\'s unique set.',
                        '**`safeEmail()`** - Generates a safe example email address.',
                        '**`numberBetween(18, 25)`** - Generates a number between 18 and 25.'
                    ]},
                }
            }, {
                header: 'Step 3: Connect the factory to the model', example: {
                    codeExample: {description: 'File: `app/Models/Student.php`', code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;
use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;

class Student extends Model
{
    use HasFactory;
}`}
                }
            }, {
                header: 'Step 4: Use the factory in a seeder', example: {
                    codeExample: {description: 'File: `database/seeders/StudentSeeder.php`', code: `<?php\n
namespace Database\\Seeders;\n
use Illuminate\\Database\\Seeder;
use App\\Models\\Student;\n
class StudentSeeder extends Seeder
{
    public function run(): void
    {
        Student::factory()
            ->count(5)
            ->create();
    }
}`}
                }
            }, {
                header: 'Step 5: Execute the seeder', example: {
                    codeExample: {code: `php artisan db:seed --class=StudentSeeder`},
                    outputExample: {outputCode: `Illustrative records; Faker generates different values when executed.

| id | name        | email              | age |
| -- | ----------- | ------------------ | --- |
| 1  | Alice Smith | alice\@example.com | 20  |
| 2  | John Brown  | john\@example.com  | 23  |
| 3  | Mary Jones  | mary\@example.com  | 19  |
| 4  | Peter Cruz  | peter\@example.com | 25  |
| 5  | Anna Garcia | anna\@example.com  | 21  |`},
                    explanations: [
                        'The factory defines the structure and sample values.',
                        'The Student model connects to the factory through `HasFactory`.',
                        'The StudentSeeder calls the factory.',
                        '`count(5)` generates five student records.',
                        '`create()` saves the generated records into the students table.'
                    ]
                }
            }
        ]
    }, {
        title: 'Complete Laravel Database Seeding Example', definitions: [
            'This example demonstrates how to create and execute a student seeder using Laravel.',
            '**Scenario:** A student management system needs three initial student records.'
        ], lists: [
            {
                header: 'Step 1: Create the migration', example: {
                    codeExamples: [
                        {code: `php artisan make:migration create_students_table`},
                        {description: 'File: `database/migrations/xxxx_create_students_table.php`', code: `public function up(): void
{
    Schema::create('students', function (Blueprint $table) {
        $table->id();
        $table->string('name');
        $table->string('email')->unique();
        $table->integer('age');
        $table->timestamps();
    });
}`, explanations: [
                            '`Schema::create()` creates the students table.',
                            '`id()` creates the primary key.',
                            '`string()` creates string columns.',
                            '`unique()` prevents duplicate email values.',
                            '`integer()` creates an integer column.',
                            '`timestamps()` creates `created_at` and `updated_at` columns.'
                        ]}
                    ]
                }
            }, {
                header: 'Step 2: Create the model', example: {
                    codeExamples: [
                        {code: `php artisan make:model Student`},
                        {description: 'File: `app/Models/Student.php`', code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;

class Student extends Model
{
    protected $fillable = [
        'name',
        'email',
        'age',
    ];
}`}
                    ],
                }
            }, {
                header: 'Step 3: Create the seeder', example: {
                    codeExamples: [
                        {code: `php artisan make:seeder StudentSeeder`},
                        {description: 'File: `database/seeders/StudentSeeder.php`', code: `<?php

namespace Database\\Seeders;

use Illuminate\\Database\\Seeder;
use App\\Models\\Student;

class StudentSeeder extends Seeder
{
    public function run(): void
    {
        Student::create([
            'name' => 'John',
            'email' => 'john@gmail.com',
            'age' => 20,
        ]);

        Student::create([
            'name' => 'Mary',
            'email' => 'mary@gmail.com',
            'age' => 21,
        ]);

        Student::create([
            'name' => 'Peter',
            'email' => 'peter@gmail.com',
            'age' => 22,
        ]);
    }
}`}
                    ],
                }
            }, {
                header: 'Step 4: Register the seeder', example: {
                    codeExamples: [
                        {description: 'File: `database/seeders/DatabaseSeeder.php`', code: `<?php

namespace Database\\Seeders;

use Illuminate\\Database\\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            StudentSeeder::class,
        ]);
    }
}`}
                    ],
                    explanation: 'The `DatabaseSeeder` class calls the `StudentSeeder` class. This allows Laravel to execute the student seeder whenever the default database seeding command runs.'
                }
            }, {
                header: 'Step 5: Execute the migration', example: {
                    codeExample: {code: `php artisan migrate`},
                    outputExample: {outputCode: `INFO  Running migrations.\n\ncreate_students_table ........ DONE`}
                }
            }, {
                header: 'Step 6: Execute database seeding', example: {
                    codeExample: {code: `php artisan db:seed`},
                    outputExample: {outputCode: `INFO  Seeding database.\n
Database\\Seeders\\DatabaseSeeder ........ DONE
Database\\Seeders\\StudentSeeder ........ DONE`},
                    explanation: ''
                }
            }, {
                header: 'Step 7: Check the database records', example: {
                    outputExample: {outputCode: `| id | name  | email            | age |
| -- | ----- | ---------------- | --- |
| 1  | John  | john\@gmail.com  | 20  |
| 2  | Mary  | mary\@gmail.com  | 21  |
| 3  | Peter | peter\@gmail.com | 22  |`},
                }
            }, {
                header: 'Final explanation', definition: 'The example demonstrates the complete database seeding process:', definitionsOrderly: [
                    'Create a database table using a migration.',
                    'Create an Eloquent model.',
                    'Create a seeder class.',
                    'Define the records to insert.',
                    'Register the seeder in DatabaseSeeder.',
                    'Run the migration.',
                    'Execute the database seeder.',
                    'Verify the inserted records.'
                ]
            }
        ]
    }, {
        title: 'Laravel Database Seeding Quick Reference', table: {
            th: ['Method / Command', 'Syntax', 'Purpose'], td: [
                ['Create seeder', 'make:seeder StudentSeeder', 'Generate seeder'],
                ['Run seeder', 'db:seed', 'Execute default seeder'],
                ['Run specific seeder', 'db:seed --class=StudentSeeder', 'Execute selected seeder'],
                ['Insert record', 'DB::table()->insert()', 'Insert data'],
                ['Create record', 'Student::create()', 'Insert using Eloquent'],
                ['Factory', 'Student::factory()', 'Generate sample data'],
                ['Count', '->count(5)', 'Generate multiple records'],
                ['Save', '->create()', 'Save generated records'],
                ['Call seeder', '$this->call([...])', 'Execute other seeders'],
                ['Find or create', 'firstOrCreate()', 'Find existing or create new'],
                ['Update or insert', 'updateOrInsert()', 'Update existing or insert new'],
                ['Run migrations and seed', 'migrate --seed', 'Migrate then seed'],
                ['Reset and seed', 'migrate:fresh --seed', 'Rebuild and seed database']
            ]
        }
    }, {
        title: 'Difference Between Migration, Seeding, and Factory', definition: 'These three Laravel features work together but have different responsibilities.', table: {
            th: ['Feature', 'Definition', 'Main purpose'], td: [
                ['Migration', 'Defines database structure.', 'Creates or modifies tables and columns.'],
                ['Seeding', 'Inserts predefined data into database tables.', 'Populates the database.'],
                ['Factory', 'Defines how sample model data is generated.', 'Generates realistic sample records.']
            ]
        }, lists: [
            {
                definitions: [
                    <><ul>Simple example:
                        <li>Migration creates the `students` table.</li>
                        <li>Factory generates five sample students.</li>
                        <li>Seeder executes the factory and stores the five records.</li>
                    </ul></>,
                    <><ul>How the features work together
                        <li>**Migration** - Creates database tables.</li>
                        <li>**Factory** - Generates sample records.</li>
                        <li>**Seeder** - Inserts records into the database.</li>
                        <li>**Database** - Contains populated tables and records.</li>
                    </ul></>
                ]
            }
        ]
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'Database Seeding is used to populate database tables with initial or sample data.',
            'A Seeder is a PHP class that contains database insertion instructions.',
            '`make:seeder` creates a new seeder class.',
            '`run()` contains the instructions executed by the seeder.',
            '`DB::table()->insert()` inserts records using the query builder.',
            '`Model::create()` inserts records using Eloquent.',
            '`Model::factory()` generates sample records.',
            '`count()` specifies how many records should be generated.',
            '`call()` executes additional seeder classes.',
            '`db:seed` executes the default DatabaseSeeder.',
            '`firstOrCreate()` finds an existing record or creates one.',
            '`updateOrInsert()` updates an existing record or inserts a new one.'
        ]
    }, {
        title: 'References', references: [
            '[Laravel 13 – Database Seeding](https://laravel.com/php/docs/seeding?utm_source=chatgpt.com) – Creating seeders, inserting records, using factories, and executing seeders.',
            '[Laravel Documentation – Seeding](https://github.com/laravel/docs/blob/13.x/seeding.md?utm_source=chatgpt.com) – Seeder structure and implementation examples.',
            '[Laravel 13 – Eloquent Factories](https://laravel.com/docs/13.x/eloquent-factories?utm_source=chatgpt.com) – Generating sample data using model factories.',
            '[Laravel 13 – Database Migrations](https://laravel.com/docs/13.x/migrations?utm_source=chatgpt.com) – Creating and modifying database tables.'
        ]
    }
]