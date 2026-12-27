import { type Components } from "../../../../components/Documentation"

export const LaravelRedirection: Components[] = [
    {
        title: 'What is Laravel Redirection?', definitions: [
            'In Laravel, **Redirection** is the process of sending a client (such as a web browser) from one URL to another URL through an HTTP redirect response.',
            <ul>It allows developers to control where users go after performing specific actions, such as:
                <li>Logging in or logging out.</li>
                <li>Registering an account.</li>
                <li>Submitting a form.</li>
                <li>Successfully saving or updating information.</li>
                <li>Encountering validation errors.</li>
                <li>Accessing a restricted page.</li>
                <li>Visiting an outdated URL.</li>
            </ul>,
            'Laravel provides the `redirect()` helper function and several redirect methods to make URL navigation easier.',
            '**Purpose:** Laravel Redirection helps manage application navigation by directing users to appropriate pages based on the result of their actions.'
        ]
    }, {
        title: 'Basic Laravel Redirection Syntax', 
        definition: 'Laravel provides the `redirect()` helper function to generate redirect responses.',
        example: {
            syntax: {codeSyntax: `return redirect($url);`},
            codeExample: {code: `Route::get('/dashboard', function () {\n    return redirect('/home');\n});`},
            outputExample: {outputCode: `Requested URL:\nhttp://localhost:8000/dashboard\n\nRedirect destination:\nhttp://localhost:8000/home`},
            explanations: [
                '`return` sends the redirect response to the browser.',
                '`redirect()` generates an HTTP redirect response.',
                '`$url` specifies the destination URL.',
                'The browser navigates to the destination.',
                'Laravel redirect responses are instances of `Illuminate\\Http\\RedirectResponse`.'
            ]
        }
    }, {
        title: 'Components of Laravel Redirection', table: {
            equalWidth: true, rowHeaders: true, th: ['Component', 'Definition'], td: [
                ['`return`', 'Returns the redirect response.'],
                ['`redirect()`', 'Laravel helper function for generating redirects.'],
                ['URL / Destination', 'The location where the browser will navigate.'],
                ['Status Code', 'Indicates the type of redirect.'],
                ['Headers', 'Provide redirect information, including the destination through the `Location` header.'],
                ['Flash Data', 'Temporary session information passed during redirection.']
            ]
        }
    }, {
        title: 'Common HTTP Redirection Status Codes', definition: 'HTTP status codes tell the browser how to handle a redirect.', table: {
            equalWidth: true, rowHeaders: true, th: ['Status code', 'Name', 'Definition'], td: [
                ['301', 'Moved Permanently', 'The requested resource has permanently moved to another URL.'],
                ['302', 'Found', 'The resource is temporarily available at another URL.'],
                ['303', 'See Other', 'Directs the client to retrieve another resource, typically using GET.'],
                ['307', 'Temporary Redirect', 'Temporarily redirects while preserving the original HTTP method.'],
                ['308', 'Permanent Redirect', 'Permanently redirects while preserving the original HTTP method.']
            ], explanation: '**Important:** Laravel\'s ordinary redirect helpers generally use `302` by default. The status can be customized when needed. '
        }
    }, {
        title: 'Common Laravel Redirection Methods and Syntax', lists: [
            {
                title: 'A. redirect() – Redirect to Another URL', definition: 'Redirects the user to a specified URL.', example: {
                    syntax: {codeSyntax: `return redirect('/destination');`},
                    codeExample: {code: `Route::get('/login-success', function () {\n    return redirect('/dashboard');\n});`}, 
                    outputExample: {outputCode: `Redirected to:\nhttp://localhost:8000/dashboard`}, explanations: [
                        "`redirect()` creates the redirect response.",
                        "`/dashboard` specifies the destination.",
                        "The browser navigates to the dashboard page."
                    ]
                }
            }, {
                title: 'B. redirect()->route() – Redirect to a Named Route', definition: 'Redirects the user to a route using its assigned route name instead of manually specifying its URL.', example: {
                    syntax: {codeSyntax: `return redirect()->route('route_name');`},
                    codeExamples: [
                        {
                            description: 'File: `routes/web.php`', 
                            code: `Route::get('/dashboard', function () {\n    return 'Welcome to Dashboard!';\n})->name('dashboard');`
                        }, {
                            description: 'Controller', 
                            code: `public function loginSuccess()\n{\n    return redirect()->route('dashboard');\n}`
                        }
                    ], 
                    outputExample: {outputCode: `Welcome to Dashboard!`}, explanations: [
                        "`route('dashboard')` identifies the named route.",
                        "`redirect()` creates the redirect response.",
                        "The browser navigates to the URL associated with the route name.",
                        "The dashboard route returns the message.",
                        "**Advantage:** Named routes make applications easier to maintain because you can change a route's URL without changing every redirect that references its name."
                    ]
                }
            }, {
                title: 'C. redirect()->back() – Redirect to the Previous Page', definition: 'Redirects the user to the previously visited URL.', example: {
                    syntaxes: [
                        {description: 'Syntax', codeSyntax: `return redirect()->back();`},
                        {description: 'Alternative syntax', codeSyntax: `return back();`}
                    ],
                    codeExample: {code: `Route::post('/submit', function () {\n    return redirect()->back();\n});`}, 
                    outputExample: {outputCode: `Previous page displayed again.`}, explanations: [
                        "`back()` generates a redirect to the previous location.",
                        "It is useful after submitting forms or processing user actions.",
                        "It typically uses the previous URL information.",
                        "**Note:** The back redirect relies on session or previous URL information. Use the `web` middleware group for normal session-based browser workflows."
                    ]
                }
            }, {
                title: 'D. redirect()->to() – Redirect to a Specific Path', definition: 'Redirects the user to a specified path or URL using the redirector\'s `to()` method.', example: {
                    syntax: {codeSyntax: `return redirect()->to('/destination');`},
                    codeExample: {code: `public function index()\n{\n    return redirect()->to('/home');\n}`}, 
                    outputExample: {outputCode: `Browser navigates to:\n/home`}, explanations: [
                        "`redirect()` obtains Laravel's redirector.",
                        "`to()` specifies the destination.",
                        "`/home` is the destination path."
                    ]
                }
            }, {
                title: 'E. redirect()->away() – Redirect to an External Website', definition: 'Redirects the user to a URL outside the Laravel application, such as another website.', example: {
                    syntax: {codeSyntax: `return redirect()->away('https://example.com');`},
                    codeExample: {code: `public function visitWebsite()\n{\n    return redirect()->away('https://www.example.com');\n}`}, 
                    outputExample: {outputCode: `Redirected to:\nhttps://www.example.com`}, explanations: [
                        "`away()` specifies an external URL.",
                        "The browser navigates outside the Laravel application.",
                        "This method does not perform URL validation or verification, so the destination should be trusted and controlled by the application."
                    ]
                }
            }, {
                title: 'F. redirect()->action() – Redirect to a Controller Action', definition: 'Redirects the user to a particular controller method.', example: {
                    syntax: {codeSyntax: `return redirect()->action([\n    ControllerName::class,\n    'methodName'\n]);`},
                    codeExample: {code: `use App\\Http\\Controllers\\HomeController;\n\npublic function index()\n{\n    return redirect()->action([\n        HomeController::class,\n        'dashboard'\n    ]);\n}`}, 
                    outputExample: {outputCode: `HomeController dashboard page displayed.`}, explanations: [
                        "`HomeController::class` identifies the controller.",
                        "`'dashboard'` identifies its method.",
                        "`action()` generates a redirect to the URL associated with that controller action."
                    ]
                }
            }, {
                title: 'G. redirect()->route() with Parameters', definition: 'Redirects the user to a named route while passing route parameters.', example: {
                    syntax: {codeSyntax: `return redirect()->route('route_name', [\n    'parameter' => $value\n]);`},
                    codeExamples: [
                        {
                            description: 'Route', 
                            code: `Route::get('/profile/{id}', function ($id) {\n    return "User Profile ID: " . $id;\n})->name('profile');`
                        }, {
                            description: 'Controller',
                            code: `public function showProfile()\n{\n    return redirect()->route('profile', [\n        'id' => 10\n    ]);\n}`
                        }
                    ], 
                    outputExample: {outputCode: `User Profile ID: 10`}, explanations: [
                        "`profile` identifies the named route.",
                        "`id` represents the route parameter.",
                        "`10` is the value passed to the route.",
                        "Laravel generates the destination URL `/profile/10`."
                    ]
                }
            }, {
                title: 'H. redirect()->with() – Redirect with Flash Session Data', definition: 'Redirects the user to another page while temporarily storing a message or other information in the session.', example: {
                    syntax: {codeSyntax: `return redirect('/destination')\n    ->with('key', 'value');`},
                    codeExamples: [
                        {
                            description: 'Controller', 
                            code: `public function store()\n{\n    return redirect('/dashboard')\n        ->with('success', 'Registration successful!');\n}`
                        }, {
                            description: 'Blade file: `resources/views/dashboard.blade.php`', 
                            code: `@if (session('success'))\n    <p>{{ session('success') }}</p>\n@endif`
                        }
                    ], 
                    outputExample: {description: 'Success', outputCode: `Registration successful!`}, explanations: [
                        "`redirect('/dashboard')` redirects the user.",
                        "`with()` attaches flash session data.",
                        "`'success'` is the session key.",
                        "`'Registration successful!'` is the message.",
                        "`session('success')` retrieves the message in the Blade view.",
                        "Flash data is generally available during the next request and then removed automatically."
                    ]
                }
            }, {
                title: 'I. redirect()->withInput() – Redirect with Previous Form Input', 
                definitions: [
                    'Redirects the user to another page or back to the previous page while temporarily storing the submitted form data in the session.',
                    'This is especially useful when a form submission fails validation because users do not need to re-enter all their information.'
                ], example: {
                    syntax: {codeSyntax: `return redirect()->back()->withInput();`},
                    codeExamples: [
                        {
                            description: 'Controller',
                            code: `public function store(Request $request)\n{\n    return redirect()->back()->withInput();\n}`
                        }, {
                            description: 'Blade file',
                            code: `<form method="POST" action="/register">\n    @csrf\n\n    <input type="text" name="name" value="{{ old('name') }}">\n\n    <button type="submit">Register</button>\n</form>`
                        }, {
                            description: 'Sample input', code: `name = John`
                        }
                    ], 
                    outputExample: {outputCode: `Name field: John`}, explanations: [
                        "`withInput()` flashes the submitted input to the session.",
                        "`old('name')` retrieves the previous value of the name field.",
                        "The form displays the previously entered information after redirection."
                    ]
                }
            }, {
                title: 'J. redirect()->withErrors() – Redirect with Validation Errors', 
                definition: 'Redirects the user while storing validation errors in the session so that they can be displayed on the destination page.', example: {
                    syntax: {codeSyntax: `return redirect()->back()\n    ->withErrors($errors);`},
                    codeExamples: [
                        {
                            code: `use Illuminate\\Support\\Facades\\Validator;

public function store(Request $request)
{
    $validator = Validator::make($request->all(), [
        'name' => 'required',
        'email' => 'required|email',
    ]);

    if ($validator->fails()) {
        return redirect()->back()
            ->withErrors($validator)
            ->withInput();
    }

    return redirect('/dashboard');
}`
                        }, {
                            description: 'Blade file', code: `@if ($errors->any())\n    @foreach ($errors->all() as $error)\n        <p>{{ $error }}</p>\n    @endforeach\n@endif`
                        }, {
                            description: 'Sample input', code: `name = John\nemail = invalid-email`
                        }
                    ], 
                    outputExample: {outputCode: `The email field must be a valid email address.`}, explanations: [
                        "`Validator::make()` creates a validator.",
                        "`fails()` checks whether validation failed.",
                        "`withErrors()` stores validation errors in the session.",
                        "`withInput()` preserves the submitted form data.",
                        "`$errors` makes the validation messages available in Blade."
                    ]
                }
            }, {
                title: 'K. redirect()->intended() – Redirect to the Originally Requested Page', 
                definitions: [
                    'Redirects an authenticated user to the page they originally attempted to access before being redirected to a login page.',
                    'If no intended destination is available, Laravel uses a specified default URL.'
                ], example: {
                    syntax: {codeSyntax: `return redirect()->intended('/dashboard');`},
                    codeExample: {
                        code: `public function loginSuccess()\n{\n    return redirect()->intended('/dashboard');\n}`,
                        explanation: <ol>Sample scenario:
                            <li>User attempts to access /profile.</li>
                            <li>User is redirected to /login.</li>
                            <li>User successfully logs in.</li>
                            <li>Laravel redirects the user to /profile.</li>
                        </ol>
                    }, 
                    outputExamples: [
                        {description: 'Expected output', outputCode: `User is redirected to:\n/profile`},
                        {description: 'If there is no previously stored intended destination', outputCode: `User is redirected to:\n/dashboard`}
                    ], explanations: [
                        "`intended()` checks for the previously requested URL stored in the session.",
                        "`'/dashboard'` is the fallback destination.",
                        "This method is useful in authentication workflows."
                    ]
                }
            }, {
                title: 'L. redirect()->secure() – Redirect to an HTTPS URL', definition: 'Generates a redirect to a specified HTTPS URL or path.', example: {
                    syntax: {codeSyntax: `return redirect()->secure('/dashboard');`},
                    codeExample: {code: `public function index()\n{\n    return redirect()->secure('/dashboard');\n}`}, 
                    outputExample: {description: 'Expected destination', outputCode: `https://your-domain.com/dashboard`}, explanations: [
                        "`secure()` generates a redirect using HTTPS.",
                        "HTTPS encrypts communication between the browser and server.",
                        "The actual domain depends on the application's configured host."
                    ]
                }
            }, {
                title: 'M. Route::redirect() – Create a Redirect Route', definition: 'Provides a shortcut for creating a route that redirects users from one URI to another without requiring a controller method.', example: {
                    syntax: {codeSyntax: `Route::redirect(\n    '/old-url',\n    '/new-url'\n);`},
                    codeExample: {description: 'File: `routes/web.php`', code: `Route::redirect('/old-page', '/new-page');`}, 
                    outputExample: {outputCode: `Requested URL:\n/old-page\n\nRedirected URL:\n/new-page`}, explanations: [
                        "`Route::redirect()` defines a redirect route.",
                        "`/old-page` is the original URI.",
                        "`/new-page` is the destination URI.",
                        "Laravel uses HTTP status code `302` by default.",
                        "You can also customize the status code: `Route::redirect('/old-page', '/new-page', 301);`. This generates a permanent redirect."
                    ]
                }
            }, {
                title: 'N. Route::permanentRedirect() – Create a Permanent Redirect Route', 
                definition: 'Creates a route that permanently redirects users from an old URI to a new URI using HTTP status code `301`.', example: {
                    syntax: {codeSyntax: `Route::permanentRedirect(\n    '/old-url',\n    '/new-url'\n);`},
                    codeExample: {code: `Route::permanentRedirect(\n    '/old-contact',\n    '/contact'\n);`}, 
                    outputExample: {outputCode: `Requested URL:\n/old-contact\n\nRedirected URL:\n/contact\n\nHTTP Status:\n301 Moved Permanently`}, explanations: [
                        "This is useful when a page has permanently moved to a different URL. ",
                        "Browsers and search engines can use the permanent redirect information when handling the old URL."
                    ]
                }
            }, 
        ]
    }, {
        title: 'Laravel Redirection Syntax Summary', table: {
            equalWidth: true, rowHeaders: true, th: ['Method', 'Syntax', 'Purpose'], td: [
                ['`redirect()`', '`redirect(\'/home\')`', 'Redirect to a URL'],
                ['`route()`', '`redirect()->route(\'home\')`', 'Redirect to named route'],
                ['`back()`', '`redirect()->back()`', 'Return to previous page'],
                ['`to()`', '`redirect()->to(\'/home\')`', 'Redirect to a specific path'],
                ['`away()`', '`redirect()->away(\'https://example.com\')`', 'Redirect to external website'],
                ['`action()`', '`redirect()->action([HomeController::class, \'index\'])`', 'Redirect to controller action'],
                ['`with()`', '`redirect(\'/home\')->with(\'success\', \'Done\')`', 'Redirect with flash data'],
                ['`withInput()`', '`redirect()->back()->withInput()`', 'Preserve previous form input'],
                ['`withErrors()`', '`redirect()->back()->withErrors($errors)`', 'Redirect with validation errors'],
                ['`intended()`', '`redirect()->intended(\'/dashboard\')`', 'Redirect to originally requested page'],
                ['`secure()`', '`redirect()->secure(\'/home\')`', 'Redirect using HTTPS'],
                ['`Route::redirect()`', '`Route::redirect(\'/old\', \'/new\')`', 'Define a temporary redirect route'],
                ['`Route::permanent Redirect()`', '`Route::permanent Redirect(\'/old\', \'/new\')`', 'Define a permanent redirect route'],
            ]
        }
    }, {
        title: 'Important Differences Between Laravel Redirection Methods', table: {
            equalWidth: true, rowHeaders: true, th: ['Methods', 'Difference'], td: [
                ['`redirect()` vs. `redirect()->route()`', 'The first specifies a URL; the second uses a named route.'],
                ['`back()` vs. `intended()`', '`back()` returns to the previous URL; `intended()` returns to the originally requested destination.'],
                ['`to()` vs. `away()`', '`to()` redirects to a path or URL; `away()` redirects to an external URL without URL validation or verification.'],
                ['`with()` vs. `withInput()`', '`with()` flashes custom session data; `withInput()` flashes submitted form values.'],
                ['`withInput()` vs. `withErrors()`', '`withInput()` preserves form data; `withErrors()` stores validation errors.'],
                ['`redirect()` vs. `Route::redirect()`', '`redirect()` generates a redirect response inside application logic; `Route::redirect()` defines a redirect directly in the routes file.'],
                ['`Route::redirect()` vs. `Route::permanentRedirect()`', 'The first defaults to HTTP 302; the second uses HTTP 301.'],
            ]
        }
    }, {
        title: 'Complete Laravel Redirection Example', definition: '**Scenario:** A user submits a registration form. After successful validation, Laravel redirects the user to the dashboard and displays a success message.',
        lists: [
            {
                header: 'Step 1: Create the routes', example: {
                    codeExample: {
                        description: 'File: `routes/web.php`',
                        code: `use App\\Http\\Controllers\\UserController;
use Illuminate\\Support\\Facades\\Route;

Route::get('/register', [UserController::class, 'create']);

Route::post('/register', [UserController::class, 'store']);

Route::get('/dashboard', [UserController::class, 'dashboard'])
    ->name('dashboard');`
                    }, explanations: [
                        '`GET /register` displays the registration form.',
                        '`POST /register` processes the submitted information.',
                        '`GET /dashboard` displays the dashboard.',
                        '`name(\'dashboard\')` assigns a name to the dashboard route.'
                    ]
                }
            }, {
                header: 'Step 2: Create the controller', examples: [
                    {
                        description: 'Run the Artisan command',
                        codeExample: {code: `php artisan make:controller UserController`}
                    }, {
                        description: 'File: `app/Http/Controllers/UserController.php`',
                        codeExample: {code: `<?php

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
}`},
                        explanations: [
                            '`create()` displays the registration form.',
                            '`store()` receives the submitted form data.',
                            '`validate()` checks the name and email.',
                            '`redirect()->route(\'dashboard\')` redirects the user.',
                            '`with()` attaches a temporary success message.',
                            '`dashboard()` returns the dashboard view.'
                        ]
                    }
                ]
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
                    codeExample: {
                        code: `| Field | Submitted value |\n| ----- | --------------- |\n| Name  | John            |\n| Email | john@gmail.com  |`
                    }
                }
            }, {
                header: 'Step 6: Expected output', example: {
                    outputExample: {
                        description: 'http://localhost:8000/dashboard (Registration successful)',
                        outputHTML: <>
                            <h1>Welcome to your dashboard!</h1>
                            <p>Dashboard</p>
                            <p>Registration successful!</p>
                        </>,
                        explanations: [
                            'The user successfully submits the registration form.',
                            'Laravel validates the submitted information.',
                            'The application redirects the browser to the dashboard.',
                            'The success message is temporarily stored in the session.',
                            'The dashboard retrieves and displays the message.',
                            ''
                        ]
                    }, explanation: 'This example demonstrates how Laravel Redirection works with routes, controllers, form validation, Blade views, and flash session data.' 
                }
            }
        ]
    }, {
        title: 'Laravel Redirection Workflow', definition: 'The following diagram illustrates how redirection works in a typical Laravel application.', definitions: [
            '**1. User submits a request** - Example: Registration form',
            '**2. Laravel Route** - Identifies the controller method',
            '**3. Controller** - Processes and validates the request',
            '**4. Redirect Response** - Example: redirect()->route(\'dashboard\')',
            '**5. Browser navigates to destination** - Example: /dashboard',
            '**6. Destination page is displayed** - Dashboard with success message'
        ], lists: [{definition: '**Important:** A redirect does not directly display the destination page. Laravel sends an HTTP redirect response, and the browser makes a subsequent request to the destination URL.'}]
    }, {
        title: 'Important Notes and Best Practices', definitionsOrderly: [
            'Use named routes with `redirect()->route()` when possible to make redirects easier to maintain.',
            'Use `with()` when displaying temporary success or error messages.',
            'Use `withInput()` when you want to preserve submitted form data.',
            'Use `intended()` in authentication workflows.',
            'Use `301` only when a URL has permanently moved.',
            'Use `302` for ordinary temporary redirects.',
            'Avoid redirecting to untrusted external URLs, particularly when using `away()`, to prevent open-redirect vulnerabilities.',
            'Make sure the destination route exists.',
            'Use Laravel\'s `web` middleware when relying on session-based redirects and flash messages.'
        ]
    }, {
        title: 'Key Takeaways', definitions: [
            'Laravel Redirection moves users from one URL to another.',
            '`redirect()` is the primary helper for creating redirect responses.',
            '`redirect()->route()` redirects users through named routes.',
            '`redirect()->back()` returns users to their previous page.',
            '`redirect()->away()` redirects users to external websites.',
            '`redirect()->with()` passes temporary session data.',
            '`redirect()->withInput()` preserves submitted form information.',
            '`redirect()->withErrors()` passes validation errors.',
            '`redirect()->intended()` returns users to their originally requested page.',
            '`Route::redirect()` creates a redirect directly in the routes file.',
            'HTTP status codes determine whether a redirect is temporary or permanent.'
        ]
    }, {
        title: 'References and Further Reading', references: [
            '[Laravel 13 – HTTP Responses](https://laravel.com/php/docs/13.x/responses?utm_source=chatgpt.com) – Redirect responses, named routes, controller actions, external redirects, flash data, and previous input.',
            '[Laravel 13 – Routing](https://laravel.com/php/docs/routing?utm_source=chatgpt.com) – Redirect routes, permanent redirects, and named routes.',
            '[Laravel 13 – Response Factory API](https://api.laravel.com/docs/13.x/Illuminate/Routing/ResponseFactory.html?utm_source=chatgpt.com) – Redirect response methods and parameters.',
            '[Laravel 13 – RedirectResponse API](https://api.laravel.com/docs/13.x/Illuminate/Http/RedirectResponse.html?utm_source=chatgpt.com) – Methods available on redirect response objects.'
        ]
    }
]
