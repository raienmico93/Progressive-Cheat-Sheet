import type { Components } from "../../../../components/Documentation";

export const LaravelBladeComponents: Components[] = [
    {
        title: 'What are Components?',
        definition: 'Laravel components are reusable UI building blocks used in Blade templates to reduce repetition and keep views clean.',
        definitions: [
            `Components encapsulate HTML and logic.`,
            `Commonly used for buttons, alerts, forms, and layouts.`,
            `Stored in resources/views/components or app/View/Components.`
        ]
    }, {
        title: 'Types of Components',
        definition: 'Laravel supports anonymous components and class-based components.',
        lists: [
            {
                title: 'Class-Based Component',
                definition: 'Uses a PHP class in app/View/Components and a template in resources/views/components.',
                example: {
                    syntaxes: [
                        {description: 'Command', isDark: true, codeSyntax: `php artisan make:component Button`},
                        {description: 'Folder Class', isDark: true, codeSyntax: `app/View/Components/Button.php`},
                        {description: 'Folder View', isDark: true, codeSyntax: `resources/views
    ├── components/button.blade.php
    └── home.blade.php`}
                    ],
                    codeExamples: [
                        {description: 'app/View/Components/Button.php', code: `<?php
namespace App\\View\\Components;

use Closure;
use Illuminate\\Contracts\\View\\View;
use Illuminate\\View\\Component;

class Button extends Component
{
    public $type;

    public function __construct($type = 'button') {
        $this->type = $type;
    }

    public function render(): View|Closure|string {
        return view('components.button');
    }
}`, explanation: ''},
                        {description: 'resources/views/components/button.blade.php', code: `<button type="{{ $type }}">\n    {{ $slot }}\n</button>`, explanation: ''},
                        {description: 'home.blade.php', code: `<x-button type="submit">Save</x-button>`, explanation: ''}
                    ]
                }
            }, {
                title: 'Anonymous Component',
                definition: 'Blade-only components without a backing class, stored directly in the components directory.',
                example: {
                    syntaxes: [
                        {description: 'Command', isDark: true, codeSyntax: `php artisan make:component Alert --view`},
                        {description: 'Folder View', isDark: true, codeSyntax: `resources/views
    ├── components/alert.blade.php
    └── home.blade.php`}
                    ],
                    codeExamples: [
                        {description: 'components/alert.blade.php', code: `<div class="alert alert-{{ $type }}">\n    {{ $slot }}\n</div>`, explanation: 'Add Content'},
                        {description: 'home.blade.php', code: `<x-alert type="success">\n    Operation successful!\n</x-alert>`, explanation: 'Render'}
                    ]
                }
            }
        ]
    }, {
        title: 'Passing Data to Components',
        definition: 'Components accept attributes as data. Attributes map to component properties.',
        lists: [
            {
                title: 'Receiving Data in Components',
                definition: 'The way you receive this data depends on the type of component you have created.',
                examples: [
                    {
                        description: 'Class-Based Components',
                        codeExample: {
                            description: 'app/View/Components/Alert.php',
                            code: `class Alert extends Component {
    public $type;
    public $message;
    
    public function __construct($type, $message)
    {
        $this->type = $type;
        $this->message = $message;
    }
}`
                        }
                    }, {
                        description: 'Anonymous Components',
                        codeExample: {
                            description: 'resources/views/components/alert.blade.php',
                            code: `@props(['type' => 'info', 'message'])\n
<div class="alert alert-{{ $type }}">
    {{ $message }}
</div>`
                        }
                    }
                ]
            }, {
                title: 'Passing Data via Attributes',
                definition: 'Data is passed to components using HTML attributes in your Blade templates.',
                example: {
                    codeExamples: [
                        {
                            description: 'Passing a static string',
                            code: `<x-alert type="error" message="Something went wrong!" />`
                        }, {
                            description: 'Passing a PHP variable',
                            code: `<x-alert :type="$alertType" :message="$message" />`
                        }
                    ]
                }
            }, 
        ]
    }, {
        title: 'Components Attributes',
        definition: 'Managing and merging attributes, such as merging CSS classes. Attributes not defined in the class are available via $attributes.',
        lists: [
            {
                title: 'Passing Data',
                examples: [
                    {
                        description: 'String values',
                        codeExample: {
                            description:"Pass directly like HTML.",
                            code: `<x-button class="btn-primary" type="submit" />`
                        }
                    }, {
                        description: 'PHP variables',
                        codeExample: {
                            description:"Prefix with a colon (:) to pass logic or variables.",
                            code: `<x-button :active="$isUserActive" />`
                        }
                    }
                ]
            }, {
                title: 'Merging & Default Classes',
                definition: 'To avoid overwriting standard styles when a user adds their own class, use the merge method',
                example: {
                    codeExamples: [
                        {
                            description: 'resources/views/components/button.blade.php ',
                            code: `<button {{ $attributes->merge(['class' => 'base-button-style']) }}>\n    {{ $slot }}\n</button>`
                        }, {
                            description: 'If called with',
                            code: `<x-button class="extra-style" />`
                        }, {
                            description: 'the result will be',
                            code: `<button class="base-button-style extra-style">`
                        }
                    ]
                }
            }, {
                title: 'Conditional Classes',
                definition: 'Laravel provides a dedicated class method to simplify conditional styling.',
                example: {codeExample: {code: `<div {{ $attributes->class(['p-4', 'bg-red-500' => $hasError]) }}></div>`}}
            }
        ]
    }, {
        title: 'Slots',
        definition: 'Defining "holes" in your component where you can inject custom HTML content. It allow flexible content insertion.',
        lists: [
            {
                title: 'Key Types of Slots',
                definitions: [
                    `Default Slot: Captured using the {{ $slot }} variable within the component.`,
                    `Named Slots: Used when a component needs multiple injection points (e.g., a header and a footer).`
                ]
            }, {
                title: 'Create the Component',
                example: {
                    codeExample: {
                        description:`resources/views/components/card.blade.php`,
                        code: `<div class="card">
    <div class="card-header">\n        {{ $title }} <!-- Named Slot -->\n    </div>
    <div class="card-body">\n        {{ $slot }} <!-- Default Slot -->\n    </div>
</div>`
                    }
                }
            }, {
                title: 'Use the Component',
                example: {
                    codeExample: {
                        description:`welcome.blade.php`,
                        code: `<x-card>
    <x-slot:title>
        Server Status <!-- Injected into {{ $title }} -->
    </x-slot:title>

    <p>All systems are operational.</p> <!-- Injected into {{ $slot }} -->
</x-card>`
                    }
                }
            }
        ]
    }
]
