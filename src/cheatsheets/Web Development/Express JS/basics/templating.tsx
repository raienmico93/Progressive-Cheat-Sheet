import { type Components } from "../../../../components/Documentation"

import EjsEx1 from "./image/ejsex1.png"
import EjsEx2 from "./image/ejsex2.png"

export const ExjsTemplating: Components[] = [
    {
        title: 'What is Templating?',
        definitions: [
            `Templating in Express.js allows you to build dynamic HTML pages by injecting server-side data into static templates before sending them to the user. `,
            `This approach enables server-side rendering, `,
            `making it easy to display database records, manage layouts, and handle user authentication states.`
        ]
    }, {
        title: 'Installing the Engine', definition: 'First, you must install the engine package via npm.',
        example: {syntax: { isDark: true, codeSyntax: `npm install ejs pug hbs`}}
    }, {
        title: 'View Engine Setup', definition: 'Tells Express which templating engine to use and where to locate the template files.',
        example: {
            codeExample: {
                code: `const express = require('express');\nconst app = express();\n
// 1. Set the view engine to ejs\napp.set('view engine', 'ejs');\n
// 2. Specify the directory where the templates are stored\napp.set('views', './views'); `
            },
            explanations: [
                <><strong>app.set('view engine', 'ejs')</strong>: Tells Express to use EJS so you don't need to type .ejs extensions when rendering.</>,
                <><strong>app.set('views', './views')</strong>: Configures the folder where your template files live (defaults to /views).</>
            ]
        }
    }, {
        title: 'Rendering Views (The Controller)', definition: 'This is how you send an HTML file to the user\'s browser.',
        example: {
            syntax: {codeSyntax: `res.render(view, [locals], [callback])`, explanations: [
                <><strong>view</strong>: The name of the template file (without the extension).</>,
                <><strong>locals</strong>: An object containing data to pass to the view.</>,
                <><strong>callback</strong>: An error-first callback function (rarely used).</>
            ]},
            codeExample: {
                description: 'Code (Controller)',
                code: `app.get('/', (req, res) => {\n    const user = { name: "Alice", role: "Admin" };\n
    // Syntax: res.render('folder/filename', { dataObject })
    res.render('index', { userData: user });
});`, explanation: 'Express passes the userData object to the HTML template. The template must parse this data to display "Alice".'
            }
        }
    }
]

export const ExjsTemplatingEJS: Components[] = [
    {
        title: 'What is EJS?',
        definitions: [
            `EJS stands for Embedded JavaScript is a simple templating language that lets you generate HTML markup with plain JavaScript.`,
            `It eliminates the need to learn a brand-new syntax while allowing you to inject dynamic data into your Express.js views.`
        ],
    }, {
        title: 'Installation & Setup', definition: 'Installation You need to install the ejs package via npm.',
        example: {syntax: {codeSyntax: `npm install ejs`, isDark: true}}
    }, {
        title: 'Example', definition: 'Configuration You must tell Express to use EJS as the view engine and specify where your HTML files are located.',
        example: {
            codeExample: {
                code: `const express = require('express');
const app = express();

// Set the folder where your .ejs files live (default is ./views)
app.set('view engine', 'ejs');

// This line is optional if the folder is named 'views'
app.set('views', './views'); `
            }
        }
    }, {
        title: 'Rendering Views', definition: 'res.render() is the method used to render a template and send the compiled HTML to the client. It automatically looks for the file inside the views folder.',
        example: {
            codeExamples: [
                {
                    description: 'Basic Rendering File: views/home.ejs',
                    code: `<!DOCTYPE html>\n<html>\n<body>\n    <h1>Hello World</h1>\n</body>\n</html>`
                }, {
                    description: 'Server Code',
                    code: `app.get('/', (req, res) => {\n    res.render('home');\n});`
                }
            ],
            outputExample: {outputImage: EjsEx1}
        }, 
    }, {
        title: 'Passing Data to Views', definition: 'You can pass an object as the second argument to res.render(). The keys of this object become variables accessible inside the EJS file.',
        example: {
            codeExamples: [
                {
                    description: 'Passing Data Server Code:',
                    code: `app.get('/profile', (req, res) => {
    const user = { name: 'Alice', role: 'Admin' };
    
    // Pass the user object to the view
    res.render('profile', { person: user });
});`
                }, {
                    description: 'File: views/profile.ejs',
                    code: `<h1>Name: <%= person.name %></h1>\n<h2>Role: <%= person.role %></h2>`
                }
            ],
            outputExample: {outputImage: EjsEx2}
        }
    }, {
        title: 'Syntax Tags', definition: 'EJS uses specific tags to define logic. It is crucial to know the difference between them to prevent XSS (Cross-Site Scripting) attacks.',
        lists: [
            {
                title: '<% Scriptlet Tag', definition: 'Executes JavaScript code for control flow (loops, conditionals) without rendering output.', example: {
                    codeExample: {code: `<% if (user.isAdmin) { %>
    <p>Welcome, Admin!</p>
<% } %>`},
                    explanation: 'The if statement evaluates silently. The HTML inside renders only if the condition is true.'
                }
            }, {
                title: '<%= Outputs Scaped Value', definition: 'Evaluates a JavaScript expression and outputs the result as HTML-escaped text.', example: {
                    codeExample: {code: `<h1>Hello, <%= user.name %></h1>`},
                    explanation: 'If user.name is "<span>Bob</span>", it renders safely as text, preventing Cross-Site Scripting (XSS) attacks.'
                }
            }, {
                title: `<%-' Outputs Raw Value`, definition: 'Evaluates a JavaScript expression and outputs the unescaped, raw result.', example: {
                    codeExample: {code: `<%- "<b>Bold</b>" %>`},
                    explanation: 'Useful for rendering pre-formatted HTML content. Use caution, as this tag can introduce security vulnerabilities.'
                }
            }, {
                title: '<%# Comment Tag', definition: 'Adds internal comments to the EJS file that do not execute or appear in the final HTML source.', example: {
                    codeExample: {code: `<%# This is a comment: Update this layout next week %>`},
                    explanation: 'The template engine completely ignores everything inside this tag during compilation.'
                }
            }, {
                title: '<%% Literal Tag', definition: 'Outputs a literal <% opening tag into the final document.', example: {
                    codeExample: {code: `<p>To open a tag, type: <%% </p>`},
                    explanation: 'Escapes the EJS syntax itself. The browser will see and render the text <%.'
                }
            }, {
                title: '-%> Trim Mode (Newline)', definition: 'Placed at the end of a tag to remove the immediately following newline character.', example: {
                    codeExample: {code: `<ul>\n    <% items.forEach(item => { -%>\n        <li><%= item %></li>\n    <% }) -%>\n</ul>`},
                    explanation: 'Keeps the generated HTML source code clean by preventing empty lines caused by looping logic tags.'
                }
            }, {
                title: '_%> Slurp Mode (Whitespace)', definition: 'Placed at the end of a tag to consume all trailing whitespace on that line.', example: {
                    codeExample: {code: `<span>Item Name</span>    <%_ console.log('Logged') _%>   <span>Price</span>`},
                    explanation: 'Removes extra tabs or spaces between HTML elements, resulting in tightly packed production code.'
                }
            }
        ]
    }, {
        title: 'Logic (Loops & Conditionals)',
        definition: 'Standard JavaScript (if/else, for, while) can be written inside the <% %> tags.',
        examples: [
            {
                codeExamples: [
                    {
                        description: 'Looping through an Array Server',
                        code: `const items = ['Apple', 'Banana', 'Cherry'];\nres.render('list', { fruits: items });`
                    }, {
                        description: 'views/list.ejs',
                        code: `<ul>\n    <% fruits.forEach(function(fruit) { %>\n        <li><%= fruit %></li>\n    <% }); %>\n</ul>`
                    }, 
                ]
            }, {
                description: 'Conditionals',
                codeExample: {
                    code: `<% if (user.isLoggedIn) { %>
  <p>Welcome back, <%= user.name %>!</p>
<% } else { %>
  <p>Please log in.</p>
<% } %>`
                }
            }
        ]
    }, {
        title: 'Partials (Includes)', definitions: [
            `Partials are reusable snippets (like a Header, Footer, or Navigation) that you can include in other files.`, 
            `EJS does not have a built-in layout system, so we use the include function.`,
            `Requirement: You must use the raw output tag (<%-), not the escaped tag (<%=), to include partials.`
        ],
        example: {
            syntax: {
                description: 'Assume files are placed like this',
                codeSyntax: `/project
  /views
    index.ejs
    /partials
      header.ejs
      footer.ejs`
            },
            codeExamples: [
                {
                    description: 'Including a Header File: views/index.ejs',
                    code: `<!DOCTYPE html>
<html>
    <head>
        <title>My App</title>
    </head>
    <body>
        <!-- Includes the partial file -->
        <%- include('partials/header') %>
        
        <h1>Main Content</h1>
        
        <%- include('partials/footer') %>
    </body>
</html>`
                }, {
                    description: 'views/partials/header.ejs',
                    code: `<header>
    <nav>
        <a href="/">Home</a>
        <a href="/about">About</a>
    </nav>
</header>`
                }
            ]
        }
    }, {
        title: 'Handling Static Assets (CSS/JS/Images)', definition: 'Express cannot serve static files (like CSS or images) by default. You must configure the public folder to serve these files.', 
        examples: [
            {
                description: 'Setup Static Folder Server Code', codeExample: {
                    code: `// Serve everything in the "public" folder statically\napp.use(express.static('public'));`
                }
            }, {
                description: 'Linking in EJS Move your style.css into a public/css/ folder. Then link it in your EJS file', codeExample: {
                    description: 'File: views/home.ejs',
                    code: `<head>\n    <!-- No need for /public in the path, serve from root -->\n    <link rel="stylesheet" type="text/css" href="/css/style.css">\n</head>`
                }
            }
        ]
    }, {
        title: 'Custom Functions / Filters', definition: 'EJS does not have built-in "pipes" (like Vue or Angular). To format data, you pass a helper object containing functions to your view.',
        example: {
            description: 'Formatting Currency Server',
            codeExamples: [
                {
                    description: 'index.js', code: `const formatCurrency = (amount) => '$' + amount.toFixed(2);

// Pass the function inside a utility object
app.get('/', (req, res) => {
    res.render('page', { 
        price: 100, 
        helpers: { formatCurrency } 
    });
});`
                }, {
                    description: 'views/page.ejs', code: `<p>Price: <%= helpers.formatCurrency(price) %></p>`
                }
            ]
        }
    }
]

export const ExjsTemplatingPUG: Components[] = [
    {
        title: ''
    }
]

export const ExjsTemplatingHBS: Components[] = [
    {
        title: ''
    }
]