import { type Components } from "../../../../components/Documentation"

export const PHPConstants: Components[] = [
    {
                    title: "What is a Constant?",
                    definitions: [
                        <span>A constant is a name or identifier for a <strong>simple value that cannot change</strong> during script execution.</span>,
                        <span>Unlike variables, constants do not use $.</span>,
                        <span>Good for values that remain fixed (like configuration, API keys, version numbers).</span>
                    ],
                }, {
                    title: 'Defining Constants with define()',
                    example: {
                        codeExample: {
                            code: `define("SITE_NAME", "Lasagna Supreme");
define("VERSION", 1.0);

echo SITE_NAME; // Lasagna Supreme
echo VERSION;   // 1`
                        }, explanations: [
                            <span>define("NAME", value) creates a constant.</span>,
                            <span>Once set, the value <strong>cannot be changed or undefined</strong>.</span>,
                            <span>By default, constants are <strong>global</strong> across the entire script.</span>
                        ]
                    }
                }, {
                    title: 'Case Sensitivity',
                    definition: <span>Constant names are case-sensitive. In older PHP versions, define("NAME", "value", true) allowed case-insensitive constants, but it’s deprecated.</span>,
                    example: {
                        codeExample: {
                            code: `define("GREETING", "Hello!");

// echo greeting; // ❌ Error (case-sensitive)
echo GREETING;    // ✅ Hello!`
                        }
                    }
                }, {
                    title: 'Defining Constants with const (PHP 5.3+)',
                    definition: `const is a language construct, not a function. Must be declared at the top level (not inside functions, loops, or conditionals).`,
                    example: {
                        codeExample: {
                            code: `const PI = 3.14159;\nconst APP_ENV = "production";
                            
echo PI;       // 3.14159\necho APP_ENV;  // production`
                        }
                    }
                    
                }, {
                    title: 'Magic Constants',
                    definition: 'PHP provides predefined constants that change depending on where they’re used.',
                    example: {
                        codeExample: {
                            code: `echo __FILE__;     // Full path of the current file
echo __DIR__;      // Directory of the current file
echo __LINE__;     // Current line number
echo __FUNCTION__; // Current function name (if inside a function)`
                        }, explanations: [
                            `Magic constants always start and end with double underscores (__).`,
                            `Useful for debugging and meta-programming.`
                        ]
                    }
                }, {
                    title: 'Constant Arrays (PHP 5.6+)',
                    definition: 'Useful for fixed sets of values (e.g., status codes, categories).',
                    example: {
                        codeExample: {
                            code: `define("COLORS", ["red", "green", "blue"]);
echo COLORS[1]; // green

const FRUITS = ["apple", "banana", "mango"];
echo FRUITS[2]; // mango`
                        }
                    }
                }, {
                    title: 'Class Constants',
                    definition: 'Constants can also be defined inside classes with const.',
                    example: {
                        codeExample: {
                            code: `class Math {\n    const PI = 3.14159;
}

echo Math::PI; // 3.14159`
                        },
                        explanations: [
                            <span>Access class constants using the <strong>scope resolution operator (::)</strong>.</span>,
                            <span>Often used for configuration values inside classes.</span>
                        ]
                    }
                }
]