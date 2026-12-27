import { type Components } from "../../../../components/Documentation"

export const LaravelResponse: Components[] = [
    {
        title: 'What is Laravel Response?', 
        definitions: [
            'In Laravel, a **Response** is an HTTP message sent by the server back to the client (such as a web browser, mobile application, or API client) after processing an incoming request.',
            <ul>It contains the information that Laravel returns to the client, such as:
                <li>Text or HTML content</li>
                <li>JSON data</li>
                <li>View pages</li>
                <li>HTTP status codes</li>
                <li>HTTP headers</li>
                <li>Cookies</li>
                <li>Files for downloading or displaying</li>
                <li>Redirect instructions</li>
            </ul>,
            'Laravel provides several ways to generate responses, including the `response()` helper function, `redirect()` helper function, and direct return values from routes and controllers.',
            '**Purpose:** Laravel Response allows developers to control what information is sent back to the client and how the client should interpret or handle that information.'
        ]
    }, {
        title: 'Basic Laravel Response Syntax', definitions: [
            'Laravel does not always require manually creating a Response object.',
            'Returning a string or array from a route or controller automatically generates an HTTP response.'
        ], example: {
            syntax: {codeSyntax: `return response($content, $status);`},
            codeExample: {code: `return response('Hello World', 200);`},
            outputExample: {outputCode: `Hello World`},
            explanations: [
                '`return` sends the response back to the client.',
                '`response()` is Laravel\'s response helper.',
                '`$content` represents the response body.',
                '`$status` represents the HTTP status code.',
                '`200` means the request was successful.'
            ]
        }, table: {
            caption: 'Components of a Laravel Response', equalWidth: true, rowHeaders: true,
            th: ['Component', 'Definition'], td: [
                ['return', 'Returns the response to the client.'], 
                ['response()', 'Creates an HTTP response through Laravel\'s response factory.'], 
                ['Content / Body', 'Contains the information sent to the client.'], 
                ['Status Code', 'Indicates the result of the HTTP request.'], 
                ['Headers', 'Provide additional information about the response.'], 
                ['Cookies', 'Store information in the client\'s browser.'], 
            ]
        }
    }, {
        title: 'Common HTTP Response Status Codes', definition: 'An HTTP status code tells the client the result of its request.', 
        table: {
            th: ['Status code', 'Meaning', 'Description'], td: [
                ['200', 'OK', 'Request completed successfully.'],
                ['201', 'Created', 'A resource was successfully created.'],
                ['202', 'Accepted', 'Request accepted for processing.'],
                ['204', 'No Content', 'Request succeeded without a response body.'],
                ['301', 'Moved Permanently', 'Resource has permanently moved.'],
                ['302', 'Found', 'Temporary redirect.'],
                ['400', 'Bad Request', 'Invalid request.'],
                ['401', 'Unauthorized', 'Authentication is required or invalid.'],
                ['403', 'Forbidden', 'Access is not permitted.'],
                ['404', 'Not Found', 'Requested resource does not exist.'],
                ['422', 'Unprocessable Content', 'Request data failed validation or processing requirements.'],
                ['500', 'Internal Server Error', 'An unexpected server error occurred.'],
            ]
        }
    }, {
        title: 'Common Laravel Response Methods and Syntax', lists: [
            {
                title: 'A. `response()` – Create a Basic Response', 
                definition: 'Creates an HTTP response containing specified content, an HTTP status code, and optionally additional headers.', example: {
                    syntax: {codeSyntax: `response($content, $status, $headers);`},
                    codeExample: {code: `return response('Welcome to Laravel', 200);`},
                    outputExample: {outputCode: `Welcome to Laravel`},
                    explanations: [
                        "`$content` contains the response message.",
                        "`$status` specifies the HTTP status code.",
                        "`$headers` can contain additional response metadata.",
                        "`200` indicates success."
                    ]
                }
            }, {
                title: 'B. `response()->json()` – Return JSON Data', 
                definition: 'Returns information in JSON (JavaScript Object Notation) format. It is commonly used when developing REST APIs.', example: {
                    syntax: {codeSyntax: `return response()->json([\n    'key' => 'value'\n]);`},
                    codeExample: {code: `return response()->json([\n    'name' => 'John',\n    'email' => 'john@gmail.com',\n    'age' => 20\n]);`},
                    outputExample: {outputCode: `{\n    "name": "John",\n    "email": "john@gmail.com",\n    "age": 20\n}`},
                    explanations: [
                        "`json()` converts the supplied PHP array into JSON.",
                        "`'name'`, `'email'`, and `'age'` are JSON object properties.",
                        "Their corresponding values contain the user's information.",
                        "Laravel automatically sets the `Content-Type` header to `application/json`."
                    ]
                }
            }, {
                title: 'C. `response()->view()` – Return a Blade View', 
                definition: 'Returns a rendered Blade view as an HTTP response. It can also specify a custom status code and headers.', example: {
                    syntax: {codeSyntax: `return response()->view(\n    'view_name',\n    $data,\n    $status\n);`},
                    codeExamples: [
                        {
                            description: 'Controller', 
                            code: `public function index()
{
    $name = 'John';

    return response()->view(
        'welcome',
        compact('name'),
        200
    );
}`
                        },
                        { 
                            description: 'Blade file: `resources/views/welcome.blade.php`', 
                            code: `<h1>Welcome, {{ $name }}!</h1>`
                        }
                    ],
                    outputExample: {outputHTML: <h1>Welcome, John!</h1>},
                    explanations: [
                        "`'welcome'` identifies the Blade view.",
                        "`compact('name')` passes the `$name` variable to the view.",
                        "`200` specifies a successful HTTP response.",
                        "`{{ $name }}` displays the variable in Blade with HTML escaping."
                    ]
                }
            }, {
                title: 'D. `response()->download()` – Download a File', 
                definition: 'Creates a response that instructs the browser to download a specified file.', example: {
                    syntax: {codeSyntax: `return response()->download(\n    $filePath,\n    $fileName,\n    $headers\n);`},
                    codeExample: {code: `public function download()
{
    $path = storage_path('app/public/report.pdf');

    return response()->download(
        $path,
        'MyReport.pdf'
    );
}`},
                    outputExample: {outputCode: `File download initiated\n\nFilename: MyReport.pdf\nFile type: PDF`},
                    explanations: [
                        "`storage_path()` generates the file's storage path.",
                        "`$path` identifies the file to download.",
                        "`'MyReport.pdf'` specifies the filename shown to the user.",
                        "`download()` creates a file download response.",
                        "The file must exist at the specified location."
                    ]
                }
            }, {
                title: 'E. `response()->file()` – Display a File', 
                definition: 'Returns a file directly to the browser for display instead of automatically initiating a download.', example: {
                    syntax: {codeSyntax: `return response()->file($filePath);`},
                    codeExample: {code: `public function showPdf()
{
    $path = storage_path('app/public/report.pdf');

    return response()->file($path);
}`},
                    outputExample: {outputCode: `report.pdf\n\n[PDF document displayed in browser]`},
                    explanations: [
                        "`file()` generates a response containing the specified file.",
                        "The browser attempts to display the file if it supports that file type.",
                        "Unlike `download()`, it does not specifically force a download."
                    ]
                }
            }, {
                title: 'F. `response()->redirectTo()` – Redirect to Another URL', 
                definition: 'Creates a redirect response that instructs the browser to navigate to another URL.', examples: [
                    {
                        syntax: {codeSyntax: `return response()->redirectTo('/destination');`},
                        codeExample: {code: `public function index()
{
    return response()->redirectTo('/home');
}`},
                        outputExample: {outputCode: `Redirecting to:\n\nhttp://localhost:8000/home`},
                        explanations: [
                            "`redirectTo()` specifies the destination URL.",
                            "Laravel sends a redirect response.",
                            "The browser navigates to the specified destination."
                        ]
                    }, {
                        description: 'Another commonly used syntax is',
                        codeExample: {code: `return redirect('/home');`},
                        explanation: 'Both approaches generate redirect responses.'
                    }
                ]
            }, {
                title: 'G. `redirect()->route()` – Redirect to a Named Route', 
                definition: 'Redirects the user to a route identified by its assigned name instead of manually specifying its URL.', example: {
                    syntax: {codeSyntax: `return redirect()->route('route_name');`},
                    codeExamples: [
                        {
                            description: 'Route',
                            code: `Route::get('/dashboard', function () {\n    return 'Dashboard Page';\n})->name('dashboard');`
                        }, {
                            description: 'Controller',
                            code: `public function loginSuccess()\n{\n    return redirect()->route('dashboard');\n}`
                        }
                    ],
                    outputExample: {description: 'Output in browser', outputCode: `Dashboard Page`},
                    explanations: [
                        "`route('dashboard')` identifies the named route.",
                        "`redirect()` creates the redirect response.",
                        "The browser navigates to `/dashboard`.",
                        "The destination route returns the Dashboard Page."
                    ]
                }
            }, {
                title: 'H. `redirect()->back()` – Return to the Previous Page', 
                definition: 'Redirects the user to the previous URL, typically after submitting a form or completing an operation.', example: {
                    syntax: {codeSyntax: `return redirect()->back();`},
                    codeExample: {code: `public function store()\n{\n    return redirect()->back();\n}`},
                    outputExample: {outputCode: `User is redirected to the previous page.`},
                    explanations: [
                        "The `back()` method generates a redirect response to the previous location. ",
                        "It commonly uses the session or previous URL information and is typically used with Laravel's `web` middleware."
                    ]
                }
            }, {
                title: 'I. `with()` – Attach Flash Session Data to a Redirect', 
                definition: 'Attaches temporary session data to a redirect response. The data is available during the next request.', example: {
                    syntax: {codeSyntax: `return redirect('/destination')\n    ->with('key', 'value');`},
                    codeExamples: [
                        {
                            description: 'Controller',
                            code: `public function store()\n{\n    return redirect('/home')\n        ->with('success', 'User registered successfully!');\n}`
                        }, {
                            description: 'Blade file',
                            code: `@if (session('success'))\n    <p>{{ session('success') }}</p>\n@endif`
                        }
                    ],
                    outputExample: {description: 'Success', outputHTML: <>User registered successfully!</>},
                    explanations: [
                        "`redirect('/home')` sends the user to the home page.",
                        "`with()` stores temporary session data.",
                        "`'success'` is the session key.",
                        "`session('success')` retrieves the message in the Blade view.",
                        "Flash data is generally available for the next request and then removed automatically."
                    ]
                }
            }, {
                title: 'J. `header()` – Add a Response Header', 
                definition: 'Adds an HTTP header to a response.', example: {
                    syntax: {codeSyntax: `return response($content)\n    ->header('Header-Name', 'Header-Value');`},
                    codeExample: {code: `return response('Hello World')\n    ->header('Content-Type', 'text/plain')\n    ->header('X-App-Name', 'Laravel');`},
                    outputExample: {outputCode: `Response Body:\nHello World\nHeaders:\nContent-Type: text/plain\nX-App-Name: Laravel`},
                    explanations: [
                        "`header()` adds a response header.",
                        "`'Content-Type'` specifies the content format.",
                        "`'X-App-Name'` is a custom header.",
                        "Chaining allows multiple headers to be added to one response."
                    ]
                }
            }, {
                title: 'K. `withHeaders()` – Add Multiple Headers', 
                definition: 'Attaches multiple HTTP headers to a response using an associative array.', example: {
                    syntax: {codeSyntax: `return response($content)\n    ->withHeaders([\n        'Header-One' => 'Value-One',\n        'Header-Two' => 'Value-Two'\n    ]);`},
                    codeExample: {code: `return response('Welcome')\n    ->withHeaders([\n        'Content-Type' => 'text/plain',\n        'X-App-Name' => 'Laravel',\n        'X-Version' => '13'\n    ]);`},
                    outputExample: {outputCode: `Response Body:\nWelcome\nHeaders:\nContent-Type: text/plain\nX-App-Name: Laravel\nX-Version: 13`},
                    explanations: ["The `withHeaders()` method adds several headers at once instead of calling `header()` repeatedly."]
                }
            }, {
                title: 'L. `cookie()` – Attach a Cookie to a Response', 
                definition: 'Attaches a cookie to an outgoing HTTP response so the browser can store it and send it with applicable future requests.', example: {
                    syntax: {codeSyntax: `return response($content)\n    ->cookie($name, $value, $minutes);`},
                    codeExample: {code: `return response('Welcome')\n    ->cookie('username', 'John', 60);`},
                    outputExample: {outputCode: `Response Body:\nWelcome\n\nSet-Cookie:\nusername=John`},
                    explanations: [
                        "`'username'` is the cookie name.",
                        "`'John'` is its value.",
                        "`60` specifies its lifetime in minutes.",
                        "`cookie()` attaches the cookie to the response.",
                        "Laravel normally encrypts and signs application cookies through its cookie middleware."
                    ]
                }
            }, {
                title: 'M. `withoutCookie()` – Remove a Cookie', 
                definition: 'Expires a specified cookie in the outgoing response.', example: {
                    syntax: {codeSyntax: `return response($content)\n    ->withoutCookie('cookie_name');`},
                    codeExample: {code: `return response('Cookie removed')\n    ->withoutCookie('username');`},
                    outputExample: {outputCode: `Cookie removed`},
                    explanations: ["The response instructs the browser to expire the specified cookie."]
                }
            }, {
                title: 'N. `response()->stream()` – Return a Streamed Response', 
                definition: 'Sends response content progressively instead of preparing the entire response body before sending it.', example: {
                    syntax: {codeSyntax: `return response()->stream(function () {\n    echo 'Content';\n});`},
                    codeExample: {code: `return response()->stream(function () {\n    echo "Hello ";\n    echo "World";\n});`},
                    outputExample: {outputCode: `Hello World`},
                    explanations: [
                        "`stream()` creates a streamed response.",
                        "The callback generates the response content.",
                        "`echo` writes content to the output stream.",
                        "This approach can be useful for large or progressively generated responses."
                    ]
                }
            }, {
                title: 'O. `response()->status()` – Set a Custom Status Code', 
                definition: 'Sets the HTTP status code of the response.', example: {
                    syntax: {codeSyntax: `return response($content, $statusCode);`},
                    codeExample: {code: `return response('User successfully created', 201);`},
                    outputExample: {outputCode: `Status: 201 Created\n\nUser successfully created`},
                    explanations: [
                        "The second argument specifies the HTTP status code. In this example, `201` indicates that a resource was successfully created.",
                        "Note: `status()` is not a method used to set the status on the response factory. The status code is passed to `response()` or set through `setStatusCode()` on a response object.",
                    ]
                }
            }, {
                title: 'P. `response()->markdown()` – Return Markdown Content', 
                definition: 'Creates an HTTP response containing Markdown-formatted content.', example: {
                    syntax: {codeSyntax: `return response()->markdown($content);`},
                    codeExample: {code: `return response()->markdown(\n    '# Welcome to Laravel\n\n    This is a Markdown response.'\n);`},
                    outputExample: {outputCode: `# Welcome to Laravel\n\nThis is a Markdown response.`},
                    explanations: [
                        "The `markdown()` method returns Markdown content with the `text/markdown` content type.",
                        "It is useful when an application needs to deliver Markdown documents."
                    ]
                }
            }, {
                title: 'Q. `response()->streamDownload()` – Download Generated Content', 
                definition: 'Creates a downloadable response from content generated through a callback without requiring the entire content to be written to a file first.', example: {
                    syntax: {codeSyntax: `return response()->streamDownload(\n    $callback,\n    $fileName\n);`},
                    codeExample: {code: `return response()->streamDownload(function () {\n    echo "Name,Email\n";\n    echo "John,john@gmail.com\n";\n}, 'users.csv');`},
                    outputExamples: [
                        {description: 'Expected browser result', outputCode: `Download started\n\nFilename: users.csv`},
                        {description: 'Downloaded file contents', outputCode: `Name,Email\nJohn,john@gmail.com`}
                    ],
                    explanations: [
                        "`streamDownload()` creates a streamed download response.",
                        "The callback generates the file content.",
                        "`users.csv` specifies the download filename.",
                        "`echo` writes the generated content into the download stream."
                    ]
                }
            }, 
        ]
    }, {
        title: 'Laravel Response Syntax Summary', 
        definition: 'This table provides a quick reference to commonly used Laravel Response methods.', 
        table: {
            equalWidth: true, th: ['Method', 'Syntax', 'Purpose'], td: [
                ['`response()`', '`response(\'Hello\', 200)`', 'Create a basic response'],
                ['`json()`', '`response()->json($data)`', 'Return JSON data'],
                ['`view()`', '`response()->view(\'home\', $data)`', 'Return a Blade view'],
                ['`download()`', '`response()->download($path)`', 'Download a file'],
                ['`file()`', '`response()->file($path)`', 'Display a file'],
                ['`redirectTo()`', '`response()->redirectTo(\'/home\')`', 'Redirect to a URL'],
                ['`route()`', '`redirect()->route(\'home\')`', 'Redirect to a named route'],
                ['`back()`', '`redirect()->back()`', 'Return to previous page'],
                ['`with()`', '`redirect(\'/home\')->with(\'success\', \'Done\')`', 'Attach flash session data'],
                ['`header()`', '`response(\'Hi\')->header(\'X-App\', \'Laravel\')`', 'Add a response header'],
                ['`withHeaders()`', '`response(\'Hi\')->withHeaders([...])`', 'Add multiple headers'],
                ['`cookie()`', '`response(\'Hi\')->cookie(\'name\', \'John\', 60)`', 'Attach a cookie'],
                ['`withoutCookie()`', '`response(\'Hi\')->withoutCookie(\'name\')`', 'Expire a cookie'],
                ['`stream()`', '`response()->stream($callback)`', 'Return streamed content'],
                ['`markdown()`', '`response()->markdown($content)`', 'Return Markdown content'],
                ['`streamDownload()`', '`response()->streamDownload($callback, \'file.csv\')`', 'Download generated content'],
            ],
            explanation: "**Important distinction:** `response()` is a helper that creates or accesses Laravel's response factory. Methods such as `json()`, `view()`, `download()`, and `stream()` create different response types. Methods such as `header()`, `cookie()`, and `withoutCookie()` customize an existing response."
        }
    }, {
        title: 'Complete Laravel Response Example', definition: '**Scenario:** A user registers an account. After successful registration, Laravel redirects the user to the dashboard and displays a success message.',
        lists: [
            {
                header: 'Step 1: Create the routes', example: {
                    codeExample: {
                        description: '`routes/web.php`',
                        code: `use App\\Http\\Controllers\\UserController;
use Illuminate\\Support\\Facades\\Route;

Route::get('/register', [UserController::class, 'create']);

Route::post('/register', [UserController::class, 'store']);

Route::get('/dashboard', [UserController::class, 'dashboard'])
    ->name('dashboard');`
                    },explanations: [
                        '`GET /register` displays the registration form.',
                        '`POST /register` processes the submitted information.',
                        '`GET /dashboard` displays the dashboard.',
                        '`name(\'dashboard\')` assigns a name to the dashboard route.'
                    ]
                }
            }, {
                header: 'Step 2: Create the controller', example: {
                    syntax: {description: 'Run', isDark: true, codeSyntax: `php artisan make:controller UserController`},
                    codeExample: {
                        description: '`app/Http/Controllers/UserController.php`',
                        code: `<?php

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
        ]);

        return redirect()->route('dashboard')
            ->with('success', 'Registration successful!');
    }

    public function dashboard()
    {
        return view('dashboard');
    }
}`
                    }, explanations: [
                        '1. `create()` returns the registration page.',
                        '2. `store()` receives the submitted form data.',
                        '3. `validate()` checks the name and email.',
                        '4. `redirect()->route(\'dashboard\')` redirects the user.',
                        '5. `with()` attaches a temporary success message.',
                        '6. `dashboard()` returns the dashboard view.'
                    ]
                }
            }, {
                header: 'Step 3: Create the registration form', example: {
                    codeExample: {
                        description: 'File: `resources/views/register.blade.php`',
                        code: `<!DOCTYPE html>
<html>
<head>
    <title>Registration</title>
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

        <button type="submit">Register</button>
    </form>
</body>
</html>`
                    }
                }
            }, {
                header: 'Step 4: Create the dashboard page', example: {
                    codeExample: {
                        description: 'File: `resources/views/dashboard.blade.php`',
                        code: `<!DOCTYPE html>
<html>
<head>
    <title>Dashboard</title>
</head>
<body>
    <h1>Dashboard</h1>

    @if (session('success'))
        <p>{{ session('success') }}</p>
    @endif

    <p>Welcome to your dashboard!</p>
</body>
</html>`
                    }
                }
            }, {
                header: 'Step 5: Sample input', example: {
                    outputExample: {
                        description: 'Suppose the user submits',
                        outputCode: `| Field | Value           |\n| ----- | --------------- |\n| Name  | John            |\n| Email | john@gmail.com |`
                    }
                }
            }, {
                header: 'Step 6: Expected output', example: {
                    outputExamples: [
                        {
                            description: 'Browser output (Success)',
                            outputHTML: <>
                                <h1>Dashboard</h1>
                                <p>Registration successful!</p>
                                <p>Welcome to your dashboard!</p>
                            </>
                        }, {
                            description: 'Browser URL after redirect',
                            outputCode: `http://localhost:8000/dashboard`
                        }
                    ], explanations: [
                        'Laravel successfully processes the submitted form.',
                        'The validation rules are satisfied.',
                        'The user is redirected to the dashboard.',
                        'The success message is temporarily stored in the session.',
                        'The dashboard retrieves and displays the success message.'
                    ]
                }
            }, {
                definition: 'This example demonstrates how Laravel Response works with routes, controllers, Blade views, redirects, and flash session data.'
            }
        ]
    }, {
        title: 'Laravel Request vs. Laravel Response',
        definition: 'Request and Response are two important concepts in Laravel. They work together to handle communication between the client and server.',
        table: {
            th: ['Laravel Request', 'Laravel Response'], td: [
                ['Receives information from the client.', 'Sends information back to the client.'], 
                ['Processes incoming HTTP requests.', 'Generates outgoing HTTP responses.'], 
                ['Uses `Illuminate\Http\Request`.', 'Commonly uses `Illuminate\Http\Response`.'], 
                ['Retrieves form inputs.', 'Returns text, HTML, or JSON.'], 
                ['Retrieves uploaded files.', 'Returns downloadable or displayable files.'], 
                ['Checks request headers.', 'Sets response headers.'], 
                ['Validates submitted information.', 'Returns success or error responses.'],
                ['Example: `$request->input(\'name\')`', 'Example: `response()->json($data)`'],  
            ]
        }, lists: [
            {
                header: 'How Request and Response work together', nestedDefinitions: [
                    {name: '**REQUEST**', list: [
                        {name: 'Client sends data'},
                        {name: 'Laravel Controller'}
                    ]}, {name: '**RESPONSE**', list: [
                        {name: 'Server returns data'},
                        {name: 'Client receives data'}
                    ]}
                ]
            }, {definition: 'The controller processes the incoming request and generates an appropriate response.'}
        ]
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'Laravel Response handles information sent from the server to the client.',
            'The `response()` helper creates HTTP response objects.',
            'The `json()` method returns data in JSON format.',
            'The `view()` method returns a Blade view.',
            'The `download()` method forces a file download.',
            'The `file()` method displays a file in the browser.',
            'The `redirect()` helper redirects users to another URL or route.',
            'The `with()` method attaches temporary session data to a redirect.',
            'The `header()` method adds HTTP response headers.',
            'The `cookie()` method attaches cookies to outgoing responses.',
            'HTTP status codes indicate the result of a request.',
            'Laravel Request and Response work together to handle client-server communication.'
        ]
    }, {
        title: 'References', references: [
            '[Laravel 13 – HTTP Responses](https://laravel.com/php/docs/13.x/responses?utm_source=chatgpt.com) – Response creation, redirects, JSON, views, downloads, files, and streaming.',
            '[Laravel 13 – Helpers](https://laravel.com/framework/docs/13.x/helpers?utm_source=chatgpt.com) – Laravel helper functions, including `redirect()`.',
            '[Laravel 13 – HTTP Tests](https://laravel.com/php/docs/13.x/http-tests?utm_source=chatgpt.com) – Testing HTTP responses, status codes, headers, and JSON output.'
        ]
    }
]