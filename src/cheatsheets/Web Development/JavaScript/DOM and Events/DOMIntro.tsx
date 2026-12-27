import { type Components } from "../../../../components/Documentation"

export const HTMLDOMIntro: Components[] = [
    {
        title: 'What is DOM?',
        definitions: [
            'The Document Object Model (DOM) is one of the most important concepts in JavaScript.',
            'It allows JavaScript to access, modify, and interact with HTML documents displayed in a web browser.',
            'It is a programming interface (API) that represents an HTML or XML document as a tree-like structure of objects. ',
            'Each element, attribute, and piece of text in the document becomes an object that JavaScript can access and manipulate.',
            'The DOM is a standard developed by the World Wide Web Consortium (W3C), ensuring that web pages can be accessed and manipulated consistently across different browsers.',
            <>Using the DOM, JavaScript can:<ul>
                <li>Change the content of HTML elements</li>
                <li>Modify HTML attributes</li>
                <li>Update CSS styles</li>
                <li>Create new HTML elements</li>
                <li>Remove existing elements</li>
                <li>Add animations</li>
                <li>Handle user events such as clicks and keyboard actions</li>
                <li>Create custom events</li>
            </ul></>,
            'In simple terms, the DOM acts as a bridge between JavaScript and the web page, enabling dynamic and interactive websites.'
        ],
        example: {
            syntax: {
                description: 'DOM Tree Structure: The DOM represents a document as a hierarchical tree:', isDark: true,
                codeSyntax: `Document
│
└── HTML
    │
    ├── Head
    │   └── Title
    │
    └── Body
        ├── H1
        ├── P
        └── Button`,
                explanations: [
                    `The Document is the root object.`,
                    `HTML elements are represented as nodes.`,
                    `Parent-child relationships exist between elements.`,
                    `JavaScript can navigate through these nodes and modify them as needed.`
                ]
            }
        }
    }, {
        title: 'What is HTML DOM?',
        definitions: [
            `HTML provides the structure of a webpage, while JavaScript provides functionality and interactivity.`,
            `When a webpage loads in a browser, the browser automatically creates a DOM representation of the HTML document. `,
            `JavaScript then interacts with this DOM rather than directly interacting with the HTML source code.`,
            `The Document object represents the entire webpage and serves as the entry point for accessing and manipulating page content.`
        ],
        example: {
            codeExample: {code: `document.getElementById("title").innerHTML = "Welcome!";`},
            explanation: 'This code accesses an HTML element and changes its content.'
        }
    }, {
        title: 'DOM Object Hierarchy', definition: 'The DOM consists of several interconnected objects organized in a hierarchy.',
        lists: [
            {
                title: '1. Window Object', definition: 'The Window object represents the browser window.', 
                definitions: ['It is the top-level object in the browser.', 'It acts as the global object for JavaScript running in the browser.'],
                example: {codeExample: {code: `window.alert("Hello World!");`}}
            }, {
                title: '2. Document Object', definition: 'The Document object represents the webpage loaded inside the browser window.', 
                definitions: ['Contains all HTML elements.', 'Provides methods for accessing and modifying webpage content.'],
                example: {codeExample: {code: `document.title = "My Website";`}}
            }, {
                title: '3. Form Object', definition: 'A form object represents content enclosed within:', 
                example: {codeExample: {code: `<form>\n    ...\n</form>`}, explanation: 'JavaScript can access and manipulate forms and their data.'}
            }, {
                title: '4. Form Control Elements', 
                definitions: [
                    <>These include:<ul>
                        <li>Text fields</li>
                        <li>Buttons</li>
                        <li>Radio buttons</li>
                        <li>Checkboxes</li>
                        <li>Dropdown lists</li>
                    </ul></>,
                    `JavaScript can read and modify their values dynamically.`
                ]
            }
        ]
    }, {
        title: 'Types of DOM', definition: 'Over time, different DOM models have been developed.',
        lists: [
            {
                title: '1. Legacy DOM', definitions: [
                    `Introduced in early JavaScript versions.`,
                    `Supported basic elements such as forms and images.`,
                    `Limited functionality compared to modern standards.`
                ]
            }, {
                title: '2. W3C DOM', definition: 'The modern and standardized DOM developed by the W3C. Features:', definitions: [
                    `Full access to document content`,
                    `Ability to modify structure, style, and content`,
                    `Cross-browser compatibility`,
                    `Widely supported by modern browsers`
                ]
            }
        ]
    }, {
        title: 'W3C DOM Categories',
        definitions: [
            <>According to the W3C, the DOM is divided into three major categories:<ul>
                <li><strong>Core DOM</strong> - A standard model applicable to all document types.</li>
                <li><strong>HTML DOM</strong> - A standard model specifically designed for HTML documents.</li>
                <li><strong>XML DOM</strong> - A standard model designed for XML documents.</li>
            </ul></>,
            `These standards ensure consistent document manipulation regardless of the document type.`
        ]
    }, {
        title: 'Why is the DOM Important?', definitions: [
            'Without the DOM, JavaScript would not be able to interact with webpage elements effectively.',
            'Once a webpage is loaded and converted into a DOM structure, JavaScript can:'
        ],
        example: {
            codeExamples: [
                {description: 'Access Elements', code: `document.getElementById("demo");`},
                {description: 'Modify Elements', code: `document.getElementById("demo").innerHTML = "New Text";`},
                {description: 'Create New Elements', code: `const p = document.createElement("p");`},
                {description: 'Remove Elements', code: `element.remove();`},
                {description: 'Change Styles', code: `element.style.color = "red";`},
                {description: 'Modify Attributes', code: `element.setAttribute("class", "active");`},
                {description: 'Add Events', code: `button.addEventListener("click", myFunction);`},
            ],
            explanation: 'These capabilities make modern interactive websites possible.'
        } 
    }, {
        title: 'DOM Interfaces',
        definitions: [
            `DOM interfaces provide the methods and properties that JavaScript uses to interact with webpage elements.`,
            `Some important DOM interfaces include:`
        ], 
        table: {
            equalWidth: true, th: ['Interface', 'Description'], td: [
                ['DOMTokenList', 'Represents a collection of space-separated tokens such as CSS classes'],
                ['NodeList', 'A collection of DOM nodes'],
                ['HTMLCollection', 'A collection of HTML elements'],
                ['Element', 'Represents an individual HTML element'],
                ['Document', 'Represents the entire HTML document'],
                ['Attr (Attribute)', 'Represents an attribute of an HTML element'],
            ],
            explanation: 'These interfaces form the foundation of DOM manipulation in JavaScript.'
        }
    }
]

/*
# **JavaScript DOM Access Elements – Research and Cheat Sheet**

## **1. Definition of JavaScript DOM**

**DOM (Document Object Model)** is a programming interface that represents an HTML or XML document as a structured tree of objects called nodes.
JavaScript uses the DOM to access, read, modify, add, and remove HTML elements on a webpage.
Through the DOM, JavaScript can:
- Access HTML elements.
- Change text and HTML content.
- Modify element attributes.
- Change CSS styles.
- Respond to user interactions.
- Create and remove HTML elements.

**Example:**
HTML       : <h1 id="title">Hello World</h1>
JavaScript : document.getElementById("title").textContent = "Welcome!";

**Output displayed on the webpage:**
# **Welcome!**

Rendered HTML output

**Explanation:** JavaScript accesses the HTML heading through its ID and changes its text from `Hello World` to `Welcome!`.

# Summary

The **Document Object Model (DOM)** is a programming interface that represents a webpage as a tree of objects. 
When a webpage loads, the browser creates a DOM, allowing JavaScript to access and manipulate elements dynamically. 
Through the DOM, developers can change content, styles, attributes, and page structure, as well as handle user interactions and events. 
The DOM is a standardized model developed by the W3C and serves as the foundation of modern interactive web applications.
*/