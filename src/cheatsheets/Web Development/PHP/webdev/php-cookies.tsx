import { type Components } from "../../../../components/Documentation";
import example1 from "./form-handling/cookie-example1.png"
import example2 from "./form-handling/cookie-example2.png"

export const PHPCookies: Components[] = [
    {
        title: 'What is Cookie?',
        definitions: [
            'A cookie is a small piece of data stored in the client\'s browser by the server.',
            'PHP uses cookies to remember information across pages (e.g., login, preferences, tracking).',
            'Stored as name-value pairs and sent back to the server with each request.'
        ],
        example: {syntax: {codeSyntax: `setcookie(
    name, value, expire, 
    path, domain, secure, httponly
);`}},
        table: {
            equalWidth: true,
            th: ['Parameter', 'Description'],
            td: [
                ['name', 'Cookie name'],
                ['value', 'Cookie value'],
                ['expire', 'Expiration time (Unix timestamp'],
                ['path', 'Path on the server'],
                ['domain', 'Domain name'],
                ['secure', 'Only send over HTTPS'],
                ['httponly', 'Accessible only via HTTP (not JavaScript)'],
            ]
        }
    }, {
        title: 'Create a Cookie',
        example: {
            codeExample: {
                code: `<?php
$cookie_name = "username";
$cookie_value = "Raien Mico";\n
setcookie($cookie_name, $cookie_value, time() + 3600, "/"); // 3600 = 1 hour
?>`
            },
            explanations: [
                `"username" → cookie name`,
                `"Raien Mico" → value`,
                `time() + 3600 → expires in 1 hour`,
                `Must be called before any HTML output`
            ]
        }
    }, {
        title: 'Access a Cookie using $_COOKIE',
        definition: `$_COOKIE is a superglobal array that stores all cookies sent by the browser`,
        example: {
            codeExample: {code: `<?php\necho "Value is: " . $_COOKIE[$cookie_name];\n?>`}
        }
    }, {
        title: 'Check if Cookie Exists',
        example: {
            codeExample: {code: `<?php
if(isset($_COOKIE[$cookie_name])) {
  echo "Cookie '" . $cookie_name . "' is set!<br>";
  echo "Value is: " . $_COOKIE[$cookie_name];
} else {
  echo "Cookie named '" . $cookie_name . "' is not set!";
}
?>`}
        }
    }, {
        title: 'Full Example',
        example: {
            codeExample: {
                code: `<?php
$cookie_name = "username";
$cookie_value = "Raien Mico";
setcookie($cookie_name, $cookie_value, time() + 3600, "/"); // 3600 = 1 hour
?>

<?php
if(isset($_COOKIE[$cookie_name])) {
  echo "Cookie '" . $cookie_name . "' is set!<br>";
  echo "Value is: " . $_COOKIE[$cookie_name];
} else {
  echo "Cookie named '" . $cookie_name . "' is not set!";
}
?>`
            },
            outputExamples: [
                {outputImage: example1},
                {
                    description: 'If you wnat to show how cookies works, you may go to inspect. After, go to network, tap the specific file, and the click cookie.',
                    outputImage: example2
                }
            ]
        }
    }, {
        title: 'Modify a Cookie',
        definition: 'Just set it again with a new value.'
    }, {
        title: 'Delete a Cookie',
        definition: 'Cookie cannot delete as long as the time expires in the past and its automatically delete it when expires.'
    }, {
        title: 'Set Cookie with All Parameters',
        example: {
            codeExample: {
                code: `<?php
setcookie(
    "user",
    "John",
    time() + 3600,
    "/",
    "example.com",
    true,
    true
);
?>`
            },
            explanations: [
                `/ → accessible across entire site`,
                `example.com → domain restriction`,
                `true → HTTPS only`,
                `true → HTTP-only (prevents JS access)`
            ]
        }
    }, {
        title: 'Secure Cookie Example',
        example: {
            codeExample: {
                code: `<?php
setcookie("secureUser", "John", [
    'expires' => time() + 3600,
    'path' => '/',
    'secure' => true,
    'httponly' => true,
    'samesite' => 'Strict'
]);
?>`
            },
            explanations: [
                `SameSite=Strict → prevents CSRF attacks`,
                `Recommended for login/session cookies`
            ]
        }
    }, {
        title: 'Common Use Cases',
        definitions: [
            `Login systems (remember user)`,
            `User preferences (theme, language)`,
            `Shopping carts`,
            `Analytics tracking`
        ]
    }
]