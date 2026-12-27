import type { Components } from "../../../../components/Documentation";

export const LaravelModelConventions: Components[] = [
    {
        title: 'What is Laravel Model Convention?', definitions: [
            '**Laravel Model Convention** refers to the predefined naming rules and default configurations that Laravel\'s Eloquent ORM follows when connecting models to database tables.',
            'These conventions allow Laravel to automatically determine certain database details without requiring developers to configure everything manually.',
            <ul>For example:
                <li>A model named `Student` automatically uses the `students` table.</li>
                <li>A model named `Category` automatically uses the `categories` table.</li>
                <li>A model named `UserProfile` automatically uses the `user_profiles` table.</li>
            </ul>,
            'Laravel follows these conventions to make database development more consistent and efficient.'
        ]
    }, {
        title: 'Basic Laravel Model Syntax', example: {
            syntax: {codeSyntax: `<?php\n\nnamespace App\\Models;\n\nuse Illuminate\\Database\\Eloquent\\Model;\n
class ModelName extends Model\n{\n    // Model properties and methods\n}`, explanations: [
                '**`<?php`** - Indicates that the file contains PHP code.',
                '**`namespace App\\Models;`** - Defines the namespace where the model belongs.',
                '**`use Illuminate\\Database\\Eloquent\\Model;`** - Imports Laravel\'s Eloquent Model class.',
                '**`class ModelName`** - Declares the model class.',
                '**`extends Model`** - Inherits Eloquent\'s database functionality.',
                '**`{ }`** - Contains the model\'s properties and methods.  '
            ]}, explanation: 'The `extends Model` statement is important because it allows the model to use Eloquent methods such as `all()`, `find()`, `create()`, `update()`, and `delete()`.'
        }
    }, {
        title: 'Creating a Laravel Model', definition: 'Laravel provides an Artisan command to generate a model.', examples: [{
            syntax: {codeSyntax: `php artisan make:model ModelName`},
            codeExample: {code: `php artisan make:model Student`},
            outputExample: {outputCode: `INFO Model [app/Models/Student.php] created successfully.`},
            explanations: [
                '`php artisan` executes a Laravel command.',
                '`make:model` instructs Laravel to generate a model.',
                '`Student` specifies the model name.',
                'Laravel creates the `Student.php` file inside `app/Models`.'
            ]
        }, {
            codeExample: {
                description: 'Generated file (`app/Models/Student.php`)',
                code: `<?php\n\nnamespace App\\Models;\n\nuse Illuminate\\Database\\Eloquent\\Model;\n\nclass Student extends Model\n{\n    //\n}`,
                explanation: 'This is the basic structure of a Laravel model. Laravel automatically applies its default model conventions.'
            }
        }]
    }, {
        title: 'Types of Laravel Model Conventions', definition: 'The following are the major conventions used by Laravel Eloquent.',
        lists: [
            {
                title: 'A. Model Naming Convention', definitions: [
                    'Laravel generally uses singular, StudlyCase names when naming model classes.',
                    'StudlyCase means that each word starts with a capital letter without spaces or underscores.'
                ], example: {
                    syntax: {codeSyntax: `class SingularModelName extends Model\n{\n    //\n}`},
                    outputExample: {
                        outputCode: `| Model name    | Convention           |\n| ------------- | -------------------- |
| \`Student\`     | Singular             |\n| \`Teacher\`     | Singular             |\n| \`Product\`     | Singular             |
| \`Category\`    | Singular             |\n| \`UserProfile\` | Singular, StudlyCase |\n| \`OrderDetail\` | Singular, StudlyCase |`,
                        explanations: [
                            'Laravel model names should generally be singular because each model represents one type of database entity.',
                            'For example, `Student` represents one student record, while the associated database table contains multiple student records.'
                        ]
                    }
                }
            }, {
                title: 'Table Naming Convention (Important convention)', 
                definition: 'Laravel automatically determines the database table name by converting the model name into snake_case and making it plural.', example: {
                    syntax: {
                        codeSyntax: `ModelName → snake_case → plural table name`,
                        explanations: [
                            '`Student` -> `students`',
                            '`Teacher` -> `teachers`',
                            '`Product` -> `products`',
                            '`Category` -> `categories`',
                            '`UserProfile` -> `user_profiles`',
                            '`OrderDetail` -> `order_details`',
                            '`AirTrafficController` -> `air_traffic_controllers`'
                        ]
                    }, codeExample: {code: `class Student extends Model\n{\n    //\n}`},
                    outputExample: {description: 'Automatically assumed database table', outputCode: `students`},
                    explanations: [
                        'You do not need to specify the table name if it follows Laravel\'s naming convention.',
                        'Laravel automatically recognizes that the `Student` model corresponds to the `students` table.'
                    ]
                }
            }, {
                title: 'C. Primary Key Convention', definitions: [
                    'Laravel automatically assumes that the primary key column of a model\'s database table is named `id`.',
                    'A primary key is a column that uniquely identifies each record in a database table.'
                ], example: {
                    syntax: {codeSyntax: `class ModelName extends Model\n{\n    protected $primaryKey = 'id';\n}`},
                    codeExamples: [
                        {description: 'Suppose the `students` table contains', code: `| id | name  | course |\n| -- | ----- | ------ |\n| 1  | John  | BSIT   |\n| 2  | Maria | BSCS   |\n| 3  | James | BSIT   |`},
                        {description: 'Model', code: `class Student extends Model\n{\n    //\n}`},
                        {description: 'Example operation', code: `$student = Student::find(1);\n\necho $student->name;`},
                    ],
                    outputExample: {outputCode: `John`},
                    explanations: [
                        '`Student::find(1)` searches for the record with primary key `1`.',
                        'Laravel automatically uses the `id` column.',
                        '`$student->name` retrieves the student\'s name.',
                        'The output is `John`.'
                    ]
                }
            }, {
                title: 'D. Foreign Key Naming Convention', definitions: [
                    'Laravel automatically determines the default foreign key name for Eloquent relationships based on the related model\'s name.',
                    'For example, a `Student` model\'s default foreign key in a related table would be `student_id`.'
                ], example: {
                    syntax: {
                        codeSyntax: `singular_model_name + _id`,
                        explanations: [
                            '`Student` -> `student_id`',
                            '`Teacher` -> `teacher_id`',
                            '`Product` -> `product_id`',
                            '`Category` -> `category_id`',
                            '`UserProfile` -> `user_profile_id`',
                            '`OrderDetail` -> `order_detail_id`',
                        ]
                    }, description: 'Suppose to have two tables', codeExamples: [
                        {description: '`students` table', code: `| id | name  |\n| -- | ----- |\n| 1  | John  |\n| 2  | Maria |`},
                        {description: '`grades` table', code: `| id | student_id | subject     | grade |\n| -- | ---------- | ----------- | ----- |
| 1  | 1          | Mathematics | 95    |\n| 2  | 1          | Science     | 92    |\n| 3  | 2          | Mathematics | 90    |`},
                        {description: 'Student model', code: `public function grades()\n{\n    return $this->hasMany(Grade::class);\n}`},
                        {description: 'Grade model', code: `public function student()\n{\n    return $this->belongsTo(Student::class);\n}`},
                        {description: 'Example operation', code: `$student = Student::find(1);\n
foreach ($student->grades as $grade) {
    echo $grade->subject . " - " . $grade->grade . "\\n";
}`},
                    ],
                    outputExample: {outputCode: `Mathematics - 95\nScience - 92`},
                    explanations: [
                        '`hasMany()` defines a one-to-many relationship.',
                        '`belongsTo()` defines the inverse relationship.',
                        'Laravel assumes that `grades.student_id` references `students.id`.',
                        'The student with ID `1` has two associated grade records.',
                        'This convention helps Laravel connect related database tables automatically.'
                    ]
                }
            }, {
                title: 'E. Timestamp Convention', definition: <><ul>Laravel automatically expects two timestamp columns in a model's database table:
                    <li>`created_at` – Stores the date and time when a record was created.</li>
                    <li>`updated_at` – Stores the date and time when a record was last updated.</li>
                </ul></>, example: {
                    syntaxes: [
                        {description: 'Default database structure', codeSyntax: `| id | name  | created_at          | updated_at          |
| -- | ----- | ------------------- | ------------------- |
| 1  | John  | 2026-12-14 10:00:00 | 2026-12-14 10:00:00 |
| 2  | Maria | 2026-12-14 10:05:00 | 2026-12-14 10:05:00 |`},
                        {description: 'Laravel manages timestamps automatically when using Eloquent', codeSyntax: `class Student extends Model\n{\n    //\n}`},
                    ],
                    codeExample: {code: `$student = new Student();\n$student->name = 'John';\n$student->save();\n\necho $student->created_at;`},
                    outputExample: {outputCode: `2026-12-14 10:00:00`, explanation: 'Note: The timestamp shown is illustrative; the actual output depends on the date, time, and database configuration.'},
                    explanations: [
                        '`new Student()` creates a new model instance.',
                        '`$student->name` assigns a value to the name attribute.',
                        '`save()` inserts the record into the database.',
                        'Laravel automatically populates `created_at` and `updated_at`.'
                    ]
                }
            }, {
                title: 'F. Custom Table Name Convention', definitions: [
                    'Laravel allows developers to specify a custom database table name when the table does not follow the default naming convention.',
                    'For example, if your model is named `Student` but your database table is named `school_students`, you can explicitly configure the table name.'
                ], example: {
                    syntax: {description: 'Laravel 13 syntax', codeSyntax: `use Illuminate\\Database\\Eloquent\\Attributes\\Table;\nuse Illuminate\\Database\\Eloquent\\Model;\n
#[Table('school_students')]\nclass Student extends Model\n{\n    //\n}`, explanations: [
                        '**`use Table`** - Imports the Table attribute.',
                        '**`#[Table(...)]`** - Configures the model\'s table.',
                        '**`\'school_students\'`** - Specifies the actual database table name.',
                        '**`class Student`** - Declares the model.',
                        '**`extends Model`** - Inherits Eloquent functionality.'
                    ]},
                    codeExamples: [
                        {code: `$students = Student::all();

foreach ($students as $student) {
    echo $student->name . "\n";
}`},
                        {description: 'Sample database table: `school_students`', code: `| id | name  |\n| -- | ----- |\n| 1  | John  |\n| 2  | Maria |`}
                    ],
                    outputExample: {outputCode: `John\nMaria`},
                    explanation: 'Instead of searching for the default `students` table, Laravel uses the explicitly specified `school_students` table.'
                }
            }, {
                title: 'Custom Primary Key Convention', definition: 'Laravel allows developers to specify a different primary key column when the database table does not use the default `id` column.', example: {
                    syntax: {description: 'Laravel 13 syntax', codeSyntax: `use Illuminate\\Database\\Eloquent\\Attributes\\Table;
use Illuminate\\Database\\Eloquent\\Model;

#[Table(key: 'student_id')]
class Student extends Model
{
    //
}`},
                    codeExamples: [
                        {description: 'Example database table: `students`', code: `| student_id | name  |\n| ---------- | ----- |\n| 101        | John  |\n| 102        | Maria |\n| 103        | James |`},
                        {description: 'Example operation', code: `$student = Student::find(101);\n\necho $student->name;`}
                    ],
                    outputExample: {outputCode: `John`},
                    explanations: [
                        '`key: \'student_id\'` tells Laravel which column serves as the primary key.',
                        '`find(101)` searches for the record with `student_id = 101`.',
                        'The result is John.'
                    ]
                }
            }, {
                title: 'H. Auto-Incrementing Primary Key Convention', definitions: [
                    'By default, Laravel assumes that the primary key is an auto-incrementing integer.',
                    'This means the database automatically generates a new numeric ID when a record is inserted.'
                ], examples: [{
                    codeExamples: [
                        {description: 'Suppose the `students` table currently contains', code: `| id | name  |\n| -- | ----- |\n| 1  | John  |\n| 2  | Maria |`},
                        {description: 'Example operation', code: `$student = new Student();\n$student->name = 'James';\n$student->save();\n\necho $student->id;`}
                    ],
                    outputExample: {outputCode: `3`},
                    explanation: 'The database automatically assigns the next available auto-incrementing ID to James.'
                }, {
                    description: 'For non-incrementing or string primary keys**, Laravel 13 supports the following configuration',
                    codeExample: {code: `#[Table(\n    key: 'uuid',\n    keyType: 'string',\n    incrementing: false\n)]\nclass Student extends Model\n{\n    //\n}`},
                    explanation: <><ul>This tells Laravel that:
                        <li>`uuid` is the primary key.</li>
                        <li>`string` is its data type.</li>
                        <li>`incrementing: false` means the key is not automatically incremented as an integer.</li>
                    </ul></>
                }]
            }, {
                title: 'I. Disabling Timestamp Convention', definition: 'Laravel allows developers to disable automatic timestamp management if the database table does not contain `created_at` and `updated_at` columns.', example: {
                    syntax: {description: 'Laravel 13 syntax', codeSyntax: `use Illuminate\\Database\\Eloquent\\Attributes\\WithoutTimestamps;
use Illuminate\\Database\\Eloquent\\Model;

#[WithoutTimestamps]
class Student extends Model
{
    //
}`},
                    codeExample: {code: `$student = new Student();\n$student->name = 'John';\n$student->save();\n\necho $student->name;`},
                    outputExample: {outputCode: `John`},
                    explanations: [
                        'The model saves the student without automatically managing the `created_at` and `updated_at` columns.',
                        'This is useful when working with database tables that do not contain timestamp fields.'
                    ]
                }
            }, 
        ]
    }, {
        title: 'Laravel Model Convention Summary Table', definition: 'This is the quick-reference cheat sheet for the major conventions.', table: {
            th: ['Convention', 'Default rule', 'Example'],
            td: [
                ['Model name', 'Singular StudlyCase', 'Student'],
                ['Table name', 'Plural snake_case', 'students'],
                ['Primary key', 'id', 'id'],
                ['Foreign key', 'Singular model name + _id', 'student_id'],
                ['Created timestamp', 'created_at', 'created_at'],
                ['Updated timestamp', 'updated_at', 'updated_at'],
                ['Primary key type', 'Incrementing integer', '1, 2, 3'],
                ['Model directory', 'app/Models', 'Student.php'],
            ],
        },
    }, {
        title: 'Complete Laravel Model Convention Example', definitions: [
            '**Scenario:** Creating a student management system using Laravel.',
            'The system contains a `Student` model that interacts with a `students` database table.'
        ], lists: [
            {
                header: 'Step 1. Create the model', example: {
                    codeExample: {isDark: true, description: 'Run', code: `php artisan make:model Student`},
                    outputExample: {outputCode: `INFO Model [app/Models/Student.php] created successfully.`}
                }
            }, {
                header: 'Step 2. Create a migration', example: {
                    codeExamples: [
                        {isDark: true, description: 'Run', code: `php artisan make:migration create_students_table`},
                        {description: 'Migration Example', code: `use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('students', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('course');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('students');
    }
};`}
                    ],
                    explanations: [
                        '**`Schema::create()`** -Creates a database table.',
                        '**`\'students\'`** -Specifies the table name.',
                        '**`$table->id()`** -Creates an auto-incrementing primary key.',
                        '**`$table->string(\'name\')`** -Creates a string column named `name`.',
                        '**`$table->string(\'course\')`** -Creates a string column named `course`.',
                        '**`$table->timestamps()`** -Creates `created_at` and `updated_at`.',
                        '**`down()`** -Defines how to reverse the migration.'
                    ]
                }
            }, {
                header: 'Step 3. Run the migration', example: {
                    codeExample: {code: `php artisan migrate`},
                    outputExample: {outputCode: `Migrating: create_students_table\n\nMigrated: create_students_table`},
                    explanation: 'The migration creates the `students` table in the configured database.'
                }
            }, {
                header: 'Step 4. Configure the Student model', example: {
                    codeExample: {description: 'File: `app/Models/Student.php`', code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;

class Student extends Model
{
    //
}`},
                    explanation: 'No additional configuration is required because the model follows Laravel\'s default conventions.'
                }
            }, {
                header: 'Step 5. Insert student records', examples: [{
                    codeExample: {code: `use App\\Models\\Student;\n\n$student = new Student();\n\n$student->name = 'John';\n$student->course = 'BSIT';\n
$student->save();\n\necho $student->id;`},
                    outputExample: {outputCode: `1`},
                    explanation: 'Assuming this is the first inserted record, the database assigns ID `1`.'
                }, {
                    description: 'Database result', codeExample: {code: `| id | name | course |\n| -- | ---- | ------ |\n| 1  | John | BSIT   |`}
                }]
            }, {
                header: 'Step 6. Retrieve student records', example: {
                    codeExample: {code: `$students = Student::all();\n
foreach ($students as $student) {
    echo $student->name . " - " . $student->course . "\n";
}`},
                    outputExample: {outputCode: `John - BSIT`},
                    explanations: [
                        '`Student::all()` retrieves all student records.',
                        '`foreach` loops through the retrieved records.',
                        '`$student->name` accesses the student\'s name.',
                        '`$student->course` accesses the student\'s course.',
                        'This demonstrates how Laravel\'s Model Convention connects a PHP model class to a database table automatically.'
                    ]
                }
            }
        ]
    }, {
        title: 'Important Differences Between Laravel Model and Model Convention', table: {
            th: ['Laravel Model', 'Laravel Model Convention'], td: [
                ['A PHP class that represents a database entity.', 'A set of default naming and configuration rules.'],
                ['Used to interact with database records.', 'Used to determine database table and key names automatically.'],
                ['Example: Student class.', 'Example: Student automatically maps to students.'],
                ['Provides database operations.', 'Reduces the need for manual database configuration.'],
            ]
        }
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'A Laravel Model represents and interacts with a database table.',
            'Models are generally stored in the `app/Models` directory.',
            'Models extend Laravel\'s Eloquent `Model` class.',
            'Model names generally use singular StudlyCase.',
            'Table names automatically use plural snake_case.',
            'The default primary key is `id`.',
            'Foreign keys generally use the singular related model name followed by `_id`.',
            'Laravel automatically manages `created_at` and `updated_at`.',
            'Primary keys are assumed to be auto-incrementing integers by default.',
            'Custom table names and primary keys can be configured when necessary.'
        ]
    }, {
        title: 'References', references: [
            '[Laravel 13 – Eloquent: Getting Started](https://laravel.com/php/docs/13.x/eloquent?utm_source=chatgpt.com) — Model creation, table naming, primary keys, timestamps, and model conventions.',
            '[Laravel 13 – Eloquent Relationships](https://laravel.com/php/docs/13.x/eloquent-relationships.?utm_source=chatgpt.com) — One-to-one, one-to-many, and other database relationships.',
            '[Laravel 12 – Eloquent Documentation](https://laravel.com/php/docs/12.x/eloquent?utm_source=chatgpt.com) — Earlier model configuration syntax and conventions.'
        ]
    }
]