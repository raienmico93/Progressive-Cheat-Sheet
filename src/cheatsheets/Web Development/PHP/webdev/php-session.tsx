import { type Components } from "../../../../components/Documentation";
import example1 from "./form-handling/session-example1.png"
import example2 from "./form-handling/session-example2.png"
import example3 from "./form-handling/session-example3.png"
import example4 from "./form-handling/session-example4.png"

export const PHPSession: Components[] = [
    {
        title: 'What is SESSION?',
        definitions: [
            `A session in PHP is a way to store user-specific data on the server.`,
            'Its a server-side state management',
            `it can be accessed across multiple pages until the session ends.`,
            `Unlike cookies (stored in the browser), session data is stored on the server.`,
            `Each user gets a unique session ID, usually stored in a cookie (PHPSESSID).`
        ],
        example: {
            codeExample: {
                code: `<?php
session_start();            // Start or resume session

$_SESSION["username"] = "Lasagna";
echo $_SESSION["username"]; // Lasagna
?>`
            },
            explanations: [
                `session_start() must be called before using $_SESSION.`,
                `Session variables are stored in $_SESSION superglobal (an array).`,
                `Used for login states, shopping carts, user preferences.`
            ]
        }
    }, {
        title: 'Starting a Session',
        definition: 'session_start(); Initializing or resuming with session_start() at the script\'s beginning.',
        example: {
            codeExample: {
                code: `<?php
session_start(); // Required at the top of every session-enabled page
?>`
            },
            explanations: [
                `If a session doesn’t exist, PHP creates one.`,
                `If one exists, it resumes it using the session ID.`
            ]
        }
    }, {
        title: 'Storing Session Data',
        definition: 'Using the $_SESSION superglobal associative array to save user-specific variables.',
        example: {
            codeExample: {
                code: `<?php\nsession_start();\n\n$_SESSION['username'] = "Nikolai";\n$_SESSION['role'] = 'admin';\n?>`
            },
            explanation: `Data persists across pages. Stored on server, not visible to users`,
        }
    }, {
        title: 'Accessing Session Data',
        definition: 'Retrieving previously stored session values across different pages.',
        example: {
            codeExamples: [
                {description: 'index.php', code: `<?php\nsession_start();\n\n$_SESSION['username'] = "Nikolai";\n$_SESSION['role'] = 'admin';\n?>\n\n<a href="example.php">Go to page 2</a>`},
                {description: 'example.php', code: `<?php\nsession_start();\n\necho "Username: " . $_SESSION["username"];\necho "Role: "     . $_SESSION["admin"];\n?>`}
            ],
            outputExamples: [
                {description: 'index.php', outputImage: example1},
                {description: 'example.php', outputImage: example2}
            ]
        }
    }, {
        title: 'Modifying and Unsetting Session Variables',
        example: {
            codeExample: {
                code: `session_start();
$_SESSION["cart"] = "Pizza";\n
// Change value
$_SESSION["cart"] = "Lasagna";`
            },
        }
    }, {
        title: 'Removing Session Data',
        lists: [
            {
                title: 'Remove a single variable',
                definition: `unset() deletes a specific session variable.`,
                example: {codeExample: {code: `unset($_SESSION['user_id']);`}}
            }, {
                title: 'Remove all session variables',
                definition: `session_unset() clears session data but keeps session alive.`,
                example: {codeExample: {code: `session_unset();`}}
            }, {
                title: 'Destroy the session completely',
                definition: `session_destroy() ends the session entirely.`,
                example: {codeExample: {code: `session_destroy();`}}
            }
        ]
    }, {
        title: 'Session ID',
        definitions: [
            `Unique identifier for each user session`,
            `Usually stored in a cookie (PHPSESSID)`
        ],
        example: {
            codeExample: {
                code: `<?php\nsession_start();\necho session_id();\n?>`
            }
        }
    }, {
        title: 'Session Lifetime',
        definitions: [
            `Default depends on server config (php.ini)`,
            `Common settings:`
        ],
        example: {
            codeExample: {
                code: `session.gc_maxlifetime = 1440  ; (24 minutes)`,
            },
            explanation: `Session expires after inactivity. It can be manually controlled.`
        }
    }, {
        title: 'Full Example in Form',
        definition: '',
        example: {
            codeExamples: [
                {description: 'index.php', code: `<?php
session_start();
?>

<form method="post" action="example.php">
    First Name: <input type="text" name="first_name"/><br>
    Last Name:  <input type="text" name="last_name"><br>
    Course:     <input type="text" name="course"/><br>
    <input type="submit" value="Submit"/>
</form>`},
                {description: 'example.php', code: `<?php
session_start();

if($_SERVER['REQUEST_METHOD'] === "POST") {
    $_SESSION['first_name'] = $_POST['first_name'];
    $_SESSION['last_name'] = $_POST['last_name'];
    $_SESSION['course'] = $_POST['course'];
    
    echo "First Name: " . $_SESSION['first_name'] . "<br>";
    echo "Last Name: "  . $_SESSION['last_name'] . "<br>";
    echo "Course: "     . $_SESSION['course'] . "<br><br>";
}
?>
<a href="backtoform.php">Back to Form</a>`}, 
                {
                    description: 'backtoform.php',
                    code: `<?php
session_start();
session_destroy();

header('location: index.php');
?>`
                }
            ],
            outputExamples: [
                {description: 'index.php', outputImage: example3},
                {description: 'example.php', outputImage: example4}
            ]
        }
    }, {
        title: 'Session Security Best Practices',
        lists: [
            {
                definition: 'Regenerate Session ID to prevent session hijacking'
            }, {
                definition: 'Use HTTPS to ncrypt session data transmission'
            }, {
                definition: 'Validate Sessions',
                example: {codeExample: {code: `if (!isset($_SESSION['user_id'])) {\n    header("Location: login.php");\n    exit();\n}`}}
            }, {
                definition: 'Destroy session on logout',
                example: {codeExample: {code: `session_start();\nsession_destroy();`}}
            }
        ]
    }
]