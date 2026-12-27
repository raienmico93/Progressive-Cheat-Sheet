import { type Components } from "../../../../components/Documentation";

export const PHPNamespaces: Components[] = [
    {
        title: "PHP Namespaces",
        definitions: [
            "A namespace is a container that groups related classes, interfaces, functions, and constants together, allowing the same name to be used for different items in separate parts of a program without conflict.",
            "In PHP, a namespace is a language construct that encapsulates items such as classes, interfaces, functions, and constants into a named scope. Namespaces are implemented by prefixing the item's name with a namespace identifier, separated by backslashes (\\), and are resolved at compile time according to explicit declarations and import rules.",
            "Think of a namespace like a folder on your computer: you can have files with the same name in different folders. Namespaces let you have two classes with the same name in different 'folders' of your code, so they don't clash."
        ],
        lists: [
            {
                title: "Namespace Declaration and Basics",
                definitions: [
                    "A namespace declaration introduces a named scope for all subsequent PHP code in a file until another namespace declaration or the end of the file.",
                    "The `namespace` keyword followed by a name (e.g., `namespace MyProject;`) defines the current namespace. It must be the first statement in the file (except an optional `declare` statement).",
                    "Think of declaring a namespace like labeling a new folder where you will put your code. Everything you write after that label belongs to that folder."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic namespace declaration",
                                    code: `<?php\nnamespace MyProject;\n\nclass User {\n    // class code\n}\n\nfunction greet() {\n    return 'Hello';\n}`,
                                    explanations: [
                                        "The line `namespace MyProject;` declares that everything after it belongs to the `MyProject` namespace.",
                                        "The `User` class and `greet` function are now referenced as `MyProject\\User` and `MyProject\\greet` when accessed from outside this namespace."
                                    ]
                                },
                                {
                                    description: "Multiple namespace declarations in one file (bracketed syntax)",
                                    code: `<?php\nnamespace MyProject {\n    class User {}\n}\n\nnamespace OtherProject {\n    class User {}\n}`,
                                    explanations: [
                                        "Bracketed syntax allows multiple namespaces in a single file by enclosing each in curly braces.",
                                        "This is less common but useful for testing or small scripts."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Declaring a namespace and using a class within it",
                                codeExample: {
                                    code: `<?php\nnamespace App\\Models;\n\nclass User {\n    public $name;\n    public function __construct($name) {\n        $this->name = $name;\n    }\n    public function getName() {\n        return $this->name;\n    }\n}\n\n$user = new User('Alice');\necho $user->getName();`,
                                    explanations: [
                                        "The namespace `App\\Models` is declared.",
                                        "The class `User` is defined inside this namespace; its fully qualified name is `App\\Models\\User`.",
                                        "Within the same namespace, the class can be instantiated using its unqualified name `User`.",
                                        "The output will be the string 'Alice' because the `getName()` method returns the stored name."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Alice`,
                                    explanations: [
                                        "The code creates a new `User` object and calls `getName()`, which returns 'Alice' and is printed via `echo`."
                                    ]
                                }
                            },
                            {
                                description: "Accessing namespaced code from outside using fully qualified name",
                                codeExample: {
                                    code: `<?php\nnamespace App\\Models {\n    class User {\n        public function hello() {\n            return 'Hello from User';\n        }\n    }\n}\n\nnamespace {\n    // Global namespace\n    $user = new \\App\\Models\\User();\n    echo $user->hello();\n}`,
                                    explanations: [
                                        "The first namespace block defines `App\\Models\\User` with a `hello()` method.",
                                        "The second block is in the global namespace (implicitly, no namespace declaration, but we use `namespace {}` for clarity).",
                                        "To instantiate the `User` class from global namespace, we use the fully qualified name `\\App\\Models\\User` with a leading backslash.",
                                        "The output is returned and echoed."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Hello from User`,
                                    explanations: [
                                        "The `hello()` method returns the string, which is echoed."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "A web application organizes its model classes under `App\\Models` to avoid name clashes with vendor libraries.",
                            "A plugin for a CMS uses a unique namespace like `MyVendor\\MyPlugin` to prevent conflicts with other plugins."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Namespace declaration not first statement",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `<?php\necho 'Hello';\nnamespace MyProject;\nclass User {}`,
                                        explanation: "Output before namespace declaration causes a fatal error: 'Namespace declaration statement has to be the very first statement or after any declare call in the script'."
                                    },
                                    {
                                        description: "Correct",
                                        code: `<?php\nnamespace MyProject;\nclass User {}`,
                                        explanation: "The namespace declaration is the first statement."
                                    }
                                ]
                            },
                            {
                                description: "Using unqualified name from outside namespace without import",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `<?php\nnamespace MyProject {\n    class User {}\n}\n\n$u = new User(); // in global namespace`,
                                        explanation: "Fatal error: Class 'User' not found because the global namespace does not contain `User`; it is `MyProject\\User`."
                                    },
                                    {
                                        description: "Correct",
                                        code: `<?php\nnamespace MyProject {\n    class User {}\n}\n\n$u = new \\MyProject\\User();`,
                                        explanation: "Using the fully qualified name `\\MyProject\\User` accesses the class correctly."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "PHP Manual: Namespaces - https://www.php.net/manual/en/language.namespaces.php",
                            "PHP Manual: Namespaces overview - https://www.php.net/manual/en/language.namespaces.rationale.php",
                            "PHP Manual: Defining namespaces - https://www.php.net/manual/en/language.namespaces.definition.php"
                        ]
                    }
                ]
            },
            {
                title: "Sub-namespaces and Nested Namespaces",
                definitions: [
                    "Sub-namespaces (or nested namespaces) are namespaces that are declared with multiple segments separated by backslashes, creating a hierarchy.",
                    "In PHP, a namespace like `A\\B\\C` is a single namespace identifier consisting of three parts; it is not a true nesting like directories but behaves similarly for resolution and organization.",
                    "Sub-namespaces are like subfolders inside a folder: `App\\Models` is a subfolder of `App` for organizing model classes."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Declaring a sub-namespace",
                                    code: `<?php\nnamespace Project\\Core\\Database;\n\nclass Connection {\n    public function connect() {\n        return 'Connected';\n    }\n}`,
                                    explanations: [
                                        "This declares a namespace `Project\\Core\\Database`.",
                                        "The class `Connection` has fully qualified name `Project\\Core\\Database\\Connection`."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using sub-namespaces to organize database classes",
                                codeExample: {
                                    code: `<?php\nnamespace MyApp\\Database\\Connectors;\n\nclass MySQLConnector {\n    public function getType() {\n        return 'MySQL';\n    }\n}\n\nnamespace MyApp\\Database\\Models;\n\nclass User {\n    public function getTable() {\n        return 'users';\n    }\n}\n\n// Use them in global namespace\nnamespace {\n    $mysql = new \\MyApp\\Database\\Connectors\\MySQLConnector();\n    $user = new \\MyApp\\Database\\Models\\User();\n    echo $mysql->getType() . ' ' . $user->getTable();\n}`,
                                    explanations: [
                                        "Two sub-namespaces are declared: `MyApp\\Database\\Connectors` and `MyApp\\Database\\Models`.",
                                        "In the global namespace block, both classes are instantiated using fully qualified names.",
                                        "The methods return 'MySQL' and 'users', which are concatenated and echoed."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `MySQL users`,
                                    explanations: [
                                        "The output is the concatenation of the two method return values separated by a space."
                                    ]
                                }
                            },
                            {
                                description: "Importing a class from a sub-namespace",
                                codeExample: {
                                    code: `<?php\nnamespace Project\\Core\\Database;\nclass Connection { public function ping() { return 'pong'; } }\n\nnamespace App {\n    use Project\\Core\\Database\\Connection;\n    $conn = new Connection();\n    echo $conn->ping();\n}`,
                                    explanations: [
                                        "The `Connection` class is defined in `Project\\Core\\Database`.",
                                        "In the `App` namespace, we import it using `use Project\\Core\\Database\\Connection;`.",
                                        "Now `Connection` can be referenced by its short name inside the `App` namespace.",
                                        "The method `ping()` returns 'pong', which is echoed."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `pong`,
                                    explanations: [
                                        "The output is the string returned by `ping()`."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "A framework organizes its components: `Illuminate\\Database`, `Illuminate\\Http`, `Illuminate\\Routing`.",
                            "A project with multiple modules uses `MyApp\\Admin\\Controllers`, `MyApp\\User\\Controllers`, etc."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Incorrect backslash escaping in strings",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `<?php\nnamespace MyApp\\Models;  // single backslash may be misinterpreted`,
                                        explanation: "Actually in single-quoted strings, `\\` is a single backslash, so it's fine. But in double-quoted strings, `\\` needs to be escaped as `\\\\`. Often developers mistakenly write `MyApp\\Models` in a context where backslash is treated as escape."
                                    },
                                    {
                                        description: "Correct",
                                        code: `<?php\nnamespace MyApp\\Models; // always use double backslash in double-quoted strings, but here it's fine`,
                                        explanation: "For namespace declarations, use a single backslash in code; it's not inside a string literal. Ensure when writing strings with namespaces, to escape properly."
                                    }
                                ]
                            },
                            {
                                description: "Assuming hierarchical relationship",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `<?php\nnamespace MyApp;\nclass Database {} // thinking it is parent of MyApp\\Database\\Connection`,
                                        explanation: "There is no automatic inheritance or linkage; `MyApp\\Database` is a completely separate namespace, not a child that can be referenced as `Database\\Connection` from within `MyApp` without full qualification or import."
                                    },
                                    {
                                        description: "Correct",
                                        code: `<?php\nnamespace MyApp;\nuse MyApp\\Database\\Connection;\n$c = new Connection();`,
                                        explanation: "Use `use` to import the specific class or namespace segment."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "PHP Manual: Defining namespaces - https://www.php.net/manual/en/language.namespaces.definition.php",
                            "PSR-4: Autoloader - https://www.php-fig.org/psr/psr-4/"
                        ]
                    }
                ]
            },
            {
                title: "Using Namespaces and Aliasing/Importing",
                definitions: [
                    "The `use` operator imports a class, interface, trait, enum, function, or constant from another namespace into the current scope, allowing the short name to be used.",
                    "In PHP, `use` creates an alias for a fully qualified name. For classes, it imports the class name; for functions and constants (PHP 5.6+), it imports those as well. Aliasing is done with `as`.",
                    "Importing is like creating a shortcut on your desktop: instead of typing the full path every time, you use the shortcut name."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Importing a class",
                                    code: `<?php\nnamespace App;\n\nuse MyVendor\\Package\\SomeClass;\n\n$obj = new SomeClass();`,
                                    explanations: [
                                        "The `use` statement imports `MyVendor\\Package\\SomeClass`.",
                                        "Now `SomeClass` can be referenced directly within the `App` namespace."
                                    ]
                                },
                                {
                                    description: "Importing with alias",
                                    code: `<?php\nnamespace App;\n\nuse MyVendor\\Package\\SomeClass as AnotherName;\n\n$obj = new AnotherName();`,
                                    explanations: [
                                        "`SomeClass` is aliased as `AnotherName`, useful when there is already a `SomeClass` in the current namespace."
                                    ]
                                },
                                {
                                    description: "Importing functions and constants (PHP 5.6+)",
                                    code: `<?php\nnamespace App;\n\nuse function MyVendor\\Package\\helperFunction;\nuse const MyVendor\\Package\\PI;\n\necho helperFunction();\necho PI;`,
                                    explanations: [
                                        "`use function` imports a function, `use const` imports a constant.",
                                        "After import, they can be called without their namespace prefix."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using aliases to resolve name conflict",
                                codeExample: {
                                    code: `<?php\nnamespace App;\n\nuse MyVendor\\Package\\Logger as VendorLogger;\nuse MyApp\\Logger as AppLogger;\n\nclass Test {\n    public function log($msg) {\n        $v = new VendorLogger();\n        $a = new AppLogger();\n        $v->write($msg);\n        $a->write($msg);\n    }\n}\n\n$t = new Test();\n$t->log('Hello');`,
                                    explanations: [
                                        "Two different `Logger` classes are imported with aliases `VendorLogger` and `AppLogger` to avoid conflict.",
                                        "Inside the `Test` class, both are used to write log messages.",
                                        "The output depends on the implementation of those classes, but the code demonstrates conflict resolution."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `(Output depends on class implementations; example assumes both write to console)`,
                                    explanations: [
                                        "Since the actual classes are not fully defined, output is illustrative. Typically, both would output 'Hello' to their respective destinations."
                                    ]
                                }
                            },
                            {
                                description: "Importing a function and using it",
                                codeExample: {
                                    code: `<?php\nnamespace App;\n\nuse function MyVendor\\Helpers\\str_secure;\n\necho str_secure('test');\n\n// Define the function in MyVendor\\Helpers namespace (simulated)\nnamespace MyVendor\\Helpers;\nfunction str_secure($input) {\n    return htmlspecialchars($input, ENT_QUOTES, 'UTF-8');\n}`,
                                    explanations: [
                                        "In the `App` namespace, the function `MyVendor\\Helpers\\str_secure` is imported.",
                                        "The function is called as `str_secure('test')`.",
                                        "The function definition is shown in a separate namespace block for demonstration.",
                                        "It returns the escaped string using `htmlspecialchars`."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `test`,
                                    explanations: [
                                        "Since the input 'test' contains no special characters, `htmlspecialchars` returns it unchanged."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "A controller imports `Request` and `Response` classes from a framework to handle HTTP.",
                            "A service class imports a logging interface from a vendor and aliases it to avoid name clash with a local logger."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using `use` inside a function or conditional",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `<?php\nnamespace App;\nif ($condition) {\n    use MyVendor\\ClassX;\n}`,
                                        explanation: "`use` must be in the outermost scope, not inside a function or conditional; this causes a parse error."
                                    },
                                    {
                                        description: "Correct",
                                        code: `<?php\nnamespace App;\nuse MyVendor\\ClassX;\n\nif ($condition) {\n    $obj = new ClassX();\n}`,
                                        explanation: "The import is at file scope and the conditional only affects instantiation."
                                    }
                                ]
                            },
                            {
                                description: "Trying to import a namespace instead of a class",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `<?php\nnamespace App;\nuse MyVendor\\Package; // cannot import namespace\n$class = new Package\\SomeClass();`,
                                        explanation: "PHP does not allow importing an entire namespace with `use`; it only works for specific classes, functions, or constants. The above may cause a class not found error."
                                    },
                                    {
                                        description: "Correct",
                                        code: `<?php\nnamespace App;\nuse MyVendor\\Package\\SomeClass;\n$class = new SomeClass();`,
                                        explanation: "Import the specific class."
                                    }
                                ]
                            },
                            {
                                description: "Conflict without alias",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `<?php\nnamespace App;\nuse VendorA\\Logger;\nuse VendorB\\Logger; // duplicate name\n$log = new Logger();`,
                                        explanation: "PHP will throw a fatal error: 'Cannot use VendorB\\Logger as Logger because the name is already in use'."
                                    },
                                    {
                                        description: "Correct",
                                        code: `<?php\nnamespace App;\nuse VendorA\\Logger as LoggerA;\nuse VendorB\\Logger as LoggerB;\n$logA = new LoggerA();\n$logB = new LoggerB();`,
                                        explanation: "Aliases resolve the conflict."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "PHP Manual: Using namespaces: Aliasing/Importing - https://www.php.net/manual/en/language.namespaces.importing.php",
                            "PHP Manual: Group use declarations - https://www.php.net/manual/en/language.namespaces.importing.php#language.namespaces.importing.group"
                        ]
                    }
                ]
            },
            {
                title: "Global Namespace and Resolution Rules",
                definitions: [
                    "The global namespace is the unnamed namespace that contains all code not explicitly placed in any namespace.",
                    "Name resolution in PHP determines how unqualified, qualified, and fully qualified names are interpreted based on context and import rules.",
                    "Think of the global namespace as the root directory of your file system. If you don't specify a folder, files go to the root."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Accessing global class from namespace",
                                    code: `<?php\nnamespace MyApp;\n\n$date = new \\DateTime(); // fully qualified global class\necho $date->format('Y-m-d');`,
                                    explanations: [
                                        "Inside `MyApp`, the `DateTime` class is from global namespace.",
                                        "Using `\\DateTime` ensures it resolves to the global class without searching `MyApp\\DateTime` first."
                                    ]
                                },
                                {
                                    description: "Unqualified function call with fallback",
                                    code: `<?php\nnamespace MyApp;\n\nfunction strlen($str) {\n    return 'Custom: ' . \\strlen($str);\n}\n\necho strlen('hello');`,
                                    explanations: [
                                        "Inside `MyApp`, a custom `strlen` function is defined.",
                                        "Within it, `\\strlen` calls the global `strlen`.",
                                        "The unqualified `strlen('hello')` resolves to the custom function in `MyApp` because it exists there, not to global."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Demonstrating resolution precedence",
                                codeExample: {
                                    code: `<?php\nnamespace MyApp;\n\nfunction time() {\n    return 'Custom time';\n}\n\necho time();       // calls MyApp\\time\n// echo \\time(); // calls global time\n\nclass DateTime {\n    public function __construct() {}\n}\n\n$d = new DateTime(); // resolves to MyApp\\DateTime\n$g = new \\DateTime(); // global DateTime`,
                                    explanations: [
                                        "Inside `MyApp`, a custom `time` function and a `DateTime` class are defined.",
                                        "The unqualified `time()` resolves to the custom function because it is in current namespace.",
                                        "To call global `time()`, you would need `\\time()`.",
                                        "Similarly, `new DateTime()` instantiates the namespaced class, while `new \\DateTime()` instantiates the global one."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Custom time`,
                                    explanations: [
                                        "Only the first echo is executed; it outputs 'Custom time'. If the commented global call were used, it would output the Unix timestamp."
                                    ]
                                }
                            },
                            {
                                description: "Accessing global constants",
                                codeExample: {
                                    code: `<?php\nnamespace MyApp;\n\nconst VERSION = '1.0';\n\necho VERSION;   // MyApp\\VERSION\necho \\PHP_VERSION; // global PHP_VERSION`,
                                    explanations: [
                                        "A namespaced constant `VERSION` is defined.",
                                        "Unqualified `VERSION` resolves to the namespaced one.",
                                        "To access global `PHP_VERSION`, use `\\PHP_VERSION`."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `1.08.2.0 (or your PHP version)`,
                                    explanations: [
                                        "The first echo prints '1.0'; the second echo prints the PHP version string (e.g., '8.2.0')."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "A namespaced class needs to use PHP's built-in `PDO` class, so it references `\\PDO`.",
                            "A legacy codebase without namespaces is gradually migrated by wrapping parts in namespace blocks while still using global functions."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Accidentally calling namespaced function instead of global",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `<?php\nnamespace MyApp;\nfunction strlen($s) { return 0; }\necho strlen('abc'); // expected global strlen, but gets custom`,
                                        explanation: "The custom `strlen` shadows the global one; unqualified call resolves to the namespaced function."
                                    },
                                    {
                                        description: "Correct",
                                        code: `<?php\nnamespace MyApp;\nfunction strlen($s) { return \\strlen($s); }\necho \\strlen('abc'); // force global`,
                                        explanation: "Use leading backslash to call global function, or avoid defining conflicting names."
                                    }
                                ]
                            },
                            {
                                description: "Forgetting leading backslash for global class inside namespace",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `<?php\nnamespace MyApp;\n$pdo = new PDO(...); // looks for MyApp\\PDO first`,
                                        explanation: "If `MyApp\\PDO` does not exist, PHP may fall back to global `PDO`, but if a namespaced `PDO` is later added, it will break. Always use `\\PDO` to be explicit."
                                    },
                                    {
                                        description: "Correct",
                                        code: `<?php\nnamespace MyApp;\n$pdo = new \\PDO(...);`,
                                        explanation: "Explicitly references global class."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "PHP Manual: Namespace resolution rules - https://www.php.net/manual/en/language.namespaces.rules.php",
                            "PHP Manual: Global space - https://www.php.net/manual/en/language.namespaces.global.php"
                        ]
                    }
                ]
            },
            {
                title: "Namespace Constants, Functions, and Classes",
                definitions: [
                    "Namespaces apply to classes, interfaces, traits, enums, functions, and constants. They do not affect variables.",
                    "In PHP, any class, interface, trait, enum, function, or constant declared inside a namespace becomes a member of that namespace. Its fully qualified name includes the namespace prefix.",
                    "Just as you can put different types of files in a folder, you can put different types of code (classes, functions, constants) in a namespace."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Defining namespaced class, function, and constant",
                                    code: `<?php\nnamespace Math;\n\nconst PI = 3.14159;\n\nfunction square($x) {\n    return $x * $x;\n}\n\nclass Calculator {\n    public function add($a, $b) {\n        return $a + $b;\n    }\n}`,
                                    explanations: [
                                        "This declares a constant `PI`, a function `square`, and a class `Calculator` in the `Math` namespace.",
                                        "Their fully qualified names are `\\Math\\PI`, `\\Math\\square`, and `\\Math\\Calculator`."
                                    ]
                                },
                                {
                                    description: "Using namespaced function and constant from outside",
                                    code: `<?php\nnamespace App;\n\nuse function Math\\square;\nuse const Math\\PI;\n\necho square(5) . ' ' . PI;`,
                                    explanations: [
                                        "The function `Math\\square` and constant `Math\\PI` are imported.",
                                        "They can be used by short name inside the `App` namespace."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using a namespaced utility function",
                                codeExample: {
                                    code: `<?php\nnamespace StringUtils;\n\nfunction truncate($text, $length = 10) {\n    return substr($text, 0, $length) . '...';\n}\n\n// Usage from global namespace\nnamespace {\n    require 'StringUtils.php'; // assume file included\n    echo \\StringUtils\\truncate('Hello World');\n}`,
                                    explanations: [
                                        "The function `truncate` is defined in `StringUtils` namespace.",
                                        "In global namespace, it is called with its fully qualified name `\\StringUtils\\truncate`.",
                                        "It truncates the string and appends '...'."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Hello Worl...`,
                                    explanations: [
                                        "The first 10 characters of 'Hello World' are 'Hello Worl', and '...' is appended."
                                    ]
                                }
                            },
                            {
                                description: "Using namespaced constant",
                                codeExample: {
                                    code: `<?php\nnamespace Config;\n\nconst APP_NAME = 'MyApp';\nconst VERSION = '2.0';\n\n// Access\nnamespace {\n    echo \\Config\\APP_NAME . ' v' . \\Config\\VERSION;\n}`,
                                    explanations: [
                                        "Constants defined with `const` in `Config` namespace.",
                                        "Accessed using fully qualified names."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `MyApp v2.0`,
                                    explanations: [
                                        "The two constants are concatenated with text."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "A math library defines namespaced functions and constants like `Math\\sin_deg` and `Math\\PI`.",
                            "A configuration system uses a `Config` namespace with constants for app settings."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Trying to autoload a namespaced function",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `<?php\nuse function MyLib\\helper;\nhelper(); // assuming autoloader will load file`,
                                        explanation: "Standard autoloaders (PSR-4) only load classes. Functions are not autoloaded; you must manually include the file containing the function."
                                    },
                                    {
                                        description: "Correct",
                                        code: `<?php\nrequire 'MyLib/functions.php';\nuse function MyLib\\helper;\nhelper();`,
                                        explanation: "Include the file first, then import and call."
                                    }
                                ]
                            },
                            {
                                description: "Using `define()` expecting namespace prefix",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `<?php\nnamespace MyApp;\ndefine('VERSION', '1.0');\necho \\MyApp\\VERSION; // undefined`,
                                        explanation: "`define('VERSION')` creates global constant `VERSION` (not `MyApp\\VERSION`). To create namespaced constant, use `const VERSION = '1.0';` or `define('MyApp\\VERSION', '1.0')`."
                                    },
                                    {
                                        description: "Correct",
                                        code: `<?php\nnamespace MyApp;\nconst VERSION = '1.0';\necho \\MyApp\\VERSION;`,
                                        explanation: "Using `const` properly namespaces the constant."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "PHP Manual: Namespaces and dynamic language features - https://www.php.net/manual/en/language.namespaces.dynamic.php",
                            "PHP Manual: Constants - https://www.php.net/manual/en/language.constants.php",
                            "PHP Manual: Functions - https://www.php.net/manual/en/functions.user-defined.php"
                        ]
                    }
                ]
            },
            {
                title: "Autoloading with Namespaces (PSR-4)",
                definitions: [
                    "Autoloading is a mechanism that automatically loads PHP class files when a class is first referenced, based on its fully qualified name.",
                    "PSR-4 is a PHP Standards Recommendation that defines a standard for mapping namespace prefixes to base directories, allowing autoloaders to find class files by following a predictable directory structure.",
                    "Autoloading is like a librarian who knows exactly which shelf to fetch a book from based on its catalog number. You just ask for the book, and the librarian retrieves it without you having to go look for it yourself."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "PSR-4 directory structure and composer.json mapping",
                                    code: `# Project structure\n# src/\n#   Models/\n#       User.php\n# composer.json\n{\n    "autoload": {\n        "psr-4": {\n            "App\\\\": "src/"\n        }\n    }\n}`,
                                    explanations: [
                                        "The `composer.json` maps the namespace prefix `App\\` to the `src/` directory.",
                                        "A class named `App\\Models\\User` will be searched in `src/Models/User.php`.",
                                        "The double backslash in JSON is to escape the backslash character."
                                    ]
                                },
                                {
                                    description: "Autoloader registration (simplified example)",
                                    code: `<?php\nspl_autoload_register(function ($class) {\n    // Assuming base directory 'src/' and namespace prefix 'App\\'\n    $prefix = 'App\\\\';\n    $base_dir = __DIR__ . '/src/';\n    $len = strlen($prefix);\n    if (strncmp($prefix, $class, $len) !== 0) {\n        return;\n    }\n    $relative_class = substr($class, $len);\n    $file = $base_dir . str_replace('\\\\', '/', $relative_class) . '.php';\n    if (file_exists($file)) {\n        require $file;\n    }\n});`,
                                    explanations: [
                                        "This is a basic PSR-4 style autoloader for a single prefix.",
                                        "It checks if the class name starts with the prefix, then converts the rest to a file path.",
                                        "Composer generates more robust autoloaders."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using Composer autoload with PSR-4",
                                codeExample: {
                                    code: `// File: src/Models/User.php\n<?php\nnamespace App\\Models;\n\nclass User {\n    public function getName() {\n        return 'John Doe';\n    }\n}\n\n// File: public/index.php\n<?php\nrequire 'vendor/autoload.php'; // Composer autoloader\n\nuse App\\Models\\User;\n\n$user = new User();\necho $user->getName();`,
                                    explanations: [
                                        "The `User` class is in `App\\Models` namespace, located at `src/Models/User.php`.",
                                        "Composer's autoloader is required once.",
                                        "The class is imported with `use` and instantiated; the autoloader loads the file automatically."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `John Doe`,
                                    explanations: [
                                        "The `getName()` method returns 'John Doe', which is echoed."
                                    ]
                                }
                            },
                            {
                                description: "Multiple namespace prefixes",
                                codeExample: {
                                    code: `// composer.json\n{\n    "autoload": {\n        "psr-4": {\n            "App\\\\": "src/",\n            "Lib\\\\": "lib/"\n        }\n    }\n}\n\n// A class Lib\\Utils\\Helper in lib/Utils/Helper.php\n// Can be used as:\n// use Lib\\Utils\\Helper;`,
                                    explanations: [
                                        "This maps two prefixes: `App\\` to `src/` and `Lib\\` to `lib/`.",
                                        "Classes from both namespaces will be autoloaded from their respective directories."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `(No direct output; illustrates configuration)`,
                                    explanations: [
                                        "This is a configuration example, not an executable script."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "A Laravel application uses Composer's PSR-4 autoloading to load all application classes from the `app/` directory.",
                            "A package published on Packagist defines its own PSR-4 mapping so consumers can autoload its classes."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Class not found due to incorrect namespace/file path",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `// composer.json maps "App\\\\": "src/"\n// Class defined in src/Models/User.php with namespace App\\Model (missing 's')\nnamespace App\\Model;\nclass User {}`,
                                        explanation: "The namespace doesn't match the expected `App\\Models\\User`, causing autoloader to look for `src/Model/User.php` but the file is in `src/Models/User.php`, resulting in class not found."
                                    },
                                    {
                                        description: "Correct",
                                        code: `namespace App\\Models;\nclass User {}`,
                                        explanation: "Namespace matches directory `Models` and file `User.php`."
                                    }
                                ]
                            },
                            {
                                description: "Case sensitivity mismatch on case-sensitive filesystems",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `// File: src/models/user.php (lowercase)\nnamespace App\\Models;\nclass User {}`,
                                        explanation: "On Linux, the file name must match exactly `User.php` (capital U). Autoloader looks for `src/Models/User.php` but file exists as `user.php`, so not found."
                                    },
                                    {
                                        description: "Correct",
                                        code: `// File: src/Models/User.php`,
                                        explanation: "File name matches class name exactly."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "PSR-4: Autoloader - https://www.php-fig.org/psr/psr-4/",
                            "Composer Autoloading Documentation - https://getcomposer.org/doc/04-schema.md#autoload",
                            "PHP Manual: Autoloading Classes - https://www.php.net/manual/en/language.oop5.autoload.php"
                        ]
                    }
                ]
            }
        ]
    }
]