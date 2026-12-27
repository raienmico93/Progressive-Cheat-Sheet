import { type Components } from "../../../../components/Documentation"

export const LaravelRouting: Components[] = [
    {
        title: 'What is Laravel Routing?', definitions: [
            '**Laravel Routing** is the process of defining how an application responds to incoming HTTP requests based on their URL (URI) and HTTP method.',
            'In Laravel, routing determines which function, controller method, or application action should execute when a user visits a particular URL or sends a request.'
        ], example: {description: 'For example, when a user visits', codeExample: {code: `http://localhost:8000/about`}}, lists: [
            {
                definition: 'Laravel checks its registered routes to find one that matches the requested URL and HTTP method. If a matching route exists, Laravel executes its assigned action. Purpose of Laravel Routing:',
                definitions: [
                    'Directs incoming requests to the appropriate application functionality.',
                    'Connects URLs to controller methods.',
                    'Handles different HTTP methods.',
                    'Passes parameters through URLs.',
                    'Organizes application navigation.',
                    'Applies middleware for authentication and other request controls.'
                ]
            }
        ]
    }, {
        title: 'Location of Laravel Route Files', definition: 'Laravel stores route definitions inside the `routes` directory.', table: {
            equalWidth: true, rowHeaders: true, th: ['Route file', 'Description'], td: [
                ["`routes/web.php`", "Defines routes for web applications."],
                ["`routes/api.php`", "Defines stateless API routes when API routing is installed."],
                ["`routes/console.php`", "Defines console commands and console-related functionality."],
                ["`routes/channels.php`", "Defines broadcasting channel authorization routes when broadcasting is configured."]
            ], explanations: [
                '`web.php` uses the `web` middleware group, which provides session state and CSRF protection.',
                '`api.php` uses the `api` middleware group and automatically applies the `/api` URI prefix by default.',
                'In a fresh Laravel installation, API routing may need to be installed using an Artisan command.'
            ]
        }, lists: [
            {example: {codeExample: {code: `php artisan install:api`}, explanation: 'This installs Laravel Sanctum and creates the API route file.'}}
        ]
    }, {
        title: 'Basic Laravel Routing Syntax', definition: 'A basic route consists of an HTTP method, a URI, and an action that determines what Laravel should execute when the route is accessed.', example: {
            syntax: {codeSyntax: `Route::httpMethod('uri', function () {\n    // Statements to execute\n});`}, 
            codeExample: {
                description: 'File: `routes/web.php`',
                code: `use Illuminate\\Support\\Facades\\Route;\n\nRoute::get('/hello', function () {\n    return 'Hello World!';\n});`,
                explanations: [
                    '**`Route`** - Laravel routing facade used to define routes.',
                    '**`::`** - PHP scope resolution operator.',
                    '**`get()`** - Specifies the HTTP GET method.',
                    '**`\'/hello\'`** - URI that identifies the route.',
                    '**`function()`** - Anonymous function or closure.',
                    '**`return`** - Sends the resulting response.',
                    '**`\'Hello World!\'`** - Text returned to the browser.'
                ]
            }, outputExamples: [
                {description: 'When the user visits', outputCode: 'http://localhost:8000/hello'},
                {description: 'The browser displays', outputHTML: <>Hello World!</>}
            ]
        }
    }, {
        title: 'HTTP Methods in Laravel Routing', definitions: [
            'HTTP methods specify the type of operation a client wants to perform when communicating with a web application.',
            'Laravel provides different routing methods for handling different HTTP verbs.'
        ], lists: [
            {
                title: 'A. GET Route', definition: 'A GET route retrieves or displays information from an application.', example: {
                    syntax: {codeSyntax: `Route::get('/uri', function () {\n    return 'Response';\n});`},
                    codeExample: {code: `Route::get('/students', function () {\n    return 'Student List';\n});`},
                    outputExampleWithURL: {url: '/students', outputCode: `Student List`},
                    explanation: "When a user visits `/students`, Laravel executes the closure and displays `Student List`."
                }
            }, {
                title: 'B. POST Route', definition: 'A POST route handles requests that submit data to an application, commonly for creating new records.', example: {
                    syntax: {codeSyntax: `Route::post('/uri', function () {\n    return 'Response';\n});`},
                    codeExample: {code: `Route::post('/students', function () {\n    return 'Student successfully registered!';\n});`},
                    outputExampleWithURL: {url: '/students', outputCode: `Student successfully registered!`},
                    explanations: [
                        'When a POST request is sent to `/students`, Laravel executes the assigned closure.',
                        'Note that the example returns a message only; it does not actually save a student to a database.'
                    ]
                }
            }, {
                title: 'C. PUT Route', definition: 'A PUT route is commonly used to replace an existing resource with updated information.', example: {
                    syntax: {codeSyntax: `Route::put('/uri', function () {\n    return 'Response';\n});`},
                    codeExample: {code: `Route::put('/students/1', function () {\n    return 'Student record replaced successfully!';\n});`},
                    outputExampleWithURL: {url: '/students/1', outputCode: `Student record replaced successfully!`},
                    explanation: "This route handles a PUT request targeting student record `1`."
                }
            }, {
                title: 'D. PATCH Route', definition: 'A PATCH route is commonly used to partially update an existing resource.', example: {
                    syntax: {codeSyntax: `Route::patch('/uri', function () {\n    return 'Response';\n});`},
                    codeExample: {code: `Route::patch('/students/1', function () {\n    return 'Student information updated!';\n});`},
                    outputExampleWithURL: {url: '/student/1', outputCode: `Student information updated!`},
                    explanation: "This route handles a partial update request for student record `1`."
                }
            }, {
                title: 'E. DELETE Route', definition: 'A DELETE route handles requests to remove a specified resource.', example: {
                    syntax: {codeSyntax: `Route::delete('/uri', function () {\n    return 'Response';\n});`},
                    codeExample: {code: `Route::delete('/students/1', function () {\n    return 'Student deleted successfully!';\n});`},
                    outputExampleWithURL: {url: '/students/1', outputCode: `Student deleted successfully!`},
                    explanation: "This route handles a DELETE request targeting student record `1`. The example returns a message without performing an actual database deletion."
                }
            }, {
                title: 'HTTP Method Summary', table: {
                    equalWidth: true, rowHeaders: true, th: ['HTTP method', 'Main purpose', 'Example URI'], td: [
                        ["GET", "Retrieve information", "`/students`"],
                        ["POST", "Submit or create information", "`/students`"],
                        ["PUT", "Replace a resource", "`/students/1`"],
                        ["PATCH", "Partially update a resource", "`/students/1`"],
                        ["DELETE", "Delete a resource", "`/students/1`"],
                        ["OPTIONS", "Retrieve communication options", "`/students`"]
                    ], explanation: 'Laravel also supports `Route::match()`, `Route::any()`, and `Route::query()` for specialized routing requirements.'
                }
            }
        ]
    }, {
        title: 'Routing Using Multiple HTTP Methods', definition: 'Laravel allows a route to respond to multiple HTTP methods or all supported HTTP methods.', lists: [
            {
                title: 'A. `Route::match()`', definition: 'Registers a route that accepts only the specified HTTP methods.', example: {
                    syntax: {codeSyntax: `Route::match(['GET', 'POST'], '/uri', function () {\n    return 'Response';\n});`},
                    codeExample: {code: `Route::match(['get', 'post'], '/contact', function () {\n    return 'Contact Page';\n});`},
                    outputExampleWithURL: {url: '/contact', outputCode: `Contact Page`},
                    explanation: "The `/contact` route accepts both GET and POST requests."
                }
            }, {
                title: 'B. `Route::any()', definition: 'Registers a route that accepts any HTTP method supported by Laravel\'s router.', example: {
                    syntax: {codeSyntax: `Route::any('/uri', function () {\n    return 'Response';\n});`},
                    codeExample: {code: `Route::any('/test', function () {\n    return 'Request received!';\n});`},
                    outputExampleWithURL: {url: '/test', outputCode: `Request received!`},
                    explanations: [
                        'The `/test` route can respond to different HTTP methods, including GET, POST, PUT, PATCH, and DELETE.',
                        '**Important:** Avoid using `any()` unnecessarily. Specific HTTP methods make application behavior easier to understand and control.'
                    ]
                }
            }
        ]
    }, {
        title: 'Route Parameters', definitions: [
            'Route parameters are variables placed inside a URL that allow Laravel to receive dynamic values from the requested URI.',
            'They are enclosed in curly braces `{}`.',
            'There are two common types of route parameters.'
        ], lists: [
            {
                title: 'A. Required Parameters', definition: 'A required parameter is a URL value that must be provided for the route to match.', example: {
                    syntax: {codeSyntax: `Route::get('/users/{id}', function ($id) {\n    return $id;\n});`},
                    codeExample: {code: `Route::get('/students/{id}', function ($id) {\n    return 'Student ID: ' . $id;\n});`},
                    outputExampleWithURL: {url: 'http://localhost:8000/students/25', outputCode: `Student ID: 25`},
                    explanations: [
                        '`/students/` is the fixed URI segment.',
                        '`{id}` is the dynamic route parameter.',
                        '`$id` receives the value from the URL.',
                        '`return` displays the resulting response.'
                    ]
                }
            }, {
                title: 'B. Multiple Required Parameters', definition: 'Laravel allows a route to contain multiple parameters to retrieve several dynamic values from a URL.', example: {
                    syntax: {codeSyntax: `Route::get('/users/{id}/posts/{postId}', function ($id, $postId) {\n    // Statements\n});`},
                    codeExample: {code: `Route::get('/students/{id}/grades/{grade}', function ($id, $grade) {\n    return "Student: $id, Grade: $grade";\n});`},
                    outputExampleWithURL: {url: 'http://localhost:8000/students/25/grades/A', outputCode: `Student: 25, Grade: A`},
                    explanation: "Laravel passes the first route parameter to `$id` and the second to `$grade`, following their order in the URI."
                }
            }, {
                title: 'C. Optional Parameters', definition: 'An optional parameter is a route parameter that may or may not be included in the URL.', example: {
                    syntax: {codeSyntax: `Route::get('/users/{name?}', function ($name = 'Guest') {\n    return $name;\n});`},
                    codeExample: {code: `Route::get('/welcome/{name?}', function ($name = 'Visitor') {\n    return 'Welcome, ' . $name . '!';\n});`},
                    outputExampleWithURLs: [
                        {description: 'Output 1: With a parameter', url: 'http://localhost:8000/welcome/John', outputCode: `Welcome, John!`},
                        {description: 'Output 2: Without a parameter', url: 'http://localhost:8000/welcome', outputCode: `Welcome, Visitor!`}
                    ],
                    explanations: [
                        '`{name?}` makes the route parameter optional.',
                        '`$name = \'Visitor\'` provides a default value.',
                        'If the URL does not contain a name, Laravel uses `Visitor`.'
                    ]
                }
            }, {
                title: 'D. Route Constraints Using `where()`', definitions: [
                    'Route constraints restrict the values that a route parameter can accept.',
                    'Laravel uses regular expressions to define these restrictions.'
                ], example: {
                    syntax: {codeSyntax: `Route::get('/users/{id}', function ($id) {\n    return $id;\n})->where('id', '[0-9]+');`},
                    codeExample: {code: `Route::get('/students/{id}', function ($id) {\n    return 'Student ID: ' . $id;\n})->where('id', '[0-9]+');`},
                    outputExampleWithURLs: [
                        {description: 'Output 1: Valid parameter', url: 'http://localhost:8000/students/25', outputCode: `Student ID: 25`},
                        {description: 'Output 2: Invalid parameter', url: 'http://localhost:8000/students/John', outputCode: `404 Not Found`}
                    ],
                    explanations: [
                        '`where()` defines a restriction for the parameter.',
                        '`\'id\'` identifies the parameter being restricted.',
                        '`\'[0-9]+\'` allows one or more numeric digits.',
                        'If the parameter does not satisfy the condition, the route does not match.'
                    ]
                }
            }, {
                title: 'Route Parameter Summary', table: {
                    equalWidth: true, rowHeaders: true, th: ['Type', 'Syntax', 'Purpose'], td: [
                        ["Required", "`{id}`", "Requires a value"],
                        ["Optional", "`{name?}`", "Allows a missing value"],
                        ["Constraint", "`where('id', '[0-9]+')`", "Restricts parameter values"],
                        ["Multiple", "`{id}/{postId}`", "Accepts multiple values"]
                    ]
                }
            }
        ]
    }, {
        title: 'Controller Routing', definitions: [
            'Controller routing connects a URL to a specific method inside a controller class.',
            'Instead of writing all application logic inside a route closure, developers can organize their code into controller methods.'
        ], example: {
            syntax: {codeSyntax: `use App\\Http\\Controllers\\ControllerName;\n\nRoute::get('/uri', [ControllerName::class, 'methodName']);`},
        }, lists: [
            {
                header: 'Step 1: Create a controller', example: {
                    description: 'Run', codeExample: {code: `php artisan make:controller StudentController`},
                }
            }, {
                header: 'Step 2: Define the controller method', example: {
                    description: 'File: `app/Http/Controllers/StudentController.php`',
                    codeExample: {code: `<?php\n
namespace App\\Http\\Controllers;\n
class StudentController extends Controller
{
    public function index()
    {
        return 'Welcome to the Student Page!';
    }
}`},
                }
            }, {
                header: 'Step 3: Define the route', example: {
                    description: 'File: `routes/web.php`',
                    codeExample: {code: `use App\\Http\\Controllers\\StudentController;\n\nRoute::get('/students', [StudentController::class, 'index']);`},
                    outputExampleWithURL: {url: 'http://localhost:8000/students', outputHTML: <>Welcome to the Student Page!</>},
                    explanations: [
                        '`StudentController` - Controller class containing application logic.',
                        '`::class` - References the fully qualified class name.',
                        '`\'index\'` - Controller method to execute.',
                        '`Route::get()` - Registers a GET route.',
                        '`\'/students\'` - URL that triggers the controller method.'
                    ]
                }
            }, {
                title: 'Why use controller routing?', definitions: [
                    'Separates routing from application logic.',
                    'Makes code easier to maintain.',
                    'Encourages code organization.',
                    'Allows controllers to handle related application functions.'
                ]
            }
        ]
    }, {
        title: 'Named Routes', definition: 'Named routes are routes assigned unique names that can be used to generate URLs and redirects without manually writing the URL.', 
        examples: [{
            syntax: {codeSyntax: `Route::get('/uri', function () {\n    return 'Response';\n})->name('route.name');`},
            codeExamples: [
                {description: 'Route', code: `Route::get('/students', function () {\n    return 'Student List';\n})->name('students.index');`},
                {description: 'Generate a URL', code: `$url = route('students.index');\n\necho $url;`},
                {description: 'Generate a redirect', code: `return redirect()->route('students.index');`}
            ],
            outputExampleWithURL: {url: 'http://localhost:8000/students', outputCode: `Student Lists`},
            explanations: [
                '`name()` assigns a unique name to the route.',
                '`route()` generates the URL associated with the route name.',
                '`redirect()->route()` redirects the user to the named route.'
            ]
        }, {
            description: 'Named Routes With Parameters', codeExamples: [
                {code: `Route::get('/students/{id}', function ($id) {\n    return 'Student ID: ' . $id;\n})->name('students.show');`},
                {description: 'Generate the URL', code: `$url = route('students.show', ['id' => 25]);\n\necho $url;`}
            ], outputExampleWithURL: {url: 'http://localhost:8000/students/25', outputHTML: <>Student ID: 25</>},
            explanation: 'Laravel inserts the supplied `id` value into the appropriate position in the URL.'
        }]
    }, {
        title: 'Route Groups', definition: 'Route groups allow developers to organize multiple routes that share common attributes, such as middleware, URL prefixes, or route name prefixes.', lists: [
            {
                title: 'A. Basic Route Group', example: {
                    syntax: {codeSyntax: `Route::group([], function () {\n    // Routes\n});`},
                    codeExample: {code: `Route::group([], function () {
    Route::get('/students', function () {\n        return 'Student List';\n    });\n
    Route::get('/teachers', function () {\n        return 'Teacher List';\n    });
});`},
                    outputExampleWithURLs: [
                        {description: 'Output 1', url: '/students', outputHTML: <>Student List</>},
                        {description: 'Output 2', url: '/teachers', outputHTML: <>Teacher List</>}
                    ], explanation: "Both routes are organized inside a single route group."
                }
            }, {
                title: 'B. Route Group With Prefix', definition: 'A prefix adds a common URL segment to all routes inside a group.', example: {
                    syntax: {codeSyntax: `Route::prefix('prefix')->group(function () {\n    // Routes\n});`},
                    codeExample: {code: `Route::prefix('admin')->group(function () {
    Route::get('/dashboard', function () {\n        return 'Admin Dashboard';\n    });\n
    Route::get('/users', function () {\n        return 'Admin Users';\n    });
});`},
                    outputExampleWithURLs: [
                        {description: 'Output 1', url: '/admin/dashboard', outputHTML: <>Admin Dashboard</>},
                        {description: 'Output 2', url: '/admin/users', outputHTML: <>Admin Users</>}
                    ], explanation: "Laravel automatically adds the `admin` prefix to each route inside the group."
                }
            }, {
                title: 'C. Route Group With Name Prefix', definition: 'A name prefix adds a common prefix to the names of routes inside a group.', example: {
                    syntax: {codeSyntax: `Route::name('prefix.')->group(function () {\n    // Routes\n});`},
                    codeExamples: [
                        {code: `Route::name('admin.')->group(function () {
    Route::get('/dashboard', function () {
        return 'Dashboard';
    })->name('dashboard');
});`},
                        {description: 'Generated route name', code: `admin.dashboard`}
                    ],
                    explanation: "The `admin.` prefix is automatically added to the route name."
                }
            }, {
                title: 'D. Route Group With Middleware', definition: 'Middleware groups allow multiple routes to share request-processing rules, such as authentication requirements.', example: {
                    syntax: {codeSyntax: `Route::middleware(['middleware'])->group(function () {\n    // Protected routes\n});`},
                    codeExample: {code: `Route::middleware(['auth'])->group(function () {\n    Route::get('/dashboard', function () {\n        return 'Welcome to Dashboard!';\n    });\n});`},
                    outputExample: {explanations: [
                        'Authenticated user: `Welcome to Dashboard!`',
                        'Unauthenticated user: Access is denied or the user is redirected to the configured login page.'
                    ]}, explanations: [
                        "The `auth` middleware checks whether the user is authenticated before allowing access to the dashboard.",
                        "The exact unauthenticated response depends on the application's authentication configuration."
                    ]
                }
            }, 
        ]
    }, {
        title: 'View Routing', definitions: [
            'View routing allows Laravel to return a Blade view directly without creating a separate controller method.',
            'It is useful for simple pages that do not require additional application logic.'
        ], example: {
            syntax: {codeSyntax: `Route::view('/uri', 'view-name');`},
            codeExamples: [
                {description: 'Route', code: `Route::view('/about', 'about');`},
                {description: 'Blade file: `resources/views/about.blade.php`', code: `<!DOCTYPE html>\n<html>\n<body>\n    <h1>About Us</h1>\n    <p>Welcome to our website.</p>\n</body>\n</html>`}
            ],
            outputExampleWithURL: {url: 'http://localhost:8000/about', outputHTML: <><h1>About Us</h1><p>Welcome to our website.</p></>},
            explanations: [
                '`Route::view()` registers a route that returns a view.',
                '`\'/about\'` is the URL.',
                '`\'about\'` refers to the Blade view file.',
                'Laravel automatically renders the view.'
            ]
        }
    }, {
        title: 'Redirect Routes', definition: 'Redirect routes send users from one URL to another URL.', example: {
            syntax: {codeSyntax: `Route::redirect('/old-url', '/new-url');`},
            codeExample: {code: `Route::redirect('/home', '/dashboard');`},
            outputExamples: [
                {explanation: 'When the user visits: /home'},
                {explanation: 'Laravel redirects the user to /dashboard'}
            ],
            explanations: [
                '`\'/home\'` is the original URL.',
                '`\'/dashboard\'` is the destination URL.',
                '`Route::redirect()` performs the redirection.'
            ]
        }
    }, {
        title: 'Route Model Binding', definitions: [
            'Route Model Binding is a Laravel feature that automatically retrieves an Eloquent model from the database using a route parameter.',
            'Instead of manually searching for a database record using its ID, Laravel can automatically inject the corresponding model into the route or controller.',
            'There are two common types.'
        ], lists: [
            {
                title: 'A. Implicit Route Model Binding', definition: 'Automatically retrieves a model when the route parameter name matches the type-hinted model variable.', example: {
                    syntax: {codeSyntax: `use App\\Models\\ModelName;\n\nRoute::get('/uri/{model}', function (ModelName $model) {\n    return $model;\n});`},
                    codeExamples: [
                        {code: `use App\\Models\\User;\n\nRoute::get('/users/{user}', function (User $user) {\n    return $user->name;\n});`},
                        {description: 'Sample database record', code: `| id | name | email           |\n| -- | ---- | --------------- |\n| 1  | John | john\@gmail.com |`}
                    ],
                    outputExampleWithURL: {url: '/users/1', outputHTML: <>John</>},
                    explanations: [
                        '`{user}` receives the model identifier from the URL.',
                        '`User $user` tells Laravel to retrieve the corresponding User model.',
                        '`$user->name` accesses the name attribute.',
                        'If no matching model exists, Laravel automatically returns a 404 response.'
                    ]
                }
            }, {
                title: 'B. Explicit Route Model Binding', definition: 'Explicit binding allows developers to manually specify how a route parameter should be associated with a model.', example: {
                    codeExamples: [{
                        description: 'Inside `App\Providers\AppServiceProvider.php`, in the `boot()` method', 
                        code: `use Illuminate\\Support\\Facades\\Route;\nuse App\\Models\\User;\n\npublic function boot(): void\n{\n    Route::model('user', User::class);\n}`
                    }, {
                        description: 'Route', 
                        code: `Route::get('/users/{user}', function (User $user) {\n    return $user->name;\n});`
                    }],
                    outputExampleWithURL: {url: '/users/1', outputHTML: <>John</>},
                    explanation: "Laravel explicitly associates the `{user}` parameter with the `User` model. When a matching user is found, the model instance is injected into the route."
                }
            }, 
        ]
    }, {
        title: 'Resource Routing', definitions: [
            'Resource routing automatically generates multiple routes for common CRUD (Create, Read, Update, Delete) operations.',
            'It is particularly useful when developing applications that manage resources such as students, users, products, and posts.'
        ], example: {syntax: {codeSyntax: `Route::resource('resource', ControllerName::class);`}}, lists: [
            {
                header: 'Step 1: Create a resource controller', 
                example: {codeExample: {isDark: true, code: `php artisan make:controller StudentController --resource`},}
            }, {
                header: 'Step 2: Register the resource route', 
                example: {codeExample: {isDark: true, code: `use App\\Http\\Controllers\\StudentController;\n\nRoute::resource('students', StudentController::class);`}}
            }, {
                header: 'Step 3: Available resource routes', table: {
                    equalWidth: true, rowHeaders: true, th: ['HTTP method', 'URI', 'Controller method', 'Purpose'], td: [
                        ["GET", "`/students`", "`index()`", "Display all students"],
                        ["GET", "`/students/create`", "`create()`", "Display creation form"],
                        ["POST", "`/students`", "`store()`", "Save a new student"],
                        ["GET", "`/students/{student}`", "`show()`", "Display one student"],
                        ["GET", "`/students/{student}/edit`", "`edit()`", "Display editing form"],
                        ["PUT/PATCH", "`/students/{student}`", "`update()`", "Update student"],
                        ["DELETE", "`/students/{student}`", "`destroy()`", "Delete student"]
                    ], explanation: 'Instead of manually defining seven separate routes, `Route::resource()` registers the standard resource routes automatically.'
                }, 
            }, {
                header: 'Resource Routing Output', example: {
                    description: 'Run', codeExample: {isDark: true, code: `php artisan route:list`}, explanations: [
                        'Laravel displays the registered routes, including their HTTP methods, URIs, route names, and controller actions.',
                        '**Important:** Registering resource routes does not automatically implement database operations. You still need to write the appropriate controller methods.'
                    ]
                }
            }, {
                title: 'Partial Resource Routing', definition: 'You can specify which resource routes Laravel should register.', example: {
                    syntax: {
                        codeSyntax: `Route::resource('students', StudentController::class)\n    ->only(['index', 'show']);`,
                        explanation: 'Only the `index` and `show` routes are registered.', isDark: true, 
                    }, codeExample: {
                        description: 'You can also exclude specific routes',
                        code: `Route::resource('students', StudentController::class)\n    ->except(['destroy']);`,
                        explanation: 'All standard resource routes except `destroy` are registered.'
                    }
                }
            }
        ]
    }, {
        title: 'Fallback Routes', definitions: [
            'A fallback route handles requests that do not match any other registered route.',
            'It is commonly used for displaying custom 404 pages.'
        ], example: {
            syntax: {codeSyntax: `Route::fallback(function () {\n    return 'Custom message';\n});`},
            codeExample: {code: `Route::fallback(function () {\n    return 'Page Not Found!';\n});`},
            outputExampleWithURL: {description: '/unknown-page', url: '', outputHTML: <>Page Not Found!</>},
            explanations: [
                '`Route::fallback()` defines a default route.',
                'Laravel executes it when no other registered route matches the request.',
                'It can be used to provide a customized response for unavailable pages.',
                'For a proper 404 response, Laravel\'s standard exception handling can also render a custom error page.'
            ]
        }
    }, {
        title: 'Route Listing', definition: 'Route listing is the process of displaying all registered routes in a Laravel application using an Artisan command.', example: {
            syntax: {codeSyntax: `php artisan route:list`},
            codeExample: {description: 'Run this command in the Laravel project terminal', code: `php artisan route:list`},
            outputExample: {outputCode: `GET|HEAD   /           home\nGET|HEAD   students    students.index\nPOST       students    students.store\nGET|HEAD   students/{student} students.show`},
        }, tables: [
            {
                caption: 'The command displays information about registered routes.', equalWidth: true, rowHeaders: true, th: ["Column", "Description"], td: [
                    ["Method", "HTTP method accepted by the route."],
                    ["URI", "URL path associated with the route."],
                    ["Name", "Name assigned to the route."],
                    ["Action", "Controller or closure handling the route."],
                    ["Middleware", "Middleware assigned to the route."]
                ],
            }, {
                caption: 'Other useful commands', equalWidth: true, rowHeaders: true, th: ["Command", "Purpose"], td: [
                    ["`php artisan route:list`", "Display all routes"],
                    ["`php artisan route:list -v`", "Display routes with middleware"],
                    ["`php artisan route:list -vv`", "Expand middleware groups"],
                    ["`php artisan route:list --path=api`", "Display routes matching an API path"]
                ]
            }
        ]
    }, {
        title: 'Route Caching', definition: 'Route caching is a Laravel optimization feature that compiles route definitions into a cached file to improve application startup performance.', 
        lists: [
            {
                title: 'A. Create Route Cache', example: {
                    codeExample: {code: `php artisan route:cache`},
                    explanation: "Laravel generates a cached version of the application's routes."
                }
            }, {
                title: 'B. Clear Route Cache', example: {
                    codeExample: {code: `php artisan route:clear`},
                    explanation: "Removes the cached route information."
                }
            }, {
                header: 'When is it useful?', definitions: [
                    'When deploying an application.',
                    'When optimizing application performance.',
                    'When managing route changes in production.',
                ]
            }, {definition: '**Important:** After modifying routes, clear or regenerate the route cache so the application uses the updated definitions.'}
        ]
    }, {
        title: 'Form Method Spoofing', definitions: [
            'Form method spoofing allows HTML forms to submit PUT, PATCH, and DELETE requests even though standard HTML forms directly support only GET and POST.',
            'Laravel provides the `@method` Blade directive for this purpose.'
        ], example: {
            syntax: {codeSyntax: `<form method="POST">\n    @csrf\n    @method('PUT')\n\n    <!-- Form fields -->\n</form>`},
            codeExamples: [
                {code: `<form action="/students/1" method="POST">\n    @csrf\n    @method('DELETE')\n\n    <button type="submit">Delete Student</button>\n\n</form>`},
                {description: 'Corresponding route', code: `Route::delete('/students/{id}', function ($id) {\n    return 'Student ' . $id . ' deleted!';\n});`}
            ],
            outputExample: {outputHTML: <>Student 1 deleted!</>},
            explanations: [
                '`method="POST"` specifies the actual HTML form submission method.',
                '`@csrf` includes the CSRF protection token.',
                '`@method(\'DELETE\')` tells Laravel to interpret the request as DELETE.',
                '`Route::delete()` handles the resulting DELETE request.',
                'The example demonstrates routing behavior; actual database deletion requires additional code.'
            ]
        }
    }, {
        title: 'Laravel Routing Cheat Sheet Summary', definition: 'This is the quick-reference table of the major Laravel routing methods and their syntax.', table: {
            equalWidth: true, rowHeaders: true, th: ['Routing method', 'Syntax', 'Purpose'], td: [
                ["get()", "Route::get('/url', fn() => 'Hello');", "Retrieve information"],
                ["post()", "Route::post('/url', fn() => 'Saved');", "Submit information"],
                ["put()", "Route::put('/url', fn() => 'Updated');", "Replace information"],
                ["patch()", "Route::patch('/url', fn() => 'Updated');", "Partially update"],
                ["delete()", "Route::delete('/url', fn() => 'Deleted');", "Delete information"],
                ["match()", "Route::match(['get','post'], '/url', fn() => 'OK');", "Accept selected methods"],
                ["any()", "Route::any('/url', fn() => 'OK');", "Accept any supported method"],
                ["view()", "Route::view('/about', 'about');", "Return a view"],
                ["redirect()", "Route::redirect('/old', '/new');", "Redirect to another URL"],
                ["resource()", "Route::resource('users', UserController::class);", "Generate CRUD routes"],
                ["fallback()", "Route::fallback(fn() => 'Not Found');", "Handle unmatched routes"],
                ["prefix()", "Route::prefix('admin')->group(...);", "Add URL prefix"],
                ["name()", "->name('home');", "Assign route name"],
                ["middleware()", "Route::middleware('auth')->group(...);", "Apply middleware"],
                ["where()", "->where('id', '[0-9]+');", "Restrict route parameters"]
            ]
        }
    }, {
        title: 'Complete Laravel Routing Example', definitions: [
            'The following example combines several routing concepts in a simple student management application.',
            '**Scenario:** Create routes that display student information, show individual student records, and display a registration page.'
        ], lists: [
            {
                header: 'Step 1. Create a controller', example: {
                    codeExample: {code: `php artisan make:controller StudentController`}
                }
            }, {
                header: 'Step 2. Define controller methods', example: {
                    codeExample: {
                        description: 'File: `app/Http/Controllers/StudentController.php`', 
                        code: `<?php\n
namespace App\\Http\\Controllers;\n
class StudentController extends Controller
{
    public function index()\n    {\n        return 'List of Students';\n    }\n
    public function show($id)\n    {\n        return 'Student ID: ' . $id;\n    }\n
    public function create()\n    {\n        return 'Student Registration Page';\n    }
}`
                    }
                }
            }, {
                header: 'Step 3. Define routes', example: {
                    codeExample: {
                        description: 'File: `routes/web.php`', 
                        code: `<?php\n
use Illuminate\\Support\\Facades\Route;
use App\\Http\\Controllers\\StudentController;\n
// Display all students
Route::get('/students', [StudentController::class, 'index'])\n    ->name('students.index');\n
// Display a specific student
Route::get('/students/{id}', [StudentController::class, 'show'])\n    ->where('id', '[0-9]+')\n    ->name('students.show');\n
// Display registration page
Route::get('/register', [StudentController::class, 'create'])\n    ->name('students.create');\n
// Handle unknown pages
Route::fallback(function () {\n    return 'Page Not Found!';\n});`
                    }
                }
            }, {
                header: 'Step 4. Expected outputs', table: {
                    equalWidth: true, rowHeaders: true, th: ['Test', 'URL', 'Status', 'Output'], td: [
                        ['Display all students', '/students', '200', 'List of Students'],
                        ['Display a specific student', '/students/25', '200', 'Student ID: 25'],
                        ['Display registration page', '/register', '200', 'Student Registration Page'],
                        ['Invalid student ID', '/students/John', '404', 'Page Not Found!'],
                        ['Unknown URL', '/unknown', '200 in this simplified example', 'Page Not Found!']
                    ], explanation: 'For production applications, return an actual 404 status rather than the default 200 response.'
                }
            }, {
                header: 'Step 5. Explanation', definition: 'The example demonstrates how Laravel routing connects URLs to controller methods.', definitionsOrderly: [
                    '`Route::get()` registers routes that respond to GET requests.',
                    '`StudentController::class` identifies the controller.',
                    '`index()`, `show()`, and `create()` identify the methods that execute.',
                    '`{id}` accepts a dynamic student identifier.',
                    '`where()` restricts the ID to numeric values.',
                    '`name()` assigns names to routes.',
                    '`Route::fallback()` handles unmatched routes.'
                ]
            }
        ]
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'Laravel Routing determines how incoming HTTP requests are handled.',
            'Routes are commonly defined in `routes/web.php`.',
            '`Route::get()` handles GET requests.',
            '`Route::post()` handles POST requests.',
            'Route parameters allow dynamic values in URLs.',
            'Optional parameters use the `?` symbol.',
            '`where()` restricts route parameter values.',
            'Controller routing connects URLs to controller methods.',
            'Named routes simplify URL generation and redirection.',
            'Route groups organize routes with common attributes.',
            'Middleware protects routes and controls access.',
            'Resource routing automatically generates standard CRUD routes.',
            'Route Model Binding automatically retrieves Eloquent models.',
            'Fallback routes handle unmatched URLs.',
            'Artisan commands help inspect and optimize registered routes.'
        ]
    }, {
        title: 'References and Further Reading', references: [
            '[Laravel 13 – Official Routing Documentation](https://laravel.com/php/docs/13.x/routing?utm_source=chatgpt.com) — Basic routing, HTTP methods, parameters, named routes, route groups, middleware, model binding, fallback routes, and route caching.',
            '[Laravel Documentation – Routing Source](https://github.com/laravel/docs/blob/13.x/routing.md?utm_source=chatgpt.com) — Official documentation source and examples.',
            '[Laravel – Routing Reference](https://laravel.com/php/docs/routing?utm_source=chatgpt.com) — Route registration, API routing, and available router methods.'
        ]
    }, {
        title: 'Version note', definition: 'This guide uses Laravel 13.x conventions. Some commands and routing features may differ in Laravel 10, 11, or 12.'
    }
]