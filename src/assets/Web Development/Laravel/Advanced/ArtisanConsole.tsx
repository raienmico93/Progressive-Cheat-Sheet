import type { Components } from "../../../../components/Documentation";

export const LaravelArtisanConsole: Components[] = [
    {
        title: 'What is Laravel Artisan Console?', definitions: [
            '**Laravel Artisan Console** is the command-line interface (CLI) included in the Laravel PHP framework. ',
            'It provides commands that help developers perform application development, configuration, maintenance, and management tasks directly through a terminal or command prompt.',
            'Artisan is available through the `artisan` PHP script located in the root directory of a Laravel project.',
            'Instead of manually creating files, configuring certain components, or performing repetitive tasks, developers can use Artisan commands to automate these operations.',
            <><ul>Examples of tasks performed using Artisan:
                <li>Creating controllers, models, and migrations.</li>
                <li>Creating middleware and other application components.</li>
                <li>Running database migrations.</li>
                <li>Seeding database records.</li>
                <li>Clearing application caches.</li>
                <li>Starting the Laravel development server.</li>
                <li>Running scheduled tasks.</li>
                <li>Creating custom console commands.</li>
                <li>Interacting with the application through Tinker.</li>
            </ul></>,
            '**Purpose:** Artisan simplifies Laravel development by providing predefined commands and allowing developers to create their own commands for repetitive or specialized operations.'
        ]
    }, {
        title: 'Basic Laravel Artisan Syntax', example: {
            syntax: {codeSyntax: `php artisan command_name`, explanations: [
                '`php` – Executes the PHP interpreter.',
                '`artisan` – Refers to Laravel\'s command-line script.',
                '`command_name` – Specifies the Artisan command to execute.'
            ]},
            codeExample: {code: `php artisan list`, explanation: "`list` – Displays the available Artisan commands."},
            outputExample: {
                outputCode: `Laravel Framework 13.x\n
Available commands:\n\nabout\nclear-compiled\ncompletion\ndb\ndocs\ndown\nenv\nhelp\ninspire\nlist\nmigrate\noptimize\nserve\ntest\ntinker\nup`
            },
            explanation: '*Note: This is an illustrative shortened output. The actual command list depends on the Laravel version, installed packages, and application configuration.*'
        },
        table: {
            caption: 'Components of an Artisan command', equalWidth: true, rowHeaders: true, th: ['Component', 'Definition'], td: [
                ["php", "PHP programming language interpreter."],
                ["artisan", "Laravel CLI script."],
                ["Command name", "Specifies the operation to perform."],
                ["Argument", "Supplies a value required by a command."],
                ["Option", "Modifies how a command operates."],
                ["Parameter", "General term for an input supplied to a command."]
            ]
        }
    }, {
        title: 'Common Laravel Artisan Commands', lists: [
            {
                title: 'A. `php artisan list` – Display Available Commands', definition: 'Displays the list of Artisan commands available in the Laravel application.', example: {
                    codeExample: {code: `php artisan list`},
                    outputExample: {outputCode: `Available commands:\n\nabout\ncache\nconfig\ndb\nmake\nmigrate\nroute\nserve\ntest\nview`},
                    explanation: 'The `list` command displays available Artisan commands and their descriptions. It is useful when developers need to discover which operations can be performed.'
                }
            }, {
                title: 'B. `php artisan help` – Display Command Help', definition: 'Displays detailed information about a particular Artisan command, including its arguments, options, and usage.', example: {
                    syntax: {codeSyntax: `php artisan help command_name`},
                    codeExample: {code: `php artisan help migrate`},
                    outputExample: {outputCode: `Description:
  Run the database migrations

Usage:
  migrate [options]

Options:
  --database[=DATABASE]
  --force
  --pretend
  --seed
  --step
  -h, --help`},
                    explanations: [
                        'The `help` command provides information about how to execute another Artisan command.',
                        'For example, `php artisan help migrate` explains the available options for the migration command.'
                    ]
                }
            }, {
                title: 'C. `php artisan about` – Display Application Information', 
                definition: 'Displays information about the Laravel application, including its environment, PHP version, Laravel version, and configuration details.', example: {
                    codeExample: {code: `php artisan about`},
                    outputExample: {description: 'Illustrative output', outputCode: `Environment
  Application Name ........ Laravel
  Environment ............. local
  Debug Mode .............. ENABLED
  URL ..................... http://localhost

Cache
  Config .................. NOT CACHED
  Events .................. NOT CACHED
  Routes .................. NOT CACHED

Drivers
  Database ................ mysql
  Session ................. database
  Cache ................... database`},
                    explanation: 'The `about` command provides an overview of the current application\'s environment and configuration. Actual output varies depending on the project\'s settings.'
                }
            }, {
                title: 'D. `php artisan serve` – Start Development Server', definition: 'Starts Laravel\'s local development server so developers can access their application through a web browser.', example: {
                    codeExample: {code: `php artisan serve`},
                    outputExample: {outputCode: `INFO  Server running on [http://127.0.0.1:8000].\n\nPress Ctrl+C to stop the server.`},
                    explanations: [
                        '`serve` starts the local development server.',
                        '`127.0.0.1` represents the local computer.',
                        '`8000` is the default development server port.',
                        'Once the server starts, developers can access their Laravel application at: http://127.0.0.1:8000'
                    ]
                }
            }, {
                title: 'E. `php artisan tinker` – Interact with Laravel Application', 
                definition: 'Opens Laravel Tinker, an interactive REPL (Read-Eval-Print Loop) that allows developers to execute PHP code and interact with Laravel application components directly through the terminal.', example: {
                    codeExample: {code: `php artisan tinker`},
                    outputExamples: [
                        {outputCode: `$name = "John";\n\necho $name;`},
                        {description: 'Sample output', outputCode: `John`}
                    ],
                    explanations: [
                        '`tinker` opens the interactive Laravel environment.',
                        '`$name` creates a PHP variable.',
                        '`echo` displays the variable\'s value.',
                        'Tinker is useful for testing PHP expressions, querying Eloquent models, and experimenting with application functionality without creating a separate controller or route.'
                    ]
                }
            }, 
        ]
    }, {
        title: 'Laravel Artisan Make Commands (Code Generators)',
        definition: 'The `make` commands are used to automatically generate Laravel application files and classes. They reduce the amount of code developers need to write manually.', lists: [
            {
                title: 'A. `make:controller` – Create a Controller', definition: 'Generates a new controller class that handles incoming HTTP requests and application logic.', example: {
                    syntax: {codeSyntax: `php artisan make:controller ControllerName`},
                    codeExample: {code: `php artisan make:controller StudentController`},
                    outputExamples: [
                        {outputCode: `INFO  Controller [app/Http/Controllers/StudentController.php] created successfully.`},
                        {description: 'Generated file', outputCode: `app/\n └── Http/\n     └── Controllers/\n         └── StudentController.php`}
                    ],
                    explanations: [
                        '`make:controller` tells Artisan to generate a controller.',
                        '`StudentController` is the name of the controller.',
                        'Laravel automatically creates the PHP file in the Controllers directory.'
                    ]
                }
            }, {
                title: 'B. `make:model` – Create a Model', definition: 'Generates an Eloquent model that represents and interacts with a database table.', example: {
                    syntax: {codeSyntax: `php artisan make:model ModelName`},
                    codeExample: {code: `php artisan make:model Student`},
                    outputExamples: [
                        {outputCode: `INFO  Model [app/Models/Student.php] created successfully.`},
                        {description: 'Generated file', outputCode: `app/\n └── Models/\n     └── Student.php`}
                    ],
                    explanations: [
                        '`make:model` generates a model.',
                        '`Student` is the model name.',
                        'The model is commonly used to retrieve, insert, update, and delete database records through Eloquent ORM.'
                    ]
                }
            }, {
                title: 'C. `make:migration` – Create a Database Migration', definition: 'Generates a migration file used to define changes to the database structure, such as creating or modifying tables and columns.', example: {
                    syntax: {codeSyntax: `php artisan make:migration migration_name`},
                    codeExample: {code: `php artisan make:migration create_students_table`},
                    outputExamples: [
                        {outputCode: `INFO  Migration [database/migrations/2026_12_10_000000_create_students_table.php] created successfully.`},
                        {description: 'Generated file', outputCode: `database/\n └── migrations/\n     └── 2026_12_10_000000_create_students_table.php`}
                    ],
                    explanations: [
                        '`make:migration` creates a migration file.',
                        '`create_students_table` describes the database operation.',
                        'The timestamp helps Laravel determine the order in which migrations are executed.'
                    ]
                }
            }, {
                title: 'D. `make:middleware` – Create Middleware', definition: 'Generates middleware used to filter or inspect incoming HTTP requests before they reach the application\'s routes or controllers.', example: {
                    syntax: {codeSyntax: `php artisan make:middleware MiddlewareName`},
                    codeExample: {code: `php artisan make:middleware CheckAge`},
                    outputExamples: [
                        {outputCode: `INFO  Middleware [app/Http/Middleware/CheckAge.php] created successfully.`},
                        {description: 'Generated file', outputCode: `app/\n └── Http/\n     └── Middleware/\n         └── CheckAge.php`}
                    ],
                    explanation: 'The `make:middleware` command generates a middleware class named `CheckAge`. Developers can then define request-filtering logic inside that class.'
                }
            }, {
                title: 'E. `make:seeder` – Create a Database Seeder', definition: 'Generates a seeder class used to insert sample or predefined records into database tables.', example: {
                    syntax: {codeSyntax: `php artisan make:seeder SeederName`},
                    codeExample: {code: `php artisan make:seeder StudentSeeder`},
                    outputExamples: [
                        {outputCode: `INFO  Seeder [database/seeders/StudentSeeder.php] created successfully.`},
                        {description: 'Generated file', outputCode: `database/\n └── seeders/\n     └── StudentSeeder.php`}
                    ],
                    explanation: 'The command creates a seeder class where developers can define records to be inserted into the database.'
                }
            }, {
                title: 'F. `make:request` – Create a Form Request', definition: 'enerates a custom Form Request class for organizing validation and authorization logic.', example: {
                    syntax: {codeSyntax: `php artisan make:request RequestName`},
                    codeExample: {code: `php artisan make:request StoreStudentRequest`},
                    outputExamples: [{outputCode: `INFO  Request [app/Http/Requests/StoreStudentRequest.php] created successfully.`}],
                    explanation: 'The generated class can contain validation rules and authorization conditions for submitted form data.'
                }
            }, {
                title: 'G. `make:resource` – Create an API Resource', definition: 'Generates an API resource class used to transform Eloquent models and collections into structured responses, commonly JSON.', example: {
                    syntax: {codeSyntax: `php artisan make:resource ResourceName`},
                    codeExample: {code: `php artisan make:resource StudentResource`},
                    outputExamples: [{outputCode: `INFO  Resource [app/Http/Resources/StudentResource.php] created successfully.`}],
                    explanation: 'The generated resource class allows developers to control which model attributes are included in API responses.'
                }
            }, {
                title: 'H. `make:command` – Create a Custom Artisan Command', definition: 'Generates a custom command class that allows developers to create their own reusable terminal commands.', example: {
                    syntax: {codeSyntax: `php artisan make:command CommandName`},
                    codeExample: {code: `php artisan make:command GenerateReport`},
                    outputExamples: [{outputCode: `INFO  Console command [app/Console/Commands/GenerateReport.php] created successfully.`}],
                    explanation: 'The generated class provides a structure for defining a custom command, its input, and the operations it performs.'
                }
            }, 
        ]
    }, {
        title: 'Database-Related Artisan Commands', definition: 'These commands are used to manage database structures, migrations, and records.', lists: [
            {
                title: 'A. `migrate` – Run Database Migrations', definition: 'Executes pending migration files to create or modify database structures.', example: {
                    codeExample: {code: `php artisan migrate`},
                    outputExample: {outputCode: `INFO  Running migrations.\n\n2026_12_10_000000_create_students_table ... DONE\n2026_12_10_000001_create_courses_table  ... DONE`},
                    explanations: [
                        'The `migrate` command executes pending migration files in chronological order.',
                        '`DONE` indicates that the migration was successfully executed.'
                    ]
                }
            }, {
                title: 'B. `migrate:status` – Check Migration Status', definition: 'Displays the status of migration files and indicates whether they have already been executed.', example: {
                    codeExample: {code: `php artisan migrate:status`},
                    outputExample: {outputCode: `Migration name                         Batch / Status
-----------------------------------------------------
create_users_table                     Ran
create_students_table                  Ran
create_courses_table                   Pending`},
                    explanations: [
                        '`Ran` means the migration has already been executed.',
                        '`Pending` means the migration has not yet been executed.'
                    ]
                }
            }, {
                title: 'C. `db:seed` – Populate the Database', definition: 'Executes database seeder classes to insert sample or predefined records into database tables.', example: {
                    syntax: {codeSyntax: `php artisan db:seed`},
                    codeExample: {code: `php artisan db:seed --class=StudentSeeder`},
                    outputExample: {outputCode: `INFO  Seeding database.\n\nDatabase\Seeders\StudentSeeder ... DONE`},
                    explanations: [
                        '`db:seed` executes database seeders.',
                        '`--class=StudentSeeder` specifies which seeder class to execute.',
                        'The seeder inserts the records defined in its `run()` method.'
                    ]
                }
            }, {
                title: 'D. `migrate:fresh` – Rebuild Database Tables', definition: 'Drops all database tables and executes all migrations again.', example: {
                    syntax: {codeSyntax: `php artisan migrate:fresh`},
                    codeExample: {code: `php artisan migrate:fresh --seed`},
                    outputExample: {outputCode: `Dropping all tables ................................ DONE\n
Running migrations.\n
create_users_table ................................. DONE
create_students_table .............................. DONE\n
Seeding database ................................... DONE`},
                    explanations: [
                        '`migrate:fresh` drops existing tables and rebuilds them.',
                        '`--seed` also executes the database seeders.',
                        'Destructive command - This command deletes existing table data. Use it only in an appropriate development or test database where data loss is acceptable.'
                    ]
                }
            }, {
                title: 'E. `db:show` – Display Database Information', definition: 'Displays information about the configured database connection.', example: {
                    codeExample: {code: `php artisan db:show`},
                    outputExample: {outputCode: `Database ................................ mysql
Host .................................... 127.0.0.1
Port .................................... 3306
Database ................................ laravel
Tables .................................. 5`},
                    explanation: 'The command provides an overview of the database connection and its structure. The displayed information depends on the configured database.'
                }
            } 
        ]
    }, {
        title: 'Cache and Configuration Artisan Commands', definition: 'These commands help manage cached application information and configuration.', lists: [
            {
                title: 'A. `cache:clear` – Clear Application Cache', definition: 'Removes cached application data from the configured cache store.', example: {
                    codeExample: {code: `php artisan cache:clear`},
                    outputExample: {outputCode: `INFO  Application cache cleared successfully.`},
                    explanation: 'The command clears cached application data. It can help when outdated cached values interfere with application behavior.'
                }
            }, {
                title: 'B. `config:clear` – Clear Configuration Cache', definition: 'Removes the cached configuration file generated by Laravel.', example: {
                    codeExample: {code: `php artisan config:clear`},
                    outputExample: {outputCode: `INFO  Configuration cache cleared successfully.`},
                    explanation: 'The command removes the cached configuration so Laravel can load configuration values from the configuration files again.'
                }
            }, {
                title: 'C. `config:cache` – Cache Configuration', definition: 'Combines the application\'s configuration files into a cached configuration file to improve configuration loading performance.', example: {
                    codeExample: {code: `php artisan config:cache`},
                    outputExample: {outputCode: `INFO  Configuration cached successfully.`},
                    explanation: 'Laravel prepares a configuration cache that can improve application startup performance. Environment configuration should be finalized before running this command.'
                }
            }, {
                title: 'D. `route:list` – Display Application Routes', definition: 'Displays the registered routes in the Laravel application, including their HTTP methods, URIs, names, and associated actions.', example: {
                    codeExample: {code: `php artisan route:list`},
                    outputExample: {outputCode: `GET|HEAD   /          home\nGET|HEAD   students   students.index\nPOST       students   students.store\nGET|HEAD   students/create students.create`},
                    explanation: 'The `route:list` command helps developers inspect registered application routes and identify which controller or action handles each route.'
                }
            }, {
                title: 'E. `route:clear` – Clear Route Cache', definition: 'Removes the cached route information from the application.', example: {
                    codeExample: {code: `php artisan route:clear`},
                    outputExample: {outputCode: `INFO  Route cache cleared successfully.`},
                    explanation: 'The command removes the generated route cache so Laravel can load the route definitions again.'
                }
            }, {
                title: 'F. `view:clear` – Clear Compiled Views', definition: 'Removes the compiled Blade view files stored by Laravel.', example: {
                    codeExample: {code: `php artisan view:clear`},
                    outputExample: {outputCode: `INFO  Compiled views cleared successfully.`},
                    explanation: 'Laravel compiles Blade templates into PHP files. This command removes those compiled files so they can be regenerated when needed.'
                }
            }, {
                title: 'G. `optimize:clear` – Clear Optimization Caches', definition: 'Removes generated optimization caches, including cached configuration, routes, events, and compiled views.', example: {
                    codeExample: {code: `php artisan optimize:clear`},
                    outputExample: {outputCode: `INFO  Clearing cached bootstrap files.\n\nconfig ........................................ DONE\ncache ......................................... DONE
compiled ...................................... DONE\nevents ........................................ DONE
routes ........................................ DONE\nviews ......................................... DONE`},
                    explanations: [
                        'This command is useful when developers want to clear several Laravel-generated caches through one command.',
                        'Note: Exact messages and cache entries depend on the Laravel version and application.'
                    ]
                }
            }, 
        ]
    }, {
        title: 'Artisan Command Arguments and Options', definition: 'Artisan commands can accept arguments and options to customize their behavior.', lists: [
            {
                title: 'A. Arguments', definition: 'Arguments are values supplied to an Artisan command to identify or specify the information the command should process.', example: {
                    syntax: {codeSyntax: `php artisan command_name argument`},
                    codeExample: {code: `php artisan make:controller StudentController`},
                    outputExample: {outputCode: `INFO  Controller [app/Http/Controllers/StudentController.php] created successfully.`},
                    explanation: '`StudentController` is the argument because it specifies the name of the controller to generate.'
                }
            }, {
                title: 'B. Options', definition: 'Options are additional settings supplied to an Artisan command to modify its behavior. Options normally begin with two hyphens (`--`).', example: {
                    syntax: {codeSyntax: `php artisan command_name --option`},
                    codeExample: {code: `php artisan migrate --seed`},
                    outputExample: {outputCode: `INFO  Running migrations.\n\nINFO  Seeding database.`},
                    explanations: [
                        '`migrate` executes pending database migrations.',
                        '`--seed` instructs Laravel to run the database seeders after the migrations.'
                    ]
                }
            }, {
                title: 'C. Options with Values', definition: 'Some options require a specific value.', example: {
                    syntax: {codeSyntax: `php artisan command_name --option=value`},
                    codeExample: {code: `php artisan db:seed --class=StudentSeeder`},
                    outputExample: {outputCode: `INFO  Seeding database.\n\nDatabase\Seeders\StudentSeeder ... DONE`},
                    explanation: 'The `--class` option specifies the particular seeder class that Laravel should execute.'
                }
            }, {
                title: 'Difference Between Arguments and Options', table: {
                    equalWidth: true, rowHeaders: true, th: ['Arguments', 'Options'], td: [
                        ["Arguments", "Options"],
                        ["Supply required or optional command input.", "Modify command behavior or supply settings."],
                        ["Usually written without hyphens.", "Usually begin with `--`."],
                        ["Example: `StudentController`", "Example: `--seed`"],
                        ["Defined using `{argument}` in custom commands.", "Defined using `{--option}` in custom commands."]
                    ]
                }
            }
        ]
    }, {
        title: 'Creating a Custom Artisan Command', definitions: [
            'A custom Artisan command is a developer-created CLI instruction that performs a specific operation within a Laravel application.',
            'Custom commands are useful for automating repetitive tasks, generating reports, processing records, and performing application maintenance.'
        ], lists: [
            {
                header: 'Step 1: Generate a command', example: {
                    codeExample: {code: `php artisan make:command GreetUser`},
                    outputExample: {outputCode: `INFO  Console command [app/Console/Commands/GreetUser.php] created successfully.`},
                }
            }, {
                header: 'Step 2: Define the command', example: {
                    codeExample: {
                        description: 'File: `app/Console/Commands/GreetUser.php`', 
                        code: `<?php

namespace App\\Console\\Commands;

use Illuminate\\Console\\Command;
use Illuminate\\Console\\Attributes\\Signature;
use Illuminate\\Console\\Attributes\\Description;

#[Signature('user:greet {name}')]
#[Description('Display a greeting message')]
class GreetUser extends Command
{
    public function handle(): void
    {
        $name = $this->argument('name');

        $this->info("Hello, {$name}!");

    }
}`
                    },
                }
            }, {
                header: 'Step 3: Execute the custom command', example: {
                    codeExample: {code: `php artisan user:greet John`},
                    outputExample: {outputCode: `Hello, John!`},
                },
                table: {
                    caption: 'Explanation of the components',
                    equalWidth: true, rowHeaders: true, th: ['Component', 'Purpose'], td: [
                        ["Component", "Purpose"],
                        ["`GreetUser`", "Name of the custom command class."],
                        ["`Command`", "Laravel base command class."],
                        ["`#[Signature(...)]`", "Defines the command name and expected input."],
                        ["`user:greet`", "Custom command identifier."],
                        ["`{name}`", "Required command argument."],
                        ["`#[Description(...)]`", "Describes the command's purpose."],
                        ["`handle()`", "Contains the command's execution logic."],
                        ["`argument('name')`", "Retrieves the supplied argument."],
                        ["`info()`", "Displays an informational console message."]
                    ], explanation: 'When the developer executes `php artisan user:greet John`, Laravel identifies the custom command, retrieves `John` through the `argument()` method, and displays the greeting using `info()`.'
                }
            }
        ]
    }, {
        title: 'Artisan Command Input and Output Methods', definition: 'Laravel provides methods for receiving input and displaying information through the terminal.', 
        table: {
            equalWidth: true, rowHeaders: true, th: ['Method', 'Definition', 'Example'], td: [
                ["`argument()`", "Retrieves a command argument.", "`$this->argument('name')`"],
                ["`option()`", "Retrieves a command option.", "`$this->option('admin')`"],
                ["`ask()`", "Requests text input.", "`$this->ask('What is your name?')`"],
                ["`secret()`", "Requests hidden text input.", "`$this->secret('Enter password')`"],
                ["`confirm()`", "Requests a yes/no confirmation.", "`$this->confirm('Continue?')`"],
                ["`choice()`", "Allows selection from multiple choices.", "`$this->choice('Select role', ['Admin', 'User'])`"],
                ["`info()`", "Displays informational text.", "`$this->info('Success!')`"],
                ["`error()`", "Displays an error message.", "`$this->error('Failed!')`"],
                ["`warn()`", "Displays a warning.", "`$this->warn('Warning!')`"],
                ["`line()`", "Displays plain text.", "`$this->line('Hello!')`"],
                ["`table()`", "Displays information in a table.", "`$this->table($headers, $rows)`"]
            ]
        }, lists: [
            {
                example: {
                    description: 'Example: Displaying console output',
                    codeExample: {code: `public function handle(): void\n{\n    $this->info('Operation successful!');\n    $this->warn('Please check your records.');\n    $this->error('An error occurred.');\n}`}, 
                    outputExample: {outputCode: `Operation successful!\nPlease check your records.\nAn error occurred.`},
                    explanation: 'Each method displays a different type of console message. Laravel typically uses different terminal colors to distinguish informational messages, warnings, and errors.'
                }
            }
        ]
    }, {
        title: 'Laravel Artisan Console Cheat Sheet Summary', definition: 'This table provides a quick reference to commonly used Artisan commands.',
        table: {
            equalWidth: true, rowHeaders: true, th: ['Artisan command', 'Purpose'], td: [
                ["`php artisan list`", "Display available commands"],
                ["`php artisan help migrate`", "Display command help"],
                ["`php artisan about`", "Display application information"],
                ["`php artisan serve`", "Start development server"],
                ["`php artisan tinker`", "Open interactive PHP environment"],
                ["`php artisan make:controller StudentController`", "Create controller"],
                ["`php artisan make:model Student`", "Create model"],
                ["`php artisan make:migration create_students_table`", "Create migration"],
                ["`php artisan make:middleware CheckAge`", "Create middleware"],
                ["`php artisan make:seeder StudentSeeder`", "Create seeder"],
                ["`php artisan make:request StoreStudentRequest`", "Create Form Request"],
                ["`php artisan make:resource StudentResource`", "Create API resource"],
                ["`php artisan make:command GreetUser`", "Create custom command"],
                ["`php artisan migrate`", "Execute migrations"],
                ["`php artisan migrate:status`", "Check migration status"],
                ["`php artisan db:seed`", "Execute database seeders"],
                ["`php artisan db:show`", "Display database information"],
                ["`php artisan cache:clear`", "Clear application cache"],
                ["`php artisan config:clear`", "Clear configuration cache"],
                ["`php artisan config:cache`", "Cache configuration"],
                ["`php artisan route:list`", "Display registered routes"],
                ["`php artisan route:clear`", "Clear route cache"],
                ["`php artisan view:clear`", "Clear compiled views"],
                ["`php artisan optimize:clear`", "Clear optimization caches"]
            ]
        }
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            '**Artisan** is Laravel\'s built-in command-line interface.',
            'The `php artisan` syntax is used to execute Laravel commands.',
            'The `list` command displays available Artisan commands.',
            'The `help` command provides information about a particular command.',
            'The `make` commands generate Laravel application files and classes.',
            'The `migrate` command executes database migrations.',
            'The `db:seed` command inserts predefined or sample database records.',
            'Cache commands help manage cached application information.',
            'Arguments provide input to Artisan commands, while options modify their behavior.',
            'Developers can create custom Artisan commands to automate application tasks.',
            'Tinker provides an interactive environment for testing Laravel application code.',
            'Artisan commands help make Laravel development more organized and efficient.'
        ]
    }, {
        title: 'References and Further Reading', references: [
            '[Laravel 13 – Artisan Console Documentation](https://laravel.com/php/docs/13.x/artisan?utm_source=chatgpt.com) – Official guide to Artisan commands, Tinker, custom commands, arguments, options, and console input/output.',
            '[Laravel 13 – Command Structure and Input Expectations](https://laravel.com/php/docs/artisan?utm_source=chatgpt.com) – Custom command structure, command signatures, arguments, and options.',
            '[Laravel 13 – Application Directory Structure](https://laravel.com/php/docs/13.x/structure?utm_source=chatgpt.com) – Explanation of Laravel application directories and generated classes.'
        ]
    }
]