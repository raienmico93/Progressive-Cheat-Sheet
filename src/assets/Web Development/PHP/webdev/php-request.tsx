import type { Components } from "../../../../components/Documentation";
import example1 from "./form-handling/request-example1.png"
import example2 from "./form-handling/request-example2.png"
import example3 from "./form-handling/request-example3.png"

export const PHPRequest: Components[] = [
    {
        title: 'What is REQUEST?',
        definition: '$_REQUEST is a superglobal associative array in PHP that collects input data sent by the client. It contains data from: ',
        definitions: [`$_GET (URL query string)`, `$_POST (form submissions)`, `$_COOKIE (browser cookies)`],
        example: {
            codeExamples: [
                {description: 'URL', code: 'http://example.com/index.php?name=Lasagna'},
                {description: 'PHP', code: `<?php\n    echo $_REQUEST["name"]; // Works (from GET, POST, or COOKIE)\n?>`}
            ],
            explanation: 'If name was submitted via GET, POST, or COOKIE, it will be available in $_REQUEST.'
        }
    }, {
        title: 'Using $_REQUEST in Forms',
        example: {
            codeExamples: [
                {description: 'GET form', code: `<form method="get" action="process.php">
    <input type="text" name="city" value="Manila">
    <input type="submit" value="Submit">
</form>`},      {description: 'POST form', code: `<form method="get" action="process.php">
    <input type="text" name="city" value="Manila">
    <input type="submit" value="Submit">
</form>`},      {description: 'GET form', code: `<?php\necho "City: " . $_REQUEST["city"];\n?>`}
            ],
            outputExamples: [
                {description: 'index.php', outputImage: example1},
                {description: 'GET', outputImage: example2},
                {description: 'POST', outputImage: example3}
            ]
        }
    }, {
        title: 'Combining GET + POST',
        example: {
            codeExamples: [
                {code: `<?php\nprint_r($_REQUEST);\n?>`}
            ]
        }
    }, {
        title: 'Important Notes',
        definition: 'The order depends on PHP configuration (request_order in php.ini):',
        definitions: ['G = GET', 'P = POST', 'C = COOKIE']
    }, {
        title: 'Best Practices',
        definitions: [
            `Use $_REQUEST only if the data source doesn’t matter.`,
            `Prefer $_GET or $_POST for clarity and security.`,
            `Use $_POST for form submissions`,
            `Use $_GET for URL parameters`,
            `Avoid $_REQUEST in secure apps`,
            `Sanitize inputs with filter_input() or htmlspecialchars().`,
            `Avoid naming conflicts across GET, POST, and COOKIE.`
        ]
    }
]