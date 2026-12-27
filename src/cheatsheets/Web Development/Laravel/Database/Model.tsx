import { type Components } from "../../../../components/Documentation"

export const LaravelModel: Components[] = [
    {
        title: 'What is Laravel Model?', definitions: [
            'A **Model** in Laravel is a PHP class that represents and interacts with a database table.',
            'It allows developers to retrieve, insert, update, delete, and manage database records using PHP instead of writing SQL queries manually.',
            'Laravel uses **Eloquent ORM (Object-Relational Mapper)** to connect models with database tables.',
            'Each Eloquent model typically corresponds to one database table.',
            <ul>A model allows developers to perform database operations without writing SQL queries for every operation. These operations include:
                <li>Retrieving records from a database.</li>
                <li>Inserting new records.</li>
                <li>Updating existing records.</li>
                <li>Deleting records.</li>
                <li>Defining relationships between database tables.</li>
                <li>Managing database attributes.</li>
            </ul>
        ], table: {
            equalWidth: true, th: ['Laravel Model', 'Database Table'], td: [
                ['`User`', '`users`'],
                ['`Student`', '`students`'],
                ['`Product`', '`products`'],
                ['`Post`', '`posts`'],
                ['`Category`', '`categories`'],
            ]
        }, lists: [{
            header: 'Purpose of Laravel Models:', definitions: [
                'Connect PHP application logic to database tables.',
                'Retrieve records from the database.',
                'Insert new records.',
                'Update existing records.',
                'Delete records.',
                'Define relationships between database tables.',
                'Manage data through Eloquent ORM.'
            ],
            example: {
                codeExamples: [
                    {description: 'A `Student` model interacts with the `students` database table. Instead of manually writing', code: `SELECT * FROM students;`},
                    {description: 'You can use', code: `Student::all();`}
                ], explanation: 'Laravel automatically generates and executes the corresponding database query.'
            }
        }]
    }, {
        title: 'Basic Laravel Model Syntax', definition: 'Laravel provides an Artisan command to generate a model.', examples: [{
            syntax: {codeSyntax: `php artisan make:model ModelName`},
            codeExample: {code: `php artisan make:model Student`, explanations: [
                '**`php`** - Executes a PHP command.',
                '**`artisan`** - Laravel\'s command-line interface.',
                '**`make:model`** - Artisan command for creating a model.',
                '**`Student`** - Name of the model being created.'
            ]},
            outputExample: {outputCode: `INFO Model [app/Models/Student.php] created successfully.`},
        }, {
            description: 'The generated model is normally stored in',
            codeExample: {code: `app/Models/Student.php`}
        }, {
            description: 'Basic model structure',
            codeExample: {
                code: `<?php\n\nnamespace App\\Models;\n\nuse Illuminate\\Database\\Eloquent\\Model;\n\nclass Student extends Model\n{\n    //\n}`, 
                explanations: [
                '**`<?php`** - Starts PHP code.',
                '**`namespace App\\Models;`** - Defines the model\'s namespace.',
                '**`use Illuminate\\Database\\Eloquent\\Model;`** - Imports Laravel\'s Eloquent Model class.',
                '**`class Student`** - Declares the Student model.',
                '**`extends Model`** - Inherits Eloquent functionality.',
                '**`{ }`** - Contains the model\'s properties and methods.'
            ]}, explanation: 'The `extends Model` statement is important because it allows the Student class to use Laravel\'s built-in database operations.'
        }]
    }, {
        title: 'Model Creation Commands and Their Components', 
        definition: 'Laravel provides additional Artisan options to generate related files together with a model.',
        table: {
            th: ['Command', 'Purpose'], td: [
                ['php artisan make:model Student', 'Creates a model.'],
                ['php artisan make:model Student -m', 'Creates a model and migration.'],
                ['php artisan make:model Student -f', 'Creates a model and factory.'],
                ['php artisan make:model Student -s', 'Creates a model and seeder.'],
                ['php artisan make:model Student -c', 'Creates a model and controller.'],
                ['php artisan make:model Student -mfsc', 'Creates a model, migration, factory, seeder, and controller.'],
                ['php artisan make:model Student -a', 'Creates a model and associated classes supported by the --all option.']
            ]
        }, lists: [{
            example: {
                codeExample: {code: `php artisan make:model Student -m`},
                outputExample: {outputCode: `INFO Model [app/Models/Student.php] created successfully.
INFO Migration [database/migrations/xxxx_create_students_table.php] created successfully.`},
                explanations: [
                    'The `-m` option automatically generates a migration file alongside the Student model.',
                    'A migration defines the structure of the database table, while the model handles interactions with its records.'
                ]
            }
        }]
    }, {
        title: 'Important Laravel Model Properties', definition: 'Model properties allow developers to customize how a model interacts with its database table.', lists: [
            {
                title: 'A. `$table` – Specify the Database Table', definition: 'Specifies the database table associated with the model.', example: {
                    syntax: {codeSyntax: `protected $table = 'table_name';`},
                    codeExample: {code: `class Student extends Model\n{\n    protected $table = 'school_students';\n}`},
                    explanations: [
                        'By default, Laravel assumes that the `Student` model uses the `students` table.',
                        'However, assigning `$table = \'school_students\'` tells Laravel to use the `school_students` table instead.'
                    ]
                }
            }, {
                title: 'B. `$primaryKey` – Specify the Primary Key', definition: 'Specifies the column used as the primary key of the model\'s database table.', example: {
                    syntax: {codeSyntax: `protected $primaryKey = 'column_name';`},
                    codeExample: {code: `class Student extends Model\n{\n    protected $primaryKey = 'student_id';\n}`},
                    explanations: [
                        'Laravel assumes that the primary key is named `id`.',
                        'If the table uses `student_id` instead, the `$primaryKey` property tells Laravel which column identifies each record.'
                    ]
                }
            }, {
                title: 'C. `$fillable` – Specify Mass Assignable Attributes', definition: 'Specifies which model attributes can be assigned using mass assignment methods such as `create()` and `update()`.', example: {
                    syntax: {codeSyntax: `protected $fillable = [\n    'field1',\n    'field2'\n];`},
                    codeExample: {code: `class Student extends Model
{
    protected $fillable = [
        'name',
        'email',
        'age'
    ];
}`},
                    explanations: [
                        'Only the listed attributes are allowed during mass assignment.',
                        'For example, `name`, `email`, and `age` can be assigned using `Student::create()`.',
                        'This helps protect the application from mass assignment vulnerabilities.',
                        '**Laravel 13 note:** The current documentation also supports the `#[Fillable([...])]` attribute syntax. The `$fillable` property remains a familiar approach in Laravel applications.'
                    ]
                }
            }, {
                title: 'D. `$guarded` – Protect Specific Attributes', definition: 'Specifies which model attributes cannot be mass assigned.', example: {
                    syntax: {codeSyntax: `protected $guarded = [\n    'field_name'\n];`},
                    codeExample: {code: `class Student extends Model\n{\n    protected $guarded = [\n        'student_id'\n    ];\n}`},
                    explanation: 'The `student_id` attribute is excluded from mass assignment, while other attributes are eligible.'
                }
            }, {
                title: 'Difference between `$fillable` and `$guarded`', table: {
                    th: ['$fillable', '$guarded'], td: [
                        ['Specifies allowed attributes.', 'Specifies protected attributes.'],
                        ['Uses an allowlist approach.', 'Uses a blocklist approach.'],
                        ['Useful when only certain fields should be assigned.', 'Useful when only certain fields should be excluded.']
                    ], explanation: 'Do not configure both approaches as competing policies. Choose the approach that clearly defines your model\'s mass-assignment rules.'
                }
            }, {
                title: 'E. `$timestamps` – Enable or Disable Timestamps', definition: 'Controls whether Laravel automatically manages the `created_at` and `updated_at` columns.', example: {
                    syntax: {codeSyntax: `public $timestamps = false;`},
                    codeExample: {code: `class Student extends Model\n{\n    public $timestamps = false;\n}`},
                    explanations: [
                        <><ul>By default, Laravel automatically updates:
                            <li>`created_at` – Records when the database record was created.</li>
                            <li>`updated_at` – Records when the database record was last updated.</li>
                        </ul></>,
                        'Setting `$timestamps` to `false` disables this automatic behavior.'
                    ]
                }
            }, {
                title: 'F. `$casts` – Convert Attribute Data Types', definition: 'Converts database attribute values into specified PHP data types when accessing model attributes.', example: {
                    syntax: {description: 'Syntax (traditional property style)', codeSyntax: `protected $casts = [\n    'field_name' => 'data_type'\n];`},
                    codeExample: {code: `class Student extends Model\n{\n    protected $casts = [\n        'is_active' => 'boolean',\n        'age' => 'integer'\n    ];\n}`},
                    outputExamples: [
                        {description: 'Sample database values', outputCode: `is_active = 1\nage = 20`},
                        {outputCode: `bool(true)\nint(20)`}
                    ],
                    explanations: [
                        '`boolean` converts the value into a Boolean.',
                        '`integer` converts the value into an integer.',
                        'Laravel 13 also supports defining casts through a `casts()` method.'
                    ]
                }
            }, 
        ]
    }, {
        title: 'Laravel Model CRUD Operations', definitions: [
            <><ul>CRUD stands for:
                <li><strong>C</strong> – Create</li>
                <li><strong>R</strong> – Read</li>
                <li><strong>U</strong> – Update</li>
                <li><strong>D</strong> – Delete</li>
            </ul></>,
            'These are the four fundamental operations performed using Laravel Models.'
        ], example: {
            outputExample: {
                description: 'For the following examples, assume that a `students` table contains', 
                outputCode: `| id | name  | email            | age |
| -- | ----- | ---------------- | --- |
| 1  | John  | john\@gmail.com  | 20  |
| 2  | Maria | maria\@gmail.com | 21  |
| 3  | Alex  | alex\@gmail.com  | 19  |`
            }
        }, lists: [
            {
                title: 'A. CREATE – Insert a New Record', 
                definitions: [
                    'Creates and stores a new record in the database using an Eloquent model.',
                    <><ul>There are two common ways to create records:
                        <li>create()</li>
                        <li>save()</li>
                    </ul></>
                ], examples: [
                    {
                        description: 'Method 1: Using `create()`',
                        syntax: {codeSyntax: `ModelName::create([\n    'field1' => 'value1',\n    'field2' => 'value2'\n]);`},
                        codeExample: {code: `Student::create([\n    'name' => 'David',\n    'email' => 'david@gmail.com',\n    'age' => 22\n]);`, explanations: [
                            '`Student` identifies the model.',
                            '`create()` inserts a new record.',
                            'The array contains the values to be inserted.',
                            'Laravel automatically generates the primary key and manages timestamps if enabled.'
                        ]},
                        outputExample: {outputCode: `| id | name  | email            | age |\n| -- | ----- | ---------------- | --- |\n| 4  | David | david\@gmail.com | 22  |`},
                        explanation: '**Important:** The attributes must be configured for mass assignment using `$fillable`, `$guarded`, or the appropriate Laravel model attribute configuration.'
                    }, {
                        description: 'Method 2: Using `save()`',
                        syntax: {codeSyntax: `$model = new ModelName();\n\n$model->field1 = 'value1';\n$model->field2 = 'value2';\n\n$model->save();`},
                        codeExample: {code: `$student = new Student();

$student->name = 'David';
$student->email = 'david@gmail.com';
$student->age = 22;

$student->save();`, explanations: [
                            '`new Student()` creates a new model instance.',
                            '`$student->name` assigns a value to the model.',
                            '`$student->save()` inserts the record into the database.',
                            '`save()` returns `true` when the save operation succeeds.'
                        ]},
                        outputExample: {outputCode: `true`},
                        explanation: 'Unlike `create()`, assigning attributes individually and calling `save()` does not require those attributes to be mass assignable.'
                    }
                ]
            }, {
                title: 'B. READ – Retrieve Records', definitions: [
                    'Retrieves existing records from a database table through an Eloquent model.',
                    'Laravel provides several methods for retrieving records.'
                ], examples: [
                    {
                        description: '`all()` – Retrieve All Records',
                        syntax: {codeSyntax: `ModelName::all();`},
                        codeExample: {code: `$students = Student::all();

foreach ($students as $student) {
    echo $student->name . "<br>";
}`},
                        outputExample: {outputCode: `John\nMaria\nAlex`},
                        explanations: [
                            '`Student::all()` retrieves all student records.',
                            '`foreach` loops through the retrieved collection.',
                            '`$student->name` accesses each student\'s name.'
                        ]
                    }, {
                        description: '`find()` – Retrieve a Record by Primary Key',
                        syntax: {codeSyntax: `ModelName::find($id);`},
                        codeExample: {code: `$student = Student::find(2);\n\necho $student->name;`},
                        outputExample: {outputCode: `Maria`},
                        explanations: [
                            'The `find()` method searches for a record using its primary key. Since the ID is `2`, Laravel retrieves Maria\'s record.',
                            'If no matching record exists, `find()` returns `null`.'
                        ]
                    }, {
                        description: '`first()` – Retrieve the First Matching Record',
                        syntax: {codeSyntax: `ModelName::where('column', 'value')->first();`},
                        codeExample: {code: `$student = Student::where('age', 20)->first();\n\necho $student->name;`},
                        outputExample: {outputCode: `John`},
                        explanations: [
                            '`where()` specifies the search condition.',
                            '`first()` retrieves the first matching record.',
                            'The result is a single model instance or `null`.'
                        ]
                    }, {
                        description: '`get()` – Retrieve Matching Records',
                        syntax: {codeSyntax: `ModelName::where('column', 'value')->get();`},
                        codeExample: {code: `$students = Student::where('age', 20)->get();\n
foreach ($students as $student) {\n    echo $student->name;\n}`},
                        outputExample: {outputCode: `John`},
                        explanation: 'The `get()` method retrieves all records matching the specified condition and returns an Eloquent Collection.'
                    }, {
                        description: '`findOrFail()` – Retrieve a Record or Generate an Error',
                        syntax: {codeSyntax: `ModelName::findOrFail($id);`},
                        codeExample: {code: `$student = Student::findOrFail(10);\n\necho $student->name;`},
                        outputExample: {description: 'Expected result if ID 10 does not exist', outputCode: `404 Not Found`},
                        explanation: 'Unlike `find()`, which returns `null` when a record is missing, `findOrFail()` throws a `ModelNotFoundException`. Laravel normally converts this into a 404 response when appropriate.',
                    }
                ]
            }, {
                title: 'C. UPDATE – Modify an Existing Record', definition: 'Changes the values of an existing database record using an Eloquent model.', examples: [
                    {
                        description: 'Method 1: Using `save()`',
                        syntax: {codeSyntax: `$model = ModelName::find($id);\n\n$model->field = 'new_value';\n\n$model->save();`},
                        codeExample: {code: `$student = Student::find(1);\n\n$student->name = 'Jonathan';\n\n$student->save();`},
                        outputExample: {outputCode: `| id | name     | email           | age |
| -- | -------- | --------------- | --- |
| 1  | Jonathan | john\@gmail.com | 20  |`},
                        explanations: [
                            '`find(1)` retrieves the student with ID 1.',
                            '`$student->name` changes the name.',
                            '`save()` saves the modification to the database.'
                        ]
                    }, {
                        description: 'Method 2: Using `update()`',
                        syntax: {codeSyntax: `ModelName::find($id)->update([\n    'field' => 'new_value'\n]);`},
                        codeExample: {code: `$student = Student::find(2);\n\n$student->update([\n    'name' => 'Mary',\n    'age' => 22\n]);`},
                        outputExample: {outputCode: `| id | name | email            | age |
| -- | ---- | ---------------- | --- |
| 2  | Mary | maria\@gmail.com | 22  |`},
                        explanation: 'The `update()` method changes the specified attributes of the existing record. The attributes must be allowed for mass assignment.'
                    }, 
                ]
            }, {
                title: 'D. DELETE – Remove a Record', definition: 'Deletes an existing database record using an Eloquent model.', examples: [
                    {
                        description: 'ModelName::find($id)->delete();',
                        codeExample: {code: `$student = Student::find(3);\n\n$student->delete();`},
                        outputExamples: [
                            {description: 'Before deletion', outputCode: `| id | name  | email            | age |
| -- | ----- | ---------------- | --- |
| 1  | John  | john\@gmail.com  | 20  |
| 2  | Maria | maria\@gmail.com | 21  |
| 3  | Alex  | alex\@gmail.com  | 19  |`},
                            {description: 'After deletion', outputCode: `| id | name  | email            | age |
| -- | ----- | ---------------- | --- |
| 1  | John  | john\@gmail.com  | 20  |
| 2  | Maria | maria\@gmail.com | 21  |`}
                        ],
                        explanations: [
                            '`find(3)` retrieves Alex\'s record.',
                            '`delete()` removes the record from the database.',
                            'The record is no longer returned by normal Eloquent queries.'
                        ]
                    }, {
                        description: 'Alternative: Delete directly using the primary key', 
                        codeExample: {code: `Student::destroy(3);`},
                        explanation: 'This deletes the record with ID 3 and returns the number of deleted records.'
                    }
                ]
            }
        ]
    }, {
        title: 'Laravel Model Query Methods Cheat Sheet', 
        definition: 'Eloquent provides query methods that make searching and filtering database records easier.',
        example: {description: 'Assume the following model', codeExample: {code: `use App\\Models\\Student;`}},
        table: {
            th: ['Method', 'Syntax', 'Purpose'], td: [
                ['all()', 'Student::all()', 'Retrieve all records.'],
                ['find()', 'Student::find(1)', 'Find by primary key.'],
                ['findOrFail()', 'Student::findOrFail(1)', 'Find or throw an exception.'],
                ['first()', 'Student::first()', 'Retrieve first record.'],
                ['get()', "Student::where('age', 20)->get()", 'Retrieve matching records.'],
                ['where()', "Student::where('age', 20)", 'Specify a condition.'],
                ['orderBy()', "Student::orderBy('name')->get()", 'Sort records.'],
                ['latest()', 'Student::latest()->get()', 'Sort by latest timestamp.'],
                ['oldest()', 'Student::oldest()->get()', 'Sort by earliest timestamp.'],
                ['count()', 'Student::count()', 'Count records.'],
                ['max()', "Student::max('age')", 'Get highest value.'],
                ['min()', "Student::min('age')", 'Get lowest value.'],
                ['sum()', "Student::sum('age')", 'Calculate total.'],
                ['avg()', "Student::avg('age')", 'Calculate average.'],
                ['exists()', "Student::where('age', 20)->exists()", 'Check whether a matching record exists.'],
                ['doesntExist()', "Student::where('age', 30)->doesntExist()", 'Check whether no matching record exists.'],
                ['limit()', 'Student::limit(5)->get()', 'Limit retrieved records.'],
                ['pluck()', "Student::pluck('name')", 'Retrieve values from one column.'],
                ['value()', "Student::where('id', 1)->value('name')", 'Retrieve a single column value.'],
                ['select()', "Student::select('name', 'email')->get()", 'Select specific columns.']
            ]
        }, lists: [{
            example: {
                description: 'Combining Query Methods',
                codeExample: {
                    code: `$students = Student::where('age', '>=', 20)
    ->orderBy('name', 'asc')
    ->limit(5)
    ->get();

foreach ($students as $student) {
    echo $student->name . "<br>";
}`
                }, outputExample: {outputCode: `John\nMaria`},
                explanations: [
                    '`where()` selects students aged 20 or older.',
                    '`orderBy()` sorts their names alphabetically.',
                    '`limit(5)` retrieves a maximum of five records.',
                    '`get()` executes the query and returns the matching collection.'
                ]
            }
        }]
    }, {
        title: 'Laravel Model Relationships', definitions: [
            'Model relationships describe how two or more database tables are connected to each other.',
            'Laravel Eloquent supports several types of relationships.'
        ], lists: [
            {
                title: 'A. One-to-One (**`hasOne`**)', definition: 'Establishes a relationship where one record in a table is associated with one record in another table.', example: {
                    description: 'Example: One user has one profile.', codeExamples: [
                        {description: 'User model', code: `public function profile()\n{\n    return $this->hasOne(Profile::class);\n}`},
                        {description: 'Usage', code: `$user = User::find(1);\n\necho $user->profile->address;`}
                    ],
                    outputExample: {outputCode: `Angeles City`},
                    explanations: [
                        '`hasOne()` defines a one-to-one relationship.',
                        '`Profile::class` identifies the related model.',
                        '`$user->profile` retrieves the associated profile.'
                    ]
                }
            }, {
                title: 'B. One-to-Many (**`hasMany`**)', definition: 'Establishes a relationship where one record in a table can be associated with multiple records in another table.', example: {
                    description: 'Example: One user has many posts.', codeExamples: [
                        {description: 'User model', code: `public function posts()\n{\n    return $this->hasMany(Post::class);\n}`},
                        {description: 'Usage', code: `$user = User::find(1);\n\n$posts = $user->posts;\n\nforeach ($posts as $post) {\n    echo $post->title . "<br>";\n}`}
                    ], outputExample: {outputCode: `My First Post\nLaravel Tutorial\nDatabase Guide`},
                    explanation: 'The `hasMany()` method allows one user to have multiple associated posts.'
                }
            }, {
                title: 'C. Many-to-One (**`belongsTo`**)', definition: 'Establishes a relationship where multiple records belong to one record in another table.', example: {
                    description: 'Example: Many posts belong to one user.', codeExamples: [
                        {description: 'Post model', code: `public function user()\n{\n    return $this->belongsTo(User::class);\n}`},
                        {description: 'Usage', code: `$post = Post::find(1);\n\necho $post->user->name;`}
                    ], outputExample: {outputCode: `John`},
                    explanation: 'The `belongsTo()` method identifies the parent record associated with the current post, usually through a `user_id` foreign key.'
                }
            }, {
                title: 'D. Many-to-Many (**`belongsToMany`**)', definition: 'Establishes a relationship where multiple records in one table can be associated with multiple records in another table.', example: {
                    description: 'Example: Students can enroll in multiple courses, and each course can have multiple students.', codeExamples: [
                        {description: 'Student model', code: `public function courses()\n{\n    return $this->belongsToMany(Course::class);\n}`},
                        {description: 'Usage', code: `$student = Student::find(1);\n\n$courses = $student->courses;\n\nforeach ($courses as $course) {\n    echo $course->course_name . "<br>";\n}`}
                    ], outputExample: {outputCode: `Web Development\nDatabase Management\nProgramming`},
                    explanations: [
                        '`belongsToMany()` defines the many-to-many relationship.',
                        'Laravel uses a pivot table, commonly named `course_student`.',
                        'The pivot table stores the foreign keys connecting students and courses.'
                    ]
                }
            }, {
                title: 'Relationship summary', table: {
                    th: ['Relationship', 'Method', 'Example'], td: [
                        ['One-to-One', 'hasOne()', 'User → Profile'],
                        ['One-to-Many', 'hasMany()', 'User → Posts'],
                        ['Many-to-One', 'belongsTo()', 'Post → User'],
                        ['Many-to-Many', 'belongsToMany()', 'Students ↔ Courses'],
                    ]
                }
            }
        ]
    }, {
        title: 'Laravel Model Accessors and Mutators', definition: 'Accessors and mutators allow developers to modify attribute values when retrieving or assigning data to a model.', lists: [
            {
                title: 'A. Accessor (**`get`**)', definition: 'An accessor transforms an attribute value when it is retrieved from the database.', example: {
                    syntax: {description: 'Syntax (Laravel 13)', codeSyntax: `use Illuminate\\Database\\Eloquent\\Casts\\Attribute;\n
protected function attributeName(): Attribute
{
    return Attribute::make(
        get: fn ($value) => /* transformation /
    );
}`},
                    codeExamples: [
                        {code: `use Illuminate\\Database\\Eloquent\\Casts\\Attribute;\n
class Student extends Model
{
    protected function name(): Attribute\n    {\n        return Attribute::make(\n            get: fn ($value) => strtoupper($value)\n        );\n    }
}`}, 
                        {description: 'Suppose the database contains', code: `name = john`},
                        {description: 'Usage', code: `$student = Student::find(1);\n\necho $student->name;`}
                    ],
                    outputExample: {outputCode: `JOHN`},
                    explanations: [
                        '`name()` defines the accessor for the `name` attribute.',
                        '`get` defines the transformation performed when retrieving the value.',
                        '`strtoupper()` converts the text into uppercase.',
                        'The original database value remains unchanged.'
                    ]
                }
            }, {
                title: 'B. Mutator (**`set`**)', definition: 'A mutator transforms an attribute value before it is stored in the database.', example: {
                    syntax: {description: 'Syntax (Laravel 13)', codeSyntax: `protected function attributeName(): Attribute
{\n    return Attribute::make(\n        set: fn ($value) => /* transformation /\n    );\n}`},
                    codeExamples: [
                        {code: `use Illuminate\\Database\\Eloquent\\Casts\\Attribute;\n
class Student extends Model
{
    protected function name(): Attribute
    {
        return Attribute::make(
            set: fn ($value) => strtolower($value)
        );
    }
}`},
                        {description: 'Usage', code: `$student = new Student();\n\n$student->name = 'JOHN';\n\n$student->save();`},
                    ], outputExample: {outputCode: `john`},
                    explanations: [
                        '`set` defines the transformation performed when assigning a value.',
                        '`strtolower()` converts the assigned text into lowercase.',
                        'The transformed value is stored in the database.'
                    ]
                }
            }, {
                title: 'Difference between Accessor and Mutator', table: {
                    th: ['Accessor', 'Mutator'], td: [
                        ['Uses get.', 'Uses set.'],
                        ['Transforms retrieved values.', 'Transforms assigned values.'],
                        ['Changes how data is presented.', 'Changes how data is stored.'],
                    ]
                }
            }
        ]
    }, {
        title: 'Laravel Model Soft Deletes', definitions: [
            'Soft deletion allows Laravel to mark a record as deleted without permanently removing it from the database.',
            'Instead of deleting the record, Laravel sets its `deleted_at` column to the current date and time.'
        ], examples: [
            {
                syntaxes: [
                    {codeSyntax: `use Illuminate\\Database\\Eloquent\\SoftDeletes;\n\nclass Student extends Model\n{\n    use SoftDeletes;\n}`},
                    {description: 'The database table must also have a `deleted_at` column, usually added through a migration', codeSyntax: `$table->softDeletes();`}
                ],
                codeExample: {code: `$student = Student::find(1);\n\n$student->delete();`},
                outputExample: {outputCode: `| id | name | deleted_at          |\n| -- | ---- | ------------------- |\n| 1  | John | 2026-12-13 21:00:00 |\n\n*Illustrative timestamp.*`},
                explanations: [
                    '`SoftDeletes` enables soft deletion.',
                    '`delete()` marks the record as deleted.',
                    'The record remains in the database.',
                    'Normal Eloquent queries automatically exclude soft-deleted records.'
                ]
            }, 
            {description: 'Retrieve Soft-Deleted Records', codeExample: {code: `Student::withTrashed()->get();`, explanation: `Retrieves both active and soft-deleted records.`}},
            {description: 'Retrieve Only Soft-Deleted Records', codeExample: {code: `Student::onlyTrashed()->get();`, explanation: `Retrieves only soft-deleted records.`}},
            {description: 'Restore a Soft-Deleted Record', codeExample: {code: `$student = Student::withTrashed()->find(1);\n\n$student->restore();`, explanation: `The \`deleted_at\` column becomes \`NULL\`, making the record available to normal queries again.`}},
            {description: 'Permanently Delete a Record', codeExample: {code: `$student->forceDelete();`, explanation: `This permanently removes the record from the database.`}}
        ]
    }, {
        title: 'Complete Laravel Model Example', definitions: [
            'The following example combines model creation, database migration, mass assignment, retrieving records, inserting records, and updating records.',
            '**Scenario:** Create a Student Management System that stores student information.'
        ], lists: [
            {
                header: 'Step 1: Generate the Model and Migration', example: {
                    codeExample: {description: 'Run', code: `php artisan make:model Student -m`},
                    outputExample: {outputCode: `Model [app/Models/Student.php] created successfully.\n\nMigration [database/migrations/xxxx_create_students_table.php] created successfully.`}
                }
            }, {
                header: 'Step 2: Configure the Migration', example: {
                    codeExamples: [{
                        description: 'File: `database/migrations/xxxx_create_students_table.php`',
                        code: `public function up(): void
{
    Schema::create('students', function (Blueprint $table) {
        $table->id();
        $table->string('name');
        $table->string('email')->unique();
        $table->integer('age');
        $table->timestamps();
    });
}`,
                        explanations: [
                            '**`Schema::create()`** - Creates the database table.',
                            '**`\'students\'`** - Name of the database table.',
                            '**`$table->id()`** - Creates an auto-incrementing primary key.',
                            '**`$table->string(\'name\')`** - Creates a string column.',
                            '**`$table->string(\'email\')->unique()`** - Creates a unique email column.',
                            '**`$table->integer(\'age\')`** - Creates an integer column.',
                            '**`$table->timestamps()`** - Creates `created_at` and `updated_at` columns.'
                        ]
                    }, {
                        description: 'Run the migration', code: `php artisan migrate`
                    }]
                }
            }, {
                header: 'Step 3: Configure the Student Model', example: {
                    codeExample: {
                        description: 'File: `app/Models/Student.php`',
                        code: `<?php\n\nnamespace App\\Models;\n\nuse Illuminate\\Database\\Eloquent\\Model;\n
class Student extends Model
{
    protected $fillable = [\n        'name',\n        'email',\n        'age'\n    ];\n
    protected function casts(): array\n    {\n        return [\n            'age' => 'integer'\n        ];\n    }
}`,
                        explanations: [
                            '`Student` represents the `students` table.',
                            '`$fillable` specifies the attributes permitted for mass assignment.',
                            '`casts()` converts the age attribute into an integer.'
                        ]
                    }
                }
            }, {
                header: 'Step 4: Insert Student Records', example: {
                    codeExample: {code: `Student::create([
    'name' => 'John',
    'email' => 'john@gmail.com',
    'age' => 20
]);

Student::create([
    'name' => 'Maria',
    'email' => 'maria@gmail.com',
    'age' => 21
]);

Student::create([
    'name' => 'Alex',
    'email' => 'alex@gmail.com',
    'age' => 19
]);`}, 
                    outputExample: {outputCode: `| id | name  | email            | age |
| -- | ----- | ---------------- | --- |
| 1  | John  | john\@gmail.com  | 20  |
| 2  | Maria | maria\@gmail.com | 21  |
| 3  | Alex  | alex\@gmail.com  | 19  |`}
                }
            }, {
                header: 'Step 5: Retrieve All Students', example: {
                    codeExample: {code: `$students = Student::all();\n\nforeach ($students as $student) {\n    echo $student->name . "<br>";\n}`},
                    outputExample: {outputCode: `John\nMaria\nAlex`}
                }
            }, {
                header: 'Step 6: Search for a Specific Student', example: {
                    codeExample: {code: `$student = Student::find(2);\n\necho $student->name;`},
                    outputExample: {outputCode: `Maria`}
                }
            }, {
                header: 'Step 7: Update Student Information', example: {
                    codeExample: {code: `$student = Student::find(2);\n
$student->update([\n    'name' => 'Mary',\n    'age' => 22\n]);`},
                    outputExample: {outputCode: `| id | name | email            | age |
| -- | ---- | ---------------- | --- |
| 2  | Mary | maria\@gmail.com | 22  |`}
                }
            }, {
                header: 'Step 8: Delete a Student', example: {
                    codeExample: {code: `$student = Student::find(3);$student->delete();`},
                    outputExample: {outputCode: `| id | name | email            | age |
| -- | ---- | ---------------- | --- |
| 1  | John | john\@gmail.com  | 20  |
| 2  | Mary | maria\@gmail.com | 22  |`}
                }
            }, {
                header: 'Overall explanation', definitions: [
                    'This example demonstrates how the Student model communicates with the database through Eloquent ORM. ',
                    'It performs the four CRUD operations without requiring manually written SQL statements.'
                ]
            }
        ]
    }, {
        title: 'Laravel Model Quick Reference Cheat Sheet', definition: 'Use this section as a quick reviewer when writing Laravel applications.', lists: [
            {
                title: 'Model Creation', table: {
                    th: ['Syntax', 'Purpose'], td: [
                        ['php artisan make:model Student', 'Create a model.'],
                        ['php artisan make:model Student -m', 'Create model and migration.'],
                        ['php artisan make:model Student -a', 'Generate model and associated classes.'],
                    ]
                }
            }, {
                title: 'Model Properties', table: {
                    th: ['Property', 'Purpose'], td: [
                        ['$table', 'Specify database table.'],
                        ['$primaryKey', 'Specify primary key.'],
                        ['$fillable', 'Specify mass assignable fields.'],
                        ['$guarded', 'Specify protected fields.'],
                        ['$timestamps', 'Enable or disable timestamps.'],
                        ['$casts', 'Cast attribute data types (traditional syntax).'],
                    ]
                }
            }, {
                title: 'CRUD Methods', table: {
                    th: ['Syntax', 'Purpose'], td: [
                        ['Student::create([...])', 'Insert a record.'],
                        ['$student->save()', 'Save a model instance.'],
                        ['Student::all()', 'Retrieve all records.'],
                        ['Student::find(1)', 'Retrieve by primary key.'],
                        ['Student::where(...)->get()', 'Retrieve matching records.'],
                        ['$student->update([...])', 'Update a record.'],
                        ['$student->delete()', 'Delete a record.'],
                        ['Student::destroy(1)', 'Delete by primary key.'],
                    ]
                }
            }, {
                title: 'Relationships', table: {
                    th: ['Syntax', 'Purpose'], td: [
                        ['$this->hasOne(Profile::class)', 'One-to-one.'],
                        ['$this->hasMany(Post::class)', 'One-to-many.'],
                        ['$this->belongsTo(User::class)', 'Many-to-one.'],
                        ['$this->belongsToMany(Course::class)', 'Many-to-many.'],
                    ]
                }
            }, {
                title: 'Other Model Features', table: {
                    th: ['Syntax', 'Purpose'], td: [
                        ['Attribute::make(get: ...)', 'Accessor.'],
                        ['Attribute::make(set: ...)', 'Mutator.'],
                        ['use SoftDeletes;', 'Enable soft deletes.'],
                        ['withTrashed()', 'Retrieve active and deleted records.'],
                        ['onlyTrashed()', 'Retrieve deleted records only.'],
                        ['restore()', 'Restore a soft-deleted record.'],
                        ['forceDelete()', 'Permanently delete a record.'],
                    ]
                }
            }
        ]
    }, {
        title: 'Important Differences: Laravel Request vs. Laravel Model', definition: 'Since Request and Model are both important Laravel concepts, it is useful to understand their differences.', table: {
            th: ['Laravel Request', 'Laravel Model'], td: [
                ['Handles incoming HTTP request information.', 'Handles database records.'],
                ['Uses Illuminate\\Http\\Request.', 'Uses Illuminate\\Database\\Eloquent\\Model.'],
                ['Retrieves user-submitted data.', 'Retrieves database data.'],
                ['Processes form inputs.', 'Performs database operations.'],
                ['Uses $request->input().', 'Uses Student::all().'],
                ['Used primarily in controllers.', 'Used primarily in app/Models.'],
                ['Works with HTTP requests.', 'Works with Eloquent ORM.'],
            ]
        }, lists: [
            {
                examples: [
                    {
                        description: 'How they work together',
                        codeExample: {code: `public function store(Request $request)
{
    $validated = $request->validate([\n        'name' => 'required|string',\n        'email' => 'required|email',\n        'age' => 'required|integer'\n    ]);\n
    $student = Student::create($validated);\n
    return response()->json($student);
}`},
                        outputExample: {outputCode: `{\n    "id": 1,\n    "name": "John",\n    "email": "john@gmail.com",\n    "age": 20\n}`, explanations: [
                            '`Request` receives the information submitted by the user.',
                            '`validate()` checks whether the submitted information is valid.',
                            '`Student::create()` inserts the validated information into the database.',
                            '`response()->json()` returns the created student record.'
                        ]}, explanation: 'This demonstrates the relationship between Laravel Request and Laravel Model.'
                    }
                ]
            }
        ]
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'A Laravel Model represents a database table.',
            'Eloquent ORM allows developers to interact with databases using PHP.',
            'Models are generally stored in the `app/Models` directory.',
            '`make:model` creates a new model.',
            '`$fillable` controls which attributes can be mass assigned.',
            'CRUD operations allow developers to create, read, update, and delete records.',
            'Eloquent query methods retrieve and filter database information.',
            'Relationships connect multiple database tables.',
            'Accessors and mutators transform model attribute values.',
            'Soft deletes allow records to be marked as deleted without immediately removing them permanently.'
        ]
    }, {
        title: 'References and Further Reading', references: [
            '[Laravel 13 – Eloquent: Getting Started](https://laravel.com/php/docs/13.x/eloquent?utm_source=chatgpt.com) — Model creation, database conventions, retrieving, inserting, updating, and deleting records.',
            '[Laravel 13 – Eloquent Relationships](https://laravel.com/php/docs/13.x/eloquent-relationships.?utm_source=chatgpt.com) — One-to-one, one-to-many, many-to-many, and other relationships.',
            '[Laravel 13 – Eloquent Mutators and Casting](https://laravel.com/php/docs/13.x/eloquent-mutators?utm_source=chatgpt.com) — Accessors, mutators, and attribute transformations.',
            '[Laravel 13 – Eloquent Factories](https://laravel.com/php/docs/eloquent-factories?utm_source=chatgpt.com) — Generating sample database records for testing.'
        ]
    }
]
