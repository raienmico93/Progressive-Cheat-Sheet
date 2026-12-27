import { type Components } from "../../../../components/Documentation";
import example1 from "./form-handling/post-example1.png";
import example2 from "./form-handling/post-example2.png";
import example3 from "./form-handling/post-example3.png";
import example4 from "./form-handling/post-example4.png";

export const PHPPost: Components[] = [
    {
        title: 'What is POST?',
        definitions: [
            <>$_POST is a PHP superglobal array used to collect form data sent <strong>using the HTTP POST method</strong>.</>,
            <>Unlike $_GET, data is not visible in the URL.</>,
            <>Best for sensitive or large amounts of data.</>
        ]
    }, {
        title: 'Basic Example in Form',
        example: {
            codeExamples: [
                {
                    description: 'index.php',
                    code: `<form action="example.php" method="post">
    Username: <input type="text" name="username"><br>
    Email:    <input type="text" name="email"><br>
    Password: <input type="password" name="password"><br>
    <input type="submit">
</form>`, explanations: ['method="POST" → sends data securely', 'name="" → used as key in $_POST', 'action="example.php" → where data is processed']
                }, {
                    description: 'example.php',
                    code: `<?php
echo "Username: " . $_POST["username"] . "<br>";
echo "Email: " . $_POST["email"] . "<br>";
echo "Password: " . $_POST["password"];\n?>`, explanation: `If fields are not set → Undefined index warning`
                }
            ],
            outputExamples: [
                {
                    outputImage: example1
                }, {
                    outputImage: example2
                }
            ],
            explanations: [
                `Data is sent in the HTTP request body and not visible in the URL.`,
                `Safer than $_GET for sensitive or large amounts of data.`,
            ]
        }
    }, {
        title: 'How Data is Sent via POST',
        definitions: [
            `Sent in HTTP request body instead of query string.`,
            `No size limit (practically limited by server configuration).`
        ],
        example: {codeExample: {
            description: 'Example (developer tools → request payload):',
            code: `username=Lasagna&password=12345`
        }}
    }, {
        title: 'Prevent Undefined Errors (IMPORTANT)',
        lists: [
            {
                title: 'Method 1: Using isset()',
                definitions: ['isset() checks if the variable exists', 'Prevents undefined index warning'],
                example: {codeExample: {code: `if (isset($_POST['name'])) {\n    $name = $_POST['name'];\n    echo $name;\n}`}}
            }, {
                title: 'Method 2: Using Null Coalescing Operator (??)',
                definition: `Cleaner and modern approach (PHP 7+)`,
                example: {
                    codeExample: {code: `$name = $_POST['name'] ?? 'Guest';\n\necho "Welcome, " . htmlspecialchars($name);`},
                    explanations: [`If name exists → use it`, `If not → default to 'Guest'`]
                }
            }, {
                title: 'Method 3: Using empty()',
                example: {
                    codeExample: {code: `if (!empty($_POST['name'])) {\n    echo $_GET['name'];\n}`},
                    explanations: [`Checks if value exists AND is not empty`, `Good for required fields`]
                }
            }
        ]
    }, {
        title: 'Check if Form is Submitted',
        definition: 'Ensures code runs only when form is submitted.',
        example: {codeExample: {
            code: `if ($_SERVER["REQUEST_METHOD"] == "POST") {\n    // process form\n}`
        }}
    }, {
        title: 'Full Safe Example',
        example: {
            codeExample: {
                description: 'example.php',
                code: `<?php
$name = $email = "";

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars($_POST['name'] ?? '');
    $email = htmlspecialchars($_POST['email'] ?? '');

    echo "Name: " . $name . "<br>";
    echo "Email: " . $email;
}
?>

<form method="POST">
  Name: <input type="text" name="name"><br>
  Email: <input type="text" name="email"><br>
  <input type="submit">
</form>`
            },
            outputExamples: [
                {outputImage: example3},
                {outputImage: example4}
            ],
            explanations: [
                `?? '' → avoids undefined errors`,
                `htmlspecialchars() → prevents XSS`,
                `Self-processing form (same file)`
            ]
        }
    }, {
        title: 'Input Validation',
        lists: [
            {
                title: 'Required Field',
                example: {codeExample: {code: `if (empty($_POST['name'])) {\n    echo "Name is required";\n}`}}
            }, {
                title: 'Email Validation',
                example: {codeExample: {code: `if (!filter_var($_POST['email'], FILTER_VALIDATE_EMAIL)) {\n    echo "Invalid email";\n}`}}
            }
        ]
    }, {
        title: 'Best Practices',
        definitions: [
            `Use $_POST for sensitive information (passwords, emails, forms).`,
            `Always sanitize/validate with filter_input(), htmlspecialchars(), or custom validation.`,
            `Use isset() or empty() to check keys before accessing.`,
            `Prefer HTTPS to encrypt $_POST data in transit.`,
            `Use CSRF tokens to secure forms against cross-site request forgery.`
        ]
    }
]
