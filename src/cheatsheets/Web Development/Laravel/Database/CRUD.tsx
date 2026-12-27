import { type Components } from "../../../../components/Documentation"

export const LaravelCRUD: Components[] = [
    {
        title: '', definitions: [
            '**CRUD** stands for **Create, Read, Update, and Delete**. It refers to the four fundamental operations performed when managing data in a database.',
            'In Laravel, CRUD functionality allows developers to create, retrieve, modify, and remove database records using Laravel\'s Eloquent ORM, controllers, routes, models, migrations, and views.',
            <><ul>CRUD is commonly used in applications such as:
                <li>Student management systems</li>
                <li>Employee management systems</li>
                <li>Inventory management systems</li>
                <li>Library management systems</li>
                <li>Online shopping systems</li>
                <li>Blog and content management systems</li>
            </ul></>
        ]
    }
]

/*
# **Laravel CRUD Research and Cheat Sheet**

## **1. Definition of CRUD in Laravel**





### **The four CRUD operations**

**1. Create**

Adds a new record to the database.

INSERT

**2. Read**

Retrieves and displays existing records.

SELECT

**3. Update**

Modifies an existing database record.

UPDATE

**4. Delete**

Removes an existing database record.

DELETE

## **2. Components of Laravel CRUD**

A Laravel CRUD application usually consists of the following components:

| Component    | Definition                                           | Purpose                              |
| ------------ | ---------------------------------------------------- | ------------------------------------ |
| Model        | PHP class representing a database table.             | Interacts with database records.     |
| View         | User interface, commonly created using Blade.        | Displays forms and records.          |
| Controller   | Class containing application logic.                  | Processes CRUD operations.           |
| Route        | Defines application URLs and HTTP methods.           | Connects requests to controllers.    |
| Migration    | PHP file defining database structure.                | Creates or modifies database tables. |
| Eloquent ORM | Laravel's object-relational mapper.                  | Makes database operations easier.    |
| Request      | Object containing incoming HTTP request information. | Retrieves submitted form data.       |

**How the components work together:**

1. A user interacts with a form or page.
2. A route receives the HTTP request.
3. A controller processes the request.
4. A model communicates with the database.
5. A view displays the resulting information.

Laravel's Eloquent ORM supports creating, retrieving, updating, and deleting model records.

[image](https://www.google.com/s2/favicons?domain=https://laravel.com\&sz=32)

Laravel PHP 13.x+1



## **3. CRUD Operations: Definitions, Syntaxes, Examples, and Outputs**

For the following examples, we will use a **Student Management System** with a database table named `students`.

The table contains these fields:

| Field      | Data type | Description              |
| ---------- | --------- | ------------------------ |
| id         | BIGINT    | Primary key              |
| name       | VARCHAR   | Student name             |
| email      | VARCHAR   | Student email            |
| course     | VARCHAR   | Student course           |
| created_at | TIMESTAMP | Record creation date     |
| updated_at | TIMESTAMP | Record modification date |

### **A. CREATE – Insert a New Record**

**Definition:**

Create is the operation responsible for adding new information or records to a database.

In Laravel, the Eloquent `create()` or `save()` method can insert a new record into a database table.

**Syntax 1: Using `create()`

```
ModelName::create([
    'column1' => 'value1',
    'column2' => 'value2',
]);
```

**Components:**

| Component   | Description                              |
| ----------- | ---------------------------------------- |
| `ModelName` | Name of the Eloquent model.              |
| `create()`  | Creates and saves a new database record. |
| `column1`   | Name of a database column.               |
| `value1`    | Value assigned to the column.            |
| `[ ]`       | Contains the attributes to be inserted.  |

**Example:**

```
use App\Models\Student;

$student = Student::create([
    'name' => 'John Smith',
    'email' => 'john@gmail.com',
    'course' => 'BSIT',
]);

dd($student);
```

**Important:** The model must allow mass assignment through `$fillable` or an appropriate `$guarded` configuration before using `create()`.

**Student.php**

```
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    protected $fillable = [
        'name',
        'email',
        'course',
    ];
}
```

**Expected database output:**

| id | name       | email           | course |
| -- | ---------- | --------------- | ------ |
| 1  | John Smith | john\@gmail.com | BSIT   |

**Explanation:**

- `Student` identifies the model connected to the students table.
- `create()` inserts a new student record.
- `name`, `email`, and `course` are the database columns.
- `dd()` displays the created model and stops execution.

**Syntax 2: Using `save()`

```
$student = new Student();

$student->name = 'John Smith';
$student->email = 'john@gmail.com';
$student->course = 'BSIT';

$student->save();
```

**Expected output:**

```
New student successfully saved.
```

The message above would appear if you add:

```
echo "New student successfully saved.";
```

**Explanation:**

The `new Student()` statement creates a new model instance. The attributes are assigned individually, and `save()` inserts the record into the database.

[image](https://www.google.com/s2/favicons?domain=https://laravel.com\&sz=32)

Laravel PHP 13.x

### **B. READ – Retrieve Existing Records**

**Definition:**

Read is the operation responsible for retrieving information stored in the database.

In Laravel, Eloquent provides methods such as `all()`, `find()`, `findOrFail()`, `first()`, and `where()`.

**Syntax 1: Retrieve All Records Using `all()`

```
ModelName::all();
```

**Components:**

| Component   | Description                                                  |
| ----------- | ------------------------------------------------------------ |
| `ModelName` | Model connected to the database table.                       |
| `all()`     | Retrieves all records from the table.                        |
| `::`        | PHP scope resolution operator used to access static methods. |

**Example:**

```
use App\Models\Student;

$students = Student::all();

dd($students);
```

**Expected output:**

```
Collection {
    0 => Student {
        id: 1,
        name: "John Smith",
        email: "john@gmail.com",
        course: "BSIT"
    }
}
```

**Explanation:**

- `Student::all()` retrieves all student records.
- `$students` stores the returned collection.
- `dd()` displays the retrieved records.

**Syntax 2: Retrieve a Specific Record Using `find()`

```
ModelName::find(id);
```

**Example:**

```
$student = Student::find(1);

echo $student->name;
```

**Expected output:**

```
John Smith
```

**Explanation:**

The `find()` method searches for a record using its primary key. In this example, it retrieves the student whose ID is `1`.

If the record does not exist, `find()` returns `null`.

**Syntax 3: Retrieve Records Using `where()`

```
ModelName::where('column', 'value')->get();
```

**Example:**

```
$students = Student::where(
    'course',
    'BSIT'
)->get();

dd($students);
```

**Expected output:**

```
Collection {
    0 => Student {
        id: 1,
        name: "John Smith",
        email: "john@gmail.com",
        course: "BSIT"
    }
}
```

**Explanation:**

The `where()` method filters records based on a condition. The `get()` method retrieves all records matching that condition.

[image](https://www.google.com/s2/favicons?domain=https://laravel.com\&sz=32)

Laravel PHP 13.x

### **C. UPDATE – Modify an Existing Record**

**Definition:**

Update is the operation responsible for modifying existing information stored in a database.

In Laravel, developers can use the Eloquent `update()` or `save()` method to modify records.

**Syntax 1: Using `update()`

```
ModelName::find(id)->update([
    'column' => 'new_value',
]);
```

**Components:**

| Component   | Description                                 |
| ----------- | ------------------------------------------- |
| `ModelName` | Eloquent model.                             |
| `find(id)`  | Retrieves the record using its primary key. |
| `update()`  | Modifies the retrieved record.              |
| `column`    | Database column to modify.                  |
| `new_value` | New value assigned to the column.           |

**Example:**

```
$student = Student::find(1);

$student->update([
    'name' => 'John Anderson',
    'course' => 'BSCS',
]);

echo "Student successfully updated.";
```

**Initial database record:**

| id | name       | email           | course |
| -- | ---------- | --------------- | ------ |
| 1  | John Smith | john\@gmail.com | BSIT   |

**Updated database record:**

| id | name          | email           | course |
| -- | ------------- | --------------- | ------ |
| 1  | John Anderson | john\@gmail.com | BSCS   |

**Expected output:**

```
Student successfully updated.
```

**Explanation:**

- `find(1)` retrieves the student with ID 1.
- `update()` changes the name and course.
- The email remains unchanged because it was not included in the update array.

**Syntax 2: Using `save()`

```
$student = Student::find(1);

$student->name = 'John Anderson';
$student->course = 'BSCS';

$student->save();
```

**Expected output:**

```
Student record updated successfully.
```

**Explanation:**

The existing record is retrieved first. Its attributes are changed, and `save()` persists the modifications to the database.

**Important:** `update()` and `save()` work differently from a mass-assignment perspective. The `update()` method uses mass assignment, while assigning individual attributes and calling `save()` does not require those attributes to be listed in `$fillable`.

[image](https://www.google.com/s2/favicons?domain=https://laravel.com\&sz=32)

Laravel PHP 13.x

### **D. DELETE – Remove an Existing Record**

**Definition:**

Delete is the operation responsible for removing an existing record from a database.

In Laravel, the Eloquent `delete()` method removes a model record.

**Syntax:**

```
ModelName::find(id)->delete();
```

**Components:**

| Component   | Description                                 |
| ----------- | ------------------------------------------- |
| `ModelName` | Eloquent model.                             |
| `find(id)`  | Retrieves the record using its primary key. |
| `delete()`  | Deletes the retrieved record.               |

**Example:**

```
$student = Student::find(1);

$student->delete();

echo "Student successfully deleted.";
```

**Initial database record:**

| id | name       | email           | course |
| -- | ---------- | --------------- | ------ |
| 1  | John Smith | john\@gmail.com | BSIT   |

**Database after deletion:**

| id                 | name | email | course |
| ------------------ | ---- | ----- | ------ |
| No matching record |      |       |        |

**Expected output:**

```
Student successfully deleted.
```

**Explanation:**

1. `find(1)` retrieves the student with ID 1.
2. `delete()` removes the retrieved record.
3. The database no longer contains that student record.

**Alternative syntax:**

```
Student::destroy(1);
```

The `destroy()` method deletes a record using its primary key without requiring you to retrieve the model first.

**Important:** The example assumes that the student exists. In an actual application, check whether the record exists before calling `delete()`.

[image](https://www.google.com/s2/favicons?domain=https://laravel.com\&sz=32)

Laravel PHP 13.x

## **4. Laravel CRUD Syntax Cheat Sheet**

The following table summarizes the most commonly used Eloquent CRUD methods.

| CRUD operation | Eloquent syntax                 | Purpose                                  |
| -------------- | ------------------------------- | ---------------------------------------- |
| Create         | `Student::create([...])`        | Insert a new record.                     |
| Create         | `$student->save()`              | Save a new model.                        |
| Read           | `Student::all()`                | Retrieve all records.                    |
| Read           | `Student::find(1)`              | Retrieve a record by ID.                 |
| Read           | `Student::findOrFail(1)`        | Retrieve a record or return a 404 error. |
| Read           | `Student::first()`              | Retrieve the first matching record.      |
| Read           | `Student::where(...)->get()`    | Retrieve filtered records.               |
| Update         | `$student->update([...])`       | Update selected attributes.              |
| Update         | `$student->save()`              | Save modified attributes.                |
| Delete         | `$student->delete()`            | Delete a model record.                   |
| Delete         | `Student::destroy(1)`           | Delete a record by primary key.          |
| Delete         | `Student::where(...)->delete()` | Delete matching records.                 |

**Additional methods:**

```
// Count records
Student::count();

// Get the latest record
Student::latest()->first();

// Retrieve records with pagination
Student::paginate(10);

// Check if a record exists
Student::where('course', 'BSIT')->exists();

// Find or fail
Student::findOrFail(1);
```

## **5. Laravel CRUD Using Resource Controllers**

**Definition:**

A Resource Controller is a Laravel controller designed to handle the standard CRUD operations of a particular resource.

Instead of manually creating individual routes for every CRUD operation, Laravel allows developers to register all seven standard resource routes using one statement.

### **A. Create a resource controller**

**Artisan syntax:**

```
php artisan make:controller StudentController --resource
```

**Components:**

| Component           | Description                                         |
| ------------------- | --------------------------------------------------- |
| `php artisan`       | Executes a Laravel command.                         |
| `make:controller`   | Generates a controller class.                       |
| `StudentController` | Name of the controller.                             |
| `--resource`        | Generates the standard resource controller methods. |

**Generated file:**

```
app/Http/Controllers/StudentController.php
```

### **B. Register resource routes**

File: `routes/web.php`

**Syntax:**

```
use App\Http\Controllers\StudentController;

Route::resource('students', StudentController::class);
```

**Explanation:**

- `Route::resource()` registers the standard CRUD routes.
- `'students'` specifies the resource URL.
- `StudentController::class` identifies the controller responsible for handling the requests.

### **C. Seven resource controller methods**

Laravel automatically associates HTTP methods and URLs with the following controller methods:

| HTTP method | URL                        | Controller method | Purpose                    |
| ----------- | -------------------------- | ----------------- | -------------------------- |
| GET         | `/students`                | `index()`         | Display all students.      |
| GET         | `/students/create`         | `create()`        | Display the creation form. |
| POST        | `/students`                | `store()`         | Save a new student.        |
| GET         | `/students/{student}`      | `show()`          | Display one student.       |
| GET         | `/students/{student}/edit` | `edit()`          | Display the editing form.  |
| PUT/PATCH   | `/students/{student}`      | `update()`        | Update a student.          |
| DELETE      | `/students/{student}`      | `destroy()`       | Delete a student.          |

**Example of using the resource methods:**

```
public function index()
{
    return Student::all();
}

public function show(string $id)
{
    return Student::findOrFail($id);
}
```

**Expected output of `/students`**:**

```
[
    {
        "id": 1,
        "name": "John Smith",
        "email": "john@gmail.com",
        "course": "BSIT"
    }
]
```

**Expected output of `/students/1`**:**

```
{
    "id": 1,
    "name": "John Smith",
    "email": "john@gmail.com",
    "course": "BSIT"
}
```

**Explanation:**

The `index()` method retrieves all student records, while `show()` retrieves an individual student using the specified ID.

[image](https://www.google.com/s2/favicons?domain=https://laravel.com\&sz=32)

Laravel PHP 13.x+1

## **6. Complete Laravel CRUD Application Example**

This section combines the CRUD operations into one working example.

**Project:** Student Management System

**Objective:** Create an application that allows users to add, display, edit, and delete student records.

### **Step 1. Create a Laravel project**

```
composer create-project laravel/laravel student-management
```

Navigate into the project:

```
cd student-management
```

### **Step 2. Configure the database**

Open the `.env` file and configure the database connection.

Example using MySQL:

```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=student_management
DB_USERNAME=root
DB_PASSWORD=
```

Create the `student_management` database using your database management tool.

### **Step 3. Create the model and migration**

Run:

```
php artisan make:model Student -m
```

**Components:**

- `make:model` generates an Eloquent model.
- `Student` specifies the model name.
- `-m` also generates a migration file.

**Generated files:**

```
app/Models/Student.php
database/migrations/
    xxxx_xx_xx_xxxxxx_create_students_table.php
```

Open the generated migration file.

**Migration example:**

```
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('students', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->string('course');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('students');
    }
};
```

**Explanation:**

| Syntax                              | Description                                        |
| ----------------------------------- | -------------------------------------------------- |
| `Schema::create()`                  | Creates a database table.                          |
| `'students'`                        | Name of the table.                                 |
| `$table->id()`                      | Creates an auto-incrementing primary key.          |
| `$table->string('name')`            | Creates a string column.                           |
| `$table->string('email')->unique()` | Creates a unique email column.                     |
| `$table->timestamps()`              | Creates `created_at` and `updated_at` columns.     |
| `Schema::dropIfExists()`            | Removes the table when rolling back the migration. |

Run the migration:

```
php artisan migrate
```

**Expected output:**

```
INFO  Running migrations.

create_students_table ... DONE
```

The students table is now available in the database.

### **Step 4. Configure the Student model**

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
        'course',
    ];
}
```

**Explanation:**

The `$fillable` property identifies the attributes that can be assigned through mass-assignment operations such as `create()` and `update()`.

### **Step 5. Create the controller**

Run:

```
php artisan make:controller StudentController --resource
```

File: `app/Http/Controllers/StudentController.php`

Replace its contents with:

```
<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;

class StudentController extends Controller
{
    // READ: Display all students
    public function index()
    {
        $students = Student::all();

        return view('students.index', compact('students'));
    }

    // CREATE: Display the form
    public function create()
    {
        return view('students.create');
    }

    // CREATE: Save a new student
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:students,email',
            'course' => 'required|string|max:255',
        ]);

        Student::create($validated);

        return redirect()->route('students.index')
            ->with('success', 'Student added successfully!');
    }

    // READ: Display one student
    public function show(Student $student)
    {
        return view('students.show', compact('student'));
    }

    // UPDATE: Display the edit form
    public function edit(Student $student)
    {
        return view('students.edit', compact('student'));
    }

    // UPDATE: Save changes
    public function update(Request $request, Student $student)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:students,email,' . $student->id,
            'course' => 'required|string|max:255',
        ]);

        $student->update($validated);

        return redirect()->route('students.index')
            ->with('success', 'Student updated successfully!');
    }

    // DELETE: Remove a student
    public function destroy(Student $student)
    {
        $student->delete();

        return redirect()->route('students.index')
            ->with('success', 'Student deleted successfully!');
    }
}
```

**Explanation of the controller methods:**

| Method      | CRUD operation | Explanation                                |
| ----------- | -------------- | ------------------------------------------ |
| `index()`   | Read           | Retrieves all students.                    |
| `create()`  | Create         | Displays the registration form.            |
| `store()`   | Create         | Validates and saves student information.   |
| `show()`    | Read           | Displays an individual student.            |
| `edit()`    | Update         | Displays the editing form.                 |
| `update()`  | Update         | Validates and updates student information. |
| `destroy()` | Delete         | Removes the student record.                |

Notice that `Student $student` uses Laravel's implicit route model binding. Laravel automatically retrieves the student corresponding to the route parameter.

### **Step 6. Register the routes**

File: `routes/web.php`

```
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StudentController;

Route::resource('students', StudentController::class);
```

**Expected routes:**

Run this command:

```
php artisan route:list
```

The output includes routes similar to:

```
GET|HEAD    students
GET|HEAD    students/create
POST        students
GET|HEAD    students/{student}
GET|HEAD    students/{student}/edit
PUT|PATCH   students/{student}
DELETE      students/{student}
```

These routes connect the browser requests to the appropriate controller methods.

### **Step 7. Create the Blade views**

Create this folder:

```
resources/views/students/
```

You will need four main views for the following example: `index.blade.php`, `create.blade.php`, `edit.blade.php`, and `show.blade.php`.

**A. Create view – `create.blade.php`

```
<h2>Add Student</h2>

<form action="{{ route('students.store') }}" method="POST">

    @csrf

    <label>Name:</label>
    <input type="text" name="name">

    <br><br>

    <label>Email:</label>
    <input type="email" name="email">

    <br><br>

    <label>Course:</label>
    <input type="text" name="course">

    <br><br>

    <button type="submit">Save Student</button>

</form>
```

**Explanation:**

- `route('students.store')` directs the form to the store route.
- `method="POST"` submits the form data.
- `@csrf` provides a CSRF token.
- `name`, `email`, and `course` identify the submitted fields.

**Expected browser output:**

**Add Student**

Name:

Enter student name

Email:

Enter email address

Course:

Enter course

Save Student

Illustration of the rendered form, not a live Laravel application.

**B. Read view – `index.blade.php`

```
<h2>Student List</h2>

<a href="{{ route('students.create') }}">
    Add Student
</a>

@if(session('success'))
    <p>{{ session('success') }}</p>
@endif

<table border="1">
    <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Email</th>
        <th>Course</th>
        <th>Actions</th>
    </tr>

    @foreach($students as $student)
    <tr>
        <td>{{ $student->id }}</td>
        <td>{{ $student->name }}</td>
        <td>{{ $student->email }}</td>
        <td>{{ $student->course }}</td>

        <td>
            <a href="{{ route('students.show', $student->id) }}">
                View
            </a>

            <a href="{{ route('students.edit', $student->id) }}">
                Edit
            </a>

            <form action="{{ route('students.destroy', $student->id) }}"
                  method="POST">

                @csrf
                @method('DELETE')

                <button type="submit">Delete</button>
            </form>
        </td>
    </tr>
    @endforeach
</table>
```

**Explanation:**

- `@foreach` loops through the student collection.
- `{{ $student->name }}` displays the student's name.
- `route()` generates the appropriate URL.
- `@method('DELETE')` tells Laravel to process the form as a DELETE request.
- `@csrf` protects the form against cross-site request forgery.

**Expected browser output:**

## **Student List**

Student added successfully!

\+ Add Student

| ID | Name       | Course |
| -- | ---------- | ------ |
| 1  | John Smith | BSIT   |

View

Edit

Delete

Illustrative output after a student has been added.

**C. Update view – `edit.blade.php`

```
<h2>Edit Student</h2>

<form action="{{ route('students.update', $student->id) }}"
      method="POST">

    @csrf
    @method('PUT')

    <label>Name:</label>
    <input type="text" name="name"
           value="{{ $student->name }}">

    <br><br>

    <label>Email:</label>
    <input type="email" name="email"
           value="{{ $student->email }}">

    <br><br>

    <label>Course:</label>
    <input type="text" name="course"
           value="{{ $student->course }}">

    <br><br>

    <button type="submit">Update Student</button>

</form>
```

**Explanation:**

- The existing student information is displayed in the form.
- `route('students.update', $student->id)` identifies the record to update.
- `@method('PUT')` simulates the PUT HTTP method.
- `value="{{ $student->name }}"` displays the existing name.
- The submit button sends the updated information to the controller.

**Expected browser output:**

**Edit Student**

Name

John Smith

Email

john\@gmail.com

Course

BSIT

Update Student

Illustration of a form populated with existing student information.

**D. Show view – `show.blade.php`

```
<h2>Student Details</h2>

<p>ID: {{ $student->id }}</p>
<p>Name: {{ $student->name }}</p>
<p>Email: {{ $student->email }}</p>
<p>Course: {{ $student->course }}</p>

<a href="{{ route('students.index') }}">
    Back to Student List
</a>
```

**Expected output:**

```
Student Details

ID: 1
Name: John Smith
Email: john@gmail.com
Course: BSIT

Back to Student List
```

**Explanation:**

The `show()` controller method retrieves the student, and the Blade view displays the individual student's information.

### **Step 8. Run the Laravel application**

Execute:

```
php artisan serve
```

Open the application in your browser:

```
http://127.0.0.1:8000/students
```

### **Step 9. Test the four CRUD operations**

Use the following sample data to test the application.

## **CRUD testing example**

1. **CREATE**

   Enter the following information:
   | Field  | Value           |
   | ------ | --------------- |
   | Name   | John Smith      |
   | Email  | john\@gmail.com |
   | Course | BSIT            |
   Expected result

   `Student added successfully!`
2. **READ**

   Open the student list.

   Expected result
   | ID | Name       | Course |
   | -- | ---------- | ------ |
   | 1  | John Smith | BSIT   |
3. **UPDATE**

   Change the student's course from BSIT to BSCS.

   Expected result

   `Student updated successfully!`
4. **DELETE**

   Delete the student record.

   Expected result

   `Student deleted successfully!`

   The student record is no longer displayed in the student list.

**Important security improvement:** Before deleting a record, it is good practice to ask the user for confirmation. Also, display validation errors in the Blade forms, authorize CRUD operations, and use pagination for large datasets. The examples above demonstrate the basic CRUD workflow rather than a complete production-ready security implementation.

## **7. Important Laravel CRUD Concepts**

### **A. Eloquent ORM**

**Definition:** Eloquent is Laravel's Object-Relational Mapper (ORM). It allows developers to interact with database tables using PHP models instead of writing SQL statements for every operation.

**Example:**

```
$students = Student::all();
```

**Equivalent SQL concept:**

```
SELECT * FROM students;
```

**Explanation:**

Eloquent translates the model query into a database query and returns the matching records as model instances.

### **B. Database Migration**

**Definition:** A migration is a PHP file that manages the structure of a database, such as creating, modifying, or deleting tables and columns.

**Syntax:**

```
Schema::create('table_name', function (Blueprint $table) {
    $table->id();
    $table->string('column_name');
    $table->timestamps();
});
```

**Artisan commands:**

```
php artisan make:migration create_students_table

php artisan migrate

php artisan migrate:rollback

php artisan migrate:status
```

**Explanation:**

- `make:migration` creates a migration file.
- `migrate` executes pending migrations.
- `migrate:rollback` reverses the latest migration batch.
- `migrate:status` displays migration execution status.

### **C. Blade Template**

**Definition:** Blade is Laravel's templating engine used to create dynamic HTML pages.

**Common Blade syntax:**

| Syntax            | Purpose                            |
| ----------------- | ---------------------------------- |
| `{{ $variable }}` | Displays an escaped variable.      |
| `@if`             | Starts a conditional statement.    |
| `@else`           | Provides an alternative condition. |
| `@foreach`        | Loops through a collection.        |
| `@csrf`           | Adds a CSRF token to a form.       |
| `@method('PUT')`  | Specifies a simulated HTTP method. |
| `@include`        | Includes another Blade view.       |

**Example:**

```
@foreach($students as $student)
    <p>{{ $student->name }}</p>
@endforeach
```

**Expected output:**

```
John Smith
Mary Santos
Peter Cruz
```

**Explanation:**

The `@foreach` directive loops through the student records and displays each student's name.

## **8. Comparison of CRUD and HTTP Methods**

CRUD operations are commonly associated with HTTP methods.

| CRUD operation | HTTP method | SQL operation |
| -------------- | ----------- | ------------- |
| Create         | POST        | INSERT        |
| Read           | GET         | SELECT        |
| Update         | PUT / PATCH | UPDATE        |
| Delete         | DELETE      | DELETE        |

**Example:**

```
Route::post('/students', ...);     // Create
Route::get('/students', ...);      // Read
Route::put('/students/{id}', ...); // Update
Route::delete('/students/{id}', ...); // Delete
```

**Explanation:**

HTTP methods determine what kind of operation the application performs when receiving a request. SQL operations determine how the database is accessed or modified.

## **9. Laravel CRUD vs. Traditional SQL**

Laravel CRUD can also be compared with traditional SQL database operations.

| Operation | Laravel Eloquent          | Traditional SQL |
| --------- | ------------------------- | --------------- |
| Create    | `Student::create([...])`  | `INSERT INTO`   |
| Read      | `Student::all()`          | `SELECT`        |
| Update    | `$student->update([...])` | `UPDATE`        |
| Delete    | `$student->delete()`      | `DELETE FROM`   |

For example:

**Laravel:**

```
Student::where('id', 1)->delete();
```

**SQL:**

```
DELETE FROM students
WHERE id = 1;
```

Both statements perform the same database operation, but Laravel Eloquent provides a PHP-based interface for interacting with the database.

## **10. Key Takeaways**

1. CRUD stands for Create, Read, Update, and Delete.
2. Create inserts new records into a database.
3. Read retrieves existing database records.
4. Update modifies existing records.
5. Delete removes existing records.
6. Laravel uses Eloquent ORM to simplify database operations.
7. Models represent database tables.
8. Migrations define database structures.
9. Controllers handle CRUD application logic.
10. Routes connect HTTP requests to controller methods.
11. Blade displays dynamic information and forms.
12. Resource controllers simplify CRUD route and method creation.

## **11. References and Further Reading**

These official Laravel documentation sources support the concepts and examples in this research.

1. [Laravel 13 – Eloquent: Getting Started](https://laravel.com/php/docs/13.x/eloquent?utm_source=chatgpt.com) — Models, inserting, retrieving, updating, and deleting records.
2. [Laravel 13 – Controllers](https://laravel.com/php/docs/controllers?utm_source=chatgpt.com) — Resource controllers and CRUD methods.
3. [Laravel 13 – Routing](https://laravel.com/php/docs/13.x/routing?utm_source=chatgpt.com) — HTTP methods, resource routes, and route model binding.
4. [Laravel 13 – Official Documentation](https://laravel.com/php/docs/13.x/documentation?utm_source=chatgpt.com) — General Laravel documentation.
5. [Laravel 13 – Directory Structure](https://laravel.com/php/docs/13.x/structure?utm_source=chatgpt.com) — Application folders and file organization.
*/