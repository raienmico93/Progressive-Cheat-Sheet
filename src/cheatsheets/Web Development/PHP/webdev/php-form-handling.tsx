import type { Components } from "../../../../components/Documentation";

export const PHPFormHandling: Components[] = [
    {
        title: 'What is Form Handling?',
        definitions: [
            'PHP form handling is the process of collecting, validating, and processing user input from HTML forms using PHP.',
            'Data is sent to the server using GET or POST methods.'
        ]
    }, {
        title: 'Basic HTML Form Example',
        example: {
            codeExample: {
                code: `<form action="get_example.php" method="get">
  Name: <input type="text" name="user">
  <input type="submit">
</form>`
            },
            explanations: [
                <><strong>method="POST"</strong> → sends data securely (not visible in URL)</>,
                <><strong>action="process.php"</strong> → file that handles the form</>,
                <><strong>name="name"</strong> → key used to access data in PHP</>
            ]
        }
    }, {
        title: 'Superglobals in PHP',
        table: {
            equalWidth: true,
            caption: 'Common Form Variables',
            th: ['Variable', 'Description'],
            td: [
                ['$_GET', 'Collects data from GET method'],
                ['$_POST', 'Collects data from POST method'],
                ['$_REQUEST', 'Collects both GET & POST'],
            ]
        }
    }, {
        title: 'Accessing Form Data in PHP',
        example: {
            codeExamples: [
                {
                    description: 'Accessing GET data using $_GET',
                    code: `$name = $_GET['name'];\n$email = $_GET['email'];`,
                    explanation: '$_GET → data appears in URL (?name=Raien)'
                }, {
                    description: 'Accessing POST data using $_POST',
                    code: `$name = $_POST['name'];\n$email = $_POST['email'];`,
                    explanation: '$_POST → used for secure data submission'
                }
            ]
        }
    }, {
        title: 'Check if Form is Submitted',
        example: {
            codeExample: {
                code: `if ($_SERVER["REQUEST_METHOD"] == "POST") {\n    // process form\n}`,
                explanation: 'Ensures code only runs when the form is submitted.'
            } 
        }
    },  {
        title: 'Prevent Undefined Errors using isset()',
        definition: 'isset() checks if a field exists before using it.',
        example: {
            codeExample: {
                code: `if (isset($_POST['name'])) {\n    $name = $_POST['name'];\n}`,
            } 
        }
    }, {
        title: 'Handling Form Data',
        lists: [
            {
                title: '$_GET (Data in URL)',
                example: {
                    codeExamples: [
                        {
                            description: 'index.php',
                            code: `<form action="example.php" method="get">
  Name: <input type="text" name="user">
  <input type="submit">
</form>`
                        }, {
                            description: 'example.php',
                            code: `<?php\necho "Welcome, " . $_GET["user"];\n?>`
                        }
                    ],
                    explanations: [
                        `Data is visible in the URL: example.php?user=Nikolai`,
                        `Used for simple, non-sensitive data.`
                    ]
                }
            }, {
                title: '$_POST (Data Hidden in Request Body)',
                example: {
                    codeExamples: [
                        {
                            description: 'index.php',
                            code: `<form action="example.php" method="post">
    Username: <input type="text" name="username"><br>
    Email:    <input type="text" name="email"><br>
    Password: <input type="password" name="password"><br>
    <input type="submit">
</form>`
                        }, {
                            description: 'example.php',
                            code: `<?php\n
echo "Username: " . $_POST["username"] . "<br>";
echo "Email: " . $_POST["email"] . "<br>";
echo "Password: " . $_POST["password"];\n?>`
                        }
                    ],
                    explanations: [
                        `Data is not visible in the URL.`,
                        `Used for sensitive or large amounts of data.`
                    ]
                }
            }
        ]
    }, {
        title: 'Check if Form is Submitted',
        example: {
            codeExample: {code: `if ($_SERVER["REQUEST_METHOD"] == "POST") {\n    // process form\n}`},
            explanation: `Ensures code only runs when the form is submitted.`
        }
    }, {
        title: 'Prevent Undefined Errors using isset()',
        example: {
            codeExample: {code: `if (isset($_POST['name'])) {\n    $name = $_POST['name'];\n}`},
            explanation: `isset() checks if a field exists before using it.`
        }
    },  {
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
        title: 'Sanitizing Input (Security)',
        example: {
            codeExample: {code: `$name = htmlspecialchars($_POST['name']);`},
            explanation: 'Prevents XSS (Cross-Site Scripting) attacks.'
        }
    }, {
        title: 'Sticky Form (Retain Input)',
        example: {
            codeExample: {code: `<input type="text" name="name" value="<?php echo $_POST['name'] ?? ''; ?>">`},
            explanation: 'Keeps user input after submission.'
        },
    }, {
        title: 'Handling Checkboxes',
        example: {
            codeExamples: [
                {code: `<input type="checkbox" name="hobby[]" value="Reading">\n<input type="checkbox" name="hobby[]" value="Gaming">`},
                {code: `foreach ($_POST['hobby'] as $hobby) {\n    echo $hobby;\n}`}
            ]
        }
    }, {
        title: 'Handling Radio Buttons',
        example: {
            codeExamples: [
                {code: `<input type="radio" name="gender" value="Male">\n<input type="radio" name="gender" value="Female">`},
                {code: `$gender = $_POST['gender'];`}
            ]
        }
    }, {
        title: 'File Upload Handling',
        example: {
            codeExamples: [
                {code: `<form method="POST" enctype="multipart/form-data">\n  <input type="file" name="file">\n</form>`},
                {code: `move_uploaded_file($_FILES["file"]["tmp_name"], "uploads/file.jpg");`}
            ]
        }
    }
]