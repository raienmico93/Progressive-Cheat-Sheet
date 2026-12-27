import { type Components } from "../../../../components/Documentation"

export const LaravelController: Components[] = [
    {
        title: 'What is Laravel Controller?', definitions: [
            'A **Controller** in Laravel is a PHP class responsible for handling incoming HTTP requests, processing application logic, interacting with models, and returning responses to the client.',
            'Controllers serve as an intermediary between the application\'s routes, models, and views.',
            'Instead of placing all application logic directly inside route files, Laravel allows developers to organize related operations into controller classes.',
            <>For example, a `UserController` can handle operations related to users, such as:<ul>
                <li>Displaying user information</li>
                <li>Showing registration forms</li>
                <li>Processing submitted user data</li>
                <li>Updating user information</li>
                <li>Deleting user records</li>
            </ul></>
        ], example: {
            description: 'By default, Laravel stores controllers in', codeExample: {code: `app/Http/Controllers/`}
        }, lists: [{definition: '**Main purpose:** Controllers organize application logic and make Laravel applications easier to maintain, understand, and manage.'}]
    }, {
        title: 'Basic Laravel Controller Syntax', lists: [
            {
                title: 'A. Creating a Controller', definition: 'Laravel provides the Artisan command-line tool for generating controllers.', example: {
                    syntax: {codeSyntax: `php artisan make:controller ControllerName`},
                    codeExample: {code: `php artisan make:controller UserController`},
                    outputExample: {outputCode: `INFO Controller [app/Http/Controllers/UserController.php]\ncreated successfully.`},
                    explanations: [
                        '`php artisan` executes a Laravel Artisan command.',
                        '`make:controller` tells Laravel to create a controller.',
                        '`UserController` is the name of the controller class.',
                        'Laravel creates the controller file inside `app/Http/Controllers/`.'
                    ]
                }
            }, {
                title: 'B. Basic Controller Structure', example: {
                    syntax: {codeSyntax: `<?php\n\nnamespace App\\Http\\Controllers;\n\nclass ControllerName extends Controller\n{\n    public function functionName()\n    {\n        // Application logic\n    }\n}`},
                    codeExample: {
                        description: 'File: `app/Http/Controllers/UserController.php`', 
                        code: `namespace App\\Http\\Controllers;\n\nclass UserController extends Controller\n{\n    public function index()\n    {\n        return "Welcome to User Controller!";\n    }\n}`,
                        explanations: [
                            '**`<?php` - Opens a PHP code section.',
                            '**`namespace` - Defines the namespace of the controller.',
                            '**`App\\Http\\Controllers`** Default namespace for application controllers.',
                            '**`class`** - Declares a PHP class.',
                            '**`UserController`** - Name of the controller.',
                            '**`extends Controller`** - Inherits from the base controller class.',
                            '**`public`** - Makes the method accessible to Laravel\'s routing system.',
                            '**`function index()`** - Declares a controller method.',
                            '**`return`** - Sends a value or response back to the client.'
                        ]
                    }, explanation: '**Important:** Extending the base `Controller` class is conventional, but Laravel does not require every controller to extend it.'
                }
            }
        ]
    }, {
        title: 'Connecting a Controller to a Route', definition: 'A controller method must be connected to a route so Laravel knows which method to execute when a user visits a URL.', example: {
            syntax: {codeSyntax: `use App\\Http\\Controllers\\ControllerName;\n\nRoute::get('/url', [ControllerName::class, 'methodName']);`},
            codeExample: {description: 'File: `routes/web.php`', code: `use Illuminate\\Support\\Facades\\Route;\nuse App\\Http\\Controllers\\UserController;\n\nRoute::get('/users', [UserController::class, 'index']);`},
            outputExampleWithURL: {url: 'http://localhost:8000/users', outputHTML: <>Welcome to User Controller!</>},
            explanations: [
                '`Route::get()` defines a GET route.',
                '`\'/users\'` specifies the URL.',
                '`UserController::class` identifies the controller class.',
                '`\'index\'` specifies the method to execute.',
                'Laravel calls the `index()` method when the route matches.',
                <>The relationship can be summarized as:<ul>**User visits URL** - GET /users</ul>
                <ul>**Route (**`web.php`**)** - Matches UserController::index</ul>
                <ul>**Controller** - Executes index()</ul>
                <ul>**Browser response** - Welcome to User Controller!</ul></>
            ]
        }
    }, {
        title: 'Types of Laravel Controllers', definition: 'Laravel supports different controller structures depending on the complexity and requirements of an application.', lists: [
            {
                title: 'A. Basic Controller', definition: 'A basic controller is a controller class that contains multiple methods for handling related HTTP requests.', example: {
                    syntax: {codeSyntax: `class ControllerName extends Controller\n{\n    public function methodName()\n    {\n        // Code\n    }\n}`},
                    codeExamples: [
                        {description: 'Controller', code: `class StudentController extends Controller\n{
    public function index()\n    {\n        return "Student List";\n    }\n
    public function show()\n    {\n        return "Student Details";\n    }
}`},
                        {description: 'Routes', code: `use App\\Http\\Controllers\\StudentController;\n
Route::get('/students',        [StudentController::class, 'index']);
Route::get('/student-details', [StudentController::class, 'show']);`}
                    ], 
                    outputExampleWithURLs: [
                        {url: '/students', outputHTML: <>Student List</>},
                        {url: '/student-details', outputHTML: <>Student Details</>}
                    ],
                    explanation: <>Both methods belong to the same controller but handle different routes. The `StudentController` contains two methods:<ul>
                        <li>`index()` displays the student list.</li>
                        <li>`show()` displays student details.</li>
                    </ul></>,
                }
            }, {
                title: 'B. Single Action Controller (Invokable Controller)', definition: 'A single-action controller is a controller designed to handle one specific task. It uses PHP\'s `__invoke()` method.', example: {
                    syntax: {codeSyntax: `class ControllerName extends Controller\n{\n    public function __invoke()\n    {\n        // Code\n    }\n}`},
                    codeExamples: [
                        {description: 'Creating the controller', code: `php artisan make:controller WelcomeController --invokable`},
                        {description: 'File: `WelcomeController.php`', code: `<?php\n\nnamespace App\\Http\\Controllers;\n
class WelcomeController extends Controller\n{\n    public function __invoke()\n    {\n        return "Welcome to Laravel!";\n    }\n}`},
                        {description: 'Route', code: `use App\\Http\\Controllers\\WelcomeController;\n\nRoute::get('/welcome', WelcomeController::class);`}
                    ], 
                    outputExample: {outputHTML: <>Welcome to Laravel!</>},
                    explanations: [
                        '`__invoke()` is a special PHP method called when an object is invoked like a function.',
                        '`WelcomeController::class` connects the route directly to the controller.',
                        'No method name needs to be specified in the route.',
                        'Single-action controllers are useful when a controller performs only one particular operation.'
                    ]
                }
            }, {
                title: 'C. Resource Controller', definitions: [
                    'A Resource Controller is a controller that contains predefined methods for performing CRUD (Create, Read, Update, Delete) operations.',
                    'CRUD operations are commonly used when managing database records.'
                ], example: {
                    codeExamples: [
                        {description: 'Creating a Resource Controller', code: `php artisan make:controller StudentController --resource`},
                        {description: 'Laravel generates a controller with these seven methods', code: `<?php\n
namespace App\\Http\\Controllers;\n
use Illuminate\\Http\\Request;\n
class StudentController extends Controller
{
    public function index()\n    {\n        return "Display all students";\n    }\n
    public function create()\n    {\n        return "Show student form";\n    }\n
    public function store(Request $request)\n    {\n        return "Save student";\n    }\n
    public function show(string $id)\n    {\n        return "Display student ID: " . $id;\n    }\n
    public function edit(string $id)\n    {\n        return "Edit student ID: " . $id;\n    }\n
    public function update(Request $request, string $id)\n    {\n        return "Update student ID: " . $id;\n    }\n
    public function destroy(string $id)\n    {\n        return "Delete student ID: " . $id;\n    }
}`},
                        {description: 'Resource route', code: `use App\\Http\\Controllers\\StudentController;\n\nRoute::resource('students', StudentController::class);`}
                    ]
                }, tables: [{
                    caption: 'Seven Resource Controller Methods',
                    equalWidth: true, rowHeaders: true, th: ['Method', 'HTTP verb', 'Purpose'], td: [
                        ["index()", "GET", "Display all records."],
                        ["create()", "GET", "Display the creation form."],
                        ["store()", "POST", "Save a new record."],
                        ["show()", "GET", "Display a specific record."],
                        ["edit()", "GET", "Display the editing form."],
                        ["update()", "PUT/PATCH", "Update an existing record."],
                        ["destroy()", "DELETE", "Delete a record."]
                    ],
                }, {
                    caption: 'Example outputs',
                    equalWidth: true, rowHeaders: true, th: ['URL', 'Method', 'Expected output'], td: [
                        ["/students", "GET", "Display all students"],
                        ["/students/create", "GET", "Show student form"],
                        ["/students", "POST", "Save student"],
                        ["/students/5", "GET", "Display student ID: 5"],
                        ["/students/5/edit", "GET", "Edit student ID: 5"],
                        ["/students/5", "PUT", "Update student ID: 5"],
                        ["/students/5", "DELETE", "Delete student ID: 5"]
                    ], explanations: [
                        'The `Route::resource()` method automatically registers the seven standard resource routes.',
                        'Instead of defining each route manually, Laravel generates the routes based on the resource name and controller.'
                    ]
                }]
            }, {
                title: 'API Resource Controller', definition: 'An API Resource Controller handles CRUD operations for API-based applications. It excludes the `create()` and `edit()` routes because API clients generally exchange data rather than display HTML forms.', example: {
                    codeExamples: [
                        {description: 'Creating an API Controller', code: `php artisan make:controller StudentController --api`},
                        {description: 'Route syntax', code: `use App\\Http\\Controllers\\StudentController;\n\nRoute::apiResource('students', StudentController::class);`,
                            explanations: [
                                '**index()** - GET - Retrieve all students.',
                                '**show()** - GET - Retrieve one student.',
                                '**store()** - POST - Create a student.',
                                '**update()** - PUT/PATCH - Update a student.',
                                '**destroy()** - DELETE - Delete a student.'
                            ]
                        }, 
                        {code: `public function index()\n{\n    return response()->json([\n        'students' => [\n            'John',\n            'Mary',\n            'Alex'\n        ]\n    ]);\n}`}
                    ],
                    outputExample: {outputCode: `{\n    "students": [\n        "John",\n        "Mary",\n        "Alex"\n    ]\n}`},
                    explanations: [
                        '`response()->json()` creates a JSON HTTP response.',
                        '`students` is the response key.',
                        'The array contains the student names.',
                        'The `apiResource()` route is useful for applications that communicate with mobile apps, frontend frameworks, and other API clients.'
                    ]
                }
            }
        ]
    }, {
        title: 'Common Controller Methods and Syntaxes', definition: 'The following methods are commonly used when developing Laravel applications.', lists: [
            {
                title: 'A. `index()` – Display All Records', definition: 'Displays a list of records or information.', example: {
                    syntax: {codeSyntax: `public function index()\n{\n    return view('view_name');\n}`},
                    codeExample: {code: `public function index()\n{\n    return "List of Students";\n}`},
                    outputExample: {outputHTML: <>List of Students</>},
                    explanation: "The `index()` method commonly serves as the main listing page of a resource."
                }
            }, {
                title: 'B. `create()` – Display a Creation Form', definition: 'Displays a form where users can enter information for a new record.', example: {
                    codeExample: {code: `public function create()\n{\n    return view('students.create');\n}`},
                    outputExample: {description: 'A student registration form rendered from', outputCode: 'resources/views/students/create.blade.php'},
                    explanation: "The `view()` function loads a Blade template and returns it as an HTTP response."
                }
            }, {
                title: 'C. `store()` – Save New Records', definition: 'Processes submitted information and saves a new record, usually into a database.', example: {
                    codeExamples: [
                        {code: `public function store(Request $request)\n{\n    $name = $request->input('name');\n\n    return "Student saved: " . $name;\n}`},
                        {description: 'Sample input', code: `name = John`}
                    ], 
                    outputExample: {outputHTML: <>Student saved: John</>},
                    explanation: "The Request object retrieves the submitted name and the controller returns a confirmation message."
                }
            }, {
                title: 'D. `show()` – Display a Specific Record', definition: 'Displays information about a particular record.', example: {
                    codeExample: {code: `public function show(string $id)\n{\n    return "Student ID: " . $id;\n}`},
                    outputExampleWithURL: {url: '/students/10', outputHTML: <>Student ID: 10</>},
                    explanation: "The `$id` parameter receives the value from the route URL."
                }
            }, {
                title: 'E. `edit()` – Display an Editing Form', definition: 'Displays a form containing existing information that users can modify.', example: {
                    codeExample: {code: `public function edit(string $id)\n{\n    return "Editing Student ID: " . $id;\n}`},
                    outputExampleWithURL: {url: '/students/10/edit', outputHTML: <>Editing Student ID: 10</>},
                    explanation: "The method identifies the student whose information will be edited."
                }
            }, {
                title: 'F. `update()` – Modify Existing Records', definition: 'Processes submitted information to update an existing record.', example: {
                    codeExamples: [
                        {code: `public function update(Request $request, string $id)\n{\n    $name = $request->input('name');\n\n    return "Student " . $id . " updated to " . $name;\n}`},
                        {description: 'Sample input', code: `id = 10\nname = Mary`}
                    ], 
                    outputExample: {outputHTML: <>Student 10 updated to Mary</>},
                    explanation: "The method receives the record ID and the new name from the request."
                }
            }, {
                title: 'G. `destroy()` – Delete a Record', definition: 'Handles the deletion of a particular record.', example: {
                    codeExample: {code: `public function destroy(string $id)\n{\n    return "Student " . $id . " deleted";\n}`},
                    outputExampleWithURL: {url: '/students/10', outputHTML: <>Student 10 deleted</>},
                    explanation: "The method receives the record ID and handles its deletion. This example only displays a message; it does not actually delete a database record."
                }
            }, 
        ]
    }, {
        title: 'Returning Responses from Controllers', definition: 'A controller can return different types of responses depending on the application\'s requirements.', lists: [
            {
                title: 'A. Return a String', example: {
                    syntax: {codeSyntax: `return "Hello World";`},
                    outputExample: {outputHTML: <>Hello World</>}
                }
            }, {
                title: 'B. Return a View', example: {
                    syntax: {codeSyntax: `return view('view_name');`},
                    codeExample: {code: `return view('welcome');`},
                    explanation: "The browser displays the HTML content defined in `resources/views/welcome.blade.php`."
                }
            }, {
                title: 'C. Return a View with Data', example: {
                    syntax: {codeSyntax: `return view('view_name', [\n    'variable' => $value\n]);`},
                    codeExamples: [
                        {description: 'Controller', code: `public function index()\n{\n    return view('students.index', [\n        'name' => 'John'\n    ]);\n}`},
                        {description: 'Blade view: `resources/views/students/index.blade.php`', code: `<h1>Student Name: {{ $name }}</h1>`}
                    ], 
                    outputExample: {outputHTML: <>Student Name: John</>},
                    explanation: "The controller passes the `$name` variable to the view. Blade displays its value using `{{ $name }}`."
                }
            }, {
                title: 'D. Return JSON', example: {
                    syntax: {codeSyntax: `return response()->json([\n    'key' => 'value'\n]);`},
                    codeExample: {code: `public function index()\n{\n    return response()->json([\n        'message' => 'Successfully retrieved students'\n    ]);\n}`},
                    outputExample: {outputCode: `{\n    "message": "Successfully retrieved students"\n}`},
                }
            }, {
                title: 'E. Redirect to Another Route', example: {
                    syntax: {codeSyntax: `return redirect('/url');`},
                    codeExample: {code: `public function store()\n{\n    return redirect('/students');\n}`, explanation: 'The browser is redirected to: /students'},
                }
            }, {
                title: 'F. Redirect with a Success Message', example: {
                    syntax: {codeSyntax: `return redirect('/url')->with('key', 'message');`},
                    codeExamples: [
                        {code: `public function store()\n{\n    return redirect('/students')\n        ->with('success', 'Student saved successfully!');\n}`},
                        {description: 'The browser redirects to `/students`, with a flash message available in the session. (Blade)', code: `@if (session('success'))\n    {{ session('success') }}\n@endif`}
                    ], 
                    outputExample: {description: 'Displayed message', outputHTML: <>Student saved successfully!</>}
                }
            }, 
        ]
    }, {
        title: 'Passing Parameters to Controllers', definition: 'Controller methods can receive parameters from routes. These parameters allow controllers to identify which information or record should be processed.', lists: [
            {
                title: 'A. Route Parameter', definition: 'A route parameter is a variable value included in a URL and passed to a controller method.', example: {
                    syntax: {codeSyntax: `Route::get('/students/{id}', [StudentController::class, 'show']);`},
                    codeExample: {description: 'Controller', code: `public function show($id)\n{\n    return "Student ID: " . $id;\n}`},
                    outputExampleWithURL: {url: 'http://localhost:8000/students/25', outputHTML: <>Student ID: 25</>},
                    explanations: ['`{id}` defines a dynamic route parameter.', '`$id` receives the parameter value.', 'Laravel passes `25` to the `show()` method.']
                }
            }, {
                title: 'B. Multiple Route Parameters', example: {
                    syntax: {codeSyntax: `Route::get('/students/{id}/{name}', [\n    StudentController::class,\n    'show'\n]);`},
                    codeExample: {code: `public function show($id, $name)\n{\n    return "ID: $id, Name: $name";\n}`},
                    outputExampleWithURL: {url: '/students/25/John', outputHTML: <>ID: 25, Name: John</>},
                    explanation: "Laravel passes the route parameters to the controller method in the same order as they appear in the route definition."
                }
            }, {
                title: 'C. Optional Route Parameters', definition: 'Optional parameters allow a route to work whether or not a particular parameter is supplied.', example: {
                    syntax: {codeSyntax: `Route::get('/students/{name?}', [\n    StudentController::class,\n    'show'\n]);`},
                    codeExample: {code: `public function show($name = 'Guest')\n{\n    return "Welcome " . $name;\n}`},
                    outputExampleWithURLs: [
                        {url: '/students', outputHTML: <>Welcome Guest</>},
                        {url: '/students/John', outputHTML: <>Welcome John</>}
                    ],
                    explanation: "The `?` makes the route parameter optional, while the default value `Guest` is used when no name is provided."
                }
            }, 
        ]
    }, {
        title: 'Dependency Injection in Controllers', definitions: [
            'Dependency Injection (DI) is a technique that allows Laravel to automatically provide the objects or services a controller needs.',
            'It reduces the need to manually create dependencies inside controller methods.'
        ], lists: [
            {
                title: 'A. Request Injection', example: {
                    syntax: {codeSyntax: `public function store(Request $request)\n{\n    // Process request\n}`},
                    codeExamples: [
                        {code: `use Illuminate\\Http\\Request;\n\npublic function store(Request $request)\n{\n    $name = $request->input('name');\n\n    return "Welcome " . $name;\n}`},
                        {description: 'Sample input', code: `name = John`}
                    ],
                    outputExample: {outputHTML: <>Welcome John</>},
                    explanations: [
                        '`Request` identifies Laravel\'s HTTP Request class.',
                        '`$request` receives the request object.',
                        'Laravel automatically injects the object into the method.',
                        '`input(\'name\')` retrieves the submitted name.'
                    ]
                }
            }, {
                title: 'B. Constructor Injection', definition: 'Constructor Injection allows a controller to receive its required dependencies through its constructor.', example: {
                    syntax: {codeSyntax: `public function __construct(DependencyClass $dependency)\n{\n    $this->dependency = $dependency;\n}`},
                    codeExample: {code: `class UserController extends Controller
{
    protected $repository;\n
    public function __construct(UserRepository $repository)\n    {\n        $this->repository = $repository;\n    }\n
    public function index()\n    {\n        return $this->repository->getAllUsers();\n    }
}`},
                    explanations: [
                        '`__construct()` is the PHP constructor method.',
                        '`UserRepository` is the required dependency.',
                        '`$repository` receives the injected object.',
                        '`$this->repository` stores the object for use in other controller methods.',
                        '`getAllUsers()` represents a method provided by the repository.',
                        'The Laravel service container resolves controller dependencies automatically when they are properly registered or otherwise resolvable.'
                    ]
                }
            }, 
        ]
    }, {
        title: 'Model Binding in Controllers', definitions: [
            'Route Model Binding is a Laravel feature that automatically retrieves a model record based on a route parameter.',
            'Instead of manually searching for a record using its ID, Laravel can inject the corresponding model object into a controller method.'
        ], example: {
            syntax: {codeSyntax: `Route::get('/students/{student}', [\n    StudentController::class,\n    'show'\n]);`},
            codeExamples: [
                {description: 'Controller', code: `use App\\Models\\Student;\n\npublic function show(Student $student)\n{\n    return $student->name;\n}`},
                {description: 'Sample database record', code: `| id | name |\n| -- | ---- |\n| 1  | John |\n| 2  | Mary |\n| 3  | Alex |`}
            ], outputExampleWithURL: {url: '/students/2', outputHTML: <>Mary</>}, explanations: [
                'The user visits `/students/2`.',
                'Laravel identifies the `{student}` parameter.',
                'Laravel searches for a Student record with ID `2`.',
                'The matching model is injected into `$student`.',
                '`$student->name` retrieves the student\'s name. (If the record does not exist, Laravel normally returns a 404 response.)'
            ]
        }
    }, {
        title: 'Middleware in Controllers', definitions: [
            'Middleware is a mechanism that filters or examines incoming HTTP requests before they reach the controller or its action.',
            'It is commonly used for authentication, authorization, and request filtering.',
            'For example, an application may require users to log in before accessing a dashboard.'
        ], lists: [
            {
                title: 'A. Applying Middleware to a Route', example: {
                    syntax: {codeSyntax: `Route::get('/dashboard', [\n    DashboardController::class,\n    'index'\n])->middleware('auth');`, explanations: [
                        '`Route::get()` defines the route.',
                        '`/dashboard` is the URL.',
                        '`DashboardController::class` identifies the controller.',
                        '`index` identifies the controller method.',
                        '`middleware(\'auth\')` requires authentication.'
                    ]},
                    explanation: <>Expected behavior:<ul>
                        <li>Authenticated users can access the dashboard.</li>
                        <li>Unauthenticated users are redirected to the login page or otherwise handled according to the application's authentication configuration.</li>
                    </ul></>
                }
            }, {
                title: 'B. Applying Middleware to Resource Routes', example: {
                    codeExample: {code: `Route::resource('students', StudentController::class)\n    ->middleware('auth');`},
                    explanation: "The authentication middleware is applied to all routes registered by this resource declaration."
                }
            }, 
        ]
    }, {
        title: 'Controller Artisan Command Cheat Sheet', definition: 'Artisan provides several commands for creating and inspecting controllers.', table: {
            equalWidth: true, rowHeaders: true, th: ['Command', 'Description'], td: [
                ["php artisan make:controller UserController", "Creates a basic controller."],
                ["php artisan make:controller UserController --resource", "Creates a resource controller."],
                ["php artisan make:controller UserController --api", "Creates an API resource controller."],
                ["php artisan make:controller UserController --invokable", "Creates a single-action controller."],
                ["php artisan make:controller UserController --model=User --resource", "Creates a resource controller configured for a model."],
                ["php artisan make:controller UserController --model=User --resource --requests", "Generates a resource controller and Form Request classes for storage and update."],
                ["php artisan route:list", "Displays registered application routes."]
            ]
        }, lists: [{example: {
            codeExample: {code: `php artisan route:list`},
            outputExample: {outputCode: `GET|HEAD   students\nPOST       students\nGET|HEAD   students/create\nGET|HEAD   students/{student}\nGET|HEAD   students/{student}/edit\nPUT|PATCH  students/{student}\nDELETE     students/{student}`},
            explanation: 'The command displays the application\'s registered routes, including their HTTP methods, URLs, and associated actions.'
        }}]
    }, {
        title: 'Complete Laravel Controller Example', definitions: [
            '**Scenario:** Create a simple Student Management application that displays student information and accepts new student registrations.',
            'This example demonstrates the connection between routes, controllers, requests, and Blade views.'
        ], lists: [
            {
                header: 'Step 1: Create the controller', example: {
                    codeExample: {code: `php artisan make:controller StudentController`},
                }
            }, {
                header: 'Step 2: Create the routes', example: {
                    codeExample: {description: 'File: `routes/web.php`', code: `use Illuminate\\Support\\Facades\\Route;\nuse App\\Http\\Controllers\\StudentController;\n
Route::get('/students', [StudentController::class, 'index']);\n
Route::get('/register', [StudentController::class, 'create']);\n
Route::post('/register', [StudentController::class, 'store']);`},
                    explanations: [
                        '`/students` displays the student list.',
                        '`/register` displays the registration form.',
                        'POST `/register` processes submitted registration information.'
                    ]
                }
            }, {
                header: 'Step 3: Write the controller', example: {
                    codeExample: {
                        description: 'File: `app/Http/Controllers/StudentController.php`',
                        code: `<?php\n
namespace App\\Http\\Controllers;\n
use Illuminate\\Http\\Request;\n
class StudentController extends Controller
{
    public function index()
    {
        $students = [\n            'John',\n            'Mary',\n            'Alex'\n        ];\n
        return view('students.index', [\n            'students' => $students\n        ]);
    }

    public function create()
    {
        return view('students.create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([\n            'name' => 'required|string',\n            'email' => 'required|email'\n        ]);\n
        return view('students.success', [\n            'student' => $validated\n        ]);
    }
}`
                    }, explanations: [
                        '**`index()`** - Prepares the student list.',
                        '**`$students`** - Stores sample student names.',
                        '**`view()`** - Loads a Blade template.',
                        '**`create()`** - Displays the registration form.',
                        '**`store()`** - Processes submitted information.',
                        '**`Request $request`** - Receives the incoming HTTP request.',
                        '**`validate()`** - Checks the submitted information.',
                        '**`$validated`** - Stores validated data.'
                    ]
                }
            }, {
                header: 'Step 4: Create the student list view', example: {
                    codeExample: {
                        description: 'File: `resources/views/students/index.blade.php`', code: `<!DOCTYPE html>
<html>
<head>
    <title>Student List</title>
</head>
<body>
    <h1>Student List</h1>

    @foreach ($students as $student)
        <p>{{ $student }}</p>
    @endforeach
</body>
</html>`
                    },
                    outputExample: {outputHTML: <><h1>Student List</h1><ul><li>John</li><li>Mary</li><li>Alex</li></ul></>},
                    explanation: 'The `@foreach` directive loops through the `$students` array and displays each student\'s name.'
                }
            }, {
                header: 'Step 5: Create the registration form', example: {
                    codeExample: {
                        description: 'File: `resources/views/students/create.blade.php`',
                        code: `<!DOCTYPE html>
<html>
<head>
    <title>Student Registration</title>
</head>
<body>
    <h1>Register Student</h1>
    <form action="/register" method="POST">
        @csrf

        <label>Name:</label>
        <input type="text" name="name">
        <br><br>

        <label>Email:</label>
        <input type="email" name="email">
        <br><br>

        <button type="submit">Register</button>
    </form>
</body>
</html>`
                    }, explanations: [
                        '`action="/register"` identifies the destination route.',
                        '`method="POST"` submits the form using POST.',
                        '`@csrf` provides CSRF protection.',
                        '`name="name"` and `name="email"` identify the form inputs.'
                    ]
                }
            }, {
                header: 'Step 6: Create the success view', example: {
                    codeExample: {
                        description: 'File: `resources/views/students/success.blade.php`',
                        code: `<!DOCTYPE html>
<html>
<head>
    <title>Registration Success</title>
</head>
<body>
    <h1>Registration Successful!</h1>
    <p>Name: {{ $student['name'] }}</p>
    <p>Email: {{ $student['email'] }}</p>
</body>
</html>`
                    }
                }
            }, {
                header: 'Step 7: Test the application', example: {
                    codeExample: {
                        description: 'Sample submitted information',
                        code: `| Field | Value           |\n| ----- | --------------- |\n| Name  | John            |\n| Email | john\@gmail.com |`
                    }, outputExample: {outputHTML: <><h1>Registration Successful!</h1><p>Name: John</p><p>Email: john@gmail.com</p></>},
                    explanations: [
                        '1. The user visits `/register`.',
                        '2. Laravel matches the GET route.',
                        '3. The `create()` method displays the registration form.',
                        '4. The user enters their name and email.',
                        '5. The browser submits the form through POST.',
                        '6. Laravel calls the `store()` method.',
                        '7. The Request object retrieves the submitted information.',
                        '8. Laravel validates the information.',
                        '9. The controller passes the validated data to the success view.',
                        '10. The browser displays the registration confirmation.',
                        '**Important:** This demonstration does not save the student to a database. It only validates the submitted data and displays it. Actual database storage would require a Student model and a database table.'
                    ]
                }
            }
        ]
    }, {
        title: 'Laravel Controller Quick Reference Table', definition: 'This table summarizes the most important controller concepts and syntax.',
        table: {
            equalWidth: true, rowHeaders: true, th: ['Concept', 'Syntax / Command', 'Purpose'], td: [
                ["Create controller", "php artisan make:controller UserController", "Generate controller"],
                ["Basic controller", "class UserController extends Controller", "Declare controller"],
                ["Controller method", "public function index()", "Define an action"],
                ["Single-action controller", "public function __invoke()", "Handle one action"],
                ["Resource controller", "--resource", "Generate CRUD methods"],
                ["API controller", "--api", "Generate API CRUD methods"],
                ["Display view", "return view('welcome')", "Return Blade view"],
                ["Pass data to view", "return view('users', ['name' => 'John'])", "Transfer data"],
                ["Return string", "return \"Hello\"", "Return text"],
                ["Return JSON", "response()->json([...])", "Return JSON"],
                ["Redirect", "redirect('/users')", "Redirect browser"],
                ["Request injection", "store(Request $request)", "Receive request data"],
                ["Route parameter", "show($id)", "Receive URL parameter"],
                ["Model binding", "show(User $user)", "Automatically retrieve model"],
                ["Connect route", "Route::get('/users', [UserController::class, 'index'])", "Connect route to controller"],
                ["Middleware", "->middleware('auth')", "Protect routes"],
                ["List routes", "php artisan route:list", "Inspect registered routes"]
            ]
        }
    }, {
        title: 'Important Differences Between Controllers', table: {
            equalWidth: true, rowHeaders: true, th: ['Controller type', 'Main characteristic', 'Common use'], td: [
                ["Basic Controller", "Contains multiple custom methods", "General application logic"],
                ["Single-Action Controller", "Uses `__invoke()`", "One specific operation"],
                ["Resource Controller", "Contains seven CRUD methods", "Database resource management"],
                ["API Resource Controller", "Contains five CRUD methods", "REST API development"]
            ]
        }
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'A Controller is a PHP class that handles incoming HTTP requests and application logic.',
            'Controllers are stored in `app/Http/Controllers/` by default.',
            '`php artisan make:controller` creates a new controller.',
            'Routes connect URLs to controller methods.',
            '`index()`, `create()`, `store()`, `show()`, `edit()`, `update()`, and `destroy()` are the seven standard resource controller methods.',
            '`__invoke()` is used for single-action controllers.',
            '`Route::resource()` automatically generates standard CRUD routes.',
            '`Route::apiResource()` generates API-oriented CRUD routes.',
            'Dependency Injection allows Laravel to automatically provide required objects.',
            'Model Binding automatically retrieves database records based on route parameters.',
            'Controllers can return views, strings, JSON responses, and redirects.',
            'Middleware can protect controller routes and restrict access.'
        ]
    }, {
        title: 'References and Further Reading', references: [
            '[Laravel 13 – Controllers](https://laravel.com/php/docs/13.x/controllers?utm_source=chatgpt.com) – Controller definitions, basic controllers, invokable controllers, resource controllers, and dependency injection.',
            '[Laravel 13 – Routing](https://laravel.com/php/docs/routing?utm_source=chatgpt.com) – Route definitions and connecting routes to controllers.',
            '[Laravel Documentation – Controller Source on GitHub](https://github.com/laravel/docs/blob/13.x/controllers.md?utm_source=chatgpt.com) – Additional controller examples and implementation details.'
        ]
    }
]

/*
Version note: This guide follows Laravel 13.x documentation as of December 2026. Some syntax and features may differ in older Laravel versions.

**Recommended next research topic: Laravel Model Cheat Sheet.**

Studying Models next will complete an important part of the Laravel MVC architecture:

- **Model** – Handles database-related data and operations.
- **View** – Displays information to users.
- **Controller** – Processes requests and coordinates application logic.

Understanding how these three components work together is essential when building Laravel applications.
*/