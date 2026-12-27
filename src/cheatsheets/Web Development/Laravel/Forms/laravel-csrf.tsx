import { type Components } from "../../../../components/Documentation"
import Workflow from "./src/CSRFWorkflow.png"

export const LaravelCSRF: Components[] = [
    {
        title: 'What is Laravel CSRF?', definitions: [
            '**CSRF** stands for **Cross-Site Request Forgery**.',
            'CSRF is a type of web security attack in which an unauthorized website tricks an authenticated user’s browser into sending an unwanted request to another website where the user is already logged in.',
            'In Laravel, CSRF protection helps prevent unauthorized actions by verifying that incoming requests originate from a legitimate interaction with the application.',
            'Laravel uses CSRF tokens and, in Laravel 13, an additional origin-verification mechanism to protect web applications.'
        ], lists: [{definitionsOrderly: [
            '**Cross-Site Request Forgery:** A security vulnerability that allows unauthorized commands to be performed using an authenticated user\'s browser.',
            '**CSRF Token:** A unique, session-associated security value used to verify the legitimacy of a request.',
            '**CSRF Protection:** A security mechanism that checks incoming requests to prevent unauthorized actions.',
            '**CSRF Middleware:** Laravel middleware responsible for protecting application routes against request forgery.'
        ]}]
    }, {
        title: 'Purpose of Laravel CSRF Protection',definitions: [
            <><ul>Laravel CSRF protection serves several purposes:
                <li>Prevents unauthorized form submissions.</li>
                <li>Protects authenticated user accounts.</li>
                <li>Helps prevent unwanted changes to user information.</li>
                <li>Protects sensitive application operations.</li>
                <li>Verifies incoming requests using security checks.</li>
            </ul></>,
            <><ul>Example scenario:
                <li>Imagine a Laravel application that allows authenticated users to change their email addresses.</li>
                <li>Without CSRF protection, an external website could attempt to make the user's browser submit an unwanted request to the email-update endpoint.</li>
                <li>With CSRF protection, Laravel checks the request's origin and, when necessary, its CSRF token before allowing the operation.</li>
            </ul></>
        ]
    }, {
        title: 'How Laravel CSRF Protection Works', example: {
            outputExample: {outputImage: Workflow, explanations: [
                'Laravel generates a CSRF token associated with the active session.',
                'The token is included in the form.',
                'The user submits the form.',
                'Laravel\'s request-forgery middleware checks the request.',
                'If the request passes the security checks, it continues processing. Otherwise, Laravel rejects it.'
            ]}
        }
    }, {
        title: 'Laravel CSRF Syntaxes and Components', lists: [
            {
                title: 'A. `@csrf` – Blade CSRF Directive', definition: 'The `@csrf` directive is a Blade template directive that generates a hidden HTML input field containing the current CSRF token.', example: {
                    syntaxes: [
                        {codeSyntax: `@csrf`, explanation: '**`@csrf`** - Blade directive that generates a CSRF field.'}, 
                        {description: 'Equivalent HTML syntax', codeSyntax: `<input type="hidden" name="_token" value="{{ csrf_token() }}">`, explanations: [
                            '**`type="hidden"`** - Makes the input invisible in the form.',
                            '**`name="_token"`** - Identifies the CSRF token field.',
                            '**`csrf_token()`** - Retrieves the current CSRF token.',
                            '**`value`** - Contains the generated token.'
                        ]}
                    ],
                    codeExample: {description: 'File: `resources/views/profile.blade.php`', code: `<form action="/profile" method="POST">
    @csrf\n\n    <label>Name:</label>\n    <input type="text" name="name">\n\n    <button type="submit">Update</button>
</form>`},
                    outputExample: {description: 'Expected rendered HTML (simplified)', outputCode: `<form action="/profile" method="POST">
    <input type="hidden" name="_token" value="GENERATED_CSRF_TOKEN">\n
    <label>Name:</label>\n    <input type="text" name="name">\n\n    <button type="submit">Update</button>
</form>`},
                    explanations: [
                        '`@csrf` automatically creates the hidden token field.',
                        'The browser includes the hidden token when submitting the form.',
                        'Laravel uses the token during request verification when token validation is required.',
                        '`GENERATED_CSRF_TOKEN` represents a generated value, not a literal token to copy.',
                        'Important: Always include `@csrf` in Laravel Blade forms that submit POST, PUT, PATCH, or DELETE requests.'
                    ]
                }
            }, {
                title: 'B. `csrf_token()` – Retrieve the Current CSRF Token', definition: 'The `csrf_token()` helper function retrieves the CSRF token associated with the current session.', example: {
                    syntax: {codeSyntax: `csrf_token();`, explanations: [
                        '**`csrf_token()`** - Laravel helper function.',
                        '**Return value** - The current session\'s CSRF token.',
                        '**`;`** - Terminates the PHP statement. '
                    ]},
                    codeExample: {code: `$token = csrf_token();\n\necho $token;`},
                    outputExample: {outputCode: `GENERATED_CSRF_TOKEN`},
                    explanations: [
                        '`csrf_token()` retrieves the current session token.',
                        '`$token` stores the retrieved value.',
                        '`echo` displays the value.',
                        'The actual token is generated dynamically and is not the same for every session.'
                    ]
                }
            }, {
                title: 'C. `$request->session()->token()` – Retrieve the Session CSRF Token', definition: 'Retrieves the CSRF token directly from the current Laravel session using the Request object.', example: {
                    syntax: {codeSyntax: `$request->session()->token();`, explanations: [
                        '**`$request`** - Incoming HTTP Request object.',
                        '**`session()`** - Accesses the current session.',
                        '**`token()`** - Retrieves the session\'s CSRF token.'
                    ]},
                    codeExample: {code: `use Illuminate\\Http\\Request;\n
Route::get('/token', function (Request $request) {\n    $token = $request->session()->token();\n    return $token;\n});`},
                    outputExample: {outputCode: `GENERATED_CSRF_TOKEN`},
                    explanations: [
                        'The route retrieves the current session\'s CSRF token and returns it as the response.',
                        'This method and `csrf_token()` provide access to the current session token through different interfaces.'
                    ]
                }
            }, {
                title: 'D. `@method()` – Specify an HTTP Method in an HTML Form', definitions: [
                    'The `@method` Blade directive generates a hidden `_method` input that allows an HTML form to simulate HTTP methods such as PUT, PATCH, and DELETE.',
                    'HTML forms natively support GET and POST. Laravel uses method spoofing to support other HTTP methods.'
                ], examples: [{
                    syntax: {codeSyntax: `@method('PUT')`, explanations: [
                        '**`@method`** - Blade directive for HTTP method spoofing.',
                        '**`\'PUT\'`** - The HTTP method to simulate.',
                        '**`_method`** - Hidden HTML input field generated by Laravel.'
                    ]},
                    codeExample: {code: `<form action="/profile" method="POST">
    @csrf\n    @method('PUT')\n
    <input type="text" name="name">\n    <button type="submit">Update Profile</button>
</form>`},
                    outputExample: {outputCode: `<form action="/profile" method="POST">
    <input type="hidden" name="_token" value="GENERATED_CSRF_TOKEN">\n    <input type="hidden" name="_method" value="PUT">\n
    <input type="text" name="name">\n    <button type="submit">Update Profile</button>
</form>`},
                    explanations: [
                        '`@csrf` provides the CSRF token.',
                        '`@method(\'PUT\')` tells Laravel to interpret the request as PUT.',
                        'The browser physically submits a POST request.',
                        'Laravel processes it as a PUT request after method spoofing.'
                    ]
                }, {
                    description: 'Other supported examples', codeExample: {code: `@method('PUT')\n@method('PATCH')\n@method('DELETE')`}
                }]
            }, {
                title: 'E. `X-CSRF-TOKEN` – CSRF Request Header', definition: '`X-CSRF-TOKEN` is an HTTP request header used to send the CSRF token when making AJAX or JavaScript-based requests.', example: {
                    codeExamples: [
                        {description: 'First, add a CSRF meta tag to the Blade layout', code: `<meta name="csrf-token" content="{{ csrf_token() }}">`},
                        {description: 'Then configure jQuery', code: `$.ajaxSetup({
    headers: {
        'X-CSRF-TOKEN':
        $('meta[name="csrf-token"]').attr('content')
    }
});`}
                    ],
                    outputExample: {outputCode: `X-CSRF-TOKEN: GENERATED_CSRF_TOKEN`, explanations: [
                        'The meta tag stores the current CSRF token in the HTML document.',
                        'jQuery reads the token from the meta tag.',
                        '`$.ajaxSetup()` configures the default AJAX request headers.',
                        'The request sends the token through `X-CSRF-TOKEN`.',
                        'Laravel\'s middleware can use this header for CSRF verification.'
                    ]},
                    explanation: 'This approach is useful when submitting data without reloading the webpage.'
                }
            }, {
                title: 'F. `X-XSRF-TOKEN` – CSRF Cookie-Based Header', definitions: [
                    '`X-XSRF-TOKEN` is an HTTP request header that carries the CSRF token obtained from Laravel\'s encrypted `XSRF-TOKEN` cookie.',
                    'Laravel includes the `XSRF-TOKEN` cookie in its responses. JavaScript libraries such as Axios can automatically read the cookie and send its value in the corresponding header for same-origin requests.'
                ], example: {
                    codeExample: {code: `axios.post('/profile', {\n    name: 'John'\n});`},
                    outputExamples: [
                        {description: 'Expected request components', outputCode: `HTTP Method: POST\nURL: /profile\n\nRequest headers:\nX-XSRF-TOKEN: GENERATED_CSRF_TOKEN\n\nRequest body:\nname = John`},
                        {description: 'Expected result', outputCode: `HTTP 200 OK`, explanation: 'Assumption: The route exists, the request is properly authenticated if required, and all security checks pass.'}
                    ],
                    explanations: [
                        'Laravel provides the `XSRF-TOKEN` cookie.',
                        'Axios can read the cookie.',
                        'Axios sends its value through the `X-XSRF-TOKEN` header.',
                        'Laravel uses the header for CSRF token verification when required.'
                    ]
                }
            }, {
                header: 'Difference between the two headers', table: {
                    th: ['Header', 'Token source'], td: [
                        ['X-CSRF-TOKEN', 'Usually obtained from an HTML meta tag.'],
                        ['X-XSRF-TOKEN', "Obtained from Laravel's XSRF-TOKEN cookie."]
                    ]
                }
            }
        ]
    }, {
        title: 'Laravel CSRF Middleware', definitions: [
            'Middleware is a component that filters and processes HTTP requests before they reach the application\'s routes or controllers.',
            'Laravel includes request-forgery protection in its default `web` middleware group.'
        ], example: {
            codeExamples: [
                {description: 'In Laravel 13, the middleware is', code: `Illuminate\\Foundation\\Http\\Middleware\\PreventRequestForgery`},
                {description: 'Basic middleware concept', code: `Incoming HTTP Request
        |
        v
CSRF Middleware
        |
        v
Request Verification
        |
   +----+----+
   |         |
 Valid     Invalid
   |         |
   v         v
Route      Rejected
Handler    Request`, 
                explanations: [
                    'Incoming requests pass through the middleware.',
                    'Laravel checks the request origin and, when necessary, the CSRF token.',
                    'Valid requests continue to the route handler.',
                    'Invalid requests are rejected.'
                ]},
            ]
        }, lists: [
            {
                header: 'Middleware configuration in Laravel 13', example: {
                    codeExample: {
                        description: 'File: `bootstrap/app.php`', 
                        code: `use Illuminate\\Foundation\\Configuration\\Middleware;\n\n->withMiddleware(function (Middleware $middleware): void {\n    $middleware->preventRequestForgery();\n})`,
                        explanations: [
                            '**`bootstrap/app.php`** - Application configuration file.',
                            '**`withMiddleware()`** - Configures application middleware.',
                            '**`Middleware`** - Laravel middleware configuration class.',
                            '**`preventRequestForgery()`** - Configures request-forgery protection.'
                        ]
                    }, explanation: 'Laravel 13 already includes request-forgery protection in its default web middleware group. This configuration method allows developers to customize its behavior.'
                }
            }
        ]
    }, {
        title: 'Excluding Routes from CSRF Protection', definitions: [
            'Excluding a URI means configuring Laravel not to apply its CSRF protection checks to a particular route or URI pattern.',
            'This is sometimes necessary for external services that send webhook requests because those services cannot provide your application\'s session CSRF token.',
            'Security caution: Exclusions should be limited to specific endpoints that genuinely require them. Do not disable CSRF protection for ordinary user-facing forms.'
        ], example: {
            syntax: {
                description: 'Laravel 13 uses `preventRequestForgery()` in `bootstrap/app.php`.', 
                codeSyntax: `->withMiddleware(function (Middleware $middleware): void {\n    $middleware->preventRequestForgery(except: [\n        'stripe/*',\n    ]);\n})`,
                explanations: [
                    '| `preventRequestForgery()` | Configures CSRF protection.            |',
                    '| `except`                  | Specifies URI patterns to exclude.     |',
                    '| `\'stripe/*\'`              | Matches URIs beginning with `stripe/`. |'
                ]
            }, codeExamples: [
                {description: 'Suppose an external payment service sends webhook requests to', code: `POST /stripe/webhook`},
                {description: 'Configuration', code: `$middleware->preventRequestForgery(except: [\n    'stripe/*',\n]);`}
            ], outputExample: {explanation: 'The matching webhook URI is excluded from Laravel\'s CSRF request-forgery checks.'}, explanations: [
                'External webhook providers generally do not have access to the application\'s session token. The exclusion allows their requests to reach the webhook handler.',
                'However, the webhook must still verify the provider\'s signature or another appropriate authentication mechanism. Excluding CSRF protection does not make a webhook trustworthy.'
            ]
        }
    }, {
        title: 'Origin Verification in Laravel 13', definitions: [
            'Origin verification is a security mechanism that checks where an HTTP request originated before allowing it to proceed.',
            'Laravel 13 uses the browser\'s `Sec-Fetch-Site` request header as part of its request-forgery protection.'
        ], examples: [{
            syntax: {codeSyntax: `$middleware->preventRequestForgery(\n    originOnly: true\n);`, explanations: [
                '**`preventRequestForgery()`** - Configures request-forgery protection.',
                '**`originOnly`** - Enables origin-only verification.',
                '**`true`** - Enables the origin-only setting.'
            ]}, codeExample: {
                description: 'File: `bootstrap/app.php`', code: `use Illuminate\\Foundation\\Configuration\\Middleware;\n
->withMiddleware(function (Middleware $middleware): void {\n    $middleware->preventRequestForgery(\n        originOnly: true\n    );\n})`
            }, outputExample: {
                outputCode: `| Request origin   | Expected behavior               |
| ---------------- | ------------------------------- |
| Same origin      | Allowed by origin verification. |
| Different origin | Rejected with HTTP 403.         |`
            }, explanations: [
                'When `originOnly` is enabled, Laravel relies solely on origin verification instead of falling back to traditional CSRF token verification.',
                'This requires appropriate browser support and HTTPS for the `Sec-Fetch-Site` header. It should be configured only when its security implications are understood.'
            ]
        }, {
            description: 'Allow same-site requests - If your application needs to accept requests from related subdomains, Laravel also supports',
            codeExample: {code: `$middleware->preventRequestForgery(\n    allowSameSite: true\n);`},
            explanation: 'This allows same-site requests in addition to same-origin requests.'
        }]
    }, {
        title: 'Laravel CSRF Error and Response', definition: 'One common problem when working with Laravel CSRF protection is receiving a **419 Page Expired** response.', lists: [
            {
                title: 'What is a 419 error?', definition: 'A 419 error commonly indicates that a request failed Laravel\'s CSRF token validation or that the session has expired.', examples: [{
                    codeExample: {
                        description: 'Suppose a user submits a form without a valid CSRF token.', 
                        code: `<form action="/profile" method="POST">\n    <input type="text" name="name">\n    <button type="submit">Update</button>\n</form>`,
                        explanation: 'Notice that the form does not contain `@csrf`.'
                    }, outputExample: {outputCode: `419 | Page Expired`, explanation: 'The request was rejected because the required CSRF verification did not pass.'},
                    explanations: [
                        'The form submits a POST request.',
                        'It does not provide the required CSRF token.',
                        'The request fails the applicable security checks.',
                        'Laravel rejects the request.'
                    ]
                }, {
                    description: 'Add the `@csrf` directive', 
                    codeExample: {code: `<form action="/profile" method="POST">\n    @csrf\n    <input type="text" name="name">\n    <button type="submit">Update</button>\n</form>`},
                    outputExample: {outputCode: `HTTP 200 OK`}, explanation: 'Assumption: The route exists, other required validations pass, and no other application errors occur.'
                }]
            }
        ]
    }, {
        title: 'Complete Laravel CSRF Example', definitions: [
            'This example demonstrates how to implement CSRF protection in a simple Laravel profile-update form.',
            '**Scenario:** A user submits a form to update their profile name.'
        ], lists: [
            {
                header: 'Step 1: Create a route', example: {
                    codeExample: {description: 'File: `routes/web.php`', code: `use Illuminate\\Support\\Facades\\Route;
use Illuminate\\Http\\Request;\n
Route::get('/profile', function () {\n    return view('profile');\n});\n
Route::post('/profile', function (Request $request) {
    $validated = $request->validate([\n        'name' => 'required|string|max:255',\n    ]);\n
    return response()->json([\n        'message' => 'Profile updated successfully!',\n        'name' => $validated['name'],\n    ]);
});`},
                    explanations: [
                        '`GET /profile` displays the profile form.',
                        '`POST /profile` receives the submitted form.',
                        '`Request $request` receives the incoming request.',
                        '`validate()` checks the submitted name.',
                        '`response()->json()` returns the result.'
                    ]
                }
            }, {
                header: 'Step 2: Create the Blade form', example: {
                    codeExample: {description: 'File: `resources/views/profile.blade.php`', code: `<!DOCTYPE html>
<html>
<head>
    <title>Profile Update</title>
</head>
<body>
    <h2>Update Profile</h2>
    <form action="/profile" method="POST">
        @csrf

        <label>Name:</label>
        <input type="text" name="name" placeholder="Enter your name">

        <button type="submit">Update Profile</button>
    </form>
</body>
</html>`},
                    explanations: [
                        '`action="/profile"` specifies the destination.',
                        '`method="POST"` specifies the HTTP method.',
                        '`@csrf` generates the hidden CSRF token.',
                        '`name="name"` identifies the submitted input.',
                        'The button submits the form.'
                    ]
                }
            }, {
                header: 'Step 3: Sample user input', example: {
                    codeExample: {code: `| Field | Value |\n| ----- | ----- |\n| Name  | John  |`},
                }
            }, {
                header: 'Step 4: Expected output', example: {
                    outputExample: {description: 'Successful submission', outputCode: `{\n    "message": "Profile updated successfully!",\n    "name": "John"\n}`, 
                        explanations: [
                        'The user opens the profile page.',
                        'Laravel generates a CSRF token.',
                        'The token is included in the form.',
                        'The user enters `John` and submits the form.',
                        'Laravel verifies the request.',
                        'The name passes validation.',
                        'Laravel returns a successful JSON response.'
                    ]}, explanation: '**Important:** This example demonstrates request validation and response generation. It does not save the updated name to a database.'
                }
            }
        ]
    }, {
        title: 'Laravel CSRF Cheat Sheet Summary', definition: 'This is the quick-reference table of important Laravel CSRF syntaxes.',
        table: {
            th: ['Syntax', 'Purpose'], td: [
                ['@csrf', 'Generate a hidden CSRF token field.'],
                ['csrf_token()', 'Retrieve the current CSRF token.'],
                ['$request->session()->token()', 'Retrieve the session CSRF token.'],
                ["@method('PUT')", 'Simulate a PUT request.'],
                ["@method('PATCH')", 'Simulate a PATCH request.'],
                ["@method('DELETE')", 'Simulate a DELETE request.'],
                ['X-CSRF-TOKEN', 'Send a token through an HTTP header.'],
                ['X-XSRF-TOKEN', 'Send the cookie-based CSRF token through an HTTP header.'],
                ['preventRequestForgery()', 'Configure CSRF protection.'],
                ['originOnly: true', 'Enable origin-only verification.'],
                ['allowSameSite: true', 'Allow same-site requests.'],
                ['except: [...]', 'Exclude specified URI patterns from CSRF checks.']
            ]
        }
    }, {
        title: 'Important Differences', table: {
            th: ['Term', 'Definition'], td: [
                ['CSRF', 'A type of web security attack.'],
                ['CSRF Token', 'A session-associated security value.'],
                ['@csrf', 'Blade directive that generates a hidden token field.'],
                ['csrf_token()', 'Helper function that retrieves the current token.'],
                ['CSRF Middleware', 'Component that checks incoming requests.'],
                ['@method', 'Blade directive for HTTP method spoofing.'],
                ['X-CSRF-TOKEN', 'HTTP header used to transmit a CSRF token.'],
                ['X-XSRF-TOKEN', 'HTTP header that carries the cookie-based token.'],
                ['419 Page Expired', 'Common Laravel response when CSRF token verification fails or the session expires.']
            ]
        }
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'CSRF stands for Cross-Site Request Forgery.',
            'It is a web security vulnerability involving unauthorized requests through an authenticated user\'s browser.',
            'Laravel provides built-in CSRF protection.',
            'CSRF tokens are associated with user sessions.',
            'The `@csrf` directive is used in Blade forms.',
            'The `csrf_token()` function retrieves the current CSRF token.',
            'The `@method` directive supports PUT, PATCH, and DELETE form submissions.',
            '`X-CSRF-TOKEN` and `X-XSRF-TOKEN` are used for token transmission through HTTP headers.',
            'CSRF protection is included in Laravel\'s default web middleware group.',
            ' Webhook routes may require carefully configured CSRF exclusions.',
            'Laravel 13 includes origin verification as an additional protection mechanism.',
            'A 419 response commonly indicates a CSRF verification or session-related problem.'
        ]
    }, {
        title: 'References and Further Reading', references: [
            '[Laravel 13 – CSRF Protection](https://laravel.com/php/docs/13.x/csrf?utm_source=chatgpt.com)',
            '[Laravel Documentation – CSRF Protection on GitHub](https://github.com/laravel/docs/blob/13.x/csrf.md?utm_source=chatgpt.com)',
            '[Laravel 8 – CSRF Protection (Older Version)](https://laravel.com/php/docs/8.x/csrf?utm_source=chatgpt.com)'
        ]
    }
]