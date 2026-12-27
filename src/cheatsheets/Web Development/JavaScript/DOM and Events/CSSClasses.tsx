import { type Components } from "../../../../components/Documentation"

export const HTMLDOMClasses: Components[] = [
    {
        title: 'What are DOM Element Classes?', definitions: [
            '**DOM Element Classes** refer to the CSS class names assigned to HTML elements through the Document Object Model (DOM). JavaScript can access, add, remove, replace, and modify these classes to change how HTML elements are displayed and styled.',
            'In JavaScript, the `classList` property of an HTML element provides access to its list of CSS classes.',
            'According to MDN Web Docs, `classList` returns a live `DOMTokenList` representing the classes assigned to an element.',
            <><ol>
                <li><b>DOM (Document Object Model):</b> A programming interface that represents an HTML document as a tree of objects that JavaScript can access and modify.</li>
                <li><b>Element:</b> An individual HTML object, such as a paragraph, heading, button, or image.</li>
                <li><b>CSS Class:</b> A reusable name assigned to HTML elements to apply styling.</li>
                <li><b>classList:</b> A JavaScript property used to manage the CSS classes of an HTML element.</li>
                <li><b>DOMTokenList:</b> An object representing a collection of space-separated tokens, such as the class names assigned to an element.</li>
            </ol></>
        ]
    }, {
        title: 'Basic HTML and JavaScript Syntax', lists: [
            {
                title: 'A. HTML class attribute', definition: 'The `class` attribute assigns one or more CSS class names to an HTML element.', example: {
                    syntax: {codeSyntax: `<element class="className">Content</element>`}, 
                    codeExample: {code: `<p class="highlight">Hello World!</p>`},
                    outputExample: {outputHTML: <p>Hello World!</p>}, 
                    explanations: ['`<p>` creates a paragraph.', '`class` assigns a CSS class.', '`highlight` is the class name.', '`Hello World!` is the paragraph content.']
                }
            }, {
                title: 'B. JavaScript classList property', definition: 'The `classList` property accesses the collection of CSS classes belonging to a particular HTML element.', example: {
                    syntax: {codeSyntax: `element.classList`}, 
                    codeExamples: [
                        {description: 'HTML', code: `<p id="message" class="text-red bold">Hello World!</p>`},
                        {description: 'JS', code: `const element = document.getElementById("message");\n\nconsole.log(element.classList);`}
                    ], outputExample: {outputCode: `DOMTokenList(2) ['text-red', 'bold']`, explanations: [
                        '`document.getElementById("message")` selects the paragraph.', '`classList` accesses its CSS classes.', 'The element has two classes: `text-red` and `bold`.'
                    ]}, explanation: 'The `classList` property is read-only as a property reference, but its collection can be modified using its available methods.'
                }
            }, 
        ]
    }, {
        title: 'DOM Element classList Methods and Syntaxes', definition: 'The following are the most commonly used `classList` methods.', lists: [
            {
                title: 'A. `add()` – Add a CSS Class', definition: 'Adds one or more CSS class names to an HTML element without removing its existing classes.', example: {
                    syntax: {codeSyntax: `element.classList.add("className");`}, codeExamples: [
                        {description: 'HTML', code: `<p id="message" class="text-red">Hello World!</p>`},
                        {description: 'JS', code: `const element = document.getElementById("message");\n
element.classList.add("bold");\n
console.log(element.className);`}
                    ], outputExample: {outputCode: `text-red bold`, explanations: [
                        '`element` refers to the paragraph.','`classList` accesses its class collection.','`add("bold")` adds the `bold` class.','`className` displays the complete class attribute.'
                    ]}, explanation: 'The existing `text-red` class remains unchanged.'
                }
            }, {
                title: 'B. `remove()` – Remove a CSS Class', definition: 'Removes one or more specified CSS classes from an HTML element.', example: {
                    syntax: {codeSyntax: `element.classList.remove("className");`}, codeExamples: [
                        {description: 'HTML', code: `<p id="message" class="text-red bold">Hello World!</p>`},
                        {description: 'JS', code: `const element = document.getElementById("message");\n
element.classList.remove("text-red");\n
console.log(element.className);`}
                    ], outputExample: {outputCode: `bold`, explanations: ['`remove("text-red")` removes the specified class.', 'The `bold` class remains assigned to the paragraph.']}
                }
            }, {
                title: 'C. `toggle()` – Add or Remove a CSS Class', definition: 'Adds a CSS class if it does not exist or removes it if it already exists.', example: {
                    syntax: {codeSyntax: `element.classList.toggle("className");`}, codeExamples: [
                        {description: 'HTML', code: `<p id="message" class="text-red">Hello World!</p>`},
                        {description: 'JS', code: `const element = document.getElementById("message");

element.classList.toggle("bold");

console.log(element.className);`}
                    ], outputExample: {outputCode: `text-red bold`, explanations: [
                        'The paragraph initially has only the `text-red` class.', '`toggle("bold")` adds the `bold` class because it does not exist.', 'The paragraph now has two classes.'
                    ]}, explanation: 'If the same code runs again, `bold` will be removed.'
                }
            }, {
                title: 'D. `contains()` – Check Whether a Class Exists', definition: 'Checks whether an HTML element contains a specified CSS class.', example: {
                    syntax: {codeSyntax: `element.classList.contains("className");`}, codeExamples: [
                        {description: 'HTML', code: `<p id="message" class="text-red bold">Hello World!</p>`},
                        {description: 'JS', code: `const element = document.getElementById("message");\n\nconsole.log(element.classList.contains("bold"));`}
                    ], outputExample: {outputCode: `true`, explanations: [
                        '`contains("bold")` checks whether the paragraph has the `bold` class.', 'It returns `true` because the class exists.', 'If the class does not exist, it returns `false`.'
                    ]}
                }
            }, {
                title: 'E. `replace()` – Replace a CSS Class', definition: 'Replaces an existing CSS class with a new CSS class.', example: {
                    syntax: {codeSyntax: `element.classList.replace("oldClass", "newClass");`}, codeExamples: [
                        {description: 'HTML', code: `<p id="message" class="text-red bold">Hello World!</p>`},
                        {description: 'JS', code: `const element = document.getElementById("message");\n
element.classList.replace("text-red", "text-blue");\n
console.log(element.className);`}
                    ], outputExample: {outputCode: `text-blue bold`, explanations: [
                        '`text-red` is the original class.',
                        '`text-blue` is the replacement class.',
                        '`replace()` replaces the original class while preserving `bold`.'
                    ]}
                }
            }, {
                title: 'F. `item()` – Retrieve a Class by Index', definition: 'Retrieves a CSS class from the class collection using its numerical index.', example: {
                    syntax: {codeSyntax: `element.classList.item(index);`}, codeExamples: [
                        {description: 'HTML', code: `<p id="message" class="text-red bold italic">Hello World!</p>`},
                        {description: 'JS', code: `const element = document.getElementById("message");

console.log(element.classList.item(0));
console.log(element.classList.item(1));
console.log(element.classList.item(2));`}
                    ], outputExample: {outputCode: `text-red\nbold\nitalic`, explanations: [
                        'The `item()` method retrieves a class according to its index.',
                        'Index `0` returns the first class.',
                        'Index `1` returns the second class.',
                        'Index `2` returns the third class.'
                    ]}, explanation: 'Remember that indexing starts at zero.'
                }
            }, {
                title: 'G. `length` – Count the Number of Classes', definition: 'Returns the total number of CSS classes assigned to an HTML element.', example: {
                    syntax: {codeSyntax: `element.classList.length;`}, codeExamples: [
                        {description: 'HTML', code: `<p id="message" class="text-red bold italic">Hello World!</p>`},
                        {description: 'JS', code: `const element = document.getElementById("message");\n\nconsole.log(element.classList.length);`}
                    ], outputExample: {outputCode: `3`, explanation: 'The paragraph contains three CSS classes: `text-red`, `bold`, and `italic`. Therefore, `length` returns `3`.'}
                }
            }, {
                title: 'H. `value` – Retrieve the Class Names as a String', definition: 'Retrieves all CSS class names assigned to an element as a single string separated by spaces.', example: {
                    syntax: {codeSyntax: `element.classList.value;`}, codeExamples: [
                        {description: 'HTML', code: `<p id="message" class="text-red bold italic">Hello World!</p>`},
                        {description: 'JS', code: `const element = document.getElementById("message");\n\nconsole.log(element.classList.value);`}
                    ], outputExample: {outputCode: `text-red bold italic`, explanation: 'The `value` property returns the complete class list as a string instead of a collection of individual class tokens.'}
                }
            }, {
                title: 'I. `forEach()` – Perform an Operation on Each Class', definition: 'Executes a specified callback function for each class in the element\'s class collection.', example: {
                    syntax: {codeSyntax: `element.classList.forEach(function(className) {
    // Statements
});`}, codeExamples: [
                        {description: 'HTML', code: `<p id="message" class="text-red bold italic">Hello World!</p>`},
                        {description: 'JS', code: `const element = document.getElementById("message");

element.classList.forEach(function(className) {
    console.log(className);
});`}
                    ], outputExample: {outputCode: `text-red\nbold\nitalic`, explanations: [
                        '`forEach()` loops through every class.',
                        '`className` represents the current class being processed.',
                        '`console.log()` displays each class separately.'
                    ]}
                }
            }, {
                title: 'J.`replace()` with a Conditional Result', definition: 'The `toggle()` method also supports a second argument called `force`. This allows you to control whether a class should be added or removed.', example: {
                    syntax: {codeSyntax: `element.classList.toggle("className", condition);`}, codeExamples: [
                        {description: 'HTML', code: `<p id="message" class="text-red">Hello World!</p>`},
                        {description: 'JS', code: `const element = document.getElementById("message");\n
element.classList.toggle("bold", true);\n
console.log(element.className);`}
                    ], outputExample: {outputCode: `text-red bold`, explanations: [
                        '`bold` is the class to be toggled.',
                        '`true` forces the class to be added.',
                        'If the second argument were `false`, the class would be removed.',
                    ]}, explanation: 'Unlike the ordinary `toggle()` method, this version does not simply reverse the existing state.'
                }
            }
        ]
    }, {
        title: 'DOM Element `className` vs. `classList`', definition: 'Both `className` and `classList` are JavaScript properties used to access the CSS classes of HTML elements. However, they work differently.', table: {
            th: ['Property', '`className`', '`classList`'], td: [
                ['Definition', 'Gets or sets the entire class attribute as a string.', 'Provides access to individual CSS classes.'],
                ['Data type', 'String', 'DOMTokenList'],
                ['Add a class', 'Requires string manipulation or reassignment.', 'Uses `add()`.'],
                ['Remove a class', 'Requires string manipulation or reassignment.', 'Uses `remove()`.'],
                ['Check a class', 'Requires string checking.', 'Uses `contains()`.'],
                ['Toggle a class', 'Requires additional logic.', 'Uses `toggle()`.'],
                ['Replace a class', 'Requires reassignment or string manipulation.', 'Uses `replace()`.']
            ]
        }, lists: [{examples: [
            {
                description: '`className`', codeExamples: [
                    {description: 'HTML', code: `<p id="message" class="text-red">Hello World!</p>`},
                    {description: 'JS', code: `const element = document.getElementById("message");\n
element.className = "bold";\n
console.log(element.className);`}
                ], outputExample: {outputCode: `bold`},
                explanation: 'Assigning a new value to `className` replaces the entire existing class attribute. The original `text-red` class is removed.'
            }, {
                description: '`classList`', codeExamples: [
                    {description: 'HTML', code: `<p id="message" class="text-red">Hello World!</p>`},
                    {description: 'JS', code: `const element = document.getElementById("message");\n
element.classList.add("bold");\n
console.log(element.className);`}
                ], outputExample: {outputCode: `text-red bold`},
                explanation: 'The `classList.add()` method adds a new class without removing the existing class.'
            }, 
        ]}, {definition: '**Important:** Use `classList` when you need to manipulate individual classes. Use `className` when you want to retrieve or replace the entire class attribute.'}]
    }, {
        title: 'Complete Example: Manipulating DOM Element Classes', definition: '**Scenario:** A user clicks a button to change the appearance of a paragraph by adding or removing a CSS class.', lists: [
            {header: 'Step 1: HTML structure', example: {codeExample: {code: `<!DOCTYPE html>
<html>
<head>
    <title>DOM Element Classes</title>
</head>
<body>
    <p id="message" class="normal">\n        Hello World!\n    </p>\n
    <button onclick="changeStyle()">\n        Change Style\n    </button>\n
    <script src="script.js"></script>
</body>
</html>`}}}, 
            {header: 'Step 2: CSS styling', example: {codeExample: {code: `.normal {
    color: black;
}

.highlight {
    color: blue;
    font-weight: bold;
    font-size: 24px;
}`}}}, 
            {header: 'Step 3: JavaScript code', example: {codeExample: {code: `function changeStyle() {
    const message = document.getElementById("message");
    message.classList.toggle("highlight");
}`}}}, 
            {header: 'Step 4: Expected output', example: {outputExample: {outputHTML: <DemoClasses/>, explanations: [
                '`getElementById("message")` selects the paragraph.',
                '`classList.toggle("highlight")` checks whether the `highlight` class exists.',
                'If it does not exist, JavaScript adds it.',
                'If it already exists, JavaScript removes it.',
                'CSS automatically applies or removes the corresponding styles.'
            ]}, explanation: 'This demonstrates how JavaScript can dynamically change the appearance of HTML elements through CSS classes.'}}
        ]
    }, {
        title: 'DOM Element Classes Cheat Sheet', definition: 'Here is a quick-reference table of the important properties and methods.',
        table: {
            th: ['Method / Property', 'Syntax', 'Purpose'], td: [
                ['`classList`', '`element.classList`', 'Access element classes'],
                ['`add()`', '`element.classList.add("name")`', 'Add a class'],
                ['`remove()`', '`element.classList.remove("name")`', 'Remove a class'],
                ['`toggle()`', '`element.classList.toggle("name")`', 'Add or remove a class'],
                ['`contains()`', '`element.classList.contains("name")`', 'Check if a class exists'],
                ['`replace()`', '`element.classList.replace("old", "new")`', 'Replace a class'],
                ['`item()`', '`element.classList.item(0)`', 'Retrieve a class by index'],
                ['`length`', '`element.classList.length`', 'Count the classes'],
                ['`value`', '`element.classList.value`', 'Retrieve all classes as a string'],
                ['`forEach()`', '`element.classList.forEach(callback)`', 'Iterate through classes'],
                ['`className`', '`element.className`', 'Get or replace the entire class attribute']
            ]
        }
    }, {
        title: 'Important Reminders', definitionsOrderly: [
            'An HTML element can have multiple CSS classes.',
            'Multiple class names must be separated by spaces.',
            'JavaScript uses `classList` to manipulate individual CSS classes.',
            'The `add()` method does not duplicate an existing class.',
            'The `remove()` method does not produce an error if the specified class does not exist.',
            'The `toggle()` method adds or removes a class depending on its current state.',
            'The `contains()` method returns either `true` or `false`.',
            'The `item()` method uses zero-based indexing.',
            'The `length` property counts the number of classes, not the number of characters.',
            'CSS determines the visual appearance associated with each class.'
        ]
    }, links([
        '**MDN Web Docs – Element.classList:** [Official classList Documentation](https://developer.mozilla.org/en-US/docs/Web/API/Element/classList?utm_source=chatgpt.com)',
        '**MDN Web Docs – Element.className:** [className Property](https://developer.mozilla.org/en-US/docs/Web/API/Element/className?utm_source=chatgpt.com)',
        '**MDN Web Docs – DOMTokenList:** [DOMTokenList Documentation](https://developer.mozilla.org/en-US/docs/Web/API/DOMTokenList?utm_source=chatgpt.com)',
        '**W3Schools – HTML DOM classList:** [classList Property and Examples](https://www.w3schools.com/jsref/prop_element_classlist.asp?utm_source=chatgpt.com)'
    ])
]
/*
**Conclusion:** DOM Element Classes allow JavaScript to dynamically manage the CSS classes of HTML elements. The `classList` property and its methods, such as `add()`, `remove()`, `toggle()`, `contains()`, and `replace()`, make it easier to modify webpage appearance without directly rewriting CSS styles.
**Recommended next topic:** DOM Element Attributes (`getAttribute()`, `setAttribute()`, `removeAttribute()`, and `hasAttribute()`). These complement DOM Element Classes and are commonly used in JavaScript DOM manipulation.
*/

import React, { useState } from 'react';
import { links } from "../../../../components/Reusable";

export default function DemoClasses() {
    const [isHighlighted, setIsHighlighted] = useState<boolean>(false);
    const normalStyle: React.CSSProperties = { color: 'black' };
    const highlightStyle: React.CSSProperties = { color: 'blue', fontWeight: 'bold', fontSize: '24px' };
  
    const changeStyle = () => setIsHighlighted((prev) => !prev);
  
    return <div>
        <p style={isHighlighted ? { ...normalStyle, ...highlightStyle } : normalStyle}>Hello World!</p>
        <button onClick={changeStyle}>Change Style</button>
    </div>;
}
