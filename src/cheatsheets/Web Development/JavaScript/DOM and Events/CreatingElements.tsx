import { type Components } from "../../../../components/Documentation"
import { keyTakeways, links } from "../../../../components/Reusable"

export const HTMLDOMCreatingElements: Components[] = [
    {
        title: 'What are Creating DOM Elements?', definitions: [
            '**Creating DOM Elements** refers to the process of using JavaScript to generate new HTML elements dynamically and insert them into an existing webpage.',
            'Instead of writing every HTML element directly in an HTML file, JavaScript can create elements while the webpage is running.',
            <ul>For example, JavaScript can dynamically create:
                <li>Headings</li><li>Paragraphs</li><li>Buttons</li><li>Images</li>
                <li>Lists</li><li>Divisions (`div`)</li><li>Input fields</li><li>Tables</li>
            </ul>,
            <ol>Purpose of creating DOM elements:
                <li>Dynamically add content to webpages.</li><li>Build interactive user interfaces.</li><li>Display information based on user actions.</li>
                <li>Generate elements from data.</li><li>Update webpage content without reloading the entire page.</li>
            </ol>
        ]
    }, {
        title: 'Common JavaScript Methods for Creating DOM Elements', lists: [
            {
                title: 'A. `document.createElement()`', definition: 'Creates a new HTML element specified by its tag name. The newly created element is not automatically displayed on the webpage; it must be inserted into the DOM.', example: {
                    syntax: {codeSyntax: `document.createElement("elementName");`, explanation: '**`"elementName"`** - Specifies the HTML tag to create, such as `p`, `h1`, or `button`.'}, 
                    codeExample: {code: `let heading = document.createElement("h1");\n\nheading.textContent = "Hello World";\n\ndocument.body.append(heading);`},
                    outputExample: {outputHTML: <h1>Hello World</h1>}, explanations: [
                        '`document.createElement("h1")` creates a new heading element.',
                        '`let heading` stores the newly created element.',
                        '`textContent` assigns text to the heading.',
                        '**Important:** The heading exists in memory, but it will not appear on the webpage until it is inserted into the DOM.'
                    ]
                }
            }, {
                title: 'B. `document.createTextNode()`', definition: 'Creates a new text node containing the specified text. It can be attached to an HTML element to provide its textual content.', example: {
                    syntax: {codeSyntax: `document.createTextNode("text");`, explanation: '**`"text"`** - The text content to be created.'}, 
                    codeExample: {code: `let paragraph = document.createElement("p");

let text = document.createTextNode("Welcome to JavaScript!");

paragraph.appendChild(text);`},
                    outputExample: {outputHTML: <p>Welcome to JavaScript!</p>}, explanations: [
                        '`createElement("p")` creates a paragraph element.',
                        '`createTextNode()` creates the text.',
                        '`appendChild()` places the text node inside the paragraph.'
                    ]
                }
            }, {
                title: 'C. `appendChild()`', definition: 'Adds a specified node as the last child of a parent element.', example: {
                    syntax: {codeSyntax: `parentElement.appendChild(childElement);`, explanation: '**`childElement`** - The node to be inserted.'}, 
                    codeExample: {code: `let paragraph = document.createElement("p");

paragraph.textContent = "This is a new paragraph.";

document.body.appendChild(paragraph);`},
                    outputExample: {outputHTML: <p>This is a new paragraph.</p>}, explanations: [
                        'A paragraph is created using `createElement()`.',
                        '`textContent` assigns the paragraph\'s text.',
                        '`document.body.appendChild(paragraph)` inserts the paragraph at the end of the body.'
                    ]
                }
            }, {
                title: 'D. `append()`', definition: 'Adds one or more nodes or strings to the end of a parent element.', example: {
                    syntax: {codeSyntax: `parentElement.append(content);`, explanation: '**`content`** - A node or text string to insert.'}, 
                    codeExample: {code: `let paragraph = document.createElement("p");

paragraph.append("Learning JavaScript DOM!");

document.body.append(paragraph);`},
                    outputExample: {outputHTML: <p>Learning JavaScript DOM!</p>}, explanations: [
                        'The `append()` method inserts the specified text into the paragraph and then adds the paragraph to the document body.',
                        <>Difference between `append()` and `appendChild()`:<ul>
                            <li>`append()` accepts multiple nodes and strings and does not return the inserted node.</li>
                            <li>`appendChild()` accepts one node at a time and returns the appended node.</li>
                        </ul></>
                    ]
                }
            }, {
                title: 'E. `prepend()`', definition: 'Inserts one or more nodes or text strings at the beginning of a parent element, before its existing children.', example: {
                    syntax: {codeSyntax: `parentElement.prepend(content);`}, 
                    codeExample: {code: `let paragraph = document.createElement("p");
paragraph.textContent = "Second paragraph.";
document.body.append(paragraph);

let heading = document.createElement("h2");
heading.textContent = "First heading.";
document.body.prepend(heading);`},
                    outputExample: {outputHTML: <><h2>First heading.</h2><p>Second paragraph.</p></>}, explanations: [
                        '`append()` adds the paragraph at the end of the body.',
                        '`prepend()` inserts the heading at the beginning of the body.',
                        'The heading appears before the paragraph.'
                    ]
                }
            }, {
                title: 'F. `insertBefore()`', definition: 'Inserts a new node before a specified reference child node inside a parent element.', example: {
                    syntax: {codeSyntax: `parentElement.insertBefore(newElement, referenceElement);`, explanations: [
                        '**`newElement`** - The new node to insert.',
                        '**`referenceElement`** - The existing child node that determines the insertion position.'
                    ]}, codeExamples: [
                        {description: 'HTML', code: `<div id="container">
    <p id="second">Second paragraph</p>
</div>`},
                        {description: 'JS', code: `let container = document.getElementById("container");

let first = document.createElement("p");

first.textContent = "First paragraph";

let second = document.getElementById("second");

container.insertBefore(first, second);`}
                    ], outputExample: {outputHTML: <><p>First Paragraph</p><p>Second Paragraph</p></>}, 
                    explanation: 'The `insertBefore()` method places the newly created paragraph before the existing paragraph with the ID `second`.'
                }
            }, {
                title: 'G. `before()`', definition: 'Inserts one or more nodes or text strings immediately before a specified element as its sibling.', example: {
                    syntax: {codeSyntax: `existingElement.before(newElement);`}, 
                    codeExamples: [
                        {description: 'HTML', code: `<p id="paragraph">Existing paragraph.</p>`},
                        {description: 'JS', code: `let paragraph = document.getElementById("paragraph");

let heading = document.createElement("h2");

heading.textContent = "New Heading";

paragraph.before(heading);`}
                    ], outputExample: {outputHTML: <><h2>New Heading</h2><p>Existing paragraph.</p></>}, 
                    explanation: 'The `before()` method inserts the heading immediately before the existing paragraph without making it a child of that paragraph.'
                }
            }, {
                title: 'H. `after()`', definition: 'Inserts one or more nodes or text strings immediately after a specified element as its sibling.', example: {
                    syntax: {codeSyntax: `existingElement.after(newElement);`}, 
                    codeExamples: [
                        {description: 'HTML', code: `<p id="paragraph">First paragraph.</p>`},
                        {description: 'JS', code: `let paragraph = document.getElementById("paragraph");

let second = document.createElement("p");

second.textContent = "Second paragraph.";

paragraph.after(second);`}
                    ], outputExample: {outputHTML: <><p>First paragraph.</p><p>Second paragraph.</p></>}, 
                    explanation: 'The `after()` method inserts the new paragraph immediately after the existing paragraph.'
                }
            }
        ]
    }, {
        title: 'Complete JavaScript Example: Creating Multiple DOM Elements', definitions: [
            '**Scenario:** Create a simple student information webpage using JavaScript.',
            'The webpage will dynamically display a heading, student information, and a button.'
        ], lists: [
            {
                header: 'Step 1: HTML structure', example: {
                    codeExample: {code: `<!DOCTYPE html>
<html>
<head>
    <title>Student Information</title>
</head>
<body>
    <div id="container"></div>

    <script src="script.js"></script>
</body>
</html>`},
                    explanations: [
                        '`container` is the parent element.',
                        'JavaScript will insert the newly created elements inside it.',
                        '`script.js` contains the JavaScript code.'
                    ]
                }
            }, {
                header: 'Step 2: JavaScript code', example: {
                    codeExample: {code: `// Get the parent element
let container = document.getElementById("container");

// Create a heading
let heading = document.createElement("h1");

heading.textContent = "Student Information";

// Create a paragraph
let name = document.createElement("p");

name.textContent = "Name: John";

// Create another paragraph
let course = document.createElement("p");

course.textContent = "Course: BSIT";

// Create a button
let button = document.createElement("button");

button.textContent = "Show Message";

// Add click event
button.addEventListener("click", function() {
    alert("Welcome, John!");
});

// Insert elements into the container
container.appendChild(heading);
container.appendChild(name);
container.appendChild(course);
container.appendChild(button);`, explanations: [
                        '**`getElementById()`** - Selects the parent container.',
                        '**`createElement("h1")`** - Creates a heading.',
                        '**`createElement("p")`** - Creates a paragraph.',
                        '**`createElement("button")`** - Creates a button.',
                        '**`textContent`** - Assigns text to the elements.',
                        '**`addEventListener()`** - Adds a click event.',
                        '**`appendChild()`** - Inserts the elements into the container.',
                        '**`alert()`** - Displays a popup message.'
                    ]}
                }
            }, {
                header: 'Step 3: Expected webpage output', example: {
                    outputExample: {outputHTML: <>
                    <h1>Student Information</h1><p>Name: John</p><p>Course: John</p>
                    <button onClick={() => alert("Welcome, John!")}>Show Message</button>
                    </>}, explanation: '**Program explanation:** The program first selects the existing container from the HTML document. It then creates four elements using `document.createElement()`. Each element receives its own text content. The button is also assigned a click event. Finally, `appendChild()` inserts all the newly created elements into the container, making them visible on the webpage.' 
                }
            }, 
        ]
    }, {
        title: 'JavaScript DOM Methods Cheat Sheet', definition: 'This table summarizes the important methods and properties used when creating and manipulating DOM elements.', table: {
            th: ['Method / Property', 'Syntax', 'Purpose'], td: [
                ['`createElement()`', '`document.createElement("p")`', 'Creates an HTML element.'],
                ['`createTextNode()`', '`document.createTextNode("Hello")`', 'Creates a text node.'],
                ['`appendChild()`', '`parent.appendChild(child)`', 'Adds a child at the end.'],
                ['`append()`', '`parent.append(content)`', 'Adds nodes or text at the end.'],
                ['`prepend()`', '`parent.prepend(content)`', 'Adds nodes or text at the beginning.'],
                ['`insertBefore()`', '`parent.insertBefore(new, ref)`', 'Inserts before a reference node.'],
                ['`before()`', '`element.before(newElement)`', 'Inserts before an element.'],
                ['`after()`', '`element.after(newElement)`', 'Inserts after an element.']
            ]
        }
    }, {
        title: 'Differences Between Important DOM Methods', definition: 'Understanding the differences between similar methods is important when writing JavaScript programs.', table: {
            th: ['Methods', 'Main difference'], td: [
                ['`createElement()` vs. `createTextNode()`', 'Creates an HTML element vs. creates a text node.'],
                ['`appendChild()` vs. `append()`', 'Inserts one node vs. inserts multiple nodes or strings.'],
                ['`append()` vs. `prepend()`', 'Inserts at the end vs. inserts at the beginning.'],
                ['`before()` vs. `after()`', 'Inserts before vs. inserts after an element.'],
                ['`insertBefore()` vs. `before()`', 'Uses a parent and reference node vs. inserts relative to an element.']
            ]
        }
    }, keyTakeways([
        'DOM stands for Document Object Model.', 'JavaScript uses the DOM to manipulate HTML documents.',
        '`document.createElement()` creates new HTML elements.', '`document.createTextNode()` creates text nodes.',
        'Newly created elements must be inserted into the DOM before they appear on the webpage.',
        '`appendChild()`, `append()`, and `prepend()` insert elements or content.',
        'DOM manipulation allows developers to create dynamic and interactive webpages.'
    ]), links([
        'MDN – Introduction to DOM Scripting - https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting?utm_source=chatgpt.com – Introduction to DOM structure, accessing nodes, and creating elements.',
        'MDN – Document.createElement() - https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement?utm_source=chatgpt.com – Creating HTML elements using JavaScript.',
        'MDN – Building and Updating the DOM Tree - https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Building_and_updating_the_DOM_tree?utm_source=chatgpt.com – Creating, inserting, and removing DOM elements.',
        'MDN – Node.appendChild() - https://developer.mozilla.org/en-US/docs/Web/API/Node/appendChild?utm_source=chatgpt.com – Adding child nodes.',
        'MDN – Element.append() - https://developer.mozilla.org/en-US/docs/Web/API/Element/append?utm_source=chatgpt.com – Inserting multiple nodes and strings.',
        'MDN – Element.replaceWith() - https://developer.mozilla.org/en-US/docs/Web/API/Element/replaceWith?utm_source=chatgpt.com – Replacing DOM elements.'
    ])
]