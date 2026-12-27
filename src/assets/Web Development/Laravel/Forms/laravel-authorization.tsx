import { type Components } from "../../../../components/Documentation"

export const LaravelAuthorization: Components[] = [
    {
        title: 'What is Laravel Authorization?', definitions: [
            'Laravel Authorization is a security feature that determines whether an authenticated user has permission to perform a particular action or access a specific resource within a Laravel application.',
            <><ul>It controls what users are allowed to do, such as:
                <li>View a particular record.</li>
                <li>Create a new post.</li>
                <li>Edit their own profile.</li>
                <li>Update or delete a post.</li>
                <li>Access an administrator dashboard.</li>
                <li>Manage specific application resources.</li>
            </ul></>,
            'For example, a user may successfully log in to a blog application but may only be allowed to edit posts that they own.',
            'Laravel checks these permissions through its authorization system.'
        ], table: {
            th: ['Authentication', 'Authorization'],
            td: [
                ['Determines who the user is.', 'Determines what the user can do.'],
                ['Verifies user identity.', 'Checks user permissions.'],
                ['Example: Logging in.', 'Example: Editing a post.'],
                ['Answers: Who are you?', 'Answers: Are you allowed?'],
            ], explanation: 'Important: Being authenticated does not automatically mean that a user is authorized to perform every action.'
        }
    }, {
        title: '2 Types of Laravel Authorization', definition: 'Laravel provides two primary authorization mechanisms:', lists: [
            {
                title: 'Gates (Closure-based)', definitions: [
                    'Gates define authorization rules using closures. They are useful for actions that are not necessarily associated with a particular model or resource.',
                    'Example: Checking whether a user can access an administrator dashboard.'
                ]
            }, {
                title: 'Policies (Class-based)', definitions: [
                    'Policies organize authorization rules into classes associated with models or resources.',
                    'Example: Checking whether a user can update or delete a particular blog post.'
                ]
            }, {
                header: 'Difference between Gates and Policies:', table: {
                    th: ['Gates', 'Policies'],
                    td: [
                        ['Use closures.', 'Use PHP classes and methods.'],
                        ['Suitable for general actions.', 'Suitable for model-related actions.'],
                        ['Usually defined in AppServiceProvider.', 'Usually stored in app/Policies.'],
                        ['Example: Access dashboard.', 'Example: Update a post.'],
                    ], explanation: 'Laravel allows applications to use both Gates and Policies together.'
                }
            }
        ]
    }, {
        title: 'Laravel Gates', definitions: [
            'A Gate is a Laravel authorization mechanism that uses a closure to determine whether an authenticated user is allowed to perform a particular action.',
            <><ul>It returns a Boolean result:
                <li>true – The user is authorized.</li>
                <li>false – The user is not authorized.</li>
            </ul></>
        ], example: {
            syntax: {codeSyntax: `Gate::define('ability-name', function (User $user) {\n    return condition;\n});`, explanations: [
                '**Gate** - Laravel facade used to define authorization rules.',
                '**define()** - Registers a new authorization ability.',
                '**\'ability-name\'** - Name identifying the authorization ability.',
                '**function** - Defines the closure containing the authorization logic.',
                '**User $user** - Represents the currently authenticated user.',
                '**return** - Returns the authorization result.',
                '**condition** - Determines whether the user is allowed.'
            ]}, codeExamples: [{
                description: 'File: app/Providers/AppServiceProvider.php',
                code: `<?php\n
namespace App\\Providers;\n
use Illuminate\\Support\\Facades\\Gate;
use Illuminate\\Support\\ServiceProvider;
use App\\Models\\User;\n
class AppServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        Gate::define('access-dashboard', function (User $user) {
            return $user->role === 'admin';
        });
    }
}`,
                explanations: [
                    'Gate is imported to define an authorization rule.',
                    'Gate::define() creates an ability named access-dashboard.',
                    '$user->role retrieves the authenticated user\'s role.',
                    '=== \'admin\' checks whether the role is exactly admin.',
                    'The closure returns true or false.'
                ]
            }, {code: `Sample user data:\nUser	Role\nJohn	admin\nMark	student`}
            ], 
            outputExample: {outputCode: `John -> Allowed -> true\nMark -> Denied -> false`}, 
            explanation: 'John receives true because his role is admin. Mark receives false because his role is student.'
        }, lists: [
            {
                title: 'Authorizing a Gate Using allows()', definition: 'The allows() method checks whether the currently authenticated user is permitted to perform a specified ability.', example: {
                    syntax: {codeSyntax: `Gate::allows('ability-name');`},
                    codeExample: {code: `use Illuminate\\Support\\Facades\\Gate;\n\nif (Gate::allows('access-dashboard')) {\n    echo "Access granted!";\n} else {\n    echo "Access denied!";\n}`},
                    outputExample: {outputCode: `For an admin:\nAccess granted!\n\nFor a student:\nAccess denied!`},
                    explanations: [
                        'Gate::allows() evaluates the specified authorization ability.',
                        'If the result is true, the first block executes.',
                        'If the result is false, the else block executes.'
                    ]
                }
            }, {
                title: 'Authorizing a Gate Using denies()', definition: 'The denies() method checks whether the current user is not authorized to perform a particular action.', example: {
                    syntax: {codeSyntax: `Gate::denies('ability-name');`},
                    codeExample: {code: `if (Gate::denies('access-dashboard')) {\n    echo "You are not allowed to access this page.";\n} else {\n    echo "Welcome to the dashboard!";\n}`},
                    outputExample: {outputCode: `You are not allowed to access this page.`},
                    explanations: [
                        'denies() returns true when authorization is refused.',
                        'denies() returns false when authorization is granted.'
                    ]
                }
            }, {
                title: 'Authorizing a Gate Using authorize()', definition: 'The authorize() method checks an authorization ability and automatically throws an authorization exception when permission is denied.', example: {
                    syntax: {codeSyntax: `Gate::authorize('ability-name');`},
                    codeExample: {code: `Gate::authorize('access-dashboard');\n\necho "Welcome to the dashboard!";`},
                    outputExamples: [
                        {description: 'Expected output for an admin', outputCode: `Welcome to the dashboard!`}, 
                        {description: 'Expected result for a student', outputCode: `HTTP 403 Forbidden`}
                    ], explanations: [
                        'If the user is authorized, the application continues executing. Otherwise, Laravel throws an authorization exception and returns a 403 Forbidden response.',
                        'Unlike allows(), authorize() does not simply return a Boolean result. '
                    ]
                }
            }
        ]
    }, {
        title: 'Laravel Policies', definitions: [
            'A Policy is a PHP class that organizes authorization rules for a particular model or resource.',
            'Policies determine whether a user can perform actions such as viewing, creating, updating, or deleting records.',
            'For example, in a blog application, a PostPolicy can determine whether a user is allowed to edit or delete a specific post.'
        ], examples: [
            {
                description: 'Creating a Policy - Laravel provides an Artisan command to generate a policy class.', 
                syntax: {codeSyntax: `php artisan make:policy PolicyName`},
                codeExample: {code: `php artisan make:policy PostPolicy`},
                outputExample: {outputCode: `INFO Policy [app/Policies/PostPolicy.php] created successfully.`},
                explanations: [
                    'php artisan executes a Laravel command.',
                    'make:policy generates a new policy class.',
                    'PostPolicy is the name of the policy.'
                ]
            }, {
                description: 'Creating a Policy With Model Methods', 
                syntax: {codeSyntax: `php artisan make:policy PolicyName --model=ModelName`},
                codeExample: {code: `php artisan make:policy PostPolicy --model=Post`},
                outputExample: {outputCode: `INFO Policy [app/Policies/PostPolicy.php] created successfully.`},
                explanation: <><ul>The --model=Post option generates a policy with commonly used authorization methods for the Post model, including:
                    <li>viewAny()</li>
                    <li>view()</li>
                    <li>create()</li>
                    <li>update()</li>
                    <li>delete()</li>
                    <li>restore()</li>
                    <li>forceDelete()</li>
                </ul></>
            }
        ], lists: [
            {
                title: 'Writing a Policy', definition: 'Writing a policy means creating methods that define the conditions under which a user is allowed to perform specific actions on a resource.', example: {
                    description: 'File: app/Policies/PostPolicy.php',
                    codeExamples: [{code: `<?php\n
namespace App\\Policies;\n\nuse App\\Models\\User;\nuse App\\Models\\Post;\n
class PostPolicy\n{\n    public function update(User $user, Post $post): bool\n    {\n        return $user->id === $post->user_id;\n    }\n}`, explanations: [
                        '**PostPolicy** - Policy class for the Post model.',
                        '**update()** - Authorization method for updating posts.',
                        '**User $user** - Authenticated user attempting the action.',
                        '**Post $post** - Specific post being accessed.',
                        '**$user->id** - ID of the authenticated user.',
                        '**$post->user_id** - ID of the post\'s owner.',
                        '**===** - Strict comparison operator.',
                        '**bool** - Indicates that the method returns true or false.'
                    ]}, {
                        description: 'Users', code: `ID | Name\n---------\n1  | John\n2  | Mark`
                    }, {
                        description: 'Posts', code: `ID  | Title            | user_id\n----|------------------|--------\n101 | Laravel Basics   | 1\n102 | PHP Introduction | 2`
                    }], outputExamples: [{
                        description: 'Scenario 1: John updates his own post', outputCode: `$user->id = 1;\n$post->user_id = 1;\n\nAuthorized\ntrue`
                    }, {
                        description: 'Scenario 2: John updates Mark\'s post', outputCode: `$user->id = 1;\n$post->user_id = 2;\n\nUnauthorized\nfalse`
                    }], explanation: <><ul>The policy compares the authenticated user's ID with the post owner's ID.
                        <li>If both IDs match, the user can update the post.</li>
                        <li>If they do not match, the user cannot update the post.</li>
                    </ul></>
                }
            }, {
                title: 'Authorizing Actions Using the User Model\'s can()', definition: 'The can() method checks whether the authenticated user is authorized to perform a specific action.', example: {
                    syntax: {codeSyntax: `$request->user()->can('ability-name', $model);`},
                    codeExample: {code: `if ($request->user()->can('update', $post)) {\n    echo "You can update this post.";\n} else {\n    echo "You cannot update this post.";\n}`},
                    outputExamples: [
                        {description: 'Expected output when the user owns the post', outputCode: `You can update this post.`},
                        {description: 'Expected output when the user does not own the post', outputCode: `You cannot update this post.`}
                    ],
                    explanations: [
                        '$request->user() retrieves the authenticated user.',
                        'can() checks the specified authorization ability.',
                        '\'update\' identifies the policy method.',
                        '$post identifies the specific post being checked.',
                        'Laravel automatically resolves the appropriate policy when one is registered or discovered.'
                    ]
                }
            }, {
                title: 'Authorizing Actions Using cannot()', definition: 'The cannot() method checks whether the authenticated user is not authorized to perform an action.', example: {
                    syntax: {codeSyntax: `$request->user()->cannot('ability-name', $model);`},
                    codeExample: {code: `if ($request->user()->cannot('update', $post)) {\n    echo "You are not allowed to edit this post.";\n} else {\n    echo "You can edit this post.";\n}`},
                    outputExample: {description: 'Expected output for a user who does not own the post', outputCode: `You are not allowed to edit this post.`},
                    explanation: <><ul>The cannot() method returns the opposite authorization result of can().
                        <li>**can()** - Checks if the action is allowed.</li>
                        <li>**cannot()** - Checks if the action is denied.</li>
                    </ul></>
                }
            }, {
                title: 'Authorizing Through the Gate Facade With a Policy', definition: 'Laravel allows developers to use the Gate facade to authorize actions handled by a policy.', example: {
                    syntax: {codeSyntax: `Gate::authorize('ability-name', $model);`},
                    codeExample: {code: `use Illuminate\\Support\\Facades\\Gate;\n\npublic function update(Post $post)\n{\n    Gate::authorize('update', $post);\n    return "Post updated successfully!";\n}`},
                    outputExamples: [
                        {description: 'Expected output when authorized', outputCode: `Post updated successfully!`},
                        {description: 'Expected output when unauthorized', outputCode: `HTTP 403 Forbidden`}
                    ], explanation: 'Laravel checks the update() method inside PostPolicy. If the policy returns true, the controller continues. Otherwise, Laravel rejects the request.'
                }
            }
        ]
    }, {
        title: 'Laravel Authorization Middleware', definitions: [
            'Authorization Middleware is a mechanism that checks whether a user is permitted to perform an action before the request reaches the controller or route logic.',
            'Laravel provides the can middleware alias for authorization checks.'
        ], example: {
            syntax: {
                codeSyntax: `Route::put('/resource/{resource}', function (Resource $resource) {\n    // Action\n})->middleware('can:ability-name,resource');`, explanations: [
                    '**Route::put()** - Defines a PUT route.',
                    '**\'/resource/{resource}\'** - Defines the URL and route parameter.',
                    '**Resource $resource** - Receives the resource through model binding.',
                    '**middleware()** - Attaches middleware to the route.',
                    '**can** - Laravel authorization middleware alias.',
                    '**ability-name** - Name of the policy ability.',
                    '**resource** - Route parameter passed to the authorization check.'
                ]
            }, codeExample: {
                description: 'File: routes/web.php', code: `use App\\Models\\Post;\nuse Illuminate\\Support\\Facades\\Route;\n
Route::put('/posts/{post}', function (Post $post) {\n    return "Post updated successfully!";\n})->middleware('can:update,post');`,
                explanations: [
                    'The user sends a PUT request to update a post.',
                    'Laravel retrieves the post through route model binding.',
                    'The can middleware checks the update authorization ability.',
                    'Laravel executes the route if permission is granted.',
                    'Otherwise, Laravel returns a 403 Forbidden response.'
                ]
            }, outputExamples: [
                {description: 'Expected output when authorized', outputCode: `Post updated successfully!`},
                {description: 'Expected output when unauthorized', outputCode: `403 | Forbidden`}
            ]
        }, lists: [
            {
                title: 'Using the can() Route Method', definition: 'Laravel also allows developers to attach authorization middleware using the route\'s can() method.', example: {
                    syntax: {codeSyntax: `Route::put('/posts/{post}', function (Post $post) {\n    // Action\n})->can('update', 'post');`, explanations: [
                        'can() attaches authorization middleware.',
                        '\'update\' specifies the policy ability.',
                        '\'post\' identifies the route parameter.',
                        'This provides a convenient alternative to writing middleware(\'can:update,post\').'
                    ]},
                }
            }
        ]
    }, {
        title: 'Laravel Authorization in Blade Templates', definitions: [
            'Laravel provides Blade authorization directives that allow developers to display or hide specific HTML elements depending on the authenticated user\'s permissions.',
            'These directives are useful for controlling the visibility of buttons, links, menus, and other interface elements.'
        ], lists: [
            {
                title: '@can Directive', definition: 'Displays content only if the authenticated user is authorized to perform a specified action.', example: {
                    syntax: {codeSyntax: `@can('ability-name', $model)\n    <!-- Content -->\n@endcan`},
                    codeExample: {code: `@can('update', $post)\n    <button>Edit Post</button>\n@endcan`},
                    outputExamples: [
                        {description: 'Expected output when authorized', outputCode: `[Edit Post]`},
                        {description: 'Expected output when unauthorized', outputCode: `No button is displayed.`}
                    ],
                    explanation: 'Laravel checks the update policy ability for the specified post. The button is displayed only if authorization succeeds.'
                }
            }, {
                title: '@cannot Directive', definition: 'Displays content only when the authenticated user is not authorized to perform the specified action.', example: {
                    syntax: {codeSyntax: `@cannot('ability-name', $model)\n    <!-- Content -->\n@endcannot`},
                    codeExample: {code: `@cannot('update', $post)\n    <p>You cannot edit this post.</p>\n@endcannot`},
                    outputExample: {description: 'Expected output for an unauthorized user', outputCode: `You cannot edit this post.`},
                    explanation: 'The paragraph appears only when the user fails the authorization check.'
                }
            }, {
                title: '@canany Directive', definition: 'Checks whether the authenticated user is authorized to perform at least one action from a specified list.', example: {
                    syntax: {codeSyntax: `@canany(['ability1', 'ability2'], $model)\n    <!-- Content -->\n@endcanany`},
                    codeExample: {code: `@canany(['update', 'delete'], $post)\n    <p>You can manage this post.</p>\n@endcanany`},
                    outputExample: {outputCode: `You can manage this post.`, explanation: `The message appears if the user can either update or delete the post.`},
                    explanations: [
                        '@canany accepts an array of authorization abilities.',
                        'Laravel checks each ability.',
                        'The content is displayed if at least one ability is allowed.'
                    ]
                }
            }
        ]
    }, {
        title: 'Additional Laravel Authorization Methods', lists: [
            {
                title: 'Gate::check()', definition: 'Checks whether the user is authorized to perform a specified ability.', example: {
                    syntax: {codeSyntax: `Gate::check('ability-name');`},
                    codeExample: {code: `$result = Gate::check('access-dashboard');\n\nvar_dump($result);`},
                    outputExample: {description: 'Output for an admin', outputCode: `bool(true)`},
                    explanation: 'Returns a Boolean value indicating whether the authorization check passed.'
                }
            }, {
                title: 'Gate::any()', definition: 'Checks whether the user is authorized to perform at least one ability from a list.', example: {
                    syntax: {codeSyntax: `Gate::any(['ability1', 'ability2']);`},
                    codeExample: {code: `$result = Gate::any([\n    'access-dashboard',\n    'manage-posts'\n]);\n\nvar_dump($result);`},
                    outputExample: {outputCode: `bool(true)`},
                    explanation: 'Returns true if at least one of the specified abilities is allowed.'
                }
            }, {
                title: 'Gate::none()', definition: 'Checks whether the user is unauthorized to perform all the specified abilities.', example: {
                    syntax: {codeSyntax: `Gate::none(['ability1', 'ability2']);`},
                    codeExample: {code: `$result = Gate::none([\n    'access-dashboard',\n    'manage-posts'\n]);\n\nvar_dump($result);`},
                    outputExample: {outputCode: `bool(true)`},
                    explanation: 'The output is true if none of the specified abilities are authorized.'
                }
            }, {
                title: 'Gate::inspect()', definition: 'Retrieves the complete authorization response, including the authorization message.', example: {
                    syntax: {codeSyntax: `$response = Gate::inspect('ability-name');`},
                    codeExample: {code: `use Illuminate\\Auth\\Access\\Response;\nuse Illuminate\\Support\\Facades\\Gate;\n
Gate::define('edit-settings', function ($user) {
    return $user->role === 'admin'\n        ? Response::allow()\n        : Response::deny('You must be an administrator.');
});\n
$response = Gate::inspect('edit-settings');\n
if ($response->allowed()) {\n    echo "Access granted!";\n} else {\n    echo $response->message();\n}`},
                    outputExample: {description: 'Expected output for a non-admin', outputCode: `You must be an administrator.`},
                    explanations: [
                        'Response::allow() creates an authorization approval.',
                        'Response::deny() creates an authorization denial with a message.',
                        'Gate::inspect() retrieves the full response.',
                        'allowed() checks whether access is granted.',
                        'message() retrieves the authorization message.'
                    ]
                }
            }, {
                title: 'Policy before() Method', definitions: [
                    'The before() method performs an authorization check before the other policy methods execute.',
                    'It is commonly used to grant administrators special authorization privileges.'
                ], example: {
                    syntax: {codeSyntax: `public function before(User $user, string $ability): ?bool\n{\n    if ($user->role === 'admin') {\n        return true;\n    }\n\n    return null;\n}`},
                    codeExample: {code: `class PostPolicy
{
    public function before(User $user, string $ability): ?bool\n    {\n        if ($user->role === 'admin') {\n            return true;\n        }\n\n        return null;\n    }\n
    public function update(User $user, Post $post): bool\n    {\n        return $user->id === $post->user_id;\n    }
}`},
                    outputExample: {outputCode: `User  | Action         	           | Result
------|----------------------------|---------
Admin | Update any post            | Allowed
John  | Update own post            | Allowed
John  | Update another user's post | Denied`},
                    explanations: [
                        'If the user is an admin, before() returns true and grants authorization.',
                        'If the user is not an admin, before() returns null, allowing the normal policy method to execute.',
                        'Note that before() is not called if the policy does not contain a method matching the ability being checked.'
                    ]
                }
            }
        ]
    }, {
        title: 'Complete Laravel Authorization Example', 
        definition: 'Scenario: A blog application has two users, John and Mark. Each user can edit or delete their own posts, but cannot modify another user\'s posts. Administrators can manage all posts.', lists: [
            {
                header: 'Step 1: Create the Post Policy', example: {
                    codeExample: {code: `php artisan make:policy PostPolicy --model=Post`}
                }
            }, {
                header: 'Step 2: Define the Authorization Rules', example: {codeExample: {
                    description: 'File: app/Policies/PostPolicy.php', 
                    code: `<?php\n\nnamespace App\\Policies;\n\nuse App\\Models\\User;\nuse App\\Models\\Post;\n
class PostPolicy
{
    public function update(User $user, Post $post): bool
    {
        return $user->role === 'admin' || $user->id === $post->user_id;
    }

    public function delete(User $user, Post $post): bool
    {
        return $user->role === 'admin'
            || $user->id === $post->user_id;
    }
}`,
                    explanations: [
                        'update() determines who can edit a post.',
                        'delete() determines who can delete a post.',
                        '$user->role === \'admin\' grants administrators permission.',
                        '$user->id === $post->user_id grants permission to the post owner.',
                        '|| means OR, so either condition can grant access.'
                    ]
                }}
            }, {
                header: 'Step 3: Create the Routes', example: {
                    codeExample: {
                        description: 'File: routes/web.php', 
                        code: `use App\\Models\\Post;\nuse Illuminate\\Support\\Facades\\Route;\n
Route::get('/posts/{post}/edit', function (Post $post) {\n    return "You can edit this post.";\n})->middleware('can:update,post');\n
Route::delete('/posts/{post}', function (Post $post) {\n    return "Post deleted successfully.";\n})->middleware('can:delete,post');`
                    }
                }
            }, {
                header: 'Step 4: Sample Database Records', example: {
                    codeExamples: [{
                        description: 'Users', 
                        code: `ID  | Name  | Role\n----|-------|--------\n1   | John  | student\n2   | Mark  | student\n3   | Admin | admin`
                    }, {
                        description: 'Posts',
                        code: `ID  | Title            | Owner ID\n----|------------------|---------\n101 | Laravel Basics   | 1\n102 | PHP Introduction | 2`
                    }]
                }
            }, {
                header: 'Step 5: Expected Results', example: {
                    outputExample: {
                        outputCode: `User   | Action           | Result
-------|------------------|---------
John   | Edit post 101    | Allowed
John   | Edit post 102    | Denied
Mark   | Delete post 102  | Allowed
Mark   | Delete post 101  | Denied
Admin  | Edit post 101    | Allowed
Admin  | Delete post 102  | Allowed`
                    }, explanations: [
                        <><ul>The Post Policy evaluates each request before the route executes.
                            <li>Owners can manage their own posts.</li>
                            <li>Other users cannot manage posts they do not own.</li>
                            <li>Administrators can manage all posts.</li>
                        </ul></>,
                        'This demonstrates how Laravel Policies protect application resources from unauthorized access.'
                    ]
                }
            } 
        ]
    }, {
        title: 'Laravel Authorization Syntax Cheat Sheet', definition: 'This is a quick-reference table of the most important authorization methods.',
        table: {
            th: ['Method / Directive', 'Syntax', 'Purpose'], td: [
                ['Define Gate', "Gate::define('name', fn($user) => true);", 'Create authorization ability'],
                ['Allows', "Gate::allows('name')", 'Check permission'],
                ['Denies', "Gate::denies('name')", 'Check denied permission'],
                ['Authorize', "Gate::authorize('name')", 'Authorize or throw exception'],
                ['Check', "Gate::check(['name'])", 'Check a set of abilities'],
                ['Any', "Gate::any(['a', 'b'])", 'Check if any ability is allowed'],
                ['None', "Gate::none(['a', 'b'])", 'Check if no ability is allowed'],
                ['Inspect', "Gate::inspect('name')", 'Retrieve authorization response'],
                ['Generate Policy', 'php artisan make:policy PostPolicy', 'Create policy'],
                ['Generate Model Policy', 'php artisan make:policy PostPolicy --model=Post', 'Create policy with model methods'],
                ['User can', "$user->can('update', $post)", 'Check permission'],
                ['User cannot', "$user->cannot('update', $post)", 'Check denied permission'],
                ['Middleware', "->middleware('can:update,post')", 'Protect a route'],
                ['Route authorization', "->can('update', 'post')", 'Attach authorization to a route'],
                ['Blade can', "@can('update', $post)", 'Display authorized content'],
                ['Blade cannot', "@cannot('update', $post)", 'Display unauthorized content'],
                ['Blade canany', "@canany(['update', 'delete'], $post)", 'Display content if any ability is allowed'],
                ['Policy before', 'public function before(...)', 'Perform an early authorization check']
            ], explanation: 'Note: Gate::check() accepts an array of abilities, rather than the single-string example used by allows().'
        }
    }, {
        title: 'Important Authorization Components', table: {
            th: ['Component', 'Description'], td: [
                ['Gate', 'Closure-based authorization mechanism.'],
                ['Policy', 'Class-based authorization mechanism.'],
                ['Ability', 'Name of an action being checked, such as update or delete.'],
                ['User', 'Authenticated user requesting an action.'],
                ['Model', 'Resource being accessed, such as a Post.'],
                ['Authorization middleware', 'Checks permission before route execution.'],
                ['Blade directives', 'Control the visibility of interface elements.'],
                ['Authorization response', 'Represents whether an action is allowed or denied.'],
                ['HTTP 403', 'Status code indicating forbidden access.']
            ]
        }
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            '1. Authorization determines what an authenticated user is allowed to do.',
            '2. Laravel provides two primary authorization mechanisms: Gates and Policies.',
            '3. Gates use closures to define authorization rules.',
            '4. Policies use classes and methods to organize authorization rules.',
            '5. allows() checks whether an action is permitted.',
            '6. denies() checks whether an action is prohibited.',
            '7. authorize() checks permission and throws an exception if access is denied.',
            '8. can() and cannot() are methods for checking user permissions.',
            '9. Authorization middleware protects routes.',
            '10. Blade directives control which content authorized users can see.',
            '11. The before() method can implement administrator authorization rules.',
            '12. Unauthorized requests are normally rejected with HTTP 403 Forbidden.',
            
        ]
    }, {
        title: 'References and Further Reading', references: [
            'Laravel 13 – Authorization Documentation — Gates, Policies, middleware, Blade directives, and authorization responses.',
            'Laravel Documentation – Authorization on GitHub — Policy generation, discovery, and implementation examples.',
            'Laravel Authorization – Official Documentation — Additional authorization methods and examples.'
        ]
    }
]