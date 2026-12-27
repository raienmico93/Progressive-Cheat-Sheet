import { type Components } from "../../../../components/Documentation"

export const LaravelAuthentication: Components[] = [
    {
        title: 'What is Laravel Authentication?', definitions: [
            '**Laravel Authentication** is a security mechanism that verifies the identity of a user before allowing them to access protected areas or resources of a web application.',
            'It determines whether a person accessing an application is a registered and authenticated user.',
            'For example, when a user logs in using an email address and password, Laravel checks whether the submitted credentials match an existing user account.',
            'If the credentials are correct, Laravel authenticates the user and establishes an authenticated session.',
            <><ul>Main purposes of authentication:
                <li>Verify user identities.</li>
                <li>Allow registered users to log in.</li>
                <li>Prevent unauthenticated users from accessing protected pages.</li>
                <li>Maintain user login sessions.</li>
                <li>Allow users to log out securely.</li>
                <li>Support password recovery and additional account security features.</li>
            </ul></>
        ]
    }, {
        title: 'Main Components of Laravel Authentication', definition: 'Laravel authentication is built around several important components.', lists: [
            {
                title: 'A. Auth Facade', definition: 'The `Auth` facade provides methods for authenticating users and accessing authentication-related information.', example: {
                    syntax: {codeSyntax: `use Illuminate\\Support\\Facades\\Auth;`},
                    codeExample: {code: `$user = Auth::user();`},
                    outputExample: {outputCode: `App\\Models\\User Object`},
                    explanations: [
                        '`Auth` accesses Laravel\'s authentication services.', 
                        '`user()` retrieves the currently authenticated user.', 
                        '`$user` stores the authenticated user\'s information.']
                }
            }, {
                title: 'B. Guards', definitions: [
                    'Guards determine how users are authenticated for each incoming request.',
                    'Laravel provides a session-based guard by default for browser-based applications.'
                ], example: {
                    syntax: {codeSyntax: `Auth::guard('web')->check();`},
                    codeExample: {code: `if (Auth::guard('web')->check()) {\n    echo "User is authenticated.";\n} else {\n    echo "User is not authenticated.";\n}`},
                    outputExample: {outputCode: `User is authenticated.`},
                    explanations: [
                        '`guard(\'web\')` selects the web authentication guard.',
                        '`check()` determines whether the guard has an authenticated user.',
                        'The method returns `true` or `false`.'
                    ]
                }
            }, {
                title: 'C. User Providers', definitions: [
                    'Providers determine how Laravel retrieves users from persistent storage, such as a database.',
                    'Laravel supports Eloquent and database-based user retrieval.'
                ], example: {
                    codeExample: {
                        description: 'File: `config/auth.php`', 
                        code: `'providers' => [\n    'users' => [\n        'driver' => 'eloquent',\n        'model' => App\\Models\\User::class,\n    ],\n],`,
                        explanations: [
                            '**`providers`** - Contains user provider configurations.',
                            '**`users`** - Name of the user provider.',
                            '**`driver`** - Specifies how users are retrieved.',
                            '**`eloquent`** - Uses Laravel Eloquent ORM.',
                            '**`model`** - Specifies the user model.'
                        ]
                    },
                    explanation: 'The provider tells Laravel where and how to retrieve user information when authentication is performed.'
                }
            }, {
                title: 'D. User Model', definition: 'The User model represents user records stored in the database.', example: {
                    syntax: {description: 'Default location', codeSyntax: `app/Models/User.php`},
                    codeExample: {code: `use Illuminate\\Foundation\\Auth\User as Authenticatable;

class User extends Authenticatable
{
    protected $fillable = [\n        'name',\n        'email',\n        'password',\n    ];
}`},
                    explanation: 'The User model represents an account that can be authenticated by Laravel. It extends `Authenticatable`, which provides the functionality required by Laravel\'s authentication system.'
                }
            }, {
                title: 'E. Middleware', definitions: [
                    'Middleware filters incoming HTTP requests and can restrict access to specific routes based on authentication status.',
                    'Laravel provides the `auth` middleware.'
                ], example: {
                    syntax: {codeSyntax: `->middleware('auth');`},
                    codeExample: {code: `Route::get('/dashboard', function () {\n    return "Welcome to Dashboard!";\n})->middleware('auth');`},
                    outputExamples: [
                        {description: 'Output when authenticated', outputHTML: <>Welcome to Dashboard!</>},
                        {description: 'Output when unauthenticated', outputHTML: <>Redirected to the login page.</>}
                    ],
                    explanations: [
                        'The `auth` middleware checks whether the user is authenticated before allowing access to the dashboard.',
                        'Laravel\'s guards and providers should not be confused with roles and permissions.'
                    ]
                }
            }, 
        ]
    }, {
        title: 'Laravel Authentication Methods and Syntax', definition: 'The following are commonly used authentication methods provided by Laravel\'s `Auth` facade.', lists: [
            {
                title: 'A. `attempt()` – Authenticate User Credentials', definition: 'Attempts to authenticate a user using the supplied credentials.', example: {
                    syntax: {codeSyntax: `Auth::attempt([\n    'email' => $email,\n    'password' => $password,\n]);`},
                    codeExample: {code: `use Illuminate\\Support\\Facades\\Auth;

$credentials = [
    'email' => 'john@gmail.com',
    'password' => 'password123',
];

if (Auth::attempt($credentials)) {
    echo "Login successful!";
} else {
    echo "Invalid credentials!";
}`},
                    outputExample: {description: 'Successful authentication', outputCode: `Login successful!`},
                    explanations: [
                        '`Auth::attempt()` checks the submitted credentials.',
                        '`email` identifies the user account.',
                        '`password` is checked against the stored password hash.',
                        'If authentication succeeds, Laravel establishes an authenticated session.',
                        'The method returns `true` if successful and `false` otherwise.',
                        'Important: Laravel expects the stored password to be hashed. Never store plain-text passwords.'
                    ]
                }
            }, {
                title: 'B. `check()` – Check Authentication Status', definition: 'Determines whether a user is currently authenticated.', example: {
                    syntax: {codeSyntax: `Auth::check();`},
                    codeExample: {code: `if (Auth::check()) {\n    echo "User is logged in.";\n} else {\n    echo "User is not logged in.";\n}`},
                    outputExample: {outputCode: `User is logged in.`},
                    explanation: <><ul>The `check()` method returns a Boolean value.
                        <li>`true` means an authenticated user exists.</li>
                        <li>`false` means no authenticated user exists.</li>
                    </ul></>
                }
            }, {
                title: 'C. `user()` – Retrieve the Authenticated User', definition: 'Retrieves the currently authenticated user.', example: {
                    syntax: {codeSyntax: `Auth::user();`},
                    codeExamples: [
                        {code: `$user = Auth::user();\n\necho $user->name;`},
                        {description: 'Sample database record', code: `| ID | Name | Email           |\n| -- | ---- | --------------- |\n| 1  | John | john\@gmail.com |`}
                    ],
                    outputExample: {outputCode: `John`},
                    explanations: [
                        '`Auth::user()` retrieves the current authenticated user.',
                        '`$user` stores the user object.',
                        '`name` accesses the user\'s name.'
                    ]
                }
            }, {
                title: 'D. `id()` – Retrieve the Authenticated User ID', definition: 'Retrieves the ID of the currently authenticated user.', example: {
                    syntax: {codeSyntax: `Auth::id();`},
                    codeExample: {code: `$userId = Auth::id();\n\necho $userId;`},
                    outputExample: {outputCode: `1`},
                    explanation: 'The `id()` method returns the primary key of the authenticated user.'
                }
            }, {
                title: 'E. `logout()` – Log Out a User', definition: 'Logs out the currently authenticated user.', examples: [{
                    syntax: {codeSyntax: `Auth::logout();`},
                    codeExample: {code: `Auth::logout();\n\necho "Successfully logged out.";`},
                    outputExample: {outputCode: `Successfully logged out.`},
                    explanation: 'The `logout()` method ends the user\'s authenticated session for the selected guard.'
                }, {
                    description: 'For applications using session authentication, it is also recommended to invalidate the session and regenerate the CSRF token', 
                    codeExample: {code: `Auth::logout();\n\n$request->session()->invalidate();\n\n$request->session()->regenerateToken();`}
                }]
            }, {
                title: 'F. `guest()` – Check Whether a User Is Not Authenticated', definition: 'Determines whether the current user is a guest (not logged in).', example: {
                    syntax: {codeSyntax: `Auth::guest();`},
                    codeExample: {code: `if (Auth::guest()) {\n    echo "You are a guest.";\n} else {\n    echo "You are authenticated.";\n}`},
                    outputExample: {outputCode: `You are a guest.`},
                    explanation: 'The `guest()` method returns `true` when no user is authenticated and `false` otherwise.'
                }
            }, {
                title: 'G. `validate()` – Validate User Credentials', definition: 'Checks whether the provided credentials are valid without establishing an authenticated session.', example: {
                    syntax: {codeSyntax: `Auth::validate($credentials);`},
                    codeExample: {code: `$credentials = [\n    'email' => 'john@gmail.com',\n    'password' => 'password123',\n];\n
if (Auth::validate($credentials)) {\n    echo "Valid credentials.";\n} else {\n    echo "Invalid credentials.";\n}`},
                    outputExample: {outputCode: `Valid credentials.`},
                    explanation: 'Unlike `attempt()`, the `validate()` method checks credentials without logging the user in.'
                }
            }, {
                title: 'H. `once()` – Authenticate Without a Session', definition: 'Authenticates a user for the current request without using session storage or cookies to maintain the login.', example: {
                    syntax: {codeSyntax: `Auth::once($credentials);`},
                    codeExample: {code: `if (Auth::once([\n    'email' => 'john@gmail.com',\n    'password' => 'password123',\n])) {\n    echo "Authenticated for this request.";\n}`},
                    outputExample: {outputCode: `Authenticated for this request.`},
                    explanation: 'The user is authenticated for the current request only. The authentication is not persisted into subsequent requests through a session.'
                }
            }
        ]
    }, {
        title: 'Laravel Authentication Using Routes and Controllers', definition: 'Authentication can be implemented using routes and controller methods.', lists: [
            {
                title: 'A. Login Route', definition: 'A login route receives the user\'s login credentials and processes the authentication request.', example: {
                    syntax: {codeSyntax: `Route::post('/login', [AuthController::class, 'login']);`, explanations: [
                        '**`Route`** - Laravel routing facade.',
                        '**`post()`** - Defines a POST route.',
                        '**`/login`** - URL endpoint.',
                        '**`AuthController`** - Controller responsible for authentication.',
                        '**`login`** - Controller method that processes login.'
                    ]},
                }
            }, {
                title: 'B. Registration Route', definition: 'A registration route allows new users to create an account.', example: {
                    syntax: {codeSyntax: `Route::post('/register', [AuthController::class, 'register']);`},
                    codeExample: {code: `Route::get('/register', [AuthController::class, 'showRegister']);\n\nRoute::post('/register', [AuthController::class, 'register']);`},
                    explanations: ['GET displays the registration form.', 'POST processes the submitted registration information.']
                }
            }, {
                title: 'C. Protected Route', definition: 'A protected route restricts access to authenticated users.', example: {
                    codeExample: {code: `Route::get('/dashboard', function () {\n    return view('dashboard');\n})->middleware('auth');`},
                    outputExample: {explanations: [
                        'Authenticated user: Dashboard page is displayed.',
                        'Unauthenticated user: Redirected to the login page in a typical browser-based application.'
                    ]}, explanation: 'The `auth` middleware checks the user\'s authentication status before executing the route.'
                }
            }, {
                title: 'D. Logout Route', definition: 'A logout route allows authenticated users to terminate their login session.', example: {
                    syntax: {codeSyntax: `Route::post('/logout', [AuthController::class, 'logout']);`},
                    explanation: 'Laravel\'s browser authentication starter kits use POST for logout.'
                }
            }
        ]
    }, {
        title: 'Complete Laravel Authentication Example', definitions: [
            '**Scenario:** Create a simple user authentication system with registration, login, dashboard access, and logout.',
            'This example demonstrates manual authentication using Laravel\'s built-in authentication services rather than a prebuilt starter kit.'
        ], lists: [
            {
                header: 'Step 1: Create the controller', examples: [
                    {description: 'Run the Artisan command', codeExample: {code: `php artisan make:controller AuthController`}},
                    {description: 'File', codeExample: {code: `app/Http/Controllers/AuthController.php`}}
                ]
            }, {
                header: 'Step 2: Create the registration and login methods', example: {
                    codeExample: {
                        description: 'AuthController.php',
                        code: `<?php

namespace App\\Http\\Controllers;

use Illuminate\\Http\\Request;
use App\Models\\User;
use Illuminate\\Support\\Facades\\Auth;
use Illuminate\\Support\\Facades\\Hash;

class AuthController extends Controller
{
    // Display registration form
    public function showRegister()
    {
        return view('register');
    }

    // Register user
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:8',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
        ]);

        Auth::login($user);

        $request->session()->regenerate();

        return redirect('/dashboard');
    }

    // Display login form
    public function showLogin()
    {
        return view('login');
    }

    // Authenticate user
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if (Auth::attempt($credentials)) {

            $request->session()->regenerate();

            return redirect('/dashboard');
        }

        return back()->withErrors([
            'email' => 'Invalid email or password.',
        ]);
    }

    // Display dashboard
    public function dashboard()
    {
        return view('dashboard');
    }

    // Logout user
    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return redirect('/login');
    }
}`,
                        explanations: [
                            '**`Request $request`** - Receives submitted form data.',
                            '**`$request->validate()`** - Checks the submitted information.',
                            '**`User::create()`** - Creates a user database record.',
                            '**`Hash::make()`** - Hashes the password before storage.',
                            '**`Auth::login($user)`** - Authenticates the newly registered user.',
                            '**`Auth::attempt()`** - Checks login credentials.',
                            '**`$request->session()->regenerate()`** - Regenerates the session ID after login. ',
                            '**`Auth::logout()`** - Logs out the current user.',
                            '**`invalidate()`** - Invalidates the current session.',
                            '**`regenerateToken()`** - Regenerates the CSRF token.',
                            '**`redirect()`** - Redirects the browser to another URL.'
                        ]
                    }
                }
            }, {
                header: 'Step 3: Define the routes', example: {
                    codeExample: {
                        description: 'File: `routes/web.php`',
                        code: `use Illuminate\\Support\\Facades\\Route;
use App\\Http\\Controllers\\AuthController;\n
Route::get('/register', [AuthController::class, 'showRegister']);\n
Route::post('/register', [AuthController::class, 'register']);\n
Route::get('/login', [AuthController::class, 'showLogin']);\n
Route::post('/login', [AuthController::class, 'login']);\n
Route::get('/dashboard', [AuthController::class, 'dashboard'])\n    ->middleware('auth');\n
Route::post('/logout', [AuthController::class, 'logout'])\n    ->middleware('auth');`,
                        explanation: 'The routes define which controller method handles each authentication operation.'
                    }
                }, table: {
                    th: ['URL', 'HTTP method', 'Purpose'],
                    td: [
                        ['`/register`', 'GET', 'Display registration form'],
                        ['`/register`', 'POST', 'Register a user'],
                        ['`/login`', 'GET', 'Display login form'],
                        ['`/login`', 'POST', 'Authenticate a user'],
                        ['`/dashboard`', 'GET', 'Display protected dashboard'],
                        ['`/logout`', 'POST', 'Log out the user'],
                    ]
                }
            }, {
                header: 'Step 4: Create the registration form', example: {
                    codeExample: {
                        description: 'File: `resources/views/register.blade.php`', 
                        code: `<!DOCTYPE html>
<html>
<head>
    <title>Register</title>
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

        <label>Password:</label>
        <input type="password" name="password">
        <br><br>

        <button type="submit">Register</button>
    </form>
</body>
</html>`
                    }
                }
            }, {
                header: 'Step 5: Create the login form', example: {
                    codeExample: {
                        description: 'File: `resources/views/login.blade.php`', 
                        code: `<!DOCTYPE html>
<html>
<head>
    <title>Login</title>
</head>
<body>
    <h2>User Login</h2>
    <form action="/login" method="POST">
        @csrf

        <label>Email:</label>
        <input type="email" name="email">
        <br><br>

        <label>Password:</label>
        <input type="password" name="password">
        <br><br>

        <button type="submit">Login</button>
    </form>
</body>
</html>`
                    }
                }
            }, {
                header: 'Step 6: Create the dashboard', example: {
                    codeExample: {
                        description: 'File: `resources/views/dashboard.blade.php`', 
                        code: `<!DOCTYPE html>
<html>
<head>
    <title>Dashboard</title>
</head>
<body>
    <h1>Welcome, {{ Auth::user()->name }}!</h1>
    <p>You are successfully logged in.</p>
    
    <form action="/logout" method="POST">
        @csrf
        <button type="submit">Logout</button>
    </form>
</body>
</html>`
                    }
                }
            }, {
                header: 'Step 7: Expected outputs', example: {outputExamples: [
                    {
                        description: 'Registration page', 
                        outputCode: `## **User Registration**\n\nName: John\nEmail: john\@gmail.com\nPassword: ••••••••\n\nRegister`,
                        explanation: 'After submitting valid information, Laravel creates the account and authenticates the new user.'
                    }, {
                        description: 'Dashboard page', 
                        outputCode: `# **Welcome, John!**\n\nYou are successfully logged in.\n\nAuthenticated\n\nLogout`,
                        explanation: 'The dashboard displays the authenticated user\'s name using `Auth::user()->name`.'
                    }, {
                        description: 'Login failure', 
                        outputCode: `## **User Login**\n\nInvalid email or password.`,
                        explanation: 'Laravel redirects back to the login page with a validation error.'
                    }, {
                        description: 'Logout result', 
                        outputCode: `Logged out\n\n## **Login page**`,
                        explanation: 'nThe user is redirected to `/login`.'
                    }
                ], }
            }, {
                header: 'Overall Explanation', definitionsOrderly: [
                    'A visitor opens the registration page.',
                    'The visitor submits registration information.',
                    'Laravel validates the information.',
                    'Laravel creates a user account and securely hashes the password.',
                    'Laravel authenticates the new user.',
                    'The user can access the protected dashboard.',
                    'The user logs out, ending the authenticated session.',
                ]
            }, {
                header: 'Important implementation notes', definitions: [
                    'Ensure the User model permits the `name`, `email`, and `password` attributes through `$fillable`.',
                    'Run the database migrations before registering users.',
                    'The `unique:users` validation rule prevents duplicate email addresses.',
                    'The session regeneration after authentication helps protect against session fixation.',
                    'This example assumes the default `web` guard and session-based authentication.'
                ]
            }
        ]
    }, {
        title: 'Other Important Laravel Authentication Features', lists: [
            {
                title: 'A. `login()` – Manually Authenticate a User', definition: 'Authenticates a specific user instance without checking credentials through `attempt()`.', example: {
                    syntax: {codeSyntax: `Auth::login($user);`},
                    codeExample: {code: `$user = User::find(1);\n\nAuth::login($user);\n\necho Auth::user()->name;`},
                    outputExample: {outputCode: `John`},
                    explanations: [
                        '`User::find(1)` retrieves the user with ID 1.',
                        '`Auth::login($user)` authenticates that user.',
                        '`Auth::user()->name` retrieves the authenticated user\'s name.',
                        'This method is commonly used after successful registration or when an application has already verified a user\'s identity through another trusted process.'
                    ]
                }
            }, {
                title: 'B. `logoutOtherDevices()` – Log Out Other Devices', definition: 'Invalidates other authenticated sessions for the user after password confirmation.', example: {
                    syntax: {codeSyntax: `Auth::logoutOtherDevices($password);`},
                    codeExample: {code: `Auth::logoutOtherDevices($password);\n\necho "Other sessions have been invalidated.";`},
                    outputExample: {outputCode: `Other sessions have been invalidated.`},
                    explanation: 'This method helps users invalidate other login sessions when they want to secure their accounts. Its behavior depends on the configured authentication provider and session setup.'
                }
            }, {
                title: 'C. Password Reset', definitions: [
                    'Allows users to recover access to their accounts by requesting a password reset link.',
                    'Laravel provides password-reset services through its password broker.'
                ], example: {
                    syntax: {codeSyntax: `use Illuminate\\Support\\Facades\Password;\n\n$status = Password::sendResetLink([\n    'email' => $request->email,\n]);`},
                    codeExample: {code: `$status = Password::sendResetLink([\n    'email' => 'john@gmail.com',\n]);\n\necho $status;`},
                    outputExample: {outputCode: `passwords.sent`},
                    explanations: [
                        '`Password` accesses Laravel\'s password-reset services.',
                        '`sendResetLink()` requests that Laravel send a password-reset link.',
                        'The email address identifies the account.',
                        'The returned status indicates whether the request was processed successfully.',
                        'Actual email delivery requires proper mail configuration.'
                    ]
                }
            }, {
                title: 'D. Email Verification', definitions: [
                    'Confirms that a user has access to the email address associated with their account.',
                    'Laravel supports email verification through its authentication features.'
                ], example: {
                    syntax: {codeSyntax: `Auth::user()->hasVerifiedEmail();`},
                    codeExample: {code: `if (Auth::user()->hasVerifiedEmail()) {\n    echo "Email verified.";\n} else {\n    echo "Email not verified.";\n}`},
                    outputExample: {outputCode: `Email verified.`},
                    explanations: [
                        '`hasVerifiedEmail()` checks whether the authenticated user\'s email address has been verified.',
                        'It returns `true` or `false`.',
                        'The User model must implement Laravel\'s `MustVerifyEmail` contract for the standard verification workflow.'
                    ]
                }
            }, {
                title: 'E. Two-Factor Authentication (2FA)', definitions: [
                    'Two-factor authentication adds another verification step beyond the user\'s password.',
                    'For example, a user may need to enter a time-based verification code generated by an authenticator application.',
                    'Laravel starter kits support two-factor authentication through Fortify.'
                ], example: {
                    codeExample: {
                        description: 'File: `config/fortify.php`', 
                        code: `use Laravel\\Fortify\\Features;\n
'features' => [\n    Features::twoFactorAuthentication([\n        'confirm' => true,\n        'confirmPassword' => true,\n    ]),\n],`,
                        explanations: [
                            '**`Features`** - Fortify feature configuration class.',
                            '**`twoFactorAuthentication()`** - Enables two-factor authentication.',
                            '**`confirm`** - Requires confirmation of the 2FA setup.',
                            '**`confirmPassword`** - Requires password confirmation for 2FA changes.'
                        ]
                    },
                    outputExample: {explanation: `When configured, users can enable additional account verification and must complete the configured verification process when signing in.`},
                }
            }
        ]
    }, {
        title: 'Laravel Authentication Quick Reference Cheat Sheet', 
        definition: 'This table summarizes the most commonly used authentication methods.',
        table: {
            th: ['Method', 'Syntax', 'Purpose'], td: [
                ['`attempt()`', '`Auth::attempt($credentials)`', 'Authenticate using credentials'],
                ['`check()`', '`Auth::check()`', 'Check login status'],
                ['`user()`', '`Auth::user()`', 'Retrieve authenticated user'],
                ['`id()`', '`Auth::id()`', 'Retrieve authenticated user ID'],
                ['`logout()`', '`Auth::logout()`', 'Log out current user'],
                ['`guest()`', '`Auth::guest()`', 'Check whether user is a guest'],
                ['`validate()`', '`Auth::validate($credentials)`', 'Validate credentials without logging in'],
                ['`once()`', '`Auth::once($credentials)`', 'Authenticate for current request'],
                ['`login()`', '`Auth::login($user)`', 'Manually authenticate a user'],
                ['`guard()`', '`Auth::guard(\'web\')`', 'Select authentication guard'],
                ['`logoutOtherDevices()`', '`Auth::logoutOtherDevices($password)`', 'Invalidate other sessions'],
                ['`sendResetLink()`', '`Password::sendResetLink($data)`', 'Request a password reset link'],
                ['`hasVerifiedEmail()`', '`$user->hasVerifiedEmail()`', 'Check email verification'],
            ]
        }
    }, {
        title: 'Important Laravel Authentication Configuration', definition: 'Laravel stores authentication settings in:', example: {
            codeExample: {
                description: 'config/auth.php (One of the most important configuration sections is `guards`.)',
                code: `'guards' => [\n    'web' => [\n        'driver' => 'session',\n        'provider' => 'users',\n    ],\n],`,
                explanations: [
                    '**`guards`** - Defines authentication guards.',
                    '**`web`** - Default browser authentication guard.',
                    '**`driver`** - Defines the authentication mechanism.',
                    '**`session`** - Uses session-based authentication.',
                    '**`provider`** - Identifies the user provider.',
                    '**`users`** - References the configured user provider.'
                ]
            }
        }, table: {th: ['Technology', 'Purpose'], td: [
            ['Session', 'Maintains browser login sessions.'],
            ['Laravel Fortify', 'Provides authentication backend functionality.'],
            ['Laravel Sanctum', 'Provides SPA and API token authentication.'],
            ['Laravel Passport', 'Provides OAuth2 authentication.'],
            ['Eloquent', 'Retrieves user records through Laravel models.'],
        ]}, lists: [
            {
                header: 'Common authentication drivers and technologies', definition: 'Important distinction:', definitions: [
                    '**Fortify** provides authentication routes and backend logic.',
                    '**Sanctum** handles API tokens and SPA authentication.',
                    '**Passport** provides a full OAuth2 server implementation.',
                    '**Starter kits** provide ready-made authentication interfaces and application scaffolding.'
                ]
            }, {definition: 'For a typical browser-based application, Laravel\'s built-in session authentication and starter kits are suitable starting points. For APIs and SPAs, Sanctum is generally the simpler option.'}
        ]
    }, {
        title: 'Laravel Authentication Routes Summary', definition: 'When using Laravel starter kits with Fortify, the following routes are commonly registered, depending on enabled features.', 
        table: {th: ['Route', 'HTTP Method', 'Description'], td: [
            ['`/login`', 'GET', 'Display login form'],
            ['`/login`', 'POST', 'Process login'],
            ['`/logout`', 'POST', 'Log out user'],
            ['`/register`', 'GET', 'Display registration form'],
            ['`/register`', 'POST', 'Register user'],
            ['`/forgot-password`', 'GET', 'Display password recovery form'],
            ['`/forgot-password`', 'POST', 'Send reset link'],
            ['`/reset-password/{token}`', 'GET', 'Display password reset form'],
            ['`/reset-password`', 'POST', 'Update password'],
            ['`/email/verify`', 'GET', 'Display email verification notice'],
            ['`/two-factor-challenge`', 'GET', 'Display 2FA challenge'],
        ]}, lists: [
            {
                definition: 'To inspect the routes registered in your application, use:', example: {
                    codeExample: {code: `php artisan route:list`},
                    outputExample: {
                        outputCode: `GET|HEAD   login\nPOST       login\nPOST       logout\nGET|HEAD   register\nPOST       register\nGET|HEAD   forgot-password`
                    },
                    explanation: 'The exact routes depend on your Laravel version, installed authentication package, and enabled features.'
                }
            }
        ]
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'Authentication verifies the identity of a user.',
            'Laravel uses the `Auth` facade to manage authentication.',
            'Guards determine how users are authenticated.',
            'Providers determine how user records are retrieved.',
            'The `attempt()` method checks login credentials.',
            'The `check()` method checks whether a user is logged in.',
            'The `user()` method retrieves the authenticated user\'s information.',
            'The `id()` method retrieves the authenticated user\'s ID.',
            'The `logout()` method ends the authenticated session.',
            'The `auth` middleware protects routes from unauthenticated access.',
            'The `Hash::make()` method securely hashes passwords.',
            'Fortify provides authentication backend functionality.',
            'Sanctum supports SPA and API authentication.',
            'Email verification and two-factor authentication provide additional account security.'

        ]
    }, {
        title: 'References', references: [
            '[Laravel 13 – Authentication Documentation](https://laravel.com/php/docs/13.x/authentication.?utm_source=chatgpt.com) — Authentication, guards, providers, login, logout, and middleware.',
            '[Laravel 13 – Starter Kits](https://github.com/laravel/docs/blob/13.x/starter-kits.md?utm_source=chatgpt.com) — Authentication interfaces, Fortify, registration, password reset, and 2FA.',
            '[Laravel – Password Reset Documentation](https://laravel.com/php/docs/13.x/passwords?utm_source=chatgpt.com) — Password recovery and reset functionality.',
            '[Laravel 13 – Sanctum Documentation](https://laravel.com/docs/13.x/sanctum?utm_source=chatgpt.com) — API tokens and SPA authentication.',
            '[Laravel 13 – Authorization Documentation](https://laravel.com/docs/13.x/authorization?utm_source=chatgpt.com) — Roles, permissions, gates, and policies.'
        ]
    }
]