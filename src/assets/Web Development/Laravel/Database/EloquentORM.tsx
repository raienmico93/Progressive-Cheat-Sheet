import { type Components } from "../../../../components/Documentation"

export const LaravelEloquentORM: Components[] = [
    {
        title: 'What is Laravel Eloquent ORM?', definitions: [
            '**Eloquent ORM (Object-Relational Mapper)** is Laravel\'s built-in database interaction system that allows developers to interact with relational databases using PHP classes and objects instead of writing SQL queries manually.',
            'Eloquent uses **Models** to represent database tables. Each model provides methods for retrieving, inserting, updating, deleting, and managing database records.',
            <><ul>For example:
                <li>A `User` model represents the `users` table.</li>
                <li>A `Product` model represents the `products` table.</li>
                <li>An `Order` model represents the `orders` table.</li>
            </ul></>,
            '**Main purpose:** Eloquent simplifies database operations, improves code readability, and provides an object-oriented way to manage database records.'
        ], example: {
            codeExamples: [
                {description: 'Instead of writing SQL such as', code: `SELECT * FROM users WHERE id = 1;`},
                {description: 'You can use Eloquent', code: `$user = User::find(1);`}
            ], explanation: 'Both retrieve a user record with an ID of `1`.'
        }
    }, {
        title: 'Important Eloquent ORM Terminologies', table: {
            th: ['Term', 'Definition'], td: [
                ['ORM', 'Object-Relational Mapper; connects object-oriented code with relational databases.'],
                ['Model', 'A PHP class representing a database table.'],
                ['Table', 'A database structure that stores related records.'],
                ['Record', 'An individual row in a database table.'],
                ['Attribute', 'A model property representing a database column.'],
                ['Primary key', 'A column that uniquely identifies each record.'],
                ['Foreign key', 'A column that references a record in another table.'],
                ['Query Builder', 'A system for constructing database queries through PHP methods.'],
                ['Migration', 'A PHP file used to create or modify database structures.'],
                ['Relationship', 'A connection between two or more database models.'],
                ['Collection', 'An object containing multiple retrieved Eloquent models.']
            ]
        }
    }, {
        title: 'Creating an Eloquent Model', 
        definition: 'A Model is a PHP class that represents a database table and provides methods for interacting with its records.', 
        examples: [{
            syntax: {codeSyntax: `php artisan make:model ModelName`},
            codeExample: {code: `php artisan make:model Student`},
            outputExample: {outputCode: `INFO Model [app/Models/Student.php] created successfully.`},
            explanations: [
                '`php artisan` executes a Laravel command.',
                '`make:model` creates a new Eloquent model.',
                '`Student` is the name of the model.'
            ]
        }, {
            codeExamples: [
                {description: 'Laravel creates the following file', code: `app/\n └── Models/\n      └── Student.php`},
                {description: 'Model structure', code: `<?php\n\nnamespace App\\Models;\n\nuse Illuminate\\Database\\Eloquent\\Model;\n
class Student extends Model\n{\n    //\n}`, explanations: [
                    '**`namespace App\\Models`** - Defines the model\'s namespace.',
                    '**`use Illuminate\\Database\\Eloquent\\Model`** - Imports Laravel\'s base Model class.',
                    '**`class Student`** - Declares the Student model.',
                    '**`extends Model`** - Inherits Eloquent functionality.',
                    '**`{ }`** - Contains the model\'s properties and methods.'
                ]}
            ]
        }]
    }, {
        title: 'Creating a Model with a Migration', definition: 'A migration is a PHP file that defines the structure of a database table. It allows developers to create and modify database tables using Laravel commands.', 
        example: {
            syntax: {codeSyntax: `php artisan make:model Student -m`, explanations: [
                '`make:model` creates a model.',
                '`Student` specifies the model name.',
                '`-m` automatically generates a migration.'
            ]},
            codeExamples: [{code: `use Illuminate\\Database\\Migrations\\Migration;
use Illuminate\\Database\\Schema\\Blueprint;
use Illuminate\\Support\\Facades\\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('students', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->integer('age');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('students');
    }
};`, explanations: [
                '**`Schema::create()` ** - Creates a database table.',
                '**`\'students\'`       ** - Name of the database table.',
                '**`Blueprint $table` ** - Defines the table\'s columns and structure.',
                '**`$table->id()`     ** - Creates an auto-incrementing primary key.',
                '**`$table->string()` ** - Creates a string column.',
                '**`$table->integer()`** - Creates an integer column.',
                '**`unique()`         ** - Ensures values are unique.',
                '**`timestamps()`     ** - Creates `created_at` and `updated_at` columns.',
                '**`up()`             ** - Defines the migration operation.',
                '**`down()`           ** - Defines how to reverse the migration.'
            ]}, {description: 'Run the migration', code: `php artisan migrate`}],
            outputExample: {outputCode: `INFO Running migrations.\n\n2026_..._create_students_table ... DONE`},
            explanation: 'Laravel executes the migration and creates the `students` table in the configured database.'
        }
    }, 
]

/*
## **5. Eloquent ORM CRUD Operations**

CRUD stands for:

- **C** – Create
- **R** – Read
- **U** – Update
- **D** – Delete

These are the four fundamental operations used to manage database records.

For the examples below, assume the `students` table contains:

| id | name  | email            | age |
| -- | ----- | ---------------- | --- |
| 1  | John  | john\@gmail.com  | 20  |
| 2  | Maria | maria\@gmail.com | 21  |
| 3  | David | david\@gmail.com | 19  |

### **A. CREATE – Insert a New Record**

**Definition:** The Create operation inserts a new record into a database table.

There are several ways to create records using Eloquent.

**1. Using `create()`

Syntax:

```
ModelName::create([
    'column1' => 'value1',
    'column2' => 'value2'
]);
```

Example:

First, configure mass assignment in `Student.php`:

```
protected $fillable = [
    'name',
    'email',
    'age'
];
```

Then insert a record:

```
use App\Models\Student;

Student::create([
    'name' => 'Alex',
    'email' => 'alex@gmail.com',
    'age' => 22
]);
```

**Expected database output:**

| id | name | email           | age |
| -- | ---- | --------------- | --- |
| 4  | Alex | alex\@gmail.com | 22  |

**Explanation:**

- `Student::create()` creates a new student record.
- The array contains the column names and their values.
- `$fillable` specifies which attributes can be assigned through mass assignment.
- Laravel automatically manages the timestamp columns when timestamps are enabled.

**2. Using `save()`

Syntax:

```
$model = new ModelName();

$model->column1 = 'value1';
$model->column2 = 'value2';

$model->save();
```

Example:

```
$student = new Student();

$student->name = 'Alex';
$student->email = 'alex@gmail.com';
$student->age = 22;

$student->save();
```

**Expected database output:**

| id | name | email           | age |
| -- | ---- | --------------- | --- |
| 4  | Alex | alex\@gmail.com | 22  |

**Explanation:**

- `new Student()` creates a new model instance.
- `$student->name` assigns a value to the name attribute.
- `$student->save()` inserts the record into the database.

Unlike `create()`, assigning attributes individually and calling `save()` does not require `$fillable`.

### **B. READ – Retrieve Records**

**Definition:** The Read operation retrieves existing records from a database table.

Eloquent provides several methods for retrieving data.

**1. `all()` – Retrieve All Records**

Syntax:

```
ModelName::all();
```

Example:

```
$students = Student::all();

foreach ($students as $student) {
    echo $student->name . "<br>";
}
```

**Output:**

```
John
Maria
David
```

**Explanation:**

- `Student::all()` retrieves all student records.
- `$students` stores the resulting collection.
- `foreach` loops through the collection.
- `$student->name` accesses each student's name.

**2. `find()` – Retrieve a Record by Primary Key**

Syntax:

```
ModelName::find($id);
```

Example:

```
$student = Student::find(1);

echo $student->name;
```

**Output:**

```
John
```

**Explanation:**

- `find(1)` searches for the record with primary key `1`.
- The matching model is returned.
- `$student->name` retrieves the student's name.

If no matching record exists, `find()` returns `null`.

**3. `findOrFail()` – Retrieve a Record or Generate an Error**

Syntax:

```
ModelName::findOrFail($id);
```

Example:

```
$student = Student::findOrFail(1);

echo $student->name;
```

**Output:**

```
John
```

**Explanation:**

The `findOrFail()` method retrieves the record if it exists. Otherwise, Laravel throws a `ModelNotFoundException`, which normally becomes an HTTP 404 response when handled by the framework.

**4. `first()` – Retrieve the First Matching Record**

Syntax:

```
ModelName::where('column', 'value')->first();
```

Example:

```
$student = Student::where('age', 20)->first();

echo $student->name;
```

**Output:**

```
John
```

**Explanation:**

- `where()` specifies the search condition.
- `'age'` identifies the column.
- `20` is the required value.
- `first()` retrieves the first matching record.

**5. `get()` – Retrieve Matching Records**

Syntax:

```
ModelName::where('column', 'value')->get();
```

Example:

```
$students = Student::where('age', 20)->get();

foreach ($students as $student) {
    echo $student->name;
}
```

**Output:**

```
John
```

**Explanation:**

The `get()` method retrieves all records that match the specified condition and returns them as an Eloquent Collection.

**6. `where()` – Filter Records**

Syntax:

```
ModelName::where('column', 'operator', 'value')->get();
```

Example:

```
$students = Student::where('age', '>', 19)->get();

foreach ($students as $student) {
    echo $student->name . " - " . $student->age . "<br>";
}
```

**Output:**

```
John - 20
Maria - 21
```

**Explanation:**

The `where()` method filters database records according to a specified condition.

Common comparison operators:

| Operator | Meaning                  |
| -------- | ------------------------ |
| `=`      | Equal to                 |
| `!=`     | Not equal to             |
| `>`      | Greater than             |
| `<`      | Less than                |
| `>=`     | Greater than or equal to |
| `<=`     | Less than or equal to    |
| `LIKE`   | Pattern matching         |

**7. `orderBy()` – Sort Records**

Syntax:

```
ModelName::orderBy('column', 'direction')->get();
```

Example:

```
$students = Student::orderBy('name', 'asc')->get();

foreach ($students as $student) {
    echo $student->name . "<br>";
}
```

**Output:**

```
David
John
Maria
```

**Explanation:**

- `orderBy()` sorts the retrieved records.
- `'name'` identifies the sorting column.
- `'asc'` means ascending order.
- `'desc'` means descending order.

**8. `count()` – Count Records**

Syntax:

```
ModelName::count();
```

Example:

```
$total = Student::count();

echo $total;
```

**Output:**

```
3
```

**Explanation:**

The `count()` method returns the total number of records in the students table.

**9. `firstOrCreate()` – Find or Create a Record**

Syntax:

```
ModelName::firstOrCreate(
    ['search_column' => 'value'],
    ['other_column' => 'value']
);
```

Example:

```
$student = Student::firstOrCreate(
    ['email' => 'anna@gmail.com'],
    [
        'name' => 'Anna',
        'age' => 20
    ]
);
```

**Expected database output if the email does not exist:**

| id | name | email           | age |
| -- | ---- | --------------- | --- |
| 4  | Anna | anna\@gmail.com | 20  |

**Explanation:**

- Laravel searches for an existing record with the specified email.
- If found, it returns that record.
- If not found, it creates a new record using the supplied attributes.

The attributes used for creation must be permitted by the model's mass-assignment configuration.

### **C. UPDATE – Modify Existing Records**

**Definition:** The Update operation changes the values of existing database records.

**1. Using `update()` on a Retrieved Model**

Syntax:

```
$model = ModelName::find($id);

$model->update([
    'column' => 'new_value'
]);
```

Example:

```
$student = Student::find(1);

$student->update([
    'age' => 23
]);
```

**Expected database output:**

| id | name | email           | age |
| -- | ---- | --------------- | --- |
| 1  | John | john\@gmail.com | 23  |

**Explanation:**

- `find(1)` retrieves the student with ID 1.
- `update()` changes the specified attribute.
- The existing record is saved in the database.

The updated attributes must be mass assignable.

**2. Using `save()` to Update a Record**

Syntax:

```
$model = ModelName::find($id);

$model->column = 'new_value';

$model->save();
```

Example:

```
$student = Student::find(2);

$student->age = 24;

$student->save();
```

**Expected database output:**

| id | name  | email            | age |
| -- | ----- | ---------------- | --- |
| 2  | Maria | maria\@gmail.com | 24  |

**Explanation:**

- `find(2)` retrieves Maria's record.
- `$student->age = 24` changes the age attribute.
- `save()` persists the changes.

**3. Using `where()->update()`

Syntax:

```
ModelName::where('column', 'value')
    ->update([
        'target_column' => 'new_value'
    ]);
```

Example:

```
Student::where('age', 19)->update([
    'age' => 20
]);
```

**Expected database output:**

| id | name  | email            | age |
| -- | ----- | ---------------- | --- |
| 1  | John  | john\@gmail.com  | 23  |
| 2  | Maria | maria\@gmail.com | 24  |
| 3  | David | david\@gmail.com | 20  |

**Explanation:**

The query finds all students whose age is 19 and changes their age to 20.

Note that mass updates performed directly through the query builder do not retrieve each model individually and do not dispatch the normal per-model `saving`, `saved`, `updating`, and `updated` events.

### **D. DELETE – Remove Records**

**Definition:** The Delete operation removes existing records from a database table.

**1. Using `delete()`

Syntax:

```
$model = ModelName::find($id);

$model->delete();
```

Example:

```
$student = Student::find(3);

$student->delete();
```

**Expected database output:**

Before deletion:

| id | name  | email            | age |
| -- | ----- | ---------------- | --- |
| 1  | John  | john\@gmail.com  | 23  |
| 2  | Maria | maria\@gmail.com | 24  |
| 3  | David | david\@gmail.com | 19  |

After deletion:

| id | name  | email            | age |
| -- | ----- | ---------------- | --- |
| 1  | John  | john\@gmail.com  | 23  |
| 2  | Maria | maria\@gmail.com | 24  |

**Explanation:**

- `find(3)` retrieves David's record.
- `delete()` removes that record from the database.

**2. Using `destroy()`

Syntax:

```
ModelName::destroy($id);
```

Example:

```
Student::destroy(2);
```

**Explanation:**

The `destroy()` method deletes a record using its primary key. It can also accept an array of IDs:

```
Student::destroy([1, 2, 3]);
```

**3. Using `where()->delete()`

Syntax:

```
ModelName::where('column', 'value')->delete();
```

Example:

```
Student::where('age', '<', 18)->delete();
```

**Explanation:**

This deletes every student record whose age is below 18.

**Important:** Always verify your deletion conditions before executing delete queries.

[image](https://www.google.com/s2/favicons?domain=https://laravel.com\&sz=32)

Laravel PHP 13.x

## **6. Eloquent ORM Query Methods Cheat Sheet**

Eloquent provides query methods that allow developers to search, filter, sort, and retrieve database records.

Assume the `students` table contains the following data:

| id | name  | age | course |
| -- | ----- | --- | ------ |
| 1  | John  | 20  | BSIT   |
| 2  | Maria | 21  | BSCS   |
| 3  | David | 19  | BSIT   |
| 4  | Anna  | 22  | BSCS   |

### **A. `where()` – Filter Records**

**Definition:** Retrieves records that satisfy a specified condition.

Syntax:

```
Student::where('column', 'operator', 'value')->get();
```

Example:

```
Student::where('course', 'BSIT')->get();
```

**Output:**

```
John
David
```

**Explanation:** Retrieves students whose course is BSIT.

### **B. `orWhere()` – Apply an Alternative Condition**

**Definition:** Retrieves records that satisfy either the preceding condition or the alternative condition.

Syntax:

```
Student::where('column1', 'value1')
    ->orWhere('column2', 'value2')
    ->get();
```

Example:

```
Student::where('course', 'BSIT')
    ->orWhere('age', 22)
    ->get();
```

**Output:**

```
John
David
Anna
```

**Explanation:** Retrieves students who are taking BSIT or are 22 years old.

### **C. `whereIn()` – Match Multiple Values**

**Definition:** Retrieves records where a column matches any value in a specified array.

Syntax:

```
Student::whereIn('column', [value1, value2])->get();
```

Example:

```
Student::whereIn('course', ['BSIT', 'BSCS'])->get();
```

**Output:**

```
John
Maria
David
Anna
```

**Explanation:** Retrieves students whose course is either BSIT or BSCS.

### **D. `whereBetween()` – Match a Range**

**Definition:** Retrieves records whose column values fall within a specified range, including the endpoints.

Syntax:

```
Student::whereBetween('column', [minimum, maximum])->get();
```

Example:

```
Student::whereBetween('age', [20, 22])->get();
```

**Output:**

```
John - 20
Maria - 21
Anna - 22
```

**Explanation:** Retrieves students whose ages are between 20 and 22, inclusive.

### **E. `whereNull()` – Find Empty Database Values**

**Definition:** Retrieves records where a specified database column contains a SQL `NULL` value.

Syntax:

```
Student::whereNull('column')->get();
```

Example:

```
Student::whereNull('email')->get();
```

**Output:** If no email fields contain SQL NULL:

```
No matching records.
```

**Explanation:** Retrieves records with missing database values represented by `NULL`. It does not mean an empty string.

### **F. `whereNotNull()` – Find Non-NULL Values**

**Definition:** Retrieves records where a specified column does not contain a SQL `NULL` value.

Syntax:

```
Student::whereNotNull('email')->get();
```

Example:

```
Student::whereNotNull('email')->get();
```

**Output:**

```
John
Maria
David
Anna
```

**Explanation:** Retrieves students whose email columns contain non-NULL values.

### **G. `limit()` – Restrict the Number of Results**

**Definition:** Limits the maximum number of records retrieved.

Syntax:

```
Student::limit(number)->get();
```

Example:

```
Student::limit(2)->get();
```

**Output:**

```
John
Maria
```

**Explanation:** Retrieves a maximum of two records. Without an explicit ordering, which records are returned is not guaranteed.

### **H. `latest()` – Retrieve Newest Records First**

**Definition:** Sorts records by the `created_at` column in descending order by default.

Syntax:

```
Student::latest()->get();
```

Example:

```
Student::latest()->get();
```

**Output:** Assuming Anna was the most recently created record:

```
Anna
David
Maria
John
```

**Explanation:** The newest record appears first. `latest()` uses `created_at` by default.

### **I. `oldest()` – Retrieve Oldest Records First**

**Definition:** Sorts records by the `created_at` column in ascending order by default.

Syntax:

```
Student::oldest()->get();
```

Example:

```
Student::oldest()->get();
```

**Output:** Assuming John was created first:

```
John
Maria
David
Anna
```

**Explanation:** The oldest record appears first.

### **J. `distinct()` – Retrieve Unique Values**

**Definition:** Eliminates duplicate results based on the selected columns.

Syntax:

```
Student::select('column')->distinct()->get();
```

Example:

```
Student::select('course')->distinct()->get();
```

**Output:**

```
BSIT
BSCS
```

**Explanation:** Although multiple students have the same course, each unique course is returned only once.

### **K. `select()` – Retrieve Specific Columns**

**Definition:** Retrieves only the specified columns from a database table.

Syntax:

```
Student::select('column1', 'column2')->get();
```

Example:

```
Student::select('name', 'course')->get();
```

**Output:**

| name  | course |
| ----- | ------ |
| John  | BSIT   |
| Maria | BSCS   |
| David | BSIT   |
| Anna  | BSCS   |

**Explanation:** Retrieves only the `name` and `course` columns instead of all columns.

### **L. `paginate()` – Divide Records into Pages**

**Definition:** Divides retrieved database records into multiple pages.

Syntax:

```
Student::paginate(number);
```

Example:

```
$students = Student::paginate(2);
```

**Expected result:**

**Page 1**

| id | name  |
| -- | ----- |
| 1  | John  |
| 2  | Maria |

**Page 2**

| id | name  |
| -- | ----- |
| 3  | David |
| 4  | Anna  |

Showing 1–2 of 4 results

Page 1 of 2

**Explanation:** `paginate(2)` displays two records per page and provides pagination information and navigation links.

### **M. `sum()` – Calculate the Total**

**Definition:** Calculates the sum of numeric values in a specified column.

Syntax:

```
Student::sum('column');
```

Example:

```
$totalAge = Student::sum('age');

echo $totalAge;
```

**Output:**

```
82
```

**Explanation:** Adds all student ages: 20 + 21 + 19 + 22 = 82.

### **N. `avg()` – Calculate the Average**

**Definition:** Calculates the average of numeric values in a specified column.

Syntax:

```
Student::avg('column');
```

Example:

```
$averageAge = Student::avg('age');

echo $averageAge;
```

**Output:**

```
20.5
```

**Explanation:** Divides the total age (82) by the number of students (4).

### **O. `max()` – Retrieve the Highest Value**

**Definition:** Returns the highest value in a specified column.

Syntax:

```
Student::max('column');
```

Example:

```
echo Student::max('age');
```

**Output:**

```
22
```

**Explanation:** Retrieves the highest age in the students table.

### **P. `min()` – Retrieve the Lowest Value**

**Definition:** Returns the lowest value in a specified column.

Syntax:

```
Student::min('age');
```

Example:

```
echo Student::min('age');
```

**Output:**

```
19
```

**Explanation:** Retrieves the lowest age in the students table.

### **Query Methods Summary**

| Method           | Purpose                     |
| ---------------- | --------------------------- |
| `where()`        | Filter records              |
| `orWhere()`      | Apply alternative condition |
| `whereIn()`      | Match multiple values       |
| `whereBetween()` | Match a range               |
| `whereNull()`    | Find NULL values            |
| `whereNotNull()` | Find non-NULL values        |
| `limit()`        | Limit results               |
| `latest()`       | Newest records first        |
| `oldest()`       | Oldest records first        |
| `distinct()`     | Remove duplicate results    |
| `select()`       | Select specific columns     |
| `paginate()`     | Divide results into pages   |
| `sum()`          | Calculate total             |
| `avg()`          | Calculate average           |
| `max()`          | Get highest value           |
| `min()`          | Get lowest value            |

## **7. Eloquent ORM Relationships**

**Definition:** Eloquent Relationships allow developers to define connections between database tables using model methods instead of manually writing SQL JOIN statements for every operation.

Laravel supports several relationship types, including:

1. One-to-One
2. One-to-Many
3. Many-to-Many
4. Has-One-Through
5. Has-Many-Through
6. Polymorphic Relationships

[image](https://www.google.com/s2/favicons?domain=https://laravel.com\&sz=32)

Laravel PHP 13.x

### **A. One-to-One Relationship (**`hasOne` and `belongsTo`**)**

**Definition:** A one-to-one relationship means that one record in a table is associated with one record in another table.

**Example scenario:** One user has one profile.

**users table**

| id | name |
| -- | ---- |
| 1  | John |

hasOne / belongsTo

**profiles table**

| id | user_id | address      |
| -- | ------- | ------------ |
| 1  | 1       | Angeles City |

**User.php**

```
public function profile()
{
    return $this->hasOne(Profile::class);
}
```

**Profile.php**

```
public function user()
{
    return $this->belongsTo(User::class);
}
```

**Syntax components:**

| Component        | Meaning                           |
| ---------------- | --------------------------------- |
| `profile()`      | Relationship method               |
| `hasOne()`       | Defines a one-to-one relationship |
| `Profile::class` | Identifies the related model      |
| `belongsTo()`    | Defines the inverse relationship  |

**Example:**

```
$user = User::find(1);

echo $user->profile->address;
```

**Output:**

```
Angeles City
```

**Explanation:** Retrieves John and accesses his associated profile address.

### **B. One-to-Many Relationship (**`hasMany` and `belongsTo`**)**

**Definition:** One record in a table can be associated with multiple records in another table.

**Example scenario:** One user can have many posts.

**users table**

| id | name |
| -- | ---- |
| 1  | John |

hasMany

**posts table**

| id | user_id | title            |
| -- | ------- | ---------------- |
| 1  | 1       | Laravel Basics   |
| 2  | 1       | PHP Fundamentals |

**User.php**

```
public function posts()
{
    return $this->hasMany(Post::class);
}
```

**Post.php**

```
public function user()
{
    return $this->belongsTo(User::class);
}
```

**Example:**

```
$user = User::find(1);

foreach ($user->posts as $post) {
    echo $post->title . "<br>";
}
```

**Output:**

```
Laravel Basics
PHP Fundamentals
```

**Explanation:** Retrieves all posts associated with user ID 1.

### **C. Many-to-Many Relationship (**`belongsToMany`**)**

**Definition:** A many-to-many relationship means that multiple records in one table can be associated with multiple records in another table.

**Example scenario:** A student can enroll in multiple subjects, and a subject can have multiple students.

**students table**

| id | name |
| -- | ---- |
| 1  | John |

Many-to-many through pivot table

**student_subject table**

| student_id | subject_id |
| ---------- | ---------- |
| 1          | 1          |
| 1          | 2          |

**subjects table**

| id | name        |
| -- | ----------- |
| 1  | Programming |
| 2  | Database    |

**Student.php**

```
public function subjects()
{
    return $this->belongsToMany(Subject::class);
}
```

**Subject.php**

```
public function students()
{
    return $this->belongsToMany(Student::class);
}
```

**Example:**

```
$student = Student::find(1);

foreach ($student->subjects as $subject) {
    echo $subject->name . "<br>";
}
```

**Output:**

```
Programming
Database
```

**Explanation:** Retrieves all subjects associated with student ID 1 through the pivot table.

### **Relationship Methods Summary**

| Method             | Relationship                      |
| ------------------ | --------------------------------- |
| `hasOne()`         | One-to-one                        |
| `belongsTo()`      | Inverse one-to-one or many-to-one |
| `hasMany()`        | One-to-many                       |
| `belongsToMany()`  | Many-to-many                      |
| `hasOneThrough()`  | Has one through another model     |
| `hasManyThrough()` | Has many through another model    |
| `morphOne()`       | Polymorphic one-to-one            |
| `morphMany()`      | Polymorphic one-to-many           |
| `morphTo()`        | Inverse polymorphic relationship  |
| `morphToMany()`    | Polymorphic many-to-many          |

**Important:** Relationship methods use the related model and, when necessary, foreign key and local key arguments. Laravel also follows naming conventions for foreign keys and pivot tables.

[image](https://www.google.com/s2/favicons?domain=https://laravel.com\&sz=32)

Laravel PHP 13.x+1



## **8. Mass Assignment in Eloquent ORM**

**Definition:** Mass Assignment is the process of assigning multiple model attributes using an associative array instead of assigning each attribute individually.

Laravel protects models against unauthorized mass assignment by default.

### **A. `$fillable`

**Definition:** Specifies which model attributes are allowed to be assigned through mass-assignment methods.

**Syntax:**

```
protected $fillable = [
    'column1',
    'column2',
    'column3'
];
```

**Example:**

```
class Student extends Model
{
    protected $fillable = [
        'name',
        'email',
        'age'
    ];
}
```

**Explanation:** Only the `name`, `email`, and `age` attributes are permitted for mass assignment.

### **B. `$guarded`

**Definition:** Specifies which attributes are protected from mass assignment.

**Syntax:**

```
protected $guarded = ['column_name'];
```

**Example:**

```
class Student extends Model
{
    protected $guarded = ['id'];
}
```

**Explanation:** The `id` attribute is protected from mass assignment, while other attributes are eligible.

| `$fillable`                      | `$guarded`                      |
| -------------------------------- | ------------------------------- |
| Specifies allowed attributes.    | Specifies protected attributes. |
| Uses an allowlist approach.      | Uses a blocklist approach.      |
| Commonly preferred for security. | Requires careful configuration. |

**Important:** Avoid unguarding all model attributes when processing user-submitted data. Explicitly allow only the fields that should be modified.

Laravel 13 also supports PHP attributes such as `#[Fillable([...])]` and `#[Guarded([...])]` for model configuration.

[image](https://www.google.com/s2/favicons?domain=https://laravel.com\&sz=32)

Laravel PHP 13.x



## **9. Soft Deletes**

**Definition:** Soft Delete is a feature that allows records to be marked as deleted without permanently removing them from the database.

Instead of deleting the record, Laravel sets its `deleted_at` column to the current timestamp.

### **Step 1: Enable Soft Deletes in the Model**

```
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Student extends Model
{
    use SoftDeletes;
}
```

### **Step 2: Add Soft Deletes to the Migration**

```
Schema::create('students', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->softDeletes();
    $table->timestamps();
});
```

### **Step 3: Delete a Record**

Syntax:

```
$model->delete();
```

Example:

```
$student = Student::find(1);

$student->delete();
```

**Expected database output:**

| id | name | deleted_at          |
| -- | ---- | ------------------- |
| 1  | John | 2026-12-13 10:00:00 |

Timestamp shown is illustrative.

**Explanation:** The record remains in the database but is marked as deleted.

### **Additional Soft Delete Methods**

| Method          | Purpose                                          |
| --------------- | ------------------------------------------------ |
| `withTrashed()` | Retrieve records including soft-deleted records. |
| `onlyTrashed()` | Retrieve only soft-deleted records.              |
| `restore()`     | Restore a soft-deleted record.                   |
| `forceDelete()` | Permanently delete a record.                     |
| `trashed()`     | Check whether a model is soft-deleted.           |

**Example:**

```
$students = Student::withTrashed()->get();
```

**Output:** Includes both active and soft-deleted student records.

```
$student = Student::withTrashed()->find(1);

$student->restore();
```

**Output:** The student's `deleted_at` value becomes `NULL`.

## **10. Eager Loading and Lazy Loading**

These concepts describe how Eloquent retrieves related records.

### **A. Lazy Loading**

**Definition:** Lazy Loading retrieves related records only when the relationship is accessed.

**Syntax:**

```
$users = User::all();

foreach ($users as $user) {
    echo $user->posts;
}
```

**Explanation:** Laravel initially retrieves the users. Their posts are retrieved when the relationship property is accessed.

### **B. Eager Loading**

**Definition:** Eager Loading retrieves related records as part of the initial query process using methods such as `with()`.

**Syntax:**

```
ModelName::with('relationship')->get();
```

**Example:**

```
$users = User::with('posts')->get();

foreach ($users as $user) {
    foreach ($user->posts as $post) {
        echo $post->title . "<br>";
    }
}
```

**Output:**

```
Laravel Basics
PHP Fundamentals
Database Management
```

**Explanation:**

- `with('posts')` requests the related posts when retrieving users.
- `$user->posts` accesses the already-loaded relationship.
- This reduces unnecessary database queries.

### **Difference Between Lazy Loading and Eager Loading**

| Lazy Loading                                   | Eager Loading                                                 |
| ---------------------------------------------- | ------------------------------------------------------------- |
| Loads relationships when accessed.             | Loads relationships as part of the initial retrieval process. |
| Can cause excessive database queries.          | Helps reduce excessive queries.                               |
| Uses relationship properties.                  | Commonly uses `with()`.                                       |
| Useful when related data is not always needed. | Useful when related data is known to be needed.               |

**Important:** Eager loading helps prevent the N+1 query problem, which occurs when an application executes additional queries for every retrieved parent record.

[image](https://www.google.com/s2/favicons?domain=https://laravel.com\&sz=32)

Laravel PHP 13.x



## **11. Eloquent ORM Model Conventions**

Laravel follows naming conventions to automatically associate models with database tables.

| Model name | Default table name |
| ---------- | ------------------ |
| `Student`  | `students`         |
| `User`     | `users`            |
| `Product`  | `products`         |
| `Category` | `categories`       |
| `BlogPost` | `blog_posts`       |

### **A. Custom Table Name**

If your database table does not follow Laravel's naming convention, specify it manually.

```
class Student extends Model
{
    protected $table = 'school_students';
}
```

**Explanation:** The Student model now uses the `school_students` table instead of `students`.

### **B. Custom Primary Key**

By default, Laravel assumes that the primary key is named `id`.

```
class Student extends Model
{
    protected $primaryKey = 'student_id';
}
```

**Explanation:** Laravel uses `student_id` as the primary key.

### **C. Disable Automatic Timestamps**

By default, Laravel expects the `created_at` and `updated_at` columns.

```
class Student extends Model
{
    public $timestamps = false;
}
```

**Explanation:** Laravel will no longer automatically manage those timestamp columns.

### **D. Custom Database Connection**

```
class Student extends Model
{
    protected $connection = 'mysql';
}
```

**Explanation:** Specifies the database connection that the model should use.

## **12. Complete Laravel Eloquent ORM Example**

This example combines model creation, migrations, CRUD operations, and database retrieval.

**Scenario:** A student management system allows users to add, display, update, and delete student records.

### **Step 1. Create the Model and Migration**

Run:

```
php artisan make:model Student -m
```

### **Step 2. Configure the Migration**

File: `database/migrations/create_students_table.php` (actual filename includes a timestamp).

```
Schema::create('students', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->string('email')->unique();
    $table->integer('age');
    $table->timestamps();
});
```

Run:

```
php artisan migrate
```

### **Step 3. Configure the Student Model**

File: `app/Models/Student.php`

```
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    protected $fillable = [
        'name',
        'email',
        'age'
    ];
}
```

### **Step 4. Create the Controller**

Run:

```
php artisan make:controller StudentController
```

File: `app/Http/Controllers/StudentController.php`

```
<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;

class StudentController extends Controller
{
    // CREATE
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'email' => 'required|email',
            'age' => 'required|integer'
        ]);

        $student = Student::create($validated);

        return response()->json($student);
    }

    // READ
    public function index()
    {
        return Student::all();
    }

    // UPDATE
    public function update(Request $request, $id)
    {
        $student = Student::findOrFail($id);

        $validated = $request->validate([
            'name' => 'sometimes|required|string',
            'email' => 'sometimes|required|email',
            'age' => 'sometimes|required|integer'
        ]);

        $student->update($validated);

        return response()->json($student);
    }

    // DELETE
    public function destroy($id)
    {
        $student = Student::findOrFail($id);

        $student->delete();

        return response()->json([
            'message' => 'Student deleted successfully.'
        ]);
    }
}
```

### **Step 5. Define the Routes**

File: `routes/api.php` (assuming API routes are enabled in the project).

```
use App\Http\Controllers\StudentController;
use Illuminate\Support\Facades\Route;

Route::get('/students', [StudentController::class, 'index']);

Route::post('/students', [StudentController::class, 'store']);

Route::put('/students/{id}', [StudentController::class, 'update']);

Route::delete('/students/{id}', [StudentController::class, 'destroy']);
```

### **Step 6. Sample Create Request**

**HTTP request**\


POST

`/api/students`



**JSON input**

```
{
  "name": "Alex",
  "email": "alex@gmail.com",
  "age": 22
}
```

### **Step 7. Expected Output**

**Successful response:**

```
{
    "id": 1,
    "name": "Alex",
    "email": "alex@gmail.com",
    "age": 22,
    "created_at": "2026-12-13T13:00:00.000000Z",
    "updated_at": "2026-12-13T13:00:00.000000Z"
}
```

Illustrative response; actual IDs and timestamps depend on the database.

**Explanation:**

1. The client submits student information.
2. The controller receives the request.
3. Laravel validates the submitted data.
4. `Student::create()` inserts the record.
5. Eloquent returns the newly created model.
6. `response()->json()` converts the model into a JSON response.

### **Step 8. Test the Other CRUD Operations**

| Operation | HTTP method | Endpoint          | Eloquent method |
| --------- | ----------- | ----------------- | --------------- |
| Create    | POST        | `/api/students`   | `create()`      |
| Read      | GET         | `/api/students`   | `all()`         |
| Update    | PUT         | `/api/students/1` | `update()`      |
| Delete    | DELETE      | `/api/students/1` | `delete()`      |

## **13. Laravel Eloquent ORM Master Cheat Sheet**

This is the condensed reference table for reviewing the most frequently used Eloquent syntax.

| Category     | Method / Property            | Syntax                                  |
| ------------ | ---------------------------- | --------------------------------------- |
| Model        | Create model                 | `php artisan make:model Student`        |
| Migration    | Create migration with model  | `php artisan make:model Student -m`     |
| Migration    | Execute migrations           | `php artisan migrate`                   |
| Model        | Table name                   | `protected $table = 'students';`        |
| Model        | Primary key                  | `protected $primaryKey = 'student_id';` |
| Model        | Mass assignment              | `protected $fillable = ['name'];`       |
| Create       | Insert record                | `Student::create([...])`                |
| Create       | Insert with instance         | `$student->save()`                      |
| Create       | Find or create               | `Student::firstOrCreate([...])`         |
| Read         | Retrieve all                 | `Student::all()`                        |
| Read         | Find by ID                   | `Student::find(1)`                      |
| Read         | Find or fail                 | `Student::findOrFail(1)`                |
| Read         | First matching record        | `Student::first()`                      |
| Read         | Retrieve results             | `Student::get()`                        |
| Read         | Retrieve specific columns    | `Student::select('name')->get()`        |
| Update       | Update model                 | `$student->update([...])`               |
| Update       | Save changes                 | `$student->save()`                      |
| Update       | Bulk update                  | `Student::where(...)->update([...])`    |
| Delete       | Delete model                 | `$student->delete()`                    |
| Delete       | Delete by ID                 | `Student::destroy(1)`                   |
| Delete       | Bulk delete                  | `Student::where(...)->delete()`         |
| Filter       | Search condition             | `Student::where(...)`                   |
| Filter       | Alternative condition        | `orWhere(...)`                          |
| Filter       | Multiple values              | `whereIn(...)`                          |
| Filter       | Range                        | `whereBetween(...)`                     |
| Sort         | Ascending                    | `orderBy('name', 'asc')`                |
| Sort         | Descending                   | `orderBy('name', 'desc')`               |
| Results      | Limit records                | `limit(5)`                              |
| Results      | Pagination                   | `paginate(10)`                          |
| Aggregate    | Count records                | `Student::count()`                      |
| Aggregate    | Sum values                   | `Student::sum('age')`                   |
| Aggregate    | Average                      | `Student::avg('age')`                   |
| Aggregate    | Highest value                | `Student::max('age')`                   |
| Aggregate    | Lowest value                 | `Student::min('age')`                   |
| Relationship | One-to-one                   | `hasOne()`                              |
| Relationship | One-to-many                  | `hasMany()`                             |
| Relationship | Many-to-one                  | `belongsTo()`                           |
| Relationship | Many-to-many                 | `belongsToMany()`                       |
| Relationship | Eager loading                | `with('posts')`                         |
| Soft Delete  | Retrieve deleted records too | `withTrashed()`                         |
| Soft Delete  | Restore record               | `$student->restore()`                   |
| Soft Delete  | Permanently delete           | `$student->forceDelete()`               |

## **14. Advantages of Laravel Eloquent ORM**

1. **Simplified database operations** – Developers can interact with database records using PHP methods.
2. **Readable syntax** – Queries are generally easier to understand and maintain.
3. **Relationship management** – Supports one-to-one, one-to-many, and many-to-many relationships.
4. **Mass assignment protection** – Helps prevent unauthorized changes to model attributes.
5. **Database portability** – Works with multiple supported relational database systems.
6. **Query building** – Allows developers to construct complex database queries using method chaining.
7. **Automatic timestamps** – Automatically manages `created_at` and `updated_at` by default.
8. **Soft deletes** – Allows records to be marked as deleted without immediately removing them.
9. **Model events** – Provides events for model operations such as creating, updating, and deleting.
10. **Eager loading** – Helps reduce unnecessary database queries when accessing related models.

## **15. References and Further Reading**

The following official Laravel documentation pages are the primary references for this research.

1. [Laravel 13 – Eloquent: Getting Started](https://laravel.com/php/docs/13.x/eloquent?utm_source=chatgpt.com) – Models, migrations, CRUD operations, querying, mass assignment, and soft deletes.
2. [Laravel 13 – Eloquent Relationships](https://laravel.com/php/docs/13.x/eloquent-relationships.?utm_source=chatgpt.com) – Relationship definitions and their usage.
3. [Laravel – Eloquent Eager Loading](https://laravel.com/php/docs/eloquent-relationships?utm_source=chatgpt.com) – Lazy loading, eager loading, and the N+1 query problem.
4. [Laravel – Eloquent Relationship Examples](https://github.com/laravel/docs/blob/13.x/eloquent-relationships.md?utm_source=chatgpt.com) – Working with related models.

Version note: This guide follows Laravel 13.x documentation. Some configuration syntax and features may differ in earlier Laravel versions.

## **16. Conclusion**

Laravel Eloquent ORM is an important component of Laravel development because it provides an object-oriented approach to database management.

The most important concepts to understand are:

- **Models:** Represent database tables.
- **Migrations:** Define database structures.
- **CRUD:** Create, Read, Update, and Delete database records.
- **Query methods:** Filter, search, sort, and retrieve records.
- **Relationships:** Connect related database tables.
- **Mass Assignment:** Control which attributes can be assigned.
- **Soft Deletes:** Temporarily mark records as deleted.
- **Eager Loading:** Retrieve related records efficiently.
*/