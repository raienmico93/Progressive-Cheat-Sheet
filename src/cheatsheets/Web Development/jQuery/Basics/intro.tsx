import type { Components } from "../../../../components/Documentation";

export const Intro: Components[] = [
    {
        title: 'What is jQuery?', definitions: [
            'jQuery is a fast, lightweight, and feature-rich JavaScript library created by John Resig in 2006.',
            <>It was designed with the philosophy: <strong>Write Less, Do More.</strong></>,
            <>jQuery simplifies many common JavaScript tasks such as:<ul>
                <li>Selecting HTML elements</li><li>Manipulating the Document Object Model (DOM)</li><li>Handling events</li>
                <li>Creating animations</li><li>Performing AJAX requests</li><li>Building interactive web applications</li>
            </ul></>,
            'Although modern JavaScript (ES6+) now includes many native features that replace jQuery functionality, jQuery remains widely used in existing websites, WordPress themes, enterprise applications, and legacy projects.',
            'The latest major version is jQuery 4.0, released in 2026, bringing significant modernization and improved performance.'
        ]
    }, {
        title: 'Features of jQuery', lists: [
            {
                title: '1. Easy DOM Manipulation', definitions: [
                    `jQuery makes it simple to select, traverse, and modify HTML elements using powerful CSS selectors.`,
                    <>Common DOM operations include:<ul>
                        <li>Adding or removing elements</li><li>Changing HTML content</li><li>Updating CSS styles</li><li>Working with attributes</li><li>Traversing parent and child elements</li>
                    </ul></>
                ], example: {codeExample: {code: `$("#title").text("Welcome!");`},}
            }, {
                title: 'Simplified Event Handling', definitions: [
                    `Instead of writing lengthy JavaScript code, jQuery allows developers to attach events with simple syntax.`,
                    <>Supported events include:<ul>
                        <li>click</li><li>dblclick</li><li>mouseenter</li><li>mouseleave</li><li>keypress</li><li>keydown</li><li>keyup</li><li>focus</li><li>blur</li><li>submit</li><li>change</li><li>scroll</li><li>resize</li>
                    </ul></>
                ], example: {codeExample: {code: `$("#btn").click(function () {\n    alert("Button clicked!");\n});`},}
            }, {
                title: '3. AJAX Support', definitions: [
                    `jQuery simplifies asynchronous communication with servers without refreshing the page.`,
                    <>Other AJAX methods include:<ul><li><code>$.get()</code></li><li><code>$.post()</code></li><li><code>$.load()</code></li><li><code>$.getJSON()</code></li></ul></>
                ], example: {codeExample: {code: `$.ajax({\n    url: "data.php",\n    method: "GET",\n    success: function(response){\n        console.log(response);\n    }\n});`},}
            }, {
                title: '4. Built-in Animations', definitions: [`Create smooth visual effects using built-in animation methods.`,], 
                example: {codeExample: {code: `$("#box").hide();\n$("#box").show();\n$("#box").fadeIn();\n$("#box").fadeOut();\n$("#box").slideUp();\n$("#box").slideDown();\n$("#box").animate({\n    width: "300px"\n});`},}
            }, {
                title: '5. Cross-Browser Compatibility', definitions: [
                    `One of jQuery's biggest advantages is consistent behavior across supported browsers.`,
                    <>Modern versions support current versions of:<ul><li>Google Chrome</li><li>Microsoft Edge</li><li>Mozilla Firefox</li><li>Safari</li></ul></>,
                    `Older browsers such as Internet Explorer and legacy browsers are no longer supported in jQuery 4.0.`
                ], 
            }, {
                title: '6. Lightweight Library', 
                definitions: [`The compressed production version of jQuery is small and optimized for fast loading.`,`The Slim build is even smaller because it excludes optional modules such as AJAX and effects.`],
            }, {
                title: '7. Powerful Selectors', definitions: [`jQuery uses CSS selector syntax for selecting HTML elements.`], 
                example: {codeExample: {code: `$("p")\n$(".menu")\n$("#header")\n$("input:text")\n$("div > p")`}}
            }, {
                title: '8. Method Chaining', definitions: [`Multiple methods can be executed in a single statement.`], 
                example: {codeExample: {code: `$("#box")\n    .css("color", "blue")\n    .slideDown()\n    .fadeIn();`}, explanation: 'This results in cleaner and more readable code.'}
            }
        ]
    }, {
        title: 'Installing jQuery', definition: 'There are several ways to include jQuery in your project.', lists: [
            {
                title: 'Method 1: Using a CDN (Recommended)', definition: <>Using a CDN offers:<ul>
                    <li>Faster loading</li><li>Browser caching</li><li>High availability</li><li>No local download required</li>
                </ul></>, example: {
                    codeExample: {code: `<!DOCTYPE html>\n<html>\n    <head>\n        <script src="https://code.jquery.com/jquery-4.0.0.min.js"></script>\n    </head>\n    <body>\n\n    </body>\n</html>`}
                }
            }, {
                title: 'Method 2: Local Installation', definitions: [`1. Download jQuery from the official website.`,`2. Save the file in your project.`], example: {
                    codeExamples: [
                        {description: 'Example directory', code: `project/\n├── jquery/\n│      jquery-4.0.0.min.js\n└─── index.html`},
                        {description: 'Include it', code: `<script src="jquery/jquery-4.0.0.min.js"></script>`}
                    ]
                }
            }
        ]
    }, {
        title: 'Your First jQuery Program', example: {
            codeExample: {code: `<!DOCTYPE html>\n<html>\n    <head>\n        <title>My First jQuery Program</title>\n        <script src="https://code.jquery.com/jquery-4.0.0.min.js"></script>
        <script>\n            $(function(){\n                $("body").append("<h2>Hello, World!</h2>");\n            });\n        </script>
    </head>\n    <body>\n\n    </body>\n</html>`},
            outputExample: {outputCode: `Hello, World!`}
        }
    }, {
        title: 'The $(document).ready() Function', definition: 'Most jQuery code should execute only after the HTML document has finished loading.', example: {
            codeExamples: [
                {description: 'Traditional syntax', code: `$(document).ready(function(){\n    // jQuery code\n});`},
                {description: 'Shorter syntax (recommended)', code: `$(function(){\n    // jQuery code\n});`}
            ], explanation: 'Both produce the same result.'
        }
    }, {
        title: 'Example: Handling a Click Event', example: {
            codeExample: {code: `<!DOCTYPE html>\n<html>\n    <head>\n        <script src="https://code.jquery.com/jquery-4.0.0.min.js"></script>\n        <script>
            $(function(){\n                $("button").click(function(){\n                    alert("Hello, World!");\n                });\n            });
        </script>\n    </head>\n    <body>\n        <button>Click Me</button>\n    </body>\n</html>`}
        }
    }, {
        title: 'Organizing Custom Scripts', definition: 'Instead of placing all JavaScript inside HTML, store your code in a separate file.', example: {
            codeExamples: [
                {description: 'Folder Structure', code: `project/\n   ├── index.html\n   └── js/\n        └─── custom.js`},
                {description: 'custom.js', code: `$(function(){\n    $("button").click(function(){\n        alert("Welcome to jQuery!");\n    });\n});`},
                {description: 'Include it in HTML', code: `<script src="https://code.jquery.com/jquery-4.0.0.min.js"></script>\n<script src="js/custom.js"></script>`}
            ], explanation: 'Separating JavaScript from HTML improves readability, maintainability, and code organization.'
        }
    }, {
        title: 'Using jQuery with Other JavaScript Libraries', definition: 'If another library also uses the `$` symbol, jQuery provides the noConflict() method.', example: {
            codeExample: {code: `var jq = $.noConflict();\n\njq(function(){\n    jq("p").hide();\n});`}, explanation: 'This prevents naming conflicts when using libraries like Prototype or MooTools.'
        }
    }, {
        title: 'Advantages of jQuery', definitions: [
            `Easy to learn`,`Less code than traditional JavaScript`,`Excellent DOM manipulation`,`Powerful event handling`,`Built-in AJAX support`,
            `Smooth animations`,`Large plugin ecosystem`,`Cross-browser compatibility`,`Great for maintaining legacy applications`,
        ]
    }, {
        title: 'Limitations of jQuery', definitions: [
            `Modern JavaScript now includes many native alternatives.`,`Frameworks such as React, Vue, Angular, and Svelte are preferred for large, component-based applications.`,
            `Adds an extra dependency to your project.`,`Not recommended for most new projects unless required by an existing codebase or plugin.`
        ]
    }
]

/*
# Summary
jQuery remains an important JavaScript library for maintaining and enhancing existing web applications. 
It offers simple syntax, powerful DOM manipulation, event handling, animations, and AJAX support. 
While modern JavaScript has reduced the need for jQuery in new projects, understanding it is still valuable because millions of websites, WordPress themes, enterprise systems, and legacy applications continue to rely on it. 
Learning jQuery also helps developers understand the evolution of front-end web development and maintain older codebases efficiently.
*/