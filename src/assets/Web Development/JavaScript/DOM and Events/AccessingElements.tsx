import { type Components } from "../../../../components/Documentation"
import { keyTakeways, links } from "../../../../components/Reusable"

export const HTMLDOMSelectingElements: Components[] = [
    {
        title: 'What is DOM Access Elements?', definitions: [
            '**DOM Access Elements** refers to the JavaScript methods and properties used to locate and access HTML elements within a webpage.',
            <>These methods allow developers to select specific elements using their:<ul>
                <li>ID</li>
                <li>Class name</li>
                <li>HTML tag name</li>
                <li>CSS selectors</li>
                <li>Element relationships</li>
            </ul></>,
            <>The most commonly used DOM element-access methods are:<ol>
                <li><code>getElementById()</code></li>
                <li><code>getElementsByClassName()</code></li>
                <li><code>getElementsByTagName()</code></li>
                <li><code>querySelector()</code></li>
                <li><code>querySelectorAll()</code></li>
            </ol></>,
            'These methods belong to the DOM API and are commonly accessed through the JavaScript `document` object.'
        ]
    }, {
        title: 'JavaScript DOM Access Methods', lists: [
            {
                title: 'A. `getElementById()` – Access an Element by ID', definition: 'Retrieves a single HTML element based on its unique `id` attribute.', example: {
                    syntax: {codeSyntax: `document.getElementById("elementId");`, explanations: [
                        '**`document`** - Represents the HTML document.',
                        '**`.`** - Accesses a property or method.',
                        '**`getElementById()`** - Method used to find an element by ID.',
                        '**`"elementId"`** - ID of the target HTML element.'
                    ]}, codeExamples: [
                        {description: 'HTML', code: `<h1 id="heading">Hello World</h1>`},
                        {description: 'JS', code: `let element = document.getElementById("heading");\n\nconsole.log(element.textContent);`}
                    ], outputExample: {outputCode: `Hello World`, explanations: [
                        '`getElementById("heading")` searches for an element with the ID `heading`.',
                        'The retrieved element is stored in the `element` variable.',
                        '`textContent` retrieves the text inside the element.',
                        '`console.log()` displays the result in the browser console.'
                    ]}, explanation: '**Important:** If no matching element exists, `getElementById()` returns `null`.'
                }
            }, {
                title: 'B. `getElementsByClassName()` – Access Elements by Class Name', definition: 'Retrieves all HTML elements that contain a specified class name.', example: {
                    syntax: {codeSyntax: `document.getElementsByClassName("className");`, explanations: [
                        '**`document`** - Represents the HTML document.',
                        '**`getElementsByClassName()`** - Retrieves elements based on class names.',
                        '**`"className"`** - Specifies the class to search for.'
                    ]}, codeExamples: [
                        {description: 'HTML', code: `<p class="message">Hello</p>
<p class="message">Welcome</p>
<p class="message">Goodbye</p>`},
                        {description: 'JS', code: `let elements = document.getElementsByClassName("message");

console.log(elements[0].textContent);
console.log(elements[1].textContent);
console.log(elements[2].textContent);`}
                    ], outputExample: {outputCode: `Hello\nWelcome\nGoodbye`, explanations: [
                        '`getElementsByClassName("message")` retrieves all elements with the class `message`.',
                        'The result is an `HTMLCollection`.',
                        '`[0]`, `[1]`, and `[2]` access the first, second, and third elements.',
                        '`textContent` retrieves the text of each element.'
                    ]}, explanation: '**Important:** The returned `HTMLCollection` is live, meaning it automatically reflects changes to the matching elements in the DOM.'
                }
            }, {
                title: 'C. `getElementsByTagName()` – Access Elements by Tag Name', definition: 'Retrieves all HTML elements that have a specified tag name.', example: {
                    syntax: {codeSyntax: `document.getElementsByTagName("tagName");`, explanations: [
                        '**`document`** - Represents the HTML document.',
                        '**`getElementsByTagName()`** - Retrieves elements using their HTML tag names.',
                        '**`"tagName"`** - Specifies the HTML tag to search for.'
                    ]}, codeExamples: [
                        {description: 'HTML', code: `<p>First paragraph</p>
<p>Second paragraph</p>
<p>Third paragraph</p>`},
                        {description: 'JS', code: `let paragraphs = document.getElementsByTagName("p");

console.log(paragraphs.length);
console.log(paragraphs[0].textContent);
console.log(paragraphs[1].textContent);`}
                    ], outputExample: {outputCode: `3
First paragraph
Second paragraph`, explanations: [
                        '`getElementsByTagName("p")` retrieves all paragraph elements.',
                        '`length` counts the retrieved elements.',
                        '`[0]` accesses the first paragraph.',
                        '`[1]` accesses the second paragraph.'
                    ]}, explanation: '**Important:** This method also returns a live `HTMLCollection`.'
                }
            }, {
                title: 'D. `querySelector()` – Access the First Matching Element', definition: 'Selects the first HTML element that matches a specified CSS selector.', 
                examples: [{
                    syntax: {codeSyntax: `document.querySelector("CSSSelector");`, explanations: [
                        '**`document`** - Represents the HTML document.',
                        '**`querySelector()`** - Searches for the first matching element.',
                        '**`"CSSSelector"`** - CSS selector used to locate the element.'
                    ]}, codeExamples: [
                        {description: 'HTML', code: `<h1 id="title">JavaScript</h1>`},
                        {description: 'JS', code: `let element = document.querySelector("#title");\n\nconsole.log(element.textContent);`}
                    ], outputExample: {outputCode: `JavaScript`}, 
                    explanation: 'The `#` symbol identifies an ID selector in CSS. Therefore, `#title` selects the element whose ID is `title`.'
                }, {
                    description: 'Selecting by Class', codeExamples: [
                        {description: 'HTML', code: `<p class="info">Learning JavaScript</p>`},
                        {description: 'JS', code: `let element = document.querySelector(".info");\n\nconsole.log(element.textContent);`}
                    ], outputExample: {outputCode: `Learning JavaScript`, explanation: 'The `.` symbol identifies a class selector. `querySelector()` retrieves the first element with the class `info`.'}, 
                    explanation: '**Important:** If multiple elements match, only the first matching element is returned. If no element matches, the result is `null`.'
                }]
            }, {
                title: 'E. `querySelectorAll()` – Access All Matching Elements', definition: 'Retrieves all HTML elements that match a specified CSS selector.', example: {
                    syntax: {codeSyntax: `document.querySelectorAll("CSSSelector");`, explanations: [
                        '**`document`** - Represents the HTML document.',
                        '**`querySelectorAll()`** - Retrieves all matching elements.',
                        '**`"CSSSelector"`** - Specifies the CSS selector used for searching.'
                    ]}, codeExamples: [
                        {description: 'HTML', code: `<p class="subject">HTML</p>
<p class="subject">CSS</p>
<p class="subject">JavaScript</p>`},
                        {description: 'JS', code: `let subjects = document.querySelectorAll(".subject");

subjects.forEach(function(element) {
    console.log(element.textContent);
});`}
                    ], outputExample: {outputCode: `HTML
CSS
JavaScript`, explanations: [
                        '`querySelectorAll(".subject")` selects all elements with the class `subject`.',
                        'The returned elements are stored in a `NodeList`.',
                        '`forEach()` loops through each selected element.',
                        '`element.textContent` retrieves the text of the current element.',
                        '`console.log()` displays each subject.'
                    ]}, explanation: '**Important:** `querySelectorAll()` returns a static `NodeList`, which does not automatically update when the DOM changes.'
                }
            }
        ]
    }, {
        title: 'CSS Selectors Used in DOM Access', definition: 'CSS selectors are patterns used to identify HTML elements. They are especially useful with `querySelector()` and `querySelectorAll()`.', 
        table: {
            th: ['Selector', 'Meaning', 'Example'], td: [
                ['`#`', 'Select by ID', '`#heading`'],
                ['`.`', 'Select by class', '`.message`'],
                ['Tag name', 'Select by HTML tag', '`p`, `h1`, `div`'],
                ['`*`', 'Select all elements', '`*`'],
                ['`[ ]`', 'Select by attribute', '`[type="text"]`'],
                ['`:first-child`', 'Select first child', '`p:first-child`'],
                ['`:last-child`', 'Select last child', '`p:last-child`']
            ]
        }, lists: [
            {
                title: "querySelector() – Access the First Matching Element", definition: "Retrieves the first HTML element that matches a specified CSS selector.",
                examples: [{
                    syntax: {codeSyntax: "document.querySelector(CSSSelector);", explanations: [
                        '**document** - Represents the HTML document.',
                        '**querySelector()** - Retrieves the first matching element.',
                        '**CSSSelector** - Specifies the CSS selector used for searching.'
                    ]},
                    codeExamples: [
                        {description: "HTML", code: `<p class='subject'>HTML</p>\n<p class='subject'>CSS</p>\n<p class='subject'>JavaScript</p>`},
                        {description: "JS", code: `let firstSubject = document.querySelector('.subject');\nconsole.log(firstSubject.textContent);`}
                    ],
                    outputExample: {
                        outputCode: "HTML", explanations: [
                            'querySelector(\'.subject\') selects only the first element with the class subject.',
                            'The returned single element is stored in the firstSubject variable.',
                            'firstSubject.textContent retrieves the text of that element.',
                            'console.log() displays the retrieved text.'
                        ]
                    },
                    explanation: "**Important:** querySelector() stops searching as soon as it finds the first match and returns `null` if no matching element is found."
                }, {
                    codeExamples: [
                        {description: 'HTML', code: `<h1 id="title">My Website</h1>
<p class="description">Welcome!</p>
<input type="text" value="John">`},
                        {description: 'JS', code: `let title = document.querySelector("#title");
let description = document.querySelector(".description");
let input = document.querySelector('[type="text"]');

console.log(title.textContent);
console.log(description.textContent);
console.log(input.value);`}
                    ],
                    outputExample: {outputCode: `My Website\nWelcome!\nJohn`}, 
                    explanations: [
                        '`#title` selects the heading using its ID.',
                        '`.description` selects the paragraph using its class.',
                        '`[type="text"]` selects the input using its attribute.',
                        '`value` retrieves the current value of the input field.'
                    ]
                }]
            }, {
                title: 'querySelectorAll() – Access All Matching Elements', definition: 'Retrieves all HTML elements that match a specified CSS selector.',
                example: {
                    syntax: {codeSyntax: 'document.querySelectorAll(CSSSelector);', explanations: [
                      "**document** - Represents the HTML document.",
                      "**querySelectorAll()** - Retrieves all matching elements.",
                      "**CSSSelector** - Specifies the CSS selector used for searching."
                    ]},
                    codeExamples: [
                        {description: "HTML", code: "<p class='subject'>HTML</p>\n<p class='subject'>CSS</p>\n<p class='subject'>JavaScript</p>"},
                        {description: "JS", code: "let subjects = document.querySelectorAll('.subject');\nsubjects.forEach(function(element) {\n  console.log(element.textContent);\n});"}
                    ],
                    outputExample: {
                        outputCode: "HTML\nCSS\nJavaScript", explanations: [
                            "querySelectorAll('.subject') selects all elements with the class subject.",
                            "The returned elements are stored in a NodeList.",
                            "forEach() loops through each selected element.",
                            "element.textContent retrieves the text of the current element.",
                            "console.log() displays each subject."
                        ]
                    }, explanation: "**Important:** querySelectorAll() returns a static NodeList, which does not automatically update when the DOM changes."
                }
            }
        ]
    }, {
        title: 'Comparison of DOM Access Methods', definition: 'This table summarizes the differences between the five main DOM access methods.', table: {
            th: ['Method', 'Selection criteria', 'Return value'], td: [
                ['`getElementById()`', 'ID', 'Single element or `null`'],
                ['`getElementsByClassName()`', 'Class name', 'Live HTMLCollection'],
                ['`getElementsByTagName()`', 'Tag name', 'Live HTMLCollection'],
                ['`querySelector()`', 'CSS selector', 'First element or `null`'],
                ['`querySelectorAll()`', 'CSS selector', 'Static NodeList']
            ]
        }, lists: [{definition: <><ul>Important distinctions:
            <li>A single element can be accessed directly.</li>
            <li>Multiple elements are generally accessed using an index or loop.</li>
            <li>`HTMLCollection` and `NodeList` are array-like collections, but they are not regular JavaScript arrays.</li>
            <li>`querySelectorAll()` returns a static collection, while the two `getElementsBy...()` methods return live collections.</li>
        </ul></>}]
    }, {
        title: 'Complete JavaScript DOM Access Elements Example', definition: '**Scenario:** Create a simple student information webpage where JavaScript accesses HTML elements and displays their information.', lists: [
            {
                header: 'Step 1. Create the HTML structure', example: {
                    description: '`index.html`', codeExample: {code: `<!DOCTYPE html>
<html>
<head>
    <title>DOM Access Example</title>
</head>
<body>
    <h1 id="title">Student Information</h1>

    <p class="info">Name: John</p>
    <p class="info">Course: BSIT</p>
    <p class="info">Year: 1st Year</p>

    <button id="btn">Click Me</button>

    <script src="script.js"></script>
</body>
</html>`}
                }
            }, {
                header: 'Step 2. Create the JavaScript file', example: {
                    description: '`script.js`', codeExample: {code: `// Access element by ID
let title = document.getElementById("title");

// Access elements by class name
let information = document.getElementsByClassName("info");

// Access elements by tag name
let paragraphs = document.getElementsByTagName("p");

// Access first matching element
let firstInfo = document.querySelector(".info");

// Access all matching elements
let allInfo = document.querySelectorAll(".info");

// Display results
console.log(title.textContent + "\\n");

console.log(information.length);

console.log(paragraphs.length);

console.log(firstInfo.textContent + "\\n");

allInfo.forEach(function(item) {
    console.log(item.textContent);
});`}
                }
            }, {
                header: 'Step 3. Expected output', example: {
                    outputExample: {outputCode: `Student Information\n\n3\n3\nName: John\n\nName: John\nCourse: BSIT
Year: 1st Year`}
                }
            }, {
                title: 'Step 4. Explanation', table: {
                    th: ['JavaScript statement', 'Explanation', 'Result'], td: [
                        ['`getElementById("title")`', 'Finds the heading by ID.', 'Student Information'],
                        ['`getElementsByClassName("info")`', 'Finds all elements with class `info`.', '3 elements'],
                        ['`getElementsByTagName("p")`', 'Finds all paragraph elements.', '3 elements'],
                        ['`querySelector(".info")`', 'Finds the first matching paragraph.', 'Name: John'],
                        ['`querySelectorAll(".info")`', 'Finds all matching paragraphs.', '3 elements']
                    ], explanation: 'This example demonstrates how the five main DOM access methods retrieve HTML elements using different selection techniques.'
                }
            }
        ]
    }, {
        title: 'Quick JavaScript DOM Access Cheat Sheet (DOM selection methods)', example: {
            codeExample: {code: `// 1. By ID\ndocument.getElementById("title");\n
// 2. By Class\ndocument.getElementsByClassName("info");\n
// 3. By Tag\ndocument.getElementsByTagName("p");\n
// 4. First CSS selector match\ndocument.querySelector(".info");\n
// 5. All CSS selector matches\ndocument.querySelectorAll(".info");`},
        }
    }, keyTakeways (['DOM stands for Document Object Model.',
        'The DOM represents HTML documents as a tree of objects.',
        'JavaScript uses the DOM to access and manipulate webpage elements.',
        '`getElementById()` selects an element using its ID.',
        '`getElementsByClassName()` selects elements using their class names.',
        '`getElementsByTagName()` selects elements using their HTML tag names.',
        '`querySelector()` selects the first element matching a CSS selector.',
        '`querySelectorAll()` selects all elements matching a CSS selector.',
    ]), links([
        '[MDN – Document Object Model (DOM)](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model?utm_source=chatgpt.com)',
        '[MDN – Selection and Traversal on the DOM Tree](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Selection_and_traversal_on_the_DOM_tree?utm_source=chatgpt.com)',
        '[MDN – Document.querySelector()](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector?utm_source=chatgpt.com)',
        '[MDN – Document.querySelectorAll()](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll?utm_source=chatgpt.com)',
        '[MDN – Element.querySelectorAll()](https://developer.mozilla.org/en-US/docs/Web/API/Element/querySelectorAll?utm_source=chatgpt.com)'
    ])
]