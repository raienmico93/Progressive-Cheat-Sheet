import { type Components } from "../../../../components/Documentation"
import workflow from '../Basics/src/MiddlewareWorkflow.png'

export const LaravelMiddleware: Components[] = [
    {
        title: 'What is Laravel Middleware?', definitions: [
            '**Laravel Middleware** is a mechanism used to inspect, filter, modify, or control incoming HTTP requests before they reach the application\'s routes or controllers.',
            'Middleware acts as an intermediate layer between the client (browser) and the Laravel application.',
            'It determines whether a request should proceed, be modified, or be rejected based on specific conditions.',
            <>For example, middleware can:<ul>
                <li>Check whether a user is authenticated.</li>
                <li>Verify whether a user has permission to access a page.</li>
                <li>Check whether an API token is valid.</li>
                <li>Filter incoming requests.</li>
                <li>Log user requests.</li>
                <li>Restrict access to certain routes.</li>
                <li>Perform tasks before or after a response is generated.</li>
            </ul></>,
            '**Simple definition:** Middleware is a security and request-processing layer that controls how HTTP requests enter and pass through a Laravel application.',
            'According to Laravel\'s official documentation, middleware provides a convenient mechanism for inspecting and filtering HTTP requests entering an application. '
        ]
    }, {
        title: 'How Laravel Middleware Works', definition: 'Middleware works like a security checkpoint. Before a request reaches its destination, it passes through middleware that checks whether it meets certain requirements.',
        example: {outputExample: {outputImage: workflow}, explanations: [
            'The client sends an HTTP request.',
            'Middleware receives and examines the request.',
            'If the request meets the conditions, middleware allows it to continue using `$next($request)`.',
            'If the conditions are not met, middleware can return a response immediately.',
            'The application sends the resulting HTTP response to the client.'
        ]} 
    }, {
        title: 'Types of Laravel Middleware', definition: 'Laravel middleware can be categorized according to where and how it is applied.', lists: [
            {
                title: 'A. Global Middleware', definitions: [
                    '**Definition:** Global middleware runs on every incoming HTTP request to the Laravel application.',
                    '**Purpose:** Used for operations that should apply throughout the application.',
                    <ul>Examples:
                        <li>Request logging.</li>
                        <li>Request processing.</li>
                        <li>Security checks.</li>
                        <li>Request normalization.</li>
                    </ul>
                ], example: {
                    codeExample: {code: `$middleware->append(\n    MiddlewareClass::class\n);`}, explanations: [
                        '**`$middleware`** - Middleware configuration object.',
                        '**`append()`** - Adds middleware to the global middleware stack.',
                        '**`MiddlewareClass::class`** - Class name of the middleware.'
                    ]
                }
            }, {
                title: 'B. Route Middleware', definitions: [
                    '**Definition:** Route middleware is assigned to specific routes instead of running on every request.',
                    '**Purpose:** Controls access to selected pages or application functions.',
                    <ul>Examples:
                        <li>Authentication.</li>
                        <li>Authorization.</li>
                        <li>Role checking.</li>
                        <li>Subscription verification.</li>
                    </ul>
                ], example: {
                    codeExample: {code: `Route::get('/profile', function () {\n    return 'User Profile';\n})->middleware(MiddlewareClass::class);`},
                    explanation: 'The `middleware()` method assigns the specified middleware to the route. The route can only proceed if the middleware allows the request.'
                }
            }, {
                title: 'C. Middleware Groups', definitions: [
                    '**Definition:** Middleware groups combine multiple middleware classes under one group name.',
                    '**Purpose:** Makes it easier to apply several middleware classes to multiple routes.',
                    <>Laravel provides predefined middleware groups, including: 
                    <ul>
                        <li><strong><code>web</code></strong> - It commonly used for browser-based routes, including sessions and CSRF protection.</li>
                        <li><strong><code>api</code></strong> - It commonly used for API routes.</li>
                    </ul></>
                ], example: {
                    syntax: {codeSyntax: `Route::middleware(['group-name'])->group(function () {\n    Route::get('/profile', function () {\n        return 'Profile';\n    });\n});`},
                    explanations: [
                        '`Route::middleware()` assigns a middleware group.',
                        '`group()` defines the routes that belong to that group.',
                        'All routes inside the group receive the assigned middleware.'
                    ]
                }
            }
        ]
    }, {
        title: 'Creating Custom Middleware', definitions: [
            'Custom middleware is middleware created by the developer to implement specific request-processing or access-control requirements.',
            'Laravel provides an Artisan command for generating middleware classes.'
        ], lists: [
            {
                header: 'Step 1: Create middleware', example: {
                    codeExample: {isDark: true, code: `php artisan make:middleware CheckUserRole`}, 
                    outputExample: {outputCode: `app/\n └── Http/\n     └── Middleware/\n         └── CheckUserRole.php`},
                    explanations: [
                        '`php artisan` executes a Laravel command.', '`make:middleware` generates a middleware class.', '`CheckUserRole` is the name of the middleware.'
                    ]
                }
            }, {
                header: 'Step 2: Define the middleware', example: {
                    codeExample: {
                        description: 'File: `app/Http/Middleware/CheckUserRole.php`', code: `<?php\n\nnamespace App\\Http\\Middleware;\n
use Closure;\nuse Illuminate\\Http\\Request;\nuse Symfony\\Component\\HttpFoundation\\Response;\n
class CheckUserRole
{
    public function handle(Request $request, Closure $next): Response
    {
        if (!$request->user() ||
            $request->user()->role !== 'admin') {\n
            abort(403, 'Access Denied');
        }\n
        return $next($request);
    }
}`,
                        explanations: [
                            '**`namespace`** - Specifies the location of the middleware class.',
                            '**`use Closure`** - Imports the Closure class used for the next middleware callback.',
                            '**`Request $request`** - Receives the incoming HTTP request.',
                            '**`Closure $next`** - Represents the next middleware or destination in the request pipeline.',
                            '**`handle()`** - Main method that processes the incoming request.',
                            '**`$request->user()`** - Retrieves the currently authenticated user.',
                            '**`role`** - Assumed user model attribute containing the user\'s role.',
                            '**`abort(403)`** - Stops processing and returns an HTTP 403 Forbidden response.',
                            '**`$next($request)`** - Allows the request to continue.',
                            '**`Response`** - Indicates the expected HTTP response type.',
                            '**Important:** This example assumes that your application has authentication configured and that the User model has a `role` attribute.'
                        ]
                    }
                }
            }, {
                header: 'Step 3: Register the middleware', example: {
                    description: 'In Laravel 11–13, middleware aliases are configured in: `bootstrap/app.php`',
                    codeExamples: [
                        {description: 'Add the following imports', code: `use App\\Http\\Middleware\\CheckUserRole;\nuse Illuminate\\Foundation\\Configuration\Middleware;`},
                        {description: 'Then configure the middleware', code: `->withMiddleware(function (Middleware $middleware): void {\n    $middleware->alias([\n        'role' => CheckUserRole::class,\n    ]);\n})`}
                    ], explanations: [
                        '`withMiddleware()` configures the application\'s middleware.',
                        '`alias()` registers a shorter name for the middleware.',
                        '`\'role\'` is the alias.',
                        '`CheckUserRole::class` identifies the actual middleware class.'
                    ]
                }
            }, {
                header: 'Step 4: Apply middleware to a route', example: {
                    codeExample: {description: 'File: `routes/web.php`', code: `use Illuminate\\Support\\Facades\\Route;\n\nRoute::get('/admin', function () {\n    return 'Welcome, Admin!';\n})->middleware('role');`}, 
                    explanation: 'The `middleware(\'role\')` statement applies the custom middleware to the `/admin` route.'
                }
            }, {
                header: 'Step 5: Expected outputs', example: {
                    outputExampleWithURLs: [
                        {description: 'Scenario 1: Authenticated user with admin role', url: '/admin', outputHTML: <>Welcome, Admin!</>, explanation: 'The middleware allows the request to continue because the user\'s role is `admin`.'},
                        {description: 'Scenario 2: Authenticated user without admin role', url: '/admin', outputHTML: <>Access Denied</>, explanation: 'The middleware rejects the request because the user\'s role is not `admin`.'},
                        {description: 'Scenario 3: Guest user', url: '', outputHTML: <>Access Denied</>, explanation: 'The middleware rejects the request because no authenticated user exists.'}
                    ]
                }
            }
        ]
    }, {
        title: 'Important Middleware Syntaxes and Methods', lists: [
            {
                title: 'A. **`handle()`** – Process an Incoming Request', definition: 'The `handle()` method is the main method of standard Laravel middleware. It processes an incoming request before passing it to the next middleware or application destination.', example: {
                    syntax: {codeSyntax: `public function handle(Request $request, Closure $next) {\n    // Process request\n\n    return $next($request);\n}`},
                    codeExamples: [
                        {code: `public function handle(Request $request, Closure $next)\n{
    if ($request->input('status') !== 'active') {\n        return response('Inactive User', 403);\n    }\n
    return $next($request);
}`},
                        {description: 'Sample input', code: `status = active`}
                    ],
                    outputExample: {outputHTML: <>Request continues to the route.</>, explanation: 'If the input is: status = inactive, Inactive User'}, explanations: [
                        'The middleware checks the submitted status.',
                        'If the status is `active`, the request proceeds.',
                        'Otherwise, the middleware returns a 403 response.'
                    ]
                }
            }, {
                title: 'B. `$next($request)` – Pass the Request Forward', definition: 'Passes the incoming request to the next middleware or the destination route.', example: {
                    syntax: {codeSyntax: `return $next($request);`},
                    codeExample: {code: `public function handle(Request $request, Closure $next)\n{\n    return $next($request);\n}`},
                    outputExample: {explanation: 'Request successfully continues.'}, 
                    explanations: [
                        'The `$next($request)` callback allows the request to continue through the middleware pipeline.',
                        'Without calling `$next($request)` or returning another response, the middleware does not correctly complete the normal request-handling flow.'
                    ]
                }
            }, {
                title: 'C. `response()` – Return a Response Directly', definition: 'Creates an HTTP response that middleware can return without passing the request to the next middleware.', example: {
                    syntax: {codeSyntax: `return response('message', status_code);`},
                    codeExample: {code: `public function handle(Request $request, Closure $next)\n{\n    return response('Access Restricted', 403);\n}`},
                    outputExample: {outputCode: 'Access Restricted'}, 
                    explanation: 'The middleware immediately returns a response. The route is not executed.'
                }
            }, {
                title: 'D. `redirect()` – Redirect the User', definition: 'Redirects a user to another URL or route.', example: {
                    syntax: {codeSyntax: `return redirect('/login');`},
                    codeExample: {code: `public function handle(Request $request, Closure $next)
{
    if (!$request->user()) {
        return redirect('/login');
    }\n
    return $next($request);
}`},
                    outputExample: {outputCode: 'HTTP 302 Found\n\nLocation: /login'}, 
                    explanation: 'If the user is not authenticated, Laravel redirects the browser to the login page. Otherwise, the request continues.'
                }
            }, {
                title: 'E. `abort()` – Stop Request Processing', definition: 'Immediately throws an HTTP exception with the specified status code.', example: {
                    syntax: {codeSyntax: `abort(status_code, 'message');`},
                    codeExample: {code: `abort(403, 'Unauthorized Access');`},
                    outputExample: {outputCode: 'HTTP 403 Forbidden\n\nUnauthorized Access'}, 
                    explanation: 'The `abort()` function stops normal request processing and generates an error response.'
                }
            }, {
                title: 'F. `terminate()` – Execute Tasks After the Response', definition: 'The `terminate()` method allows middleware to perform additional tasks after the HTTP response has been sent to the browser.', example: {
                    syntax: {codeSyntax: `public function terminate(Request $request, Response $response): void\n{\n    // Execute after response\n}`},
                    codeExample: {code: `public function terminate(Request $request, Response $response): void\n{\n    logger('Request completed.');\n}`},
                    outputExample: {outputHTML: <>Request completed.</>}, 
                    explanations: [
                        '`$request` contains the incoming request information.',
                        '`$response` contains the generated response.',
                        '`terminate()` executes after the response is sent.',
                        '`logger()` writes a message to Laravel\'s configured log.',
                        'This feature is useful for logging, monitoring, and other post-response tasks. Laravel\'s documentation notes that automatic termination is supported when using FastCGI. '
                    ]
                }
            }, 
        ]
    }, {
        title: 'Registering Middleware in Laravel', definition: 'Laravel provides several ways to register and apply middleware.', lists: [
            {
                title: 'A. Global Middleware Registration', definition: 'Registers middleware so that it runs for all incoming HTTP requests.', example: {
                    syntax: {codeSyntax: ``},
                    codeExample: {
                        description: '`bootstrap/app.php`', code: `use App\\Http\\Middleware\\CheckUserRole;\nuse Illuminate\\Foundation\\Configuration\Middleware;\n
->withMiddleware(function (Middleware $middleware): void {\n    $middleware->append(CheckUserRole::class);\n})`,
                        explanations: [
                            '**`withMiddleware()`** - Configures middleware.',
                            '**`$middleware`** - Middleware configuration object.',
                            '**`append()`** - Adds middleware to the end of the global stack.',
                            '**`prepend()`** - Adds middleware to the beginning of the global stack.'
                        ]
                    },
                    outputExample: {explanation: 'Every incoming HTTP request passes through CheckUserRole.'}, 
                    explanation: 'Note: A role-checking middleware is usually better assigned to selected routes rather than globally, since global middleware affects every request.'
                }
            }, {
                title: 'B. Route Middleware Registration', definition: 'Assigns middleware to an individual route.', example: {
                    codeExample: {code: `Route::get('/dashboard', function () {\n    return 'Dashboard';\n})->middleware('auth');`},
                    outputExamples: [
                        {description: 'If authenticated', outputHTML: <>Dashboard</>},
                        {description: 'If unauthenticated', outputHTML: <>Redirect to login page</>}
                    ], 
                    explanation: 'The built-in `auth` middleware checks whether the user is authenticated.'
                }
            }, {
                title: 'C. Multiple Middleware Registration', definition: 'Assigns multiple middleware classes to a single route.', example: {
                    codeExample: {code: `Route::get('/dashboard', function () {\n    return 'Dashboard';\n})->middleware(['auth', 'verified']);`},
                    outputExample: {explanation: <>Request passes through:<ol>
                        <li>Authentication middleware</li>
                        <li>Email verification middleware</li>
                        <li>Dashboard route</li>
                    </ol></>}, explanation: 'Both middleware must allow the request to proceed before the destination route executes.'
                }
            }, {
                title: 'D. Middleware Exclusion', definition: 'Removes specified route middleware from an individual route.', example: {
                    codeExample: {code: `Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', function () {\n        return 'Dashboard';\n    });\n
    Route::get('/public', function () {\n        return 'Public Page';\n    })->withoutMiddleware(['auth']);
});`},
                }, table: {
                    th: ['Route', 'Result'], td: [
                        ['`/dashboard`', 'Requires authentication'],
                        ['`/public`', 'Does not use the group\'s `auth` middleware']
                    ], explanation: '`withoutMiddleware()` excludes route middleware from a route. It cannot remove middleware that is registered globally.'
                }
            }, {
                title: 'E. Middleware Alias Registration', definition: 'Assigns a short, readable name to a middleware class.', example: {
                    syntax: {codeSyntax: `$middleware->alias([\n    'role' => CheckUserRole::class,\n]);`},
                    codeExample: {code: `Route::get('/admin', function () {\n    return 'Admin Page';\n})->middleware('role');`},
                    outputExample: {outputHTML: <>Admin Page</>, explanation: 'If the middleware allows the request to continue.'}, 
                    explanation: 'Instead of repeatedly writing the full middleware class name, you can use its registered alias.'
                }
            }, 
        ]
    }, {
        title: 'Middleware Parameters', definitions: [
            'Middleware parameters allow developers to pass additional values to middleware when assigning it to a route.',
            'They are useful when implementing role-based access control and other conditional checks.'
        ], examples: [{
            syntax: {
                codeSyntax: `Route::get('/admin', function () {\n    return 'Admin Page';\n})->middleware('role:admin');`, 
                explanation: 'The colon (`:`) separates the middleware alias from its parameter.'
            }, codeExamples: [{
                description: '**Middleware: **`CheckUserRole.php`', 
                code: `public function handle(Request $request, Closure $next, string $role): Response {\n
    if (!$request->user() || $request->user()->role !== $role) {\n        abort(403, 'Access Denied');\n    }\n
    return $next($request);
}`
            }, {
                description: 'Route',
                code: `Route::get('/admin', function () {\n    return 'Welcome Admin!';\n})->middleware('role:admin');`
            }], outputExample: {
                outputCode: `| User role | Expected output    |
| --------- | ------------------ |
| admin     | Welcome Admin!     |
| student   | HTTP 403 Forbidden |
| guest     | HTTP 403 Forbidden |`
            }, explanations: [
                '`role:admin` passes `admin` as a parameter.',
                '`$role` receives the value `admin`.',
                'The middleware compares the user\'s role with the required role.',
                'If they match, the request continues.',
                'Otherwise, access is denied.'
            ]
        }, {
            description: 'Multiple parameters', codeExample: {
                code: `->middleware(\'permission:edit,delete\');`, explanation: 'Multiple parameters are separated by commas.'
            }
        }]
    }, {
        title: 'Middleware Groups in Laravel', definitions: [
            'Middleware groups organize multiple middleware classes under one group name, making them easier to apply to multiple routes.',
            'Laravel provides predefined middleware groups.'
        ], lists: [
            {
                title: 'A. Web Middleware Group', definitions: [
                    '**Purpose:** Handles common functionality required by browser-based applications.',
                    'Some of its middleware components include:'
                ], table: {
                    th: ['Middleware', 'Purpose'], td: [
                        ['`EncryptCookies`', 'Encrypts cookies.'],
                        ['`AddQueuedCookiesToResponse`', 'Adds queued cookies to responses.'],
                        ['`StartSession`', 'Starts the session.'],
                        ['`ShareErrorsFromSession`', 'Shares validation errors with views.'],
                        ['`PreventRequestForgery`', 'Provides CSRF protection.'],
                        ['`SubstituteBindings`', 'Resolves route model bindings. '],
                    ]
                }
            }, {
                title: 'B. API Middleware Group', definitions: [
                    '**Purpose:** Handles middleware commonly needed by API routes.',
                    'Laravel 13\'s default API group includes route model binding middleware: `Illuminate\\Routing\\Middleware\\SubstituteBindings`',
                    'Additional middleware, such as authentication and rate limiting, can be configured as needed.'
                ], example: {
                    description: 'Syntax for Adding Middleware to a Group',
                    codeExample: {description: 'File: `bootstrap/app.php`', code: `use App\\Http\\Middleware\\CheckUserRole;\nuse Illuminate\\Foundation\\Configuration\\Middleware;\n
->withMiddleware(function (Middleware $middleware): void {\n    $middleware->appendToGroup('web', [\n        CheckUserRole::class,\n    ]);\n})`, 
                    explanations: [
                        '`appendToGroup()` adds middleware to an existing group.',
                        '`\'web\'` identifies the middleware group.',
                        '`CheckUserRole::class` identifies the middleware being added.'
                    ]},
                    outputExample: {explanations: [
                        'All routes using the web middleware group',
                        'also pass through CheckUserRole.'
                    ]}, 
                    explanation: 'Note: The example is for demonstrating group registration. Role-specific restrictions are generally better applied to individual routes or route groups.'
                }
            }, 
        ]
    }, {
        title: 'Common Built-in Laravel Middleware', 
        definition: 'Laravel provides built-in middleware so developers do not need to create every middleware class themselves.', table: {
            th: ['Middleware', 'Purpose'], td: [
                ['`auth`', 'Checks whether a user is authenticated.'],
                ['`guest`', 'Restricts access to authenticated users.'],
                ['`verified`', 'Checks whether the user\'s email is verified.'],
                ['`can`', 'Checks whether the user is authorized to perform an action.'],
                ['`throttle`', 'Limits the number of requests within a specified period.'],
                ['`signed`', 'Checks whether a URL has a valid signature.'],
                ['`auth.basic`', 'Provides HTTP Basic Authentication.'],
                ['`password.confirm`', 'Requires password confirmation.'],
                ['`cache.headers`', 'Configures HTTP cache headers.']
            ]
        }, lists: [
            {
                title: 'A. Authentication Middleware', example: {
                    codeExample: {code: `Route::get('/dashboard', function () {\n    return 'Welcome to Dashboard';\n})->middleware('auth');`},
                    outputExample: {outputCode: 'Authenticated user:\nWelcome to Dashboard\n\nUnauthenticated user:\nRedirect to login'}
                }
            }, {
                title: 'B. Guest Middleware', example: {
                    codeExample: {code: `Route::get('/login', function () {\n    return 'Login Page';\n})->middleware('guest');`},
                    outputExample: {outputCode: 'Guest user:\nLogin Page'}, 
                    explanation: 'Authenticated users are redirected according to the application\'s authentication configuration.'
                }
            }, {
                title: 'C. Email Verification Middleware', example: {
                    codeExample: {code: `Route::get('/profile', function () {\n    return 'Verified Profile';\n})->middleware(['auth', 'verified']);`},
                    outputExample: {outputCode: 'Authenticated and verified:\nVerified Profile\n\nAuthenticated but unverified:\nRedirect to email verification notice'},
                }
            }, {
                title: 'D. Throttle Middleware', example: {
                    codeExample: {code: `Route::get('/api/data', function () {\n    return 'API Data';\n})->middleware('throttle:60,1');`},
                    outputExample: {outputCode: 'Requests within the configured limit:\nAPI Data\n\nRequests exceeding the limit:\nHTTP 429 Too Many Requests'}, 
                    explanation: 'Here, `60,1` represents a limit of 60 requests per one-minute period, subject to the application\'s rate-limiting configuration.'
                }
            }, 
        ]
    }, {
        title: 'Laravel Middleware Syntax Summary', definition: 'This table serves as a quick-reference cheat sheet.', table: {
            th: ['Method / Syntax', 'Purpose'],
            td: [
                ['`php artisan make:middleware Name`', 'Create middleware'],
                ['`handle()`', 'Process incoming requests'],
                ['`$next($request)`', 'Pass request forward'],
                ['`response()`', 'Return an HTTP response'],
                ['`redirect()`', 'Redirect the user'],
                ['`abort()`', 'Stop request processing'],
                ['`terminate()`', 'Execute post-response tasks'],
                ['`$middleware->append()`', 'Register global middleware'],
                ['`$middleware->prepend()`', 'Add global middleware at the beginning'],
                ['`->middleware()`', 'Assign middleware to a route'],
                ['`->withoutMiddleware()`', 'Exclude route middleware'],
                ['`$middleware->alias()`', 'Register middleware aliases'],
                ['`$middleware->appendToGroup()`', 'Add middleware to an existing group'],
                ['`Route::middleware()`', 'Assign middleware to a route group'],
                ['`$request->user()`', 'Retrieve authenticated user'],
                ['`->middleware(\'auth\')`', 'Require authentication'],
                ['`->middleware(\'role:admin\')`', 'Pass a parameter to middleware'],
            ]
        }
    }, {
        title: 'Complete Middleware Example: Admin Access Control', definitions: [
            'This example combines middleware creation, registration, routing, and request processing.',
            '**Scenario:** Only users with an admin role can access the admin dashboard.'
        ], lists: [
            {
                header: 'Step 1. Create the middleware',
                example: {codeExample: {code: `php artisan make:middleware AdminMiddleware`}}
            }, {
                header: 'Step 2. Write the middleware code', 
                example: {
                    codeExample: {
                        description: 'File: `app/Http/Middleware/AdminMiddleware.php`', 
                        code: `<?php\n
namespace App\\Http\\Middleware;\n
use Closure;
use Illuminate\\Http\\Request;
use Symfony\\Component\\HttpFoundation\\Response;\n
class AdminMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        if (!$request->user() || $request->user()->role !== 'admin') {
            return response('You are not authorized to access this page.', 403);
        }\n
        return $next($request);
    }
}`
                    }
                }
            }, {
                header: 'Step 3. Register the middleware alias', example: {
                    codeExample: {
                        description: 'File: `bootstrap/app.php`',
                        code: `use App\\Http\\Middleware\\AdminMiddleware;
use Illuminate\\Foundation\\Configuration\\Middleware;

->withMiddleware(function (Middleware $middleware): void {
    $middleware->alias([
        'admin' => AdminMiddleware::class,
    ]);
})`
                    }
                }
            }, {
                header: 'Step 4. Apply middleware to the route', example: {
                    codeExample: {
                        description: 'File: `routes/web.php`',
                        code: `use Illuminate\\Support\\Facades\\Route;\n
Route::get('/admin', function () {\n    return 'Welcome to Admin Dashboard!';\n})->middleware(['auth', 'admin']);`
                    }
                }
            }, {
                header: 'Step 5. Expected outputs', example: {
                    outputExampleWithURLs: [
                        {description: 'Test Case 1: Admin user', url: '/admin', outputHTML: <>Welcome to Admin Dashboard!</>, 
                            explanation: 'The user is authenticated and has an admin role. Both middleware checks pass.'},
                        {description: 'Test Case 2: Student user', url: '/admin', outputHTML: <>You are not authorized to access this page.</>, 
                            explanation: 'The user is authenticated, but their role is not admin.'},
                        {description: 'Test Case 3: Guest user', url: '/admin', outputHTML: <>Authentication Required (Redirect to login page)</>, 
                            explanation: 'The `auth` middleware rejects the request before it reaches `AdminMiddleware`.'},
                    ], explanation: <>
                    <ol>This example demonstrates how multiple middleware classes work together to protect a route.
                        <li>`auth` checks whether the user is logged in.</li>
                        <li>`admin` checks whether the authenticated user has an admin role.</li>
                        <li>The route executes only when both checks pass.</li>
                        <li>Laravel returns an appropriate response if either check fails.</li>
                    </ol>
                    </>
                }
            }
        ]
    }, {
        title: 'Important Differences Between Middleware and Laravel Request', 
        definition: 'Since Request and Middleware are related concepts, understanding their differences is important.',
        table: {
            th: ['Laravel Request', 'Laravel Middleware'],
            td: [
                ['Represents incoming HTTP request information.', 'Processes and filters incoming HTTP requests.'],
                ['Retrieves submitted user data.', 'Determines whether a request can proceed.'],
                ['Uses the `Request` class.', 'Uses middleware classes.'],
                ['Accesses input using `input()`.', 'Processes requests using `handle()`.'],
                ['Can retrieve headers and uploaded files.', 'Can inspect headers and uploaded files through Request.'],
                ['Commonly injected into controllers.', 'Commonly assigned to routes or registered globally.'],
                ['Example: `$request->input(\'name\')`', 'Example: `$next($request)`'],
            ], explanation: <><ul>Simple distinction:
                <li>Request is responsible for providing access to incoming HTTP request information.</li>
                <li>Middleware is responsible for inspecting and controlling how incoming requests are processed.</li>
            </ul></>
        }
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'Middleware is an intermediate layer between incoming HTTP requests and application routes.',
            'Middleware can inspect, filter, modify, or reject requests.',
            'Global middleware applies across the application.',
            'Route middleware applies to selected routes.',
            'Middleware groups organize multiple middleware classes.',
            'The `handle()` method processes incoming requests.',
            '`$next($request)` allows requests to continue.',
            '`abort()` stops processing and returns an HTTP error.',
            'Middleware aliases provide shorter names for middleware classes.',
            'Middleware parameters allow additional values to be passed into middleware.',
            'The `terminate()` method performs tasks after a response is sent.',
            'Built-in middleware such as `auth`, `guest`, and `verified` provide common functionality.'
        ]
    }, {
        title: 'References and Further Reading', references: [
            '**Laravel 13 – Middleware:** [Official Laravel Middleware Documentation](https://laravel.com/php/docs/middleware?utm_source=chatgpt.com)',
            '**Laravel 13 – Middleware Source Documentation:** [Laravel Documentation on GitHub](https://github.com/laravel/docs/blob/13.x/middleware.md?utm_source=chatgpt.com)',
            '**Laravel 11 – Middleware:** [Laravel 11 Middleware Documentation](https://laravel.com/php/docs/11.x/middleware?utm_source=chatgpt.com)'
        ]
    }
]

/*
Version note: This guide primarily uses Laravel 13 syntax. Laravel 11–13 applications generally configure middleware in `bootstrap/app.php`. Older Laravel applications, particularly Laravel 10 and earlier, commonly use `app/Http/Kernel.php` for middleware registration. Always check the documentation matching your installed version.

**Suggested next study topic:** Laravel Authentication and Authorization Cheat Sheet. This builds on middleware by explaining login authentication, user permissions, roles, and protected routes.
*/