import { type Components } from "../../../../components/Documentation"

export const LaravelNamespaces: Components[] = [
    {
        title: 'What is Laravel Namespaces?', definitions: [
            'A **namespace** in PHP is a mechanism used to organize classes, interfaces, traits, functions, and constants into logical groups.',
            'In Laravel, namespaces identify where classes belong within an application and help prevent naming conflicts between classes that have the same name.'
        ], example: {
            description: 'For example, two classes can have the same name but belong to different namespaces', 
            codeExample: {code: `App\\Models\\User\n\nApp\\Http\\Controllers\\User`},
            explanation: 'Although both classes are named `User`, they represent different classes because they belong to different namespaces.'
        }, lists: [
            {
                header: 'Purpose of namespaces in Laravel:', definitions: [
                    'Organize application classes and files.',
                    'Prevent naming conflicts.',
                    'Make classes easier to locate and maintain.',
                    'Allow developers to reuse class names in different parts of an application.',
                    'Support class autoloading through Composer.'
                ]
            }
        ]
    }, {
        title: 'Basic Namespace Syntax', definition: 'The `namespace` keyword declares the namespace to which a PHP file\'s classes, functions, and constants belong.',
        examples: [
            {
                syntax: {codeSyntax: `<?php\n\nnamespace NamespaceName;`},
                explanations: [
                    '**`<?php`** - Opens a PHP code block.',
                    '**`namespace`** - PHP keyword used to declare a namespace.',
                    '**`NamespaceName`** - Name assigned to the namespace.',
                    '**`;`** - Ends the namespace declaration.'
                ], 
                codeExample: {code: `<?php\n\nnamespace App\\Models;\n\nclass User\n{\n    public function getName()\n    {\n        return "John";\n    }\n}`}, 
                outputExample: {outputCode: `No direct output.`}, 
                explanation: [
                    '`namespace App\\Models;` places the `User` class inside the `App\Models` namespace.',
                    '`class User` declares a class named `User`.',
                    '`getName()` defines a method that returns `John`.'
                ]
            }, {
                description: 'The class\'s fully qualified name is',
                codeExample: {code: `App\\Models\\User`},
                explanation: 'A namespace declaration does not display anything by itself. It establishes the class\'s identity and location in PHP\'s namespace system.'
            }
        ]
    }, {
        title: 'Common Namespace Syntaxes', lists: [
            {
                title: 'A. Declaring a Namespace', definition: 'Declares the namespace of a PHP file.', examples: [{
                    syntax: {codeSyntax: `namespace ParentNamespace\\SubNamespace;`},
                    codeExample: {code: `<?php\n\nnamespace App\\Http\\Controllers;\n\nclass UserController\n{\n    public function index()\n    {\n        return "User Controller";\n    }\n}`},
                    explanations: [
                        '`App` represents the application\'s main namespace.',
                        '`Http` represents the HTTP-related section.',
                        '`Controllers` represents the controller section.',
                        '`UserController` is the class belonging to that namespace.'
                    ]
                }, {
                    description: 'Its fully qualified class name is',
                    codeExample: {code: `App\\Http\\Controllers\\UserController`}
                }]
            }, {
                title: 'B. Using the `use` Keyword', definition: 'The `use` keyword imports a class, interface, trait, function, constant, or namespace so it can be referenced using a shorter name.', 
                examples: [{
                    syntax: {codeSyntax: `use NamespaceName\\ClassName;`},
                    codeExample: {code: `<?php\n\nnamespace App\\Http\\Controllers;\n\nuse App\\Models\\User;\n\nclass UserController\n{\n    public function index()\n    {\n        $user = new User();\n        return $user;\n    }\n}`},
                    outputExample: {explanation: `An instance of App\\Models\\User is created.`},
                    explanations: [
                        '`use App\Models\User;` imports the User class.',
                        '`new User()` creates an object of that class.',
                    ]
                }, {
                    description: 'Without the import, the fully qualified class name could be used instead',
                    codeExample: {code: `$user = new \\App\\Models\\User();`},
                    explanation: 'The `use` statement is an import or alias declaration; it does not load the class by itself. Composer\'s autoloader resolves the class when it is needed.'
                }]
            }, {
                title: 'C. Namespace Aliasing Using `as`', definition: 'Namespace aliasing allows developers to assign a shorter or alternative name to an imported class or namespace.', example: {
                    syntax: {codeSyntax: `use NamespaceName\\ClassName as AliasName;`},
                    codeExample: {code: `<?php\n\nnamespace App\\Http\\Controllers;\n\nuse App\\Models\\User as UserModel;\n\nclass UserController\n{\n    public function index()\n    {\n        $user = new UserModel();\n        return $user;\n    }\n}`},
                    outputExample: {explanation: `An instance of App\Models\User is created.`},
                    explanations: [
                        '`App\\Models\\User` is the original class.',
                        '`as` assigns an alternative name.',
                        '`UserModel` becomes the name used to reference the imported class.',
                        '`new UserModel()` creates an instance of the original User class.',
                        'Aliasing is especially useful when importing two classes with identical names.'
                    ]
                }
            }, {
                title: 'D. Fully Qualified Namespace Name', definition: 'A fully qualified class name (FQCN) specifies the complete namespace and class name, beginning with a backslash.', example: {
                    syntax: {codeSyntax: `\\NamespaceName\\SubNamespace\\ClassName`},
                    codeExample: {code: `<?php\n\nnamespace App\\Http\\Controllers;\n\nclass UserController\n{\n    public function index()\n    {\n        $user = new \App\Models\User();\n\n        return $user;\n    }\n}`},
                    outputExample: {explanation: `An instance of App\\Models\\User is created.`},
                    explanation: 'The leading backslash indicates that PHP should resolve the class starting from the global namespace rather than relative to the current namespace.'
                }
            }, {
                title: 'E. Importing Multiple Classes', definition: 'PHP allows developers to import multiple classes from the same namespace using grouped imports.', example: {
                    syntax: {codeSyntax: `use NamespaceName\{\n    ClassOne,\n    ClassTwo,\n    ClassThree\n};`},
                    codeExample: {code: `<?php\n\nnamespace App\\Http\\Controllers;\n\nuse App\\Models\\{ User, Product, Order };\n\nclass DashboardController\n{\n    public function index()\n    {\n        $user = new User();\n        $product = new Product();\n        $order = new Order();\n\n        return "Classes imported successfully.";\n    }\n}`},
                    outputExample: {outputCode: `Classes imported successfully.`},
                    explanations: [
                        '`App\\Models` is the common namespace.',
                        '`User`, `Product`, and `Order` are the imported classes.',
                        'Each class can be referenced using its short name.',
                        'Grouped imports reduce repetitive import statements.'
                    ]
                }
            }, {
                title: 'F. Getting the Current Namespace Using `__NAMESPACE__`', definition: '`__NAMESPACE__` is a PHP magic constant that returns the name of the current namespace.', example: {
                    syntax: {codeSyntax: `echo __NAMESPACE__;`},
                    codeExample: {code: `<?php\n\nnamespace App\\Models;\n\necho __NAMESPACE__;`},
                    outputExample: {outputCode: `App\\Models`},
                    explanations: [
                        'The `__NAMESPACE__` magic constant identifies the namespace in which the current PHP code is defined.',
                        'It is useful when checking class locations and debugging namespace-related issues.'
                    ]
                }
            }, 
        ]
    }, {
        title: 'Types of Namespace References', definition: 'PHP supports different ways of referencing classes inside namespaces.', lists: [
            {
                title: 'A. Unqualified Name', definition: 'A class name used without a namespace prefix.', example: {
                    syntax: {codeSyntax: `new ClassName();`},
                    codeExample: {code: `<?php\n\nnamespace App\\Models;\n\nclass User\n{\n}\n\n$user = new User();\n\necho get_class($user);`},
                    outputExample: {outputCode: `App\\Models\\User`},
                    explanation: "Since the `User` class is declared in the current namespace, PHP resolves the unqualified name `User` relative to `App\Models`."
                }
            }, {
                title: 'B. Qualified Name', definition: 'A class name that contains a namespace prefix but does not begin with a leading backslash.', example: {
                    syntax: {codeSyntax: `new SubNamespace\\ClassName();`},
                    codeExample: {
                        code: `<?php\n\nnamespace App;\n\nclass User\n{\n}\n\n$object = new Models\Product();\n\necho get_class($object);`, 
                        explanation: 'For this example, assume a `Product` class exists in `App\\Models`.'
                    },
                    outputExample: {outputCode: `App\\Models\\Product`},
                    explanation: "PHP resolves `Models\Product` relative to the current `App` namespace."
                }
            }, {
                title: 'C. Fully Qualified Name', definition: 'A complete class reference beginning with a backslash, starting from the global namespace.', example: {
                    syntax: {codeSyntax: `new \\App\\Models\\User();`},
                    codeExample: {code: `<?php\n\nnamespace App\\Http\\Controllers;\n\n$user = new \App\Models\User();\n\necho get_class($user);`},
                    outputExample: {outputCode: `App\\Models\\User`},
                    explanation: "The leading backslash tells PHP to resolve the class from the root namespace."
                }
            }, {
                title: 'Comparison of Namespace References', table: {
                    equalWidth: true, rowHeaders: true, th: ['Type', 'Example', 'Meaning'], td: [
                        ['Unqualified', '`User`', 'Current namespace or imported alias'],
                        ['Qualified', '`Models\\User`', 'Relative namespace reference'],
                        ['Fully qualified', '`\\App\\Models\\User`', 'Complete namespace reference'],
                    ]
                }
            }
        ]
    }, {
        title: 'Importing Functions and Constants', definition: 'The `use` keyword can also import PHP functions and constants, not just classes.', lists: [
            {
                title: 'A. Importing a Function', definition: 'Imports a function from another namespace so it can be called using its short name.', example: {
                    syntax: {codeSyntax: `use function NamespaceName\\functionName;`},
                    codeExamples: [
                        {code: `<?php\n\nnamespace App;\n\nuse function App\\Helpers\\greet;\n\necho greet();`},
                        {
                            description: 'Assume the helper function is defined in `app/Helpers/functions.php`', 
                            code: `<?php\n\nnamespace App\\Helpers;\n\nfunction greet()\n{\n    return "Hello, Laravel!";\n}`
                        }
                    ],
                    outputExample: {outputCode: `Hello, Laravel!`},
                    explanations: [
                        '`use function` imports a function.',
                        '`App\\Helpers\\greet` identifies the function.',
                        '`greet()` calls the imported function.',
                        'The helper file must also be loaded or registered through Composer before the function can be called.'
                    ]
                }
            }, {
                title: 'B. Importing a Constant', definition: 'Imports a constant from another namespace.', example: {
                    syntax: {codeSyntax: `use const NamespaceName\\CONSTANT_NAME;`},
                    codeExamples: [
                        {code: `<?php\n\nnamespace App\\Config;\n\nconst APP_NAME = "My Laravel App";`},
                        {
                            description: 'In another PHP file', code: `<?php\n\nnamespace App;\n\nuse const App\\Config\\APP_NAME;\n\necho APP_NAME;`
                        }
                    ],
                    outputExample: {outputCode: `My Laravel App`},
                    explanations: [
                        '`const` declares a namespace-level constant.',
                        '`use const` imports the constant.',
                        '`APP_NAME` accesses the imported constant.'
                    ]
                }
            }, 
        ]
    }, {
        title: 'Laravel Namespace Structure', definition: 'Laravel follows a structured namespace convention to organize application classes.', example: {
            description: 'For example, consider the following directory structure',
            codeExample: {
                code: `app/
│
├── Http/
│   ├── Controllers/
│   │   └── UserController.php
│   │
│   ├── Middleware/
│   │   └── CheckAge.php
│   │
│   └── Requests/
│       └── StoreUserRequest.php
│
├── Models/
│   ├── User.php
│   └── Product.php
│
└── Providers/
    └── AppServiceProvider.php`, explanation: 'Each directory generally corresponds to part of the namespace.'
            },
        }, lists: [
            {
                table: {
                    equalWidth: true, rowHeaders: true, th: ['File location', 'Namespace'], td: [
                        ['`app/Http/Controllers/UserController.php`', '`App\\Http\\Controllers`'],
                        ['`app/Http/Middleware/CheckAge.php`', '`App\\Http\\Middleware`'],
                        ['`app/Http/Requests/StoreUserRequest.php`', '`App\Http\Requests`'],
                        ['`app/Models/User.php`', '`App\\Models`'],
                        ['`app/Models/Product.php`', '`App\\Models`'],
                        ['`app/Providers/AppServiceProvider.php`', '`App\\Providers`'],
                    ], explanations: [
                        'The directory structure helps developers identify where classes belong.',
                        <ul>For example
                            <li>Controllers handle application requests.</li>
                            <li>Models represent and interact with database records.</li>
                            <li>Middleware processes incoming HTTP requests.</li>
                            <li>Form Requests handle request validation.</li>
                            <li>Providers register and bootstrap application services.</li>
                        </ul>, 'The namespace convention is connected to Composer\'s PSR-4 autoloading configuration.'
                    ]
                }
            }
        ]
    }, {
        title: 'PSR-4 Autoloading in Laravel', definitions: [
            'PSR-4 is a PHP standard that defines how namespaces correspond to directory structures so classes can be automatically loaded when needed.',
            'In Laravel, Composer uses PSR-4 to automatically locate application classes.'
        ], examples: [{
            syntax: {
                description: 'Syntax in `composer.json`',
                codeSyntax: `{\n    "autoload": {\n        "psr-4": {\n            "App\\": "app/"\n        }\n    }\n}`,
                explanations: [
                    '**`autoload`** - Defines Composer\'s automatic loading configuration.',
                    '**`psr-4`** - Specifies PSR-4 autoloading.',
                    '**`App\\\\`** - Namespace prefix.',
                    '**`app/`** - Directory mapped to the namespace prefix.'
                ]
            }, 
            codeExamples: [
                {
                    description: 'Suppose the following class exists (app/Models/User.php)',
                    code: `<?php\n\nnamespace App\\Models;\n\nclass User\n{\n    public function getName()\n    {\n        return "John";\n    }\n}`
                }, {
                    description: 'Another file can use the class', 
                    code: `<?php\n\nuse App\\Models\\User;\n\n$user = new User();\n\necho $user->getName();`
                }
            ],
            outputExample: {outputCode: `John`},
            explanations: [
                '1. Composer recognizes the `App\\` namespace prefix.',
                '2. It maps `App\\` to the `app/` directory.',
                '3. The remaining namespace `Models` corresponds to the `Models/` directory.',
                '4. The class name `User` corresponds to `User.php`.',
                '5. Composer loads the class automatically when it is needed.'
            ]
        }, {
            description: 'If you modify the autoload mapping in `composer.json`, regenerate Composer\'s autoloader',
            codeExample: {code: `composer dump-autoload`}
        }]
    }, {
        title: 'Complete Laravel Namespace Example', definition: '**Scenario:** Create a User Model and access it through a User Controller.',
        lists: [
            {
                header: 'Step 1: Create a model', examples: [
                    {
                        description: 'Run', codeExample: {code: `php artisan make:model User`}
                    }, {
                        description: 'File: `app/Models/User.php`', codeExample: {code: `<?php\n
namespace App\\Models;\n
class User\n{\n    public function getName()\n    {\n        return "John";\n    }\n}`}, explanations: [
                            '`namespace App\\Models;` declares the model\'s namespace.',
                            '`class User` creates the User class.',
                            '`getName()` returns the name `John`.'
                        ]
                    }
                ]
            }, {
                header: 'Step 2: Create a controller', examples: [
                    {
                        description: 'Run', codeExample: {code: `php artisan make:controller UserController`}
                    }, {
                        description: 'File: `app/Http/Controllers/UserController.php`', codeExample: {code: `<?php\n
namespace App\\Http\\Controllers;\n
use App\\Models\\User;\n
class UserController\n{\n    public function index()\n    {\n        $user = new User();\n\n        return $user->getName();\n    }\n}`}, explanations: [
                            '`namespace App\\Http\\Controllers;` identifies the controller namespace.',
                            '`use App\Models\User;` imports the User model class.',
                            '`new User()` creates an instance of the imported class.',
                            '`getName()` calls the model\'s method.'
                        ]
                    }
                ]
            }, {
                header: 'Step 3: Define a route', example: {
                    description: 'File: `routes/web.php`', 
                    codeExample: {code: `use Illuminate\\Support\\Facades\\Route;\nuse App\\Http\\Controllers\\UserController;\n\nRoute::get('/user', [UserController::class, 'index']);`}, explanations: [
                        '`use Illuminate\\Support\\Facades\\Route;` imports Laravel\'s Route facade.',
                        '`use App\\Http\\Controllers\\UserController;` imports the controller.',
                        '`Route::get()` defines a GET route.',
                        '`/user` is the URL path.',
                        '`UserController::class` identifies the controller.',
                        '`index` identifies the method to execute.'
                    ]
                }
            }, {
                header: 'Step 4: Run the application', example: {
                    codeExamples: [
                        {code: `php artisan serve`},
                        {description: 'Visit', code: `http://localhost:8000/user`}
                    ], outputExample: {outputHTML: <>John</>}
                }
            }, {
                definitions: [
                    'The example demonstrates how namespaces connect different parts of a Laravel application.',
                    'The User model belongs to `App\\Models`, while the User Controller belongs to `App\\Http\\Controllers`. The controller imports the model using the `use` keyword and accesses its method.',
                    'The route then imports and executes the controller.',
                    'This demonstrates the relationship between namespaces, class imports, Composer autoloading, controllers, models, and routes.'
                ]
            }
        ]
    }, {
        title: 'Laravel Namespace Cheat Sheet Summary', definition: 'This table summarizes the most important namespace keywords, syntax, and purposes.', table: {
            equalWidth: true, rowHeaders: true, th: ['Keyword / Concept', 'Syntax', 'Purpose'], td: [
                ["namespace", "namespace App\\Models;", "Declares a namespace."],
                ["use", "use App\\Models\\User;", "Imports a class."],
                ["as", "use App\\Models\\User as UserModel;", "Creates an alias."],
                ["__NAMESPACE__", "echo __NAMESPACE__;", "Gets the current namespace."],
                ["Fully qualified name", "\\App\\Models\\User", "References a complete class name."],
                ["Unqualified name", "new User()", "References a short class name."],
                ["Qualified name", "new Models\\User()", "References a relative namespace."],
                ["use function", "use function App\\Helpers\\greet;", "Imports a function."],
                ["use const", "use const App\\Config\\APP_NAME;", "Imports a constant."],
                ["Grouped imports", "use App\\Models\\{User, Product};", "Imports multiple classes."],
                ["PSR-4", '"App\\\\": "app/"', "Maps namespaces to directories."]
            ]
        }
    }, {
        title: 'Important Differences Between Namespace Concepts', table: {
            equalWidth: true, rowHeaders: true, th: ['Keyword / Concept', 'Purpose'], td: [
                ["Namespace", "Identifies the logical location of a class."],
                ["Class", "Defines an object or its behavior."],
                ["use", "Imports a class or other namespaced element."],
                ["as", "Assigns an alternative name to an imported element."],
                ["FQCN", "Identifies a class using its complete namespace."],
                ["Autoloading", "Automatically loads class files when needed."],
                ["PSR-4", "Defines the relationship between namespaces and directories."]
            ]
        }
    }, {
        title: 'Important Rules to Remember', definitions: [
            'A namespace is declared using the `namespace` keyword.',
            'Namespace declarations generally appear at the beginning of a PHP file, before other executable code.',
            'Backslashes (`\\`) separate namespace levels.',
            'PHP namespaces are case-insensitive, but matching class and file naming conventions is important for reliable autoloading across platforms.',
            'The `use` keyword imports classes, functions, and constants.',
            'The `as` keyword creates an alias.',
            '`__NAMESPACE__` returns the current namespace.',
            'Laravel\'s default application namespace is `App`.',
            'Laravel uses Composer\'s PSR-4 autoloading to locate application classes.',
            'A namespace declaration alone does not automatically load a PHP file.'
        ]
    }, {
        title: 'References and Further Reading', definition: 'These official documentation sources provide additional information', references: [
            '[Laravel 13 – Application Directory Structure](https://laravel.com/php/docs/13.x/structure?utm_source=chatgpt.com) – Explains Laravel\'s application directories and default namespaces.',
            '[PHP Manual – Namespaces: Importing and Aliasing](https://www.php.net/manual/en/language.namespaces.importing.php?utm_source=chatgpt.com) – Explains `use`, `as`, grouped imports, and namespace rules.',
            '[Composer – Autoload Schema](https://getcomposer.org/doc/04-schema.md?utm_source=chatgpt.com) – Explains PSR-4 autoloading and namespace-to-directory mapping.',
            '[Laravel 13 – Package Development](https://laravel.com/php/docs/13.x/packages?utm_source=chatgpt.com) – Explains namespaces in Laravel packages.'
        ]
    }, {
        title: 'Key Takeaways', definition: 'A **namespace in Laravel is a PHP organizational mechanism that identifies and separates classes, functions, and constants.**. The three most important concepts to remember are:', 
        definitions: [
            '`namespace` – Declares where a class belongs.',
            '`use` – Imports a class from another namespace.',
            '`as` – Assigns an alternative name to an imported class.'
        ], example: {
            codeExample: {
                code: `namespace App\\Http\\Controllers;\n
use App\\Models\\User as UserModel;\n
class UserController
{
    public function index()
    {
        $user = new UserModel();\n
        return $user;
    }
}`
            },explanation: 'This example demonstrates all three concepts in a typical Laravel controller.'
        }
    }
]