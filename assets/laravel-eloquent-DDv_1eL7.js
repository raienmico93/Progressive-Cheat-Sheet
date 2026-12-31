import{j as e}from"./index-zMg4lvI_.js";const t=[{title:"What is Eloquent ORM?",definition:"Eloquent ORM is Laravel’s built-in Object-Relational Mapper that allows you to interact with database tables using PHP objects instead of writing SQL queries.",definitions:["Each model represents a database table and Each model instance represents a row","Uses clean, readable, chainable syntax","Automatically handles timestamps and relationships"],example:{codeExamples:[{description:"Instead of writing SQL",code:"SELECT * FROM users WHERE id = 1;"},{description:"You write",code:`use App\\Models\\User;

$users = User::find(1);`}],explanations:["User is an Eloquent Model. ","find(id) retrieves match id record from the users table.","Eloquent automatically maps database rows into PHP objects."]}}],i=[{title:"What is Model?",definition:"A model represents a database table and is used to interact with data using Laravel’s Eloquent ORM.",definitions:["Each model maps to a database table.","Handles data retrieval, insertion, update, and deletion.","Stored in app/Models."]},{title:"Creating a Model",example:{codeExamples:[{isDark:!0,description:"Command",code:"php artisan make:model User"},{isDark:!0,description:"Model with Migration: (Recommended to create the database table at the same time)",code:"php artisan make:model User -m"},{isDark:!0,description:"Model with Migration, Factory, and Controller",code:"php artisan make:model User -mfcs",explanations:[e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"m"})," - represents Migration"]}),e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"f"})," - represents Factory"]}),e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"c"})," - represents Controller"]}),e.jsxs(e.Fragment,{children:[e.jsx("strong",{children:"s"})," - represents Seeding"]})]}]}},{title:"Folder Location",example:{codeExample:{isDark:!0,description:"Command",code:"app/Models/User.php"}}},{title:"Basic Model Code",example:{codeExample:{code:`<?php
namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Foundation\\AuthUser as Authenticatable;
use Illuminate\\Notifications\\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $fillable = ['name', 'email', 'password'];

    protected $hidden = ['password', 'remember_token'];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
}`},explanation:" The model name is singular (User). Laravel automatically maps it to users table."}},{title:"Table Configuration",lists:[{title:"$table",definitions:["Laravel uses naming conventions to map models to tables.","Default table name is plural snake_case of model name."],example:{codeExample:{code:"protected $table = 'products';",explanation:"Useful when table naming does not follow Laravel conventions."}}},{title:"$primaryKey",definitions:["Defines the primary key of the table. ","Default primary key is id. Can be changed if needed."],example:{codeExample:{code:"protected $primaryKey = 'product_id';",explanation:"Default primary key is id."}}},{title:"$timestamps",definitions:["Controls automatic timestamp management.","Enabled by default. Set to false if table has no timestamps."],example:{codeExample:{code:"protected $table = 'products';",explanation:"Disable when table does not contain timestamp columns."}}}]},{title:"Mass Assignment Protection",definition:"Controls which attributes can be mass assigned.",lists:[{title:"$fillable",definitions:["It allows specific fields. Controls which fields can be filled in bulk.","Prevents accidental or malicious data modification."],example:{codeExample:{code:"protected $fillable = ['name', 'email', 'password'];"}}},{title:"$guarded",definitions:["Protects against mass assignment vulnerabilities.","Any field listed here cannot be mass-assigned."],example:{codeExample:{code:"protected $guarded = ['id'];"}}}]},{title:"Full Example of Model",example:{codeExample:{code:`<?php
namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Database\\Eloquent\\Model;

class Students extends Model {
    use HasFactory;

    protected $table = 'personal_info';

    protected $primaryKey = 'personal_info_id';

    public $incrementing = true;

    protected $keyType = 'int';

    protected $fillable = [
        'personal_info_id', 'last_name', 'first_name', 
        'middle_name', 'gender', 'date_of_birth', 
        'address', 'naionality', 'religion'
    ];
}`}}}];export{t as LaravelEloquentORM,i as LaravelModel};
