import type { Components } from "../../../../components/Documentation";
import example3 from "../Basics/src/blade-ex3.png"

export const LaravelBladeLayouts: Components[] = [
    {
        title: 'What is Template Inheritance?',
        definition: 'Template Inheritance in Laravel allows one Blade view (child) to reuse and extend another view (layout). This helps avoid repeated HTML and keeps your views clean and consistent.'
    }, {
        title: 'Folder Layout',
        example: {
            codeExample: {
                isDark: true,
                code: `views\n  ├── home.blade.php\n  └── layouts\n         └── main.blade.php`
            }
        }
    }, {
        title: '@yield',
        definition: '@yield used in a layout file to define a placeholder where dynamic content will be injected.',
        example: {
            codeExample: {
                description: 'views/layouts/main.blade.php',
                code: `<!DOCTYPE html>
<html>
<head>\n    <title>@yield('title')</title>\n</head>
<body>\n    <main>@yield('content')</main>\n</body>
</html>`
            },
        }
    }, {
        title: '@extends',
        definition: 'Used in a child view to specify which layout it should "inherit" or use.',
        example: {
            codeExample: {
                description: 'views/home.blade.php',
                code: `@extends('layouts.main')`
            },
        }
    }, {
        title: '@section',
        definition: 'Used in a child view to define the actual content that should fill the @yield placeholder.',
        example: {
            codeExample: {
                description: 'views/home.blade.php',
                code: `@extends('layouts.main')\n
@section('title', 'Home Page')\n
@section('content')
    <h2>Welcome to the Home Page</h2>
    <p>This content comes from the child view.</p>
@endsection`
            }, 
            outputExample: {outputImage: example3}
        }
    }, {
        title: '@show and @parent',
        lists: [
            {
                title: '@show',
                definition: '@show is used in a layout file (e.g., app.blade.php) to define a section and immediately display its content at that location.',
                example: {
                    codeExample: {
                        description: 'layouts/app.blade.php',
                        code: `@section('sidebar')\n    <p>This is the default master sidebar.</p>\n@show`
                    }
                }
            }, {
                title: '@parent',
                definition: 'The @parent directive is used in child views to pull in the content defined in the parent layout\'s section.',
                example: {
                    codeExample: {
                        description: 'child-view.blade.php',
                        code: `@extends('layouts.app')

@section('sidebar')
    @parent
    <p>This is appended to the master sidebar.</p>
@endsection`
                    }
                }
            }
        ]
    }
]
