import { type Components } from "../../../../components/Documentation"
import laravel from '../basics/src/laravel-web.png'

export const LaravelSetup: Components[] = [
    {
        title: 'System Requirements',
        definitions: [
            `PHP 8.3 or higher`,
            `Composer`,
            `Web server (Apache / Nginx)`,
            `Database (MySQL, SQLite, PostgreSQL)`,
            `Node NPM`
        ]
    }, {
        title: 'Step 1: Install PHP and Check PHP Version',
        example: {
            codeExample: {
                isDark: true,
                code: `php --version`
            },
            explanation: 'Confirms PHP is installed and checks version compatibility.'
        }
    }, {
        title: 'Step 2: Install Composer and Check Composer (If not Installed)',
        definition: 'Composer is a dependency manager for PHP. It installs Laravel and its required packages.',
        example: {
            codeExample: {
                isDark: true,
                code: `composer --version`
            },
            explanation: 'Laravel uses Composer to install and manage libraries.'
        }
    }, {
        title: 'Step 3: Creating Laravel Application',
        definition: 'Installs Laravel globally and Creates a new Laravel project quickly',
        lists: [
            {
                title: 'Method 1: Laravel Installer',
                examples: [
                    {
                        description: 'Installer Setup: Installing the Laravel Installer globally',
                        codeExample: {isDark: true,code: `composer global require laravel/installer`}
                    }, {
                        description: 'Creating a project: Using the terminal command',
                        syntax: {isDark: true, codeSyntax: 'laravel new [app-name]'},
                        codeExample: {isDark: true, code: `laravel new my-app`}
                    }
                ]
            }, {
                title: 'Method 2: Composer-Create Project',
                definition: 'Does not require global installer and Always installs the latest version',
                example: {
                    codeExamples: [
                        {isDark: true, description: 'Running Command', code: `composer create-project laravel/laravel my-app`},
                        {isDark: true, description: 'Target Specific Version', code: `composer create-project laravel/laravel:^11.0 example-app`}
                    ]
                }
            },
        ]
    },{
        title: 'Step 4: Navigate to Project',
        definition: 'Moves into the Laravel project directory.',
        example: {codeExample: {isDark: true,code: `cd my-app`}}
    }, {
        title: 'Step 5: Environment Setup (.env)',
        definition: 'The .env file stores environment variables (DB, app name, keys).',
        example: {
            codeExample: {
                code: `APP_NAME=Laravel
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_URL=http://localhost`
            },
            explanation: 'Controls application behavior and Keeps sensitive data secure'
        }
    }, {
        title: 'Step 6: Generate Application Key if no key',
        definition: 'Creates a unique encryption key. Used for sessions, cookies, security.',
        example: {
            codeExample: {isDark: true, code: `php artisan key:generate`},
            explanation: 'Generates APP_KEY and Required for encryption and sessions'
        }
    }, {
        title: 'Step 7: Run Development server using Artisan',
        definition: 'Starts local server Default URL: http://127.0.0.1:8000',
        example: {
            codeExamples: [
                {isDark: true, code: `php artisan serve`}, 
                {isDark: true, description: 'Click http://127.0.0.1:8000', code: `INFO  Server running on [http://127.0.0.1:8000].\n\nPress Ctrl+C to stop the server`}
            ],
            outputExample: {
                outputImage: laravel
            }
        }
    }
]