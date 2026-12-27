import { type Components } from "../../../../components/Documentation"

export const LaravelRequest: Components[] = [
    {
        title: 'What is Laravel Request?', definitions: [
            `In Laravel, a **Request** is an object that contains information about an incoming HTTP request sent by a client (such as a browser, mobile application, or API client) to a Laravel application.`,
            <ul>It allows developers to retrieve and manipulate information submitted by users, including:
                <li>Form input data</li>
                <li>URL parameters</li>
                <li>Query string parameters</li>
                <li>HTTP request methods (GET, POST, PUT, PATCH, DELETE)</li>
                <li>Request headers</li>
                <li>Uploaded files</li>
                <li>Cookies</li>
                <li>Client information, such as IP address</li>
            </ul>,
            'Laravel provides the `Illuminate\\Http\\Request` class to handle incoming HTTP requests.',
            '**Purpose:** Laravel Request makes it easier to access user-submitted data and other HTTP request information without manually processing the raw HTTP request.'
        ]
    }, {
        title: 'Basic Laravel Request Syntax', definition: 'The Request class must be imported before it can be used in a controller.',
        examples: [
            {codeExample: {code: `use Illuminate\Http\Request;`}},
            {syntax: {codeSyntax: `public function functionName(Request $request)\n{\n    // Request operations\n}`},}
        ], table: {
            equalWidth: true, rowHeaders: true, caption: 'Components:',
            th: ['Component', 'Description'], td: [
                ['`public`', 'Defines a publicly accessible method.'],
                ['`functionName`', 'Name of the controller method.'],
                ['`Request`', 'Laravel Request class.'],
                ['`$request`', 'Variable containing the incoming request object.'],
                ['`{ }`', 'Contains the statements that process the request.'],
            ], explanation: 'Laravel automatically injects the Request object into the controller method through dependency injection.'
        }
    }, {
        title: 'Common Laravel Request Methods and Syntax', definition: 'The following methods are commonly used when retrieving and examining request data.', 
        lists: [
            {
                title: 'A. `input()` – Retrieve a Specific Input', definition: 'Retrieves a specific value submitted through an HTTP request, such as a form field.', example: {
                    syntax: {codeSyntax: `$request->input('field_name');`},
                    codeExamples: [
                        {description: 'Example', code: `$name = $request->input('name');\n\necho $name;`},
                        {description: 'Sample input', code: `name = John`}
                    ],
                    outputExample: {outputCode: `John`},
                    explanations: [
                        "`$request` accesses the incoming request.",
                        "`input()` retrieves the submitted value.",
                        "`'name'` identifies the form field.",
                        "`$name` stores the retrieved value.",
                        "`echo` displays the value."
                    ]
                }
            }, {
                title: 'B. `all()` – Retrieve All Input Data', definition: 'Retrieves all input data submitted with the request as an associative array.', example: {
                    syntax: {codeSyntax: `$request->all();`},
                    codeExamples: [
                        {description: 'Example', code: `$data = $request->all();`},
                        {description: 'Sample input', code: `name = John\nemail = john@gmail.com\nage = 20`}
                    ],
                    outputExample: {outputCode: `array:3 [\n    "name" => "John"\n    "email" => "john@gmail.com"\n    "age" => "20"\n]`},
                    explanations: [
                        "`all()` collects all incoming input data.",
                        "`$data` stores the collected information.",
                        "`dd()` means Dump and Die. It displays the data and stops execution."
                    ]
                }
            }, {
                title: 'C. `only()` – Retrieve Selected Input Data', definition: 'Retrieves only the specified fields from the incoming request.', example: {
                    syntax: {codeSyntax: `$request->only(['field1', 'field2']);`},
                    codeExamples: [
                        {description: 'Example', code: `$data = $request->only(['name', 'email']);\n\ndd($data);`},
                        {description: 'Sample input', code: `name = John\nemail = john@gmail.com\nage = 20`}
                    ],
                    outputExample: {outputCode: `array:2 [\n    "name" => "John"\n    "email" => "john@gmail.com"\n]`},
                    explanations: [
                        "The `only()` method retrieves the `name` and `email` fields while excluding `age`."
                    ]
                }
            }, {
                title: 'D. `except()` – Exclude Specific Input Data', definition: 'Retrieves all input data except for the specified fields.', example: {
                    syntax: {codeSyntax: `$request->except(['field_name']);`},
                    codeExamples: [
                        {description: 'Example', code: `$data = $request->except(['password']);\n\ndd($data);`},
                        {description: 'Sample input', code: `name = John\nemail = john@gmail.com\npassword = 123456`}
                    ],
                    outputExample: {outputCode: `array:2 [\n    "name" => "John"\n    "email" => "john@gmail.com"\n]`},
                    explanations: ["The `except()` method excludes the password field and returns the remaining input data."]
                }
            }, {
                title: 'E. `query()` – Retrieve Query String Parameters', definition: 'Retrieves values specifically from the URL query string.', example: {
                    syntax: {codeSyntax: `$request->query('parameter_name');`},
                    codeExamples: [
                        {description: 'Suppose the URL is', code: `http://localhost:8000/users?name=John&age=20`},
                        {description: 'Controller', code: `$name = $request->query('name');\n\necho $name;`}
                    ],
                    outputExample: {outputCode: `John`},
                    explanations: [
                        "`query()` retrieves URL query string parameters.",
                        "`'name'` identifies the parameter.",
                        "The result is `John`.",
                        "Unlike `input()`, `query()` specifically retrieves data from the URL query string."
                    ]
                }
            }, {
                title: 'F. `has()` – Check Whether Input Exists', definition: 'Checks whether a specified input field is present in the request.', example: {
                    syntax: {codeSyntax: `$request->has('field_name');`},
                    codeExamples: [
                        {description: 'Example', code: `if ($request->has('name')) {\n    echo "Name field exists.";\n} else {\n    echo "Name field does not exist.";\n}`},
                        {description: 'Sample input', code: `name = John`}
                    ],
                    outputExample: {outputCode: `Name field exists.`},
                    explanation: <ul>The `has()` method checks whether the `name` field is present. It returns a Boolean value: 
                        <li>`true` – The field exists.</li>
                        <li>`false` – The field does not exist.</li>
                    </ul>
                    
                }
            }, {
                title: 'G. `filled()` – Check Whether Input Has a Non-Empty Value', definition: 'Determines whether an input field is present and has a non-empty value.', example: {
                    syntax: {codeSyntax: `$request->filled('field_name');`},
                    codeExamples: [
                        {description: 'Example', code: `if ($request->filled('name')) {\n    echo "Name has a value.";\n} else {\n    echo "Name is empty.";\n}`},
                        {description: 'Sample input', code: `name = John`}
                    ],
                    outputExample: {outputCode: `Name has a value.`},
                    explanation: "Unlike `has()`, which checks for the presence of a field, `filled()` checks whether the field has a non-empty value."
                }
            }, {
                title: 'H. `boolean()` – Retrieve Boolean Input', definition: 'Retrieves an input value and converts it into a Boolean representation.', example: {
                    syntax: {codeSyntax: `$request->boolean('field_name');`},
                    codeExamples: [
                        {description: 'Example', code: `$active = $request->boolean('active');\n\nvar_dump($active);`},
                        {description: 'Sample input', code: `active = 1`}
                    ],
                    outputExample: {outputCode: `bool(true)`},
                    explanation: "The `boolean()` method is useful for checkbox fields and other inputs representing true or false values."
                }
            }, {
                title: 'I. `method()` – Retrieve the HTTP Request Method', definition: 'Retrieves the HTTP method used by the incoming request.', example: {
                    syntax: {codeSyntax: `$request->method();`},
                    codeExamples: [
                        {description: 'Example', code: `$method = $request->method();\n\necho $method;`},
                        {description: 'Sample request', code: `POST /users`}
                    ],
                    outputExample: {outputCode: `POST`},
                    explanation: "The `method()` method identifies the HTTP method used to send the request."
                }, table: {
                    caption: 'Common HTTP methods include', equalWidth: true, rowHeaders: true, 
                    th: ['Method', 'Purpose'], td: [
                        ['GET', 'Retrieve information.'],
                        ['POST', 'Submit or create information.'],
                        ['PUT', 'Replace existing information.'],
                        ['PATCH', 'Partially update information.'],
                        ['DELETE', 'Delete information.']
                    ]
                }
            }, {
                title: 'J. `header()` – Retrieve HTTP Headers', definition: 'Retrieves a specific HTTP header from the incoming request.', example: {
                    syntax: {codeSyntax: `$request->header('header_name');`},
                    codeExamples: [
                        {description: 'Example', code: `$contentType = $request->header('Content-Type');\n\necho $contentType;`},
                        {description: 'Sample request header', code: `Content-Type: application/json`}
                    ],
                    outputExample: {outputCode: `application/json`},
                    explanation: "The `header()` method accesses metadata sent along with the HTTP request. It is commonly used when handling API requests."
                }
            }, {
                title: 'K. `ip()` – Retrieve the Client IP Address', definition: 'Retrieves the IP address associated with the incoming request.', example: {
                    syntax: {codeSyntax: `$request->ip();`},
                    codeExample: {code: `$ipAddress = $request->ip();\n\necho $ipAddress;`},
                    outputExample: {outputCode: `192.168.1.10`},
                    explanations: [
                        "The `ip()` method retrieves the client's IP address as interpreted by Laravel and its proxy configuration.",
                        "The actual result depends on the network and server environment."
                    ]
                }
            }, {
                title: 'L. `file()` – Retrieve an Uploaded File', definition: 'Retrieves a file uploaded through an HTTP request.', example: {
                    syntax: {codeSyntax: `$request->file('field_name');`},
                    codeExamples: [
                        {description: 'Example', code: `if ($request->hasFile('photo')) {\n    $file = $request->file('photo');\n    echo $file->getClientOriginalName();\n}`},
                        {description: 'Sample uploaded file', code: `photo = profile.jpg`}
                    ],
                    outputExample: {outputCode: `profile.jpg`},
                    explanations: [
                        "`hasFile()` checks whether a file was uploaded.",
                        "`file()` retrieves the uploaded file object.",
                        "`getClientOriginalName()` retrieves the original filename supplied by the client.",
                        "For actual file uploads, additional validation and secure storage practices are recommended."
                    ]
                }
            }, {
                title: 'M.  `validate()` – Validate Request Input', definition: 'Validates submitted input against specified validation rules before the application processes the data.', example: {
                    syntax: {codeSyntax: `$request->validate([\n    'field_name' => 'validation_rule',\n]);`},
                    codeExamples: [
                        {description: 'Example', code: `$validated = $request->validate([\n    'name' => 'required|string|max:255',\n    'email' => 'required|email',\n    'age' => 'required|integer|min:18',\n]);\n\ndd($validated);`},
                        {description: 'Sample input', code: `name = John\nemail = john@gmail.com\nage = 20`}
                    ],
                    outputExample: {outputCode: `array:3 [\n    "name" => "John"\n    "email" => "john@gmail.com"\n    "age" => "20"\n]`},
                    explanations: [
                        "`required` means the field must be provided.",
                        "`string` requires a string value.",
                        "`max:255` sets the maximum permitted length.",
                        "`email` checks whether the value has a valid email format.",
                        "`integer` requires an integer.",
                        "`min:18` sets the minimum permitted numeric value.",
                        "`$validated` contains the data that passed validation.",
                        "If validation fails, Laravel automatically handles the validation error response. Traditional form requests are redirected back with errors, while requests expecting JSON receive a JSON error response."
                    ]
                }
            }, {
                title: 'N. `merge()` – Add or Replace Request Data', definition: 'Adds new input data to the existing request or replaces an existing input value.', example: {
                    syntax: {codeSyntax: `$request->merge([\n    'field_name' => 'value'\n]);`},
                    codeExample: {code: `$request->merge([\n    'status' => 'active'\n]);\n\necho $request->input('status');`},
                    outputExample: {outputCode: `active`},
                    explanation: "The `merge()` method adds the `status` field to the request. If the field already exists, its value is replaced."
                }
            }, {
                title: 'O. `path()` – Retrieve the Request Path', definition: 'Retrieves the URI path of the incoming request without the domain name or query string.', example: {
                    syntax: {codeSyntax: `$request->path();`},
                    codeExamples: [
                        {description: 'Example', code: `$path = $request->path();\n\necho $path;`},
                        {description: 'Sample URL', code: `http://localhost:8000/users/profile`}
                    ],
                    outputExample: {outputCode: `users/profile`},
                    explanation: "The `path()` method returns the path portion of the URL."
                }
            }, {
                title: 'P. `url()` and  `fullUrl()` – Retrieve the Request URL', definitions: [
                    "`url()` retrieves the current URL without its query string.","`fullUrl()` retrieves the current URL including its query string."
                ], example: {
                    syntax: {codeSyntax: `$request->url();\n\n$request->fullUrl();`},
                    codeExamples: [
                        {description: 'Example', code: `echo $request->url();\n\necho $request->fullUrl();`},
                        {description: 'Sample URL', code: `http://localhost:8000/users?name=John`}
                    ],
                    outputExample: {outputCode: `http://localhost:8000/users\n\nhttp://localhost:8000/users?name=John`},
                    explanation: "The two methods provide different representations of the same request URL.",
                }
            }, 
        ]
    }, {
        title: 'Laravel Request Syntax Summary', definition: 'This table serves as a quick reference when writing Laravel applications.', table: {
            caption: 'Common HTTP methods include', equalWidth: true, rowHeaders: true, 
            th: ['Request method', 'Syntax', 'Purpose'], td: [
                ['input()', '$request->input(\'name\')', 'Get input value'],
                ['all()', '$request->all()', 'Get all input'],
                ['only()', '$request->only([\'name\'])', 'Get selected input'],
                ['except()', '$request->except([\'password\'])', 'Exclude selected input'],
                ['query()', '$request->query(\'name\')', 'Get URL query parameter'],
                ['has()', '$request->has(\'name\')', 'Check field presence'],
                ['filled()', '$request->filled(\'name\')', 'Check non-empty input'],
                ['boolean()', '$request->boolean(\'active\')', 'Get Boolean input'],
                ['method()', '$request->method()', 'Get HTTP method'],
                ['header()', '$request->header(\'Accept\')', 'Get HTTP header'],
                ['ip()', '$request->ip()', 'Get client IP'],
                ['file()', '$request->file(\'photo\')', 'Get uploaded file'],
                ['validate()', '$request->validate([...])', 'Validate input'],
                ['merge()', '$request->merge([...])', 'Add or replace input'],
                ['path()', '$request->path()', 'Get request path'],
                ['url()', '$request->url()', 'Get URL without query'],
                ['fullUrl()', '$request->fullUrl()', 'Get URL with query'],
            ], explanation: 'For additional input retrieval methods, Laravel 13 also provides `integer()`, `float()`, `string()`, `array()`, and `date()`.'
        }
    }, {
        title: 'Complete Laravel Request Example', definitions: [
            'The following example demonstrates how to retrieve form data using Laravel Request.',
            '**Scenario:** A user submits a registration form containing their name, email address, and age.'
        ], lists: [
            {
                header: 'Step 1: Create a route', example: {
                    description: 'File: `routes/web.php`',
                    codeExample: {
                        code: `use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::get('/register', [UserController::class, 'create']);

Route::post('/register', [UserController::class, 'store']);`
                    }, explanations: [
                        '`GET /register` displays the registration form.',
                        '`POST /register` processes the submitted form.'
                    ]
                }
            }, {
                header: 'Step 2: Create a controller', example: {
                    codeExamples: [
                        {
                            description: 'Run this Artisan command', code: `php artisan make:controller UserController`
                        }, {
                            description: 'File: `app/Http/Controllers/UserController.php`', code: `<?php

namespace App\\Http\\Controllers;

use Illuminate\\Http\\Request;

class UserController extends Controller
{
    public function create()
    {
        return view('register');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'email' => 'required|email',
            'age' => 'required|integer',
        ]);

        return response()->json($validated);
    }
}`, explanations: [
    '`use Illuminate\\Http\\Request;` imports the Request class.',
    '`store(Request $request)` receives the incoming request.',
    '`$request->validate()` checks the submitted information.',
    '`$validated` stores the validated input.',
    '`response()->json()` returns the validated information in JSON format.'
]
                        }
                    ]
                }
            }, {
                header: 'Step 3: Create the registration form', example: {
                    description: 'File: `resources/views/register.blade.php`',
                    codeExample: {
                        code: `<!DOCTYPE html>
<html>
<head>
    <title>Registration Form</title>
</head>
<body>
    <h2>User Registration</h2>

    <form action="/register" method="POST">
        @csrf

        <label>Name:</label>
        <input type="text" name="name">
        <br><br>

        <label>Email:</label>
        <input type="email" name="email">
        <br><br>

        <label>Age:</label>
        <input type="number" name="age">
        <br><br>

        <button type="submit">Register</button>
    </form>
</body>
</html>`, explanations: [
    '`action="/register"` specifies where the form submits its data.',
    '`method="POST"` specifies the HTTP request method.',
    '`@csrf` adds Laravel\'s CSRF protection token.',
    '`name` attributes identify the submitted form fields.',
    'The submit button sends the form data to the controller.'
]
                    }
                }
            }, {
                header: 'Step 4: Sample input', example: {
                    description: 'Suppose the user enters:',
                    codeExample: {
                        code: `| Field | Submitted value |
| ----- | --------------- |
| Name  | John            |
| Email | john@gmail.com  |
| Age   | 20              |`
                    }
                }
            }, {
                header: 'Step 5: Expected output', example: {
                    description: 'Successful request',
                    codeExample: {
                        description: 'The browser receives a JSON response similar to',
                        code: `{\n    "name": "John",\n    "email": "john@gmail.com",\n    "age": "20"\n}`
                    }, explanations: [
                        'The name was successfully retrieved.',
                        'The email passed the email validation rule.',
                        'The age passed the integer validation rule.',
                        'Laravel returned the validated information as JSON.',
                        'The output shows how Laravel Request connects the HTML form, HTTP POST request, controller, validation process, and response.'
                    ]
                }
            }, 
        ]
    }, {
        title: 'Form Request Validation', definitions: [
            'A Form Request is a customized Laravel request class that contains its own validation and authorization logic.',
            'It is useful when a controller has complicated validation requirements.'
        ], example: {
            syntaxes: [
                {description: 'Create a Form Request using Artisan', codeSyntax: `php artisan make:request StoreUserRequest`},
                {description: 'Laravel generates a class inside', codeSyntax: `app/Http/Requests/StoreUserRequest.php`}
            ],
            codeExamples: [
                {
                    description: 'StoreUserRequest.php', 
                    code: `<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreUserRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => 'required|string',
            'email' => 'required|email',
            'age' => 'required|integer',
        ];
    }
}`
                }, {
                    description: 'Controller', 
                    code: `use App\Http\Requests\StoreUserRequest;

public function store(StoreUserRequest $request)
{
    $data = $request->validated();

    return response()->json($data);
}`
                }
            ], outputExample: {
                outputCode: `{\n    "name": "John",\n    "email": "john@gmail.com",\n    "age": "20"\n}`
            }, explanations: [
                '`authorize()` determines whether the user is allowed to perform the requested action.',
                '`rules()` defines the validation rules.',
                '`StoreUserRequest $request` injects the customized request.',
                '`validated()` retrieves the data that passed validation.',
                'Laravel validates the Form Request before executing the controller method.'
            ]
        }
    }, {
        title: 'Important Differences Between Laravel Request Methods', definition: 'Some Request methods have similar purposes but perform different operations.', table: {
            equalWidth: true, rowHeaders: true, th: ['Methods', 'Difference'], td: [
                ['input() vs. query()', 'input() retrieves request input, including query string data; query() retrieves query string data only.'],
                ['has() vs. filled()', 'has() checks whether a field is present; filled() checks whether it has a non-empty value.'],
                ['all() vs. only()', 'all() retrieves all input; only() retrieves specified fields.'],
                ['only() vs. except()', 'only() selects fields; except() excludes specified fields.'],
                ['url() vs. fullUrl()', 'url() excludes query parameters; fullUrl() includes them.'],
                ['validate() vs. validated()', 'validate() performs validation; validated() retrieves data that has passed validation.'],
                ['file() vs. hasFile()', 'file() retrieves an uploaded file; hasFile() checks whether a file is present.'],
            ]
        }
    }, {
        title: 'Important Laravel Request Components (Laravel Request workflow)', definition: 'These are the primary components involved in handling requests:',
        definitions: [
            'Client / Browser - User submits a form or sends an HTTP request.',
            'Routes ( `web.php` or  `api.php`) - Determines which route handles the request.',
            'Controller - Receives the Request object through dependency injection.',
            'Request Processing - Retrieves input, validates data, and processes files or other request information.',
            'Response - Returns a view, JSON data, redirect, or another HTTP response.'
        ]
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'Laravel Request handles incoming HTTP request information.',
            'The `Illuminate\\Http\\Request` class provides methods for accessing submitted data.',
            'The `$request` variable represents the incoming Request object.',
            'The `input()` method retrieves individual input values.',
            'The `all()` method retrieves all input data.',
            'The `only()` and `except()` methods select or exclude input fields.',
            'The `has()` and `filled()` methods check input presence and values.',
            'The `validate()` method checks submitted data against validation rules.',
            'Form Requests organize more complex validation logic.',
            'Request objects can also retrieve headers, URLs, HTTP methods, IP addresses, and uploaded files.'
        ]
    }, {
        title: 'References and Further Reading', references: [
            '**Laravel 13 – HTTP Requests:** [Official HTTP Requests Documentation](https://laravel.com/php/docs/13.x/requests?utm_source=chatgpt.com)',
            '**Laravel 13 – Validation:** [Official Validation Documentation](https://laravel.com/php/docs/12.x/validation?utm_source=chatgpt.com)',
            '**Laravel 13 – Request API:** [IlluminateHttpRequest API Reference](https://api.laravel.com/docs/12.x/Illuminate/Http/Request.html?utm_source=chatgpt.com)'
        ]
    }
]
