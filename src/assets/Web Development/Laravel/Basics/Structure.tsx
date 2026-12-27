import { type Components } from "../../../../components/Documentation"
import laravel from '../basics/src/folder-structure.png'

export const LaravelStructure: Components[] = [
    {
        title: 'Overview',
        example: {
            outputExample: {outputImage: laravel}
        }
    }, {
        title: 'app/ folder',
        definition: 'The heart of the application containing Models, Controllers, and Middleware.',
        example: {
            codeExample: {
                isDark: true,
                code: `app/
 ├── Http/
 |      ├── Controllers/
 |      ├── Middleware/
 |      └── Requests/
 ├── Models/User.php
 └── Providers/AppServiceProvider.php`
            }
        },
        table: {
            equalWidth: true,
            th: ['Folder', 'Description'],
            td: [
                ['/Http', <>Handles incoming HTTP requests.<ul><li>Controllers - Handle request logic</li>
                <li>Middleware - Filter requests (auth, logging)</li>
                <li>Requests - Custom validation logic</li></ul></>],
                ['/Models', 'Contains your Eloquent model classes. It represent database tables and handle data operations.'],
                ['/Providers', 'For Service Providers that bootstrap the application. Used to register bindings, events, and application services.']
            ]
        }
    }, {
        title: 'bootstrap/ folder',
        definition: 'Bootstraps the Laravel application.',
        example: {
            codeExample: {isDark: true, code: `bootstrap/app.php`},
            explanation: 'This folder prepares Laravel before handling requests.'
        }
    }, {
        title: 'config/ folder',
        definition: 'Holds all configuration files.',
        example: {
            codeExample: {isDark: true, code: `config/app.php\nconfig/database.php`},
            explanation: 'Controls app behavior like timezone, database, and mail settings.'
        }
    }, {
        title: 'database/ folder',
        definition: 'Manages database-related files. ',
        example: {
            codeExample: {isDark: true, code: `database/
 ├── factories/
 ├── migrations/
 └── seeders/`},
        },
        table: {
            equalWidth: true,
            th: ['Folder', 'Description'],
            td: [
                ['factories/', 'Generate fake data'],
                ['migrations/', 'Create database tables'],
                ['seeders/', 'Insert sample data'],
            ]
        }
    }, {
        title: 'public/ folder',
        definition: 'Publicly accessible folder.',
        example: {
            codeExample: {isDark: true, code: `public/index.php\npublic/css/`},
            explanation: 'Entry point of the app and location for public assets like CSS and JS.'
        }
    }, {
        title: 'resources/ folder',
        definition: 'Your frontend home, Stores views and frontend assets including Blade templates, raw CSS, and JS.',
        example: {
            codeExample: {isDark: true, code: `resources/
 ├── views/          views - Blade templates
 ├── css/            css – Front-end file (Vite or Mix)
 └── js/             js – Front-end file (Vite or Mix)`},
        },
        lists: [
            {
                title: 'resources/views',
                definition: 'Contains Blade template files. ',
                example: {
                    codeExample: {isDark: true, code: `resources/views/
 ├── layouts/
 ├── components/
 └── welcome.blade.php`}, explanation: 'Used for displaying HTML content to users.'
                }
            }
        ]
    }, {
        title: 'routes/ folder',
        definition: 'Defines application routes.',
        example: {
            codeExample: {isDark: true, code: `routes/
 ├── api.php
 ├── console.php
 └── web.php`},
            explanation: 'Maps URLs to controllers or closures.'
        },
        table: {
            equalWidth: true,
            th: ['File', 'Description'],
            td: [
                ['api.php', 'Stateless routes for RESTful APIs.'],
                ['console.php', 'Custom Artisan CLI commands.'],
                ['web.php', 'Routes for web interfaces (includes sessions/CSRF).'],
            ]
        }
    }, {
        title: 'storage/ folder',
        definition: 'Stores logs, cache, and uploaded files.',
        example: {
            codeExample: {isDark: true, code: `storage/
 ├── app/
 ├── framework/
 └── logs/`},
            explanation: 'Used for file uploads, cache, and application logs.'
        }
    }, {
        title: 'test/ folder',
        definition: 'Contains automated tests.',
        example: {
            codeExample: {isDark: true, code: `tests/
 ├── Feature/        Feature - Tests full features
 └── Unit/           Unit - Tests individual classes`},
            explanation: ''
        }
    }, {
        title: 'vendor/ folder',
        definition: 'Holds third-party libraries.',
        example: {
            codeExample: {isDark: true, code: `vendor/`},
            explanation: 'Managed by Composer—do not edit manually.'
        }
    }
]