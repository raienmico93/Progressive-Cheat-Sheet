import { type Components } from "../../../../components/Documentation";
import example1 from "./form-handling/get-example1.png";
import example2 from "./form-handling/get-example2.png";
import example3 from "./form-handling/get-example3.png";
import example4 from "./form-handling/get-example4.png";
import example5 from "./form-handling/get-example5.png";
import example6 from "./form-handling/get-example6.png";

export const PHPGet: Components[] = [
    {
        title: 'What is $_GET?',
        definitions: [
            <>$_GET is a PHP superglobal array used to collect data sent <strong>via the URL parameters</strong> (query string).</>,
            <>Data is visible in the browser’s address bar.</>
        ],
        example: {
            codeExamples: [
                {
                    description: 'Example URL',
                    code: `process.php?name=Nikolai&age=20`
                }, {
                    description: 'Access in PHP',
                    code: `$name = $_GET['name'];\n$age = $_GET['age'];`
                }
            ],
            explanations: [
                `Data is passed in the URL`,
                `Visible to users (not secure for sensitive info)`,
                `Stored as key-value pairs`
            ]
        }
    }, {
        title: 'Basic Example in Form',
        lists: [
            {
                title: 'Basic HTML Form Using GET',
                example: {
                    codeExample: {
                        description: 'index.php',
                        code: `<form action="example.php" method="get">
  Name: <input type="text" name="user">
  <input type="submit">
</form>`
                    },
                    explanations: [<>method="GET" → sends data through URL</>,<>After submit → process.php?name=value</>]
                }
            }, {
                title: 'Accessing $_GET Data Safely',
                example: {
                    codeExample: {
                        description: 'example.php',
                        code: `<?php\necho "Welcome, " . $_GET["user"];\n?>`
                    },
                    explanation: 'If name is not set → Undefined index error'
                }
            }, {
                title: 'Output',
                example:  {
                    outputExamples: [
                        {outputImage: example1}, 
                        {outputImage: example2}
                    ],
                    explanations: [
                        `Data is visible in the URL: example.php?user=Nikolai`,
                        `Used for simple, non-sensitive data.`
                    ]
                }
            }, {
                title: 'Parameter Modification',
                definition: 'GET Method can be modify parameter.',
                example: {outputExample: {outputImage: example3}}
            }
        ]
    }, {
        title: 'How Data is Passed via GET',
        definitions: [
            `Uses query strings in the URL.`,
            `Syntax: ?key=value&key2=value2...`,
            `Best for small amounts of data (non-sensitive).`
        ],
        example: {
            codeExamples: [
                {description: 'URL', code: `<a href="index.php?color=blue&size=large">Click Me</a>`},
                {description: 'index.php', code: `<?php
echo "Color: " . $_GET["color"]; // blue
echo "Size: " . $_GET["size"];   // large
?>`}
            ],
            explanations: [`The URL encodes parameters after ?.`, `Multiple parameters are separated with &.`]
        }
    }, {
        title: 'Prevent Undefined Errors (IMPORTANT)',
        lists: [
            {
                title: 'Method 1: Using isset()',
                definitions: ['isset() checks if the variable exists', 'Prevents undefined index warning'],
                example: {codeExample: {code: `if (isset($_GET['name'])) {\n    $name = $_GET['name'];\n    echo $name;\n}`}}
            }, {
                title: 'Method 2: Using Null Coalescing Operator (??)',
                definition: `Cleaner and modern approach (PHP 7+)`,
                example: {
                    codeExample: {code: `$name = $_GET['name'] ?? 'Guest';\n\necho "Welcome, " . htmlspecialchars($name);`},
                    explanations: [`If name exists → use it`, `If not → default to 'Guest'`]
                }
            }, {
                title: 'Method 3: Using empty()',
                example: {
                    codeExample: {code: `if (!empty($_GET['name'])) {\n    echo $_GET['name'];\n}`},
                    explanations: [`Checks if value exists AND is not empty`, `Good for required fields`]
                }
            }
        ]
    }, {
        title: 'Full Safe Example',
        example: {
            codeExample: {code: `<?php\n$name = $_GET['name'] ?? 'Guest';\n\necho "Welcome, " . htmlspecialchars($name);\n?>`},
            outputExample: {outputImage: example4},
            explanations: [`?? avoids undefined errors`, `htmlspecialchars() prevents XSS`, `Default value = "Guest"`]
        }
    }, {
        title: 'Multiple Parameters Example',
        example: {
            codeExamples: [
                { 
                    description: 'example.php',
                    code: `<?php\n$product = $_GET['product'] ?? '';
$price = $_GET['price'] ?? '';\n
echo $product . " costs $" . $price;\n?>`
                }, {
                    description: 'URL',
                    code: 'example.php?product=Laptop&price=500'
                }
            ],
            outputExample: {outputImage: example5}
        }
    }, {
        title: 'Validation Example',
        example: {
            codeExample: {code: `$age = $_GET['age'] ?? 0;\n\nif (!is_numeric($age)) {\n    echo "Invalid age";\n}`},
            outputExample: {outputImage: example6,},
            explanation: `When you type the wrong data type, it handles 'Invalid age'`
        }
    }, {
        title: 'When to Use $_GET',
        lists: [
            {title: 'Use for:',   definitions: [`Search forms`, `Filters (?category=books)`, `Pagination (?page=2)`]}, 
            {title: 'Avoid for:', definitions: [`Passwords`, 'Sensitive data']}
        ]
    }, {
        title: 'Security Tips',
        definitions: [
            `Always use htmlspecialchars()`,
            `Validate input (numbers, email, etc.)`,
            `Never trust user input`,
            `Avoid direct database queries without sanitization`
        ]
    }, {
        title: 'Best Practices',
        definitions: [
            `Use $_GET for non-sensitive, small data (search terms, pagination, filters).`,
            `Always use isset() or empty() before accessing.`,
            `Sanitize input using htmlspecialchars(), filter_input(), or validation.`,
            `Use $_POST instead for passwords, personal data, or large amounts of data.`
        ]
    }
]