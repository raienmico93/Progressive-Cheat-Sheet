import { type Components } from "../../../../components/Documentation"

export const NJSModuleSystem: Components[] = [
    {
        title: 'What is Module System?',
        definitions: [
            `The Node.js Module System is a mechanism that allows code to be split into smaller, reusable files called modules. `,
            `Each module can contain functions, variables, classes, or objects that can be exported and imported into other files.`
        ]
    }, {
        title: 'CommonJS (CJS)',
        definitions: [
            `CommonJS is the traditional module system used by default in Node.js.`,
            `It uses synchronous loading, meaning modules are loaded and executed one by one.`,
            <>
            <ul>
                <li>Exporting: Uses module.exports or exports to expose functions or objects.</li>
                <li>Importing: Uses the require() function to load modules.</li>
            </ul></>
        ],
        example: {
            codeExamples: [
                {
                    description: 'math.js (Exporting)',
                    code: `const add = (a, b) => a + b;\nmodule.exports = { add };`
                }, {
                    description: 'app.js (Importing)',
                    code: `const { add } = require('./math.js');\n\nconsole.log(add(5, 10)); // Output: 15`
                }
            ],
            outputExample: {outputCode: `15`},
            explanation: `In math.js, the add function is attached to the module.exports object, making it public. In app.js, require('./math.js') synchronously fetches that object so its methods can be used.`
        }
    }, {
        title: 'ECMAScript Modules (ESM)',
        definitions: [
            `ESM is the official JavaScript standard for modules.`,
            `It supports asynchronous loading and static analysis, which allows for performance optimizations like "tree-shaking" (removing unused code).`,
            <>
            <ul>
                <li>Enabling: To use ESM, set "type": "module" in your package.json or use the .mjs file extension.</li>
                <li>Exporting: Uses the export keyword.</li>
                <li>Importing: Uses the import keyword.</li>
            </ul></>
        ],
        example: {
            codeExamples: [
                {
                    description: 'utils.mjs (Exporting)',
                    code: `export const greet = (name) => \`Hello, $\{name\}!\`;`
                }, {
                    description: 'main.mjs (Importing)',
                    code: `import { greet } from './utils.mjs';\n\nconsole.log(greet('Node')); // Output: Hello, Node!`
                }
            ],
            explanations: [
                `ESM uses a more modern syntax where specific parts of a file are explicitly exported. `,
                `Unlike CommonJS, imports in ESM must often include the full file extension (e.g., .js or .mjs)`
            ]
        }
    }, {
        title: 'Types of Node.js Modules',
        lists: [
            {
                title: 'Core Modules (Built-in)',
                definition: 'These are pre-installed modules bundled with the Node.js runtime that provide essential server-side functionality.',
                example: {
                    codeExample: {description: '(fs for File System)', code: `const fs = require('fs'); // Import core module

// Read a file asynchronously
fs.readFile('hello.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});`},
                    explanation: 'They do not require any manual installation; you just import them using require() or import.'
                }
            },{
                title: 'Local Modules (User-Defined)',
                definition: 'Custom modules created by developers within a project to organize code and maintain logic.',
                example: {
                    codeExamples: [
                        {description: 'math.js (The Module)', code: `const add = (a, b) => a + b;\nmodule.exports = add; // Export functionality`},
                        {description: `app.js (The Consumer)`, code: `const add = require('./math'); // Import using local path\n\nconsole.log(add(5, 10)); // Output: 15`}
                    ],
                    explanation: 'To make code available from one file to another, you must explicitly export it using module.exports.'
                }
            },{
                title: 'Third-Party Modules',
                definition: 'External packages developed by the community and shared via the npm Registry.',
                example: {
                    syntax: {description: '(Express framework)', isDark: true, codeSyntax: `npm install express`},
                    codeExample: {code: `const express = require('express'); // Import third-party module
const app = express();

app.get('/', (req, res) => res.send('Hello World!'));
app.listen(3000);`},
                    explanation: 'You must first install these using the Node Package Manager (npm) before they can be used in your project.'
                }
            }
        ]
    }
]
