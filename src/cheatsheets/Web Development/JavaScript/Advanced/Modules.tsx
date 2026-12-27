import type { Components } from "../../../../components/Documentation";

export const JSModules: Components[] = [
    {
        title: 'What is JavaScript Modules?', definitions: [
            '**JavaScript Modules** are separate files that contain JavaScript code, such as variables, functions, classes, and objects, which can be shared with other JavaScript files using `export` and `import` statements.',
            'Modules allow developers to divide a large JavaScript program into smaller, organized, and reusable files.',
            'Instead of writing all the JavaScript code in one file, developers can create multiple files, each responsible for a particular task.'
        ], example: {
            description: 'A website might organize its JavaScript code into the following files',
            outputExample: {outputCode: `my-project/
│
├── index.html
├── main.js
├── calculator.js
├── user.js
└── display.js`}, explanations: [ // Each file has a different responsibility:
                '**`index.html`** - Main HTML webpage',
                '**`main.js`** - Main JavaScript file',
                '**`calculator.js`** - Contains mathematical functions',
                '**`user.js`** - Contains user-related functions',
                '**`display.js`** - Handles displaying information'
            ]
        }, lists: [{definitions: [
            'The `main.js` file can import functions from the other JavaScript files whenever needed.',
            <ul>Main purpose of JavaScript Modules:
                <li>Code organization</li>
                <li>Code reusability</li>
                <li>Separation of concerns</li>
                <li>Easier maintenance</li>
                <li>Avoiding naming conflicts</li>
                <li>Managing dependencies between files</li>
            </ul>,
            'According to MDN, JavaScript modules have their own scope and use explicit imports and exports to share functionality.'
        ]}]
    }, {
        title: 'Main Components of JavaScript Modules', definition: <ul>JavaScript Modules primarily use two important components:
            <li><strong>Export</strong> - The <code>export</code> keyword allows a JavaScript file to make its variables, functions, classes, or other supported declarations available to other modules.</li>
            <li><strong>Import</strong> - The <code>import</code> keyword allows a JavaScript file to access functionality exported by another module.</li></ul>, examples: [
            {
                codeExamples: [
                    {description: 'Export', code: `export const name = "John";`},
                    {description: 'Import', code: `import { name } from "./user.js";`}
                ]
            }, {
                description: 'Basic module relationship', codeExamples: [
                    {description: '**user.js**: Contains and exports a variable or function.', code: `export const name = "John";`},
                    {description: '**main.js**: Imports and uses the exported variable.', code: `import { name } from "./user.js";\n\nconsole.log(name);`},
                ], outputExample: {outputCode: `John`}
            }
        ]
    }, {
        title: 'Types of JavaScript Exports and Imports', definition: 'There are several ways to export and import JavaScript functionality.', lists: [
            {
                title: 'A. Named Export', definition: 'Named Export allows a JavaScript file to export multiple variables, functions, or classes using their specific names.', example: {
                    syntaxes: [
                        {description: 'Export during declaration', codeSyntax: `export const variableName = value;

export function functionName() {
    // statements
}

export class ClassName {
    // statements
}`},
                        {description: 'Export after declaration', codeSyntax: `const name = "John";
const age = 20;

function greet() {
    return "Hello!";
}

export { name, age, greet };`, explanations: [
                            '**`export`** - Keyword used to share functionality.',
                            '**`const`** - Declares a constant variable.',
                            '**`function`** - Declares a function.',
                            '**`class`** - Declares a class.',
                            '**`{ }`** - Groups the names being exported.',
                            '**`name`, `age`, `greet`** - Names of the exported items.'
                        ]}
                    ], codeExamples: [
                        {description: '`user.js`', code: `export const name = "John";
export const age = 20;

export function greet() {
    return "Hello, John!";
}`},
                        {description: '`main.js`', code: `import { name, age, greet } from "./user.js";

console.log(name);
console.log(age);
console.log(greet());`}
                    ], outputExample: {outputCode: `John\n20\nHello, John!`},
                    explanations: [
                        '`user.js` exports two variables and one function.',
                        '`main.js` imports those three items using their exported names.',
                        '`console.log()` displays the imported values.',
                        'The `greet()` function executes and returns its message.',
                        '**Important:** Named imports must use the exported names unless an alias is specified.'
                    ]
                }
            }, {
                title: 'B. Named Import', definition: 'Named Import allows a JavaScript file to import specific exported items from another JavaScript module.', example: {
                    syntax: {codeSyntax: `import { item1, item2 } from "./filename.js";`, explanations: [
                        '**`import`** - Keyword used to access exported functionality.',
                        '**`{ }`** - Contains the names being imported.',
                        '**`item1`, `item2`** - Names of the exported items.',
                        '**`from`** - Identifies the source of the imported items.',
                        '**`"./filename.js"`** - Relative path to the module file.'
                    ]}, codeExamples: [
                        {description: '`math.js`', code: `export const number = 10;

export function add(a, b) {
    return a + b;
}`},
                        {description: '`main.js`', code: `import { number, add } from "./math.js";

console.log(number);
console.log(add(5, 3));`}
                    ], outputExample: {outputCode: `10\n8`},
                    explanations: [
                        '`number` imports the exported constant.',
                        '`add` imports the exported function.',
                        '`add(5, 3)` passes two arguments to the function.',
                        'The function returns `8`.'
                    ]
                }
            }, {
                title: 'C. Default Export', definitions: [
                    'Default Export allows a JavaScript module to export one primary value, function, class, or expression as its default export.',
                    'A module can have only one default export.'
                ], example: {
                    syntax: {codeSyntax: `export default functionName;\n\nexport default function greet() {
    return "Hello World!";
}`, explanations: [
                        '**`export`** - Makes functionality available to other modules.',
                        '**`default`** - Identifies the module\'s default export.',
                        '**`function greet()`** - Declares the function being exported.',
                        '**`return`** - Returns a value from the function.'
                    ]}, codeExamples: [
                        {description: '`greeting.js`', code: `export default function greet() {
    return "Welcome to JavaScript Modules!";
}`},
                        {description: '`main.js`', code: `import greet from "./greeting.js";\n\nconsole.log(greet());`}
                    ], outputExample: {outputCode: `Welcome to JavaScript Modules!`, explanations: [
                        '`greeting.js` exports the `greet()` function as its default export.',
                        '`main.js` imports the function without using curly braces.',
                        '`greet()` executes the imported function.',
                        '`console.log()` displays the returned message.'
                    ]}, explanation: '**Important:** Unlike named imports, default imports do not require the imported variable to have the same name as the exported function.'
                }
            }, {
                title: 'D. Default Import', definition: 'Default Import allows a JavaScript file to import the default export of another module.', example: {
                    syntax: {codeSyntax: `import variableName from "./filename.js";`}, codeExamples: [
                        {description: '`message.js`', code: `export default "Hello, Student!";`},
                        {description: '`main.js`', code: `import message from "./message.js";\n\nconsole.log(message);`}
                    ], outputExample: {outputCode: `Hello, Student!`},
                    explanations: [
                        '`message.js` exports a string as its default value.',
                        '`main.js` imports that value using the variable `message`.',
                        '`console.log()` displays the imported string.'
                    ]
                }
            }, {
                title: 'E. Alias Import (Renaming an Import)', definition: 'Alias Import allows developers to change the local name of an imported item without changing its original exported name.', example: {
                    syntax: {codeSyntax: `import { originalName as newName } from "./filename.js";`, explanations: [
                        '**`originalName`** - Original exported name.',
                        '**`as`** - Keyword used to assign another name.',
                        '**`newName`** - New local name used in the importing file.'
                    ]}, codeExamples: [
                        {description: '`user.js`', code: `export const username = "John";`},
                        {description: '`main.js`', code: `import { username as name } from "./user.js";\n\nconsole.log(name);`}
                    ], outputExample: {outputCode: `John`}, explanations: [
                        'The exported variable is named `username`, but the importing file accesses it using the alias `name`.',
                        'This is useful when avoiding naming conflicts between different modules.'
                    ]
                }
            }, {
                title: 'F. Namespace Import', definitions: [
                    'Namespace Import allows developers to import all named exports from a module into a single object.',
                    'Instead of importing individual items, developers can access them through the namespace object.'
                ], example: {
                    syntax: {codeSyntax: `import * as namespaceName from "./filename.js";`, explanations: [
                        '**`import`** - Imports functionality from another module.',
                        '**`*`** - Represents all named exports.',
                        '**`as`** - Assigns a name to the imported namespace.',
                        '**`namespaceName`** - Object containing the imported exports.',
                        '**`from`** - Identifies the source module.'
                    ]}, codeExamples: [
                        {description: '`math.js`', code: `export const num1 = 10;
export const num2 = 5;

export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}`},
                        {description: '`main.js`', code: `import * as MathModule from "./math.js";

console.log(MathModule.num1);
console.log(MathModule.num2);

console.log(MathModule.add(10, 5));
console.log(MathModule.subtract(10, 5));`}
                    ], outputExample: {outputCode: `10\n5\n15\n5`},
                    explanations: [
                        '`import * as MathModule` imports all named exports into one namespace object.',
                        '`MathModule.num1` accesses the exported `num1` variable.',
                        '`MathModule.add(10, 5)` executes the imported addition function.',
                        'The namespace object organizes the imported items under one name.'
                    ]
                }
            }, {
                title: 'G. Side-Effect Import', definitions: [
                    'Side-Effect Import loads and executes a JavaScript module without importing any of its exported variables or functions.',
                    'It is commonly used when a module performs an initialization task.'
                ], example: {
                    syntax: {codeSyntax: `import "./filename.js";`}, 
                    codeExamples: [
                        {description: '`setup.js`', code: `console.log("Module has been loaded!");

document.body.style.backgroundColor = "lightblue";`},
                        {description: '`main.js`', code: `import "./setup.js";

console.log("Main module is running.");`}
                    ], outputExample: {description: 'Output in the browser console', outputCode: `Module has been loaded!\nMain module is running.`, 
                        explanations: [
                        '`main.js` imports `setup.js` without importing a particular value.',
                        'The code inside `setup.js` executes.',
                        'The background color of the webpage changes to light blue.',
                        'The main module continues executing.'
                    ]}, explanation: 'The imported module\'s initialization code runs even though no exported values are used.'
                }
            }, {
                title: 'H. Dynamic Import', definitions: [
                    'Dynamic Import allows developers to load a JavaScript module when it is needed rather than importing it at the beginning of the program.',
                    'It uses the `import()` expression and returns a Promise.'
                ], example: {
                    syntax: {codeSyntax: `import("./filename.js")
    .then((module) => {
        // Use imported functionality
    })
    .catch((error) => {
        // Handle loading errors
    });`, explanations: [
                        '**`import()`** - Dynamically loads a module.',
                        '**`"./filename.js"`** - Path of the module to load.',
                        '**`.then()`** - Handles successful module loading.',
                        '**`module`** - Contains the module\'s exported items.',
                        '**`.catch()`** - Handles errors during loading or processing.'
                    ]}, codeExamples: [
                        {description: '`greeting.js`', code: `export function greet() {
    return "Hello from the imported module!";
}`},
                        {description: '`main.js`', code: `import("./greeting.js")
    .then((module) => {
        console.log(module.greet());
    })
    .catch((error) => {
        console.log("Module loading failed.");
    });`}
                    ], outputExample: {outputCode: `Hello from the imported module!`, explanations: [
                        '`import("./greeting.js")` loads the module dynamically.',
                        '`.then()` executes after successful loading.',
                        '`module.greet()` accesses and executes the exported function.',
                        '`.catch()` handles an error if the module cannot be loaded or the Promise rejects.'
                    ]}, explanation: '**Practical application:** Dynamic imports are useful when loading features only when users need them, such as a settings page or an additional application feature.'
                }
            }, {
                title: 'I. Re-Export', definitions: [
                    'Re-Export allows a JavaScript module to export functionality that originally comes from another module.',
                    'This is useful when organizing several modules into one central file.'
                ], example: {
                    syntax: {codeSyntax: `export { item1, item2 } from "./filename.js";`}, 
                    codeExamples: [
                        {description: '`addition.js`', code: `export function add(a, b) {
    return a + b;
}`},
                        {description: '`subtraction.js`', code: `export function subtract(a, b) {
    return a - b;
}`}, 
                        {description: '`math.js`', code: `export { add } from "./addition.js";

export { subtract } from "./subtraction.js";`},
                        {description: '`main.js`', code: `import { add, subtract } from "./math.js";

console.log(add(10, 5));
console.log(subtract(10, 5));`}
                    ], outputExample: {outputCode: `15\n5`, explanations: [
                        '`addition.js` contains the addition function.',
                        '`subtraction.js` contains the subtraction function.',
                        '`math.js` re-exports both functions.',
                        '`main.js` imports both functions from a single file.'
                    ]}, explanation: 'This approach is sometimes called a *barrel module* when a file collects and re-exports functionality from multiple modules.'
                }
            }, {
                title: 'J. Import with Alias and Re-Export with Alias', definition: 'JavaScript allows developers to rename exported items when importing or re-exporting them.', example: {
                    syntax: {codeSyntax: `// Rename during import
import { originalName as newName } from "./filename.js";

// Rename during export
export { originalName as newName };`}, 
                    codeExamples: [
                        {description: '`user.js`', code: `const username = "John";

export { username as name };`},
                        {description: '`main.js`', code: `import { name as studentName } from "./user.js";

console.log(studentName);`}
                    ], outputExample: {outputCode: `John`},
                    explanations: [
                        '`username` is the original variable.',
                        '`name` is the exported name.',
                        '`studentName` is the local imported name.',
                        'The same value can be accessed using different names at different stages.'
                    ]
                }
            }
        ]
    }, {
        title: 'How to Use JavaScript Modules in HTML', definitions: [
            'JavaScript modules can be connected to an HTML document using the `type="module"` attribute inside a script element.',
            'This tells the browser to interpret the JavaScript file as an ECMAScript module.'
        ], example: {
            syntax: {codeSyntax: `<script type="module" src="main.js"></script>`, explanations: [
                '**`<script>`** - HTML element used to include JavaScript.',
                '**`type="module"`** - Identifies the script as a JavaScript module.',
                '**`src`** - Specifies the location of the JavaScript file.',
                '**`main.js`** - Main JavaScript module or entry point.'
            ]}, codeExamples: [
                {description: 'Project structure', code: `my-project/
│
├── index.html
├── main.js
└── greeting.js`},
                {description: '`greeting.js`', code: `export function greet() {
    return "Welcome to my website!";
}`},
                {description: '`main.js`', code: `import { greet } from "./greeting.js";

document.getElementById("output").textContent = greet();`},
                {description: '`index.html`', code: `<!DOCTYPE html>
<html>
<head>
    <title>JavaScript Modules</title>
</head>
<body>
    <h1 id="output"></h1>

    <script type="module" src="main.js"></script>
</body>
</html>`}
            ], outputExample: {outputHTML: <h1>Welcome to my website!</h1>, explanation: 'Example of text displayed by the imported JavaScript function.'},
            explanations: [
                'The browser opens `index.html`.',
                'The `type="module"` attribute identifies `main.js` as a module.',
                '`main.js` imports the `greet()` function from `greeting.js`.',
                'The function returns a greeting message.',
                '`textContent` displays the returned message inside the HTML heading.',
                '**Important:** When testing browser modules, use a local development server or web server rather than opening the HTML file directly through a `file://` URL. Browsers generally enforce module loading and cross-origin rules.'
            ]
        }
    }, {
        title: 'JavaScript Module Syntax Cheat Sheet', definition: 'This table summarizes the most important module syntaxes.', table: {
            th: ['Type', 'Syntax', 'Purpose'], td: [
                ['Named Export', '`export { name };`', 'Exports specific items.'],
                ['Named Import', '`import { name } from "./file.js";`', 'Imports specific items.'],
                ['Default Export', '`export default value;`', 'Exports one default value.'],
                ['Default Import', '`import value from "./file.js";`', 'Imports the default export.'],
                ['Alias Import', '`import { name as newName } from "./file.js";`', 'Renames an imported item.'],
                ['Namespace Import', '`import * as Module from "./file.js";`', 'Imports all named exports into an object.'],
                ['Side-Effect Import', '`import "./file.js";`', 'Loads a module without importing its exports.'],
                ['Dynamic Import', '`import("./file.js");`', 'Loads a module dynamically.'],
                ['Re-Export', '`export { name } from "./file.js";`', 'Re-exports functionality.'],
                ['Export All', '`export * from "./file.js";`', 'Re-exports all named exports.'],
                ['Module Script', '`<script type="module">`', 'Identifies a browser script as a module.']
            ]
        }
    }, {
        title: 'Differences Between Named Export and Default Export', table: {
            th: ['Named Export', 'Default Export'], td: [
                ['Can export multiple items.', 'Only one default export per module.'],
                ['Uses specific exported names.', 'Importer can choose its own local name.'],
                ['Named imports use curly braces.', 'Default imports do not use curly braces.'],
                ['Example: `export { name };`', 'Example: `export default name;`'],
                ['Import: `import { name } from "./user.js";`', 'Import: `import name from "./user.js";`']
            ], explanation: '**Important:** A JavaScript module can have both named exports and one default export.'
        }, lists: [{example: {
            codeExamples: [
                {description: 'user.js', code: `export const name = "John";

export default function greet() {
    return "Hello!";
}`},
                {description: 'main.js (Importing both)', code: `import greet, { name } from "./user.js";

console.log(name);
console.log(greet());`}
            ], outputExample: {outputCode: `John\nHello!`}
        }}]
    }, {
        title: 'Important Characteristics of JavaScript Modules', definition: 'JavaScript Modules have several important characteristics:', definitionsOrderly: [
            '**Independent Scope** – Variables and functions declared inside a module are not automatically available in other modules.',
            '**Strict Mode** – JavaScript modules automatically operate in strict mode.',
            '**Reusability** – Exported functions, variables, and classes can be reused by other modules.',
            '**Explicit Dependencies** – Modules specify the functionality they need through import statements.',
            '**Automatic Dependency Loading** – The JavaScript runtime loads imported modules and their dependencies.',
            '**Deferred Execution in Browsers** – Browser module scripts are deferred by default, meaning they execute after HTML parsing.',
            '**Live Bindings** – Named imports refer to bindings maintained by the exporting module. Imported bindings cannot be reassigned by the importing module.'
        ]
    }, {
        title: 'Advantages and Disadvantages of JavaScript Modules', lists: [
            {
                header: 'Advantages', definitions: [
                    '**Organized Code:** Divides large programs into smaller files.',
                    '**Code Reusability:** Allows developers to reuse existing functions and variables.',
                    '**Easy Maintenance:** Makes debugging and updating code easier.',
                    '**Avoids Naming Conflicts:** Provides separate scopes for different modules.',
                    '**Better Collaboration:** Allows multiple developers to work on different modules.',
                    '**Dependency Management:** Makes relationships between files more explicit.'
                ]
            }, {
                header: 'Disadvantages', definitions: [
                    '**Additional File Management:** Requires developers to organize and manage multiple files.',
                    '**Import and Export Complexity:** Beginners may need time to understand module syntax.',
                    '**Loading Requirements:** Browser modules generally need to be served through an appropriate web server.',
                    '**Path Errors:** Incorrect module paths can prevent modules from loading.',
                    '**Compatibility Considerations:** Different JavaScript environments may have different module configuration requirements.'
                ]
            }
        ]
    }, {
        title: 'Common JavaScript Module Errors', table: {
            th: ['Error', 'Possible Cause', 'Solution'], td: [
                ['`Cannot use import statement outside a module`', 'JavaScript is not recognized as a module.', 'Use `type="module"` in HTML or configure the runtime.'],
                ['`does not provide an export named`', 'Imported name does not match an available export.', 'Check the exported and imported names.'],
                ['`Failed to load module script`', 'Module path, server response, or MIME type problem.', 'Check the file path and server configuration.'],
                ['`The requested module does not provide an export named \'default\'`', 'Attempting to import a default export that does not exist.', 'Use the correct named import or add a default export.']
            ]
        }
    }, {
        title: 'Practical Applications of JavaScript Modules', definition: 'JavaScript Modules are commonly used in different parts of web development.', table: {
            th: ['Application', 'Example'], td: [
                ['Calculator', 'Separate addition, subtraction, multiplication, and division functions.'],
                ['Authentication', 'Separate login, logout, and registration functionality.'],
                ['E-commerce', 'Separate product, cart, and checkout functionality.'],
                ['User Management', 'Separate user profile and account management functions.'],
                ['Website Interface', 'Separate navigation, buttons, and display functionality.'],
                ['API Integration', 'Separate functions responsible for retrieving and processing data.']
            ]
        }
    }, {
        title: 'Summary and Key Takeaways', definitions: [
            'JavaScript Modules provide a way to organize JavaScript programs into separate files that can communicate through importing and exporting functionality.',
            <ul>The two fundamental keywords are:
                <li>`export` – Shares functionality from a module.</li>
                <li>`import` – Accesses functionality from another module.</li>
            </ul>,
            <ol>The most important module types and techniques to remember are:
                <li>Named Export</li>
                <li>Named Import</li>
                <li>Default Export</li>
                <li>Default Import</li>
                <li>Alias Import</li>
                <li>Namespace Import</li>
                <li>Side-Effect Import</li>
                <li>Dynamic Import</li>
                <li>Re-Export</li>
            </ol>,
            '**Main concept to remember:** Export makes functionality available, while Import allows another module to use that functionality.'
        ]
    }, {
        title: 'References', references: [
            '[MDN – JavaScript Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules?utm_source=chatgpt.com) – General introduction, export and import syntax, module organization, and examples.',
            '[MDN – JavaScript Modules on the Web](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Modules_on_the_web?utm_source=chatgpt.com) – Using modules in HTML and browser environments.',
            '[MDN – JavaScript Import Statement](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import?utm_source=chatgpt.com) – Import syntax and behavior.',
            '[MDN – Dynamic Import](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import?utm_source=chatgpt.com) – Dynamically loading JavaScript modules.',
            '[MDN – Understanding the Module Graph](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules/Module_graph?utm_source=chatgpt.com) – Module dependencies and relationships.'
        ]
    }
]