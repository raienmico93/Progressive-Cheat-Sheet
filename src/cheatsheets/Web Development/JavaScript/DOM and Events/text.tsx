import { type Components } from "../../../../components/Documentation"
import { keyTakeways, links } from "../../../../components/Reusable"

export const HTMLDOMText: Components[] = [
    {
        title: 'What are the DOM Text Properties?', definitions: [
            '**DOM Text Properties** are properties in JavaScript\'s Document Object Model (DOM) that allow developers to access, retrieve, modify, and manipulate the text content of HTML elements.',
            'The DOM represents an HTML document as a tree of objects called nodes. JavaScript uses DOM properties to interact with these nodes and change the content displayed on a webpage.',
            <ol>The three most commonly discussed DOM content properties are:
                <li><code>textContent</code></li><li><code>innerText</code></li><li><code>innerHTML</code></li>
            </ol>, <ol>Other related text and node properties include:
                <li><code>nodeValue</code></li><li><code>data</code></li><li><code>outerText</code></li>
            </ol>, <ul>Main purpose:
                <li>Retrieve text from HTML elements.</li><li>Change existing text.</li><li>Insert text into HTML elements.</li>
                <li>Access text nodes.</li><li>Retrieve or modify HTML markup.</li>
            </ul>
        ], example: {
            description: 'Syntaxes', codeExamples: [
                {description: 'Retrieve text content', code: `let variable = element.propertyName;`},
                {description: 'Change text content',   code: `element.propertyName = "New text";`}
            ], explanations: [
                '**`element`** - Represents the selected HTML element.',
                '**`propertyName`** - The DOM property being accessed or modified.'
            ]
        }
    }, {
        title: 'Types of DOM Text Properties', lists: [
            {
                title: '`A. textContent` Property', definitions: [
                    'The `textContent` property retrieves or changes the text content of an HTML element and all its descendant nodes.',
                    'It retrieves text without including HTML tags. It also includes text from elements hidden using CSS and from `<script>` and `<style>` elements.'
                ], examples: [{
                    syntaxes: [
                        {description: 'Retrieve text', codeSyntax: `element.textContent;`},
                        {description: 'Change text', codeSyntax: `element.textContent = "New text";`}
                    ], description: 'Retrieving text', codeExamples: [
                        {description: 'HTML', code: `<p id="demo">Hello World!</p>`},
                        {description: 'JS', code: `let text = document.getElementById("demo").textContent;\n\nconsole.log(text);`}
                    ], outputExample: {outputCode: `Hello World!`}, explanations: [
                        '`getElementById("demo")` selects the paragraph.',
                        '`.textContent` retrieves its text.',
                        'The retrieved text is stored in `text`.',
                        '`console.log()` displays the result in the browser console.'
                    ]
                }, {
                    description: 'Changing text', codeExamples: [
                        {description: 'HTML', code: `<p id="demo">Hello World!</p>`},
                        {description: 'JS', code: `document.getElementById("demo").textContent = "Welcome to JavaScript!";`}
                    ], outputExamples: [
                        {description: 'Before', outputHTML: <p>Hello World!</p>},
                        {description: 'After',  outputHTML: <p>Welcome to JavaScript!</p>}
                    ], explanation: 'The `textContent` property replaces the original text with the new text. Any existing child elements inside the selected element are also removed and replaced by a single text node.'
                }]
            }, {
                title: 'B. `innerText` Property', definitions: [
                    'The `innerText` property retrieves or changes the rendered, human-readable text content of an HTML element.',
                    'Unlike `textContent`, it considers CSS styling and visibility when retrieving text.'
                ], examples: [{
                    syntaxes: [
                        {description: 'Retrieve text', codeSyntax: `element.innerText;`},
                        {description: 'Change text', codeSyntax: `element.innerText = "New text";`}
                    ], description: 'Retrieving text', codeExamples: [
                        {description: 'HTML', code: `<p id="demo">Learning JavaScript DOM</p>`},
                        {description: 'JS', code: `let text = document.getElementById("demo").innerText;\n\nconsole.log(text);`}
                    ], outputExample: {outputCode: `Learning JavaScript DOM`}, 
                    explanation: 'The `innerText` property retrieves the visible, rendered text of the paragraph and stores it in the variable `text`.'
                }, {
                    description: 'Changing text', codeExamples: [
                        {description: 'HTML', code: `<p id="demo">Old Message</p>`},
                        {description: 'JS', code: `document.getElementById("demo").innerText = "New Message";`}
                    ], outputExamples: [
                        {description: 'Before', outputHTML: <p>Old Message</p>},
                        {description: 'After',  outputHTML: <p>New Message</p>}
                    ], explanations: [
                        'The `innerText` property replaces the original rendered text with the assigned text.',
                        '**Important:** When setting `innerText`, line breaks in the assigned string are converted into HTML line breaks (`br` elements).'
                    ]
                }]
            }, {
                title: 'C. `innerHTML` Property', definitions: [
                    'The `innerHTML` property retrieves or modifies the HTML markup contained inside an HTML element, including its HTML tags and text content.',
                    'Unlike `textContent` and `innerText`, `innerHTML` recognizes and processes HTML elements and tags.'
                ], examples: [{
                    syntaxes: [
                        {description: 'Retrieve HTML content', codeSyntax: `element.innerHTML;`},
                        {description: 'Change HTML content', codeSyntax: `element.innerHTML = "HTML content";`}
                    ], description: 'Retrieving HTML content', codeExamples: [
                        {description: 'HTML', code: `<div id="demo">
    <h2>Hello World!</h2>
    <p>Welcome to JavaScript.</p>
</div>`},
                        {description: 'JS', code: `let content = document.getElementById("demo").innerHTML;\n\nconsole.log(content);`}
                    ], outputExample: {outputCode: `<h2>Hello World!</h2>\n<p>Welcome to JavaScript.</p>`}, explanations: [
                        '`getElementById("demo")` selects the `<div>` element.',
                        '`innerHTML` retrieves its contents, including the `<h2>` and `<p>` tags.',
                        'The retrieved HTML is stored in `content`.',
                        '`console.log()` displays the HTML markup.'
                    ]
                }, {
                    description: 'Changing HTML content', codeExamples: [
                        {description: 'HTML', code: `<div id="demo">
    Original Content
</div>`},
                        {description: 'JS', code: `document.getElementById("demo").innerHTML = "<h2>Welcome!</h2><p>Learn JavaScript DOM.</p>";`}
                    ], outputExamples: [
                        {description: 'Before', outputHTML: <p>Original Content</p>},
                        {description: 'After',  outputHTML: <h2>Learn JavaScript DOM.</h2>}
                    ], explanations: [
                        <ol>The `innerHTML` property replaces the original content with new HTML markup.
                            <li>`{'<h2>'}` creates a heading.</li>
                            <li>`{'<p>'}` creates a paragraph.</li>
                            <li>The browser interprets these tags as HTML elements instead of displaying them as plain text.</li>
                        </ol>,
                        '**Security reminder:** Avoid inserting untrusted user input through `innerHTML`. It can introduce Cross-Site Scripting (XSS) vulnerabilities. Use `textContent` when you only need to insert plain text.'
                    ]
                }]
            }, {
                title: 'D. `nodeValue` Property', definitions: [
                    'The `nodeValue` property retrieves or modifies the value of a DOM node.',
                    'It is commonly used with text nodes to access or change their text data.',
                    'For an HTML element node, `nodeValue` returns `null`. To access the text inside an element, you must first access its text node.'
                ], examples: [{
                    syntaxes: [
                        {description: 'Retrieve node value', codeSyntax: `node.nodeValue;`},
                        {description: 'Change node value', codeSyntax: `node.nodeValue = "New text";`}
                    ], description: 'Retrieving a text node value', codeExamples: [
                        {description: 'HTML', code: `<p id="demo">Hello JavaScript!</p>`},
                        {description: 'JS', code: `let paragraph = document.getElementById("demo");

let text = paragraph.firstChild.nodeValue;

console.log(text);`}
                    ], outputExample: {outputCode: `Hello JavaScript!`}, explanations: [
                        '`getElementById("demo")` selects the paragraph.',
                        '`firstChild` accesses its first child node, which is the text node.',
                        '`nodeValue` retrieves the text stored in that node.',
                        '`console.log()` displays the result.'
                    ]
                }, {
                    description: 'Changing a text node value', codeExamples: [
                        {description: 'HTML', code: `<p id="demo">Original Text</p>`},
                        {description: 'JS', code: `let paragraph = document.getElementById("demo");

paragraph.firstChild.nodeValue = "Updated Text!";`}
                    ], outputExamples: [
                        {description: 'Before', outputHTML: <p>Original Text</p>},
                        {description: 'After',  outputHTML: <p>Updated Text!</p>}
                    ], explanation: 'The `firstChild.nodeValue` accesses the first text node inside the paragraph and replaces its original value.'
                }]
            }, {
                title: 'E. `data` Property', definitions: [
                    'The `data` property retrieves or modifies the character data of a DOM CharacterData node, such as a text node or comment node.',
                    'It is commonly used when directly working with text nodes.'
                ], examples: [{
                    syntaxes: [
                        {description: 'Retrieve data', codeSyntax: `node.data;`},
                        {description: 'Modify data', codeSyntax: `node.data = "New text";`}
                    ], description: 'Retrieving text node data', codeExamples: [
                        {description: 'HTML', code: `<p id="demo">Hello World!</p>`},
                        {description: 'JS', code: `let paragraph = document.getElementById("demo");

let text = paragraph.firstChild.data;

console.log(text);`}
                    ], outputExample: {outputCode: `Hello World!`}, explanations: [
                        '`paragraph` stores the selected paragraph.',
                        '`firstChild` accesses the text node.',
                        '`data` retrieves the text contained in that node.',
                        '`console.log()` displays the retrieved text.'
                    ]
                }, {
                    description: 'Modifying text node data', codeExamples: [
                        {description: 'HTML', code: `<p id="demo">Hello World!</p>`},
                        {description: 'JS', code: `let paragraph = document.getElementById("demo");

paragraph.firstChild.data = "Welcome to DOM!";`}
                    ], outputExamples: [
                        {description: 'Before', outputHTML: <p>Hello World!</p>},
                        {description: 'After',  outputHTML: <p>Welcome to DOM!</p>}
                    ], explanations: [
                        'The `data` property changes the text stored inside the text node without replacing the entire paragraph element.',
                        '**Important:** `data` and `nodeValue` can both access the character data of a text node. They are closely related properties.',
                    ]
                }]
            }, {
                title: 'F. `outerText` Property', definitions: [
                    'The `outerText` property retrieves or replaces the rendered text of an element, including the element itself.',
                    'Unlike `innerText`, which modifies only the content inside an element, assigning a value to `outerText` replaces the selected element itself with text.'
                ], examples: [{
                    syntaxes: [
                        {description: 'Retrieve rendered text', codeSyntax: `element.outerText;`},
                        {description: 'Replace the element', codeSyntax: `element.outerText = "New text";`}
                    ], description: 'Retrieving text', codeExamples: [
                        {description: 'HTML', code: `<p id="demo">Hello DOM!</p>`},
                        {description: 'JS', code: `let text = document.getElementById("demo").outerText;\n\nconsole.log(text);`}
                    ], outputExample: {outputCode: `Hello DOM!`}, explanation: 'The `outerText` property retrieves the rendered text of the selected element.'
                }, {
                    description: 'Replacing an element', codeExamples: [
                        {description: 'HTML', code: `<p id="demo">Original Paragraph</p>`},
                        {description: 'JS', code: `document.getElementById("demo").outerText = "New Content";`}
                    ], outputExamples: [
                        {description: 'Before', outputHTML: <p>Original Paragraph</p>},
                        {description: 'After',  outputHTML: <p>New Content</p>}
                    ], explanations: [
                        'The original paragraph element is replaced by the text `New Content`. The new text is no longer inside the original `<p>` element.',
                        '**Important:** `outerText` is less commonly used than `textContent` and `innerText`.'
                    ]
                }]
            }, 
        ]
    }, {
        title: 'Comparison of DOM Text Properties', definition: 'The following table summarizes the differences among the six properties.', tables: [
            {
                th: ['Property', 'Retrieves', 'Can modify?'], td: [
                    ['`textContent`', 'Text of node and descendants', 'Yes'],
                    ['`innerText`', 'Rendered text', 'Yes'],
                    ['`innerHTML`', 'HTML markup and text', 'Yes'],
                    ['`nodeValue`', 'Value of a DOM node', 'Yes'],
                    ['`data`', 'Character data of a CharacterData node', 'Yes'],
                    ['`outerText`', 'Rendered text of an element', 'Yes']
                ]
            }, {
                th: ['Comparison', 'Explanation'], td: [
                    ['`textContent` vs. `innerText`', '`textContent` includes hidden text; `innerText` considers rendered visibility and styling.'],
                    ['`textContent` vs. `innerHTML`', '`textContent` retrieves plain text; `innerHTML` retrieves HTML markup.'],
                    ['`innerText` vs. `outerText`', '`innerText` modifies content inside an element; `outerText` replaces the element itself when assigned.'],
                    ['`nodeValue` vs. `data`', 'Both can retrieve or modify text node data.'],
                    ['`innerHTML` vs. `nodeValue`', '`innerHTML` handles an element\'s markup; `nodeValue` handles an individual node\'s value.']
                ]
            }
        ]
    }, {
        title: 'Practical Example: Comparing `textContent`, `innerText`, and `innerHTML`', definition: 'This example demonstrates how the three most commonly used DOM text properties retrieve content differently.',
        example: {
            codeExamples: [
                {description: 'HTML', code: `<div id="demo">
    Hello <strong>JavaScript</strong>!

    <span style="display: none;">
        Hidden Text
    </span>
</div>`},
                {description: 'JS', code: `let element = document.getElementById("demo");

console.log("textContent :", element.textContent);
console.log("innerText   :", element.innerText);
console.log("innerHTML   :", element.innerHTML);`}
            ], outputExample: {
                outputCode: `textContent : Hello JavaScript! Hidden Text
innerText   : Hello JavaScript!
innerHTML   : Hello <strong>JavaScript</strong>!
<span style="display: none;">
    Hidden Text
</span>`
            }, explanations: [
                '`textContent` retrieves all descendant text, including hidden text.',
                '`innerText` retrieves the rendered text and excludes the hidden span.',
                '`innerHTML` retrieves the HTML markup, including the `<strong>` and `<span>` elements.',
                'Note that whitespace and line breaks in the actual console output depend on the HTML formatting and browser.'
            ]
        }
    }, {
        title: 'Summary of DOM Text Property Syntaxes', definition: 'This is a quick-reference cheat sheet for studying and programming.', table: {
            th: ['Property', 'Retrieve syntax', 'Modify syntax'], td: [
                ['`textContent`', '`element.textContent`', '`element.textContent = "Text"`'],
                ['`innerText`', '`element.innerText`', '`element.innerText = "Text"`'],
                ['`innerHTML`', '`element.innerHTML`', '`element.innerHTML = "<p>Text</p>"`'],
                ['`nodeValue`', '`node.nodeValue`', '`node.nodeValue = "Text"`'],
                ['`data`', '`node.data`', '`node.data = "Text"`'],
                ['`outerText`', '`element.outerText`', '`element.outerText = "Text"`']
            ]
        }
    }, keyTakeways([
        'DOM Text Properties allow JavaScript to retrieve and modify HTML content.',
        '`textContent` retrieves all text inside an element and its descendants.',
        '`innerText` retrieves text based on its rendered appearance.',
        '`innerHTML` retrieves and modifies HTML markup.',
        '`nodeValue` accesses or modifies the value of a DOM node.',
        '`data` accesses or modifies character data in text and other CharacterData nodes.',
        '`outerText` retrieves or replaces an element with rendered text.',
        'Setting `textContent` or `innerText` replaces the element\'s existing children.',
        'Setting `innerHTML` parses the assigned value as HTML.',
        'For inserting ordinary, untrusted text, `textContent` is generally the safer choice.'
    ]), links([
        'MDN Web Docs – [Node: textContent Property](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent?utm_source=chatgpt.com).',
        'MDN – [HTMLElement: innerText Property](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/innerText.?utm_source=chatgpt.com).',
        'MDN – [Element: innerHTML Property](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML.?utm_source=chatgpt.com).',
        'MDN – [Anatomy of the DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Anatomy_of_the_DOM?utm_source=chatgpt.com).',
        'W3Schools – [HTML DOM textContent Property](https://www.w3schools.com/jsref/prop_node_textcontent.asp?utm_source=chatgpt.com).'
    ])
]

// **Recommended next topic:** JavaScript DOM Manipulation Properties and Methods, covering `getElementById()`, `querySelector()`, `setAttribute()`, `createElement()`, `appendChild()`, and `removeChild()`.