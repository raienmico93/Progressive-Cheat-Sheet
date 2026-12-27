import { type Components } from "../../../../components/Documentation"

export const HTMLDOMRemovingElements: Components[] = [
    {
        title: 'What is DOM Removing Elements?', definitions: [
            '**DOM Removing Elements** refers to the process of deleting HTML elements or nodes from a webpage using JavaScript and the Document Object Model (DOM).',
            'The DOM represents an HTML document as a tree structure. JavaScript can access, modify, create, and remove elements within this structure.',
            'Removing elements allows developers to dynamically update webpage content without reloading the entire page.',
            <>Examples of DOM removing operations:<ul>
                <li>Removing a paragraph from a webpage.</li>
                <li>Deleting an item from a list.</li>
                <li>Removing a button after it has been clicked.</li>
                <li>Clearing all child elements inside a container.</li>
                <li>Removing unwanted HTML content dynamically.</li>
            </ul></>,
            '**Purpose:** DOM removing methods help developers control webpage content and create interactive user interfaces.'
        ]
    }, {
        title: 'Common DOM Methods for Removing Elements', definition: 'JavaScript provides several methods for removing elements and nodes.', table: {
            th: ['Method', 'Definition'], td: [
                ['`remove()`', 'Removes an element directly from its parent.'],
                ['`removeChild()`', 'Removes a specified child node from its parent.'],
                ['`replaceChildren()`', 'Removes existing child nodes and optionally replaces them with new content.'],
                ['`innerHTML = ""`', 'Clears all HTML content inside an element.']
            ], explanation: 'The first three are DOM methods, while `innerHTML` is a property used to modify an element\'s contents.'
        }
    }, {
        title: 'DOM Removing Methods', lists: [
            {
                title: 'A. `remove()` Method', definition: 'The `remove()` method removes a specified HTML element directly from the DOM without requiring a reference to its parent element.', example: {
                    syntax: {codeSyntax: `element.remove();`}, codeExamples: [
                        {description: 'HTML', code: `<p id="message">Hello, World!</p>\n<p>This paragraph will remain.</p>`},
                        {description: 'JS', code: `let paragraph = document.getElementById("message");\n\nparagraph.remove();`}
                    ], outputExamples: [
                        {description: 'Output before execution', outputHTML: <><p>Hello, World!</p><p>This paragraph will remain.</p></>},
                        {description: 'Output after execution', outputHTML: <p>This paragraph will remain.</p>}
                    ], explanations: [
                        '`document.getElementById("message")` selects the paragraph with the ID `message`.',
                        'The selected element is stored in the `paragraph` variable.',
                        '`paragraph.remove()` removes the selected paragraph from the DOM.',
                        'The second paragraph remains displayed because it was not selected.',
                        '**Important:** The `remove()` method does not return the removed element. Its return value is `undefined`.'
                    ]
                }
            }, {
                title: 'B. `removeChild()` Method', definitions: [
                    'The `removeChild()` method removes a specified child node from its parent element.',
                    'Unlike `remove()`, this method is called on the parent element and requires the child node as an argument.'
                ], example: {
                    syntax: {codeSyntax: `parentElement.removeChild(childElement);`, explanation: '**`childElement`** - The child node to be removed.'}, codeExamples: [
                        {description: 'HTML', code: `<ul id="myList">\n    <li>Apple</li>\n    <li>Banana</li>\n    <li>Orange</li>\n</ul>`},
                        {description: 'JS', code: `let list = document.getElementById("myList");\n\nlet item = document.getElementsByTagName("li")[1];\n\nlist.removeChild(item);`}
                    ], outputExamples: [
                        {description: 'Output before execution', outputCode: `- Apple\n- Banana\n- Orange`}, 
                        {description: 'Output after execution', outputCode: `- Apple\n- Orange`}
                    ], explanations: [
                        '`getElementById("myList")` selects the parent unordered list.',
                        '`getElementsByTagName("li")[1]` selects the second list item, which is Banana.',
                        '`list.removeChild(item)` removes Banana from the parent list.',
                        'Apple and Orange remain displayed.',
                        '**Important:** `removeChild()` returns the removed node. It also produces an error if the specified node is not actually a child of the parent.'
                    ]
                }
            }, {
                title: 'C. `replaceChildren()` Method', definitions: [
                    'The `replaceChildren()` method replaces all existing child nodes of an element with a new set of specified nodes or text.',
                    'When called without arguments, it removes all child nodes from the selected element.'
                ], examples: [{
                    syntaxes: [
                        {codeSyntax: `element.replaceChildren();`},
                        {description: 'To replace existing children', codeSyntax: `element.replaceChildren(newElement);`, explanation: '**`newElement`** - Optional replacement node or text.'}
                    ], description: 'Removing all child elements', codeExamples: [
                        {description: 'HTML', code: `<div id="container">\n    <p>First paragraph</p>\n    <p>Second paragraph</p>\n    <p>Third paragraph</p>\n</div>`},
                        {description: 'JS', code: `let container = document.getElementById("container");\n\ncontainer.replaceChildren();`}
                    ], outputExamples: [
                        {description: 'Output before execution', outputCode: `First paragraph\nSecond paragraph\nThird paragraph`}, 
                        {description: 'Output after execution', outputCode: ` `}
                    ], explanations: [
                        '`getElementById("container")` selects the parent container.',
                        '`replaceChildren()` is called without arguments.',
                        'All existing child nodes are removed.',
                        'The container remains in the webpage, but its contents become empty.'
                    ]
                }, {
                    description: 'Removing old elements and adding new content',
                    codeExample: {description: 'JS', code: `let container = document.getElementById("container");\n\ncontainer.replaceChildren("New content");`},
                    outputExample: {outputCode: `New content`}, 
                    explanation: 'The previous child elements are removed and replaced with the text `New content`.'
                }]
            }, {
                title: 'D. `innerHTML = ""` Method', definition: 'The `innerHTML` property accesses or modifies the HTML content inside an element. Assigning an empty string (`""`) removes all HTML content and child elements inside the selected element.', example: {
                    syntax: {codeSyntax: `element.innerHTML = "";`}, codeExamples: [
                        {description: 'HTML', code: `<div id="content">
    <h2>Welcome</h2>
    <p>This is a sample paragraph.</p>
    <button>Click Me</button>
</div>`},
                        {description: 'JS', code: `let content = document.getElementById("content");\n\ncontent.innerHTML = "";`}
                    ], outputExamples: [
                        {description: 'Output before execution', outputHTML: <><h2>Welcome</h2><p>This is a sample paragraph.</p><button>Click Me</button></>}, 
                        {description: 'Output after execution', outputHTML: <></>}
                    ], explanations: [
                        '`getElementById("content")` selects the container.',
                        'The selected element is stored in the `content` variable.',
                        '`innerHTML = ""` assigns an empty string to the container\'s HTML content.',
                        'All existing child elements and their content are cleared.',
                        'The parent `<div>` remains in the webpage.',
                        '**Important:** Avoid inserting untrusted user input through `innerHTML`, because it can introduce cross-site scripting (XSS) vulnerabilities. Use safer DOM methods such as `textContent` when displaying plain text.'
                    ]
                }
            }, {
                title: 'E. `parentNode.removeChild()` Method', definitions: [
                    'This technique removes an element by accessing its parent through the `parentNode` property and calling `removeChild()`.',
                    'It is useful when you have a reference to the child element but do not already have a reference to its parent.'
                ], example: {
                    syntax: {codeSyntax: `childElement.parentNode.removeChild(childElement);`, explanation: '**`childElement`** - The child node passed as the method argument.'}, codeExamples: [
                        {description: 'HTML', code: `<div>
    <p id="removeMe">Remove this paragraph.</p>
    <p>Keep this paragraph.</p>
</div>`},
                        {description: 'JS', code: `let paragraph = document.getElementById("removeMe");

paragraph.parentNode.removeChild(paragraph);`}
                    ], outputExamples: [
                        {description: 'Output before execution', outputHTML: <><p>Remove this paragraph.</p><p>Keep this paragraph.</p></>}, 
                        {description: 'Output after execution',  outputHTML: <><p>Keep this paragraph.</p></>}
                    ], explanations: [
                        '`getElementById("removeMe")` selects the paragraph.',
                        '`parentNode` accesses the paragraph\'s parent `<div>`.',
                        '`removeChild(paragraph)` removes the selected paragraph.',
                        'The remaining paragraph stays inside the `<div>`.',
                        'This is an alternative to calling `paragraph.remove()` directly.'
                    ]
                }
            }
        ]
    }, {
        title: 'Removing All Child Elements Using a Loop', definitions: [
            'A loop can repeatedly remove child nodes from a parent element until no child nodes remain.',
            'This technique is useful when you want to remove all contents individually using DOM node methods.'
        ], example: {
            syntax: {codeSyntax: `while (element.firstChild) {\n    element.removeChild(element.firstChild);\n}`}, codeExamples: [
                {description: 'HTML', code: `<ul id="fruits">
    <li>Apple</li>
    <li>Banana</li>
    <li>Orange</li>
</ul>`},
                {description: 'JS', code: `let fruits = document.getElementById("fruits");

while (fruits.firstChild) {
    fruits.removeChild(fruits.firstChild);
}`}
            ], outputExamples: [
                {description: 'Output before execution', outputHTML: <ul><li>Apple</li><li>Banana</li><li>Orange</li></ul>}, 
                {description: 'Output after execution',  outputHTML: <></>}
            ], explanations: [
                'The `fruits` variable stores the selected unordered list.',
                '`while` checks whether the list has a first child node.',
                '`removeChild()` removes the first child.',
                'The loop repeats until no child nodes remain.',
                'The `<ul>` element remains, but all its child nodes are removed.',
                '**Note:** `firstChild` includes whitespace text nodes, while `firstElementChild` selects only HTML elements.'
            ]
        }
    }, {
        title: 'Comparison of DOM Removing Methods', table: {
            th: ['Method', 'Removes', 'Requires parent reference?', 'Return value'], td: [
                ['`remove()`', 'Selected element', 'No', '`undefined`'],
                ['`removeChild()`', 'Specified child node', 'Yes', 'Removed node'],
                ['`replaceChildren()`', 'Existing child nodes', 'No additional parent reference', '`undefined`'],
                ['`innerHTML = ""`', 'HTML content and child nodes', 'No additional parent reference', 'Assignment result'],
                ['`parentNode.removeChild()`', 'Selected child node', 'Accesses parent automatically', 'Removed node'],
                ['`while` + `removeChild()`', 'All child nodes', 'Yes', 'Each removed node']
            ]
        }
    }, {
        title: 'Complete DOM Removing Elements Example', definition: '**Scenario:** A webpage displays a list of tasks. The user can click a button to remove a specific task from the list.', lists: [
            {
                title: 'Step 1: Create the HTML structure', example: {
                    codeExample: {code: `<h2>My Tasks</h2>

<ul id="taskList">
    <li id="task1">Study JavaScript</li>
    <li id="task2">Practice HTML</li>
    <li id="task3">Learn CSS</li>
</ul>

<button onclick="removeTask()">
    Remove First Task
</button>

<script src="script.js"></script>`}
                }
            }, {
                title: 'Step 2: Create the JavaScript file', example: {
                    codeExample: {code: `function removeTask() {
    let task = document.getElementById("task1");

    if (task) { task.remove(); }
}`}
                }
            }, {
                title: 'Step 3: Expected output', example: {
                    outputExample: {outputHTML: <TaskList/>, explanation: 'Remove First TaskInteractive illustration of the example. Click the button to see the DOM removal result.'},
                    explanations: [
                        'The `onclick` event calls the `removeTask()` function when the button is clicked.',
                        '`getElementById("task1")` selects the first task.',
                        'The `if (task)` condition checks whether the element exists.',
                        '`task.remove()` removes the first task from the DOM.',
                        'The other tasks remain displayed.',
                        'This demonstrates how JavaScript DOM methods can be combined with events to make webpages interactive.'
                    ]
                }
            }
        ]
    }, {
        title: 'Important DOM Properties Used in Removing Elements', definition: 'Understanding these properties makes it easier to work with DOM removal methods.', table: {
            th: ['Property', 'Definition', 'Example'], td: [
                ['`parentNode`', 'Retrieves the parent node of an element.', '`element.parentNode`'],
                ['`childNodes`', 'Retrieves all child nodes, including text and comments.', '`element.childNodes`'],
                ['`children`', 'Retrieves the child HTML elements only.', '`element.children`'],
                ['`firstChild`', 'Retrieves the first child node.', '`element.firstChild`'],
                ['`lastChild`', 'Retrieves the last child node.', '`element.lastChild`'],
                ['`firstElementChild`', 'Retrieves the first child HTML element.', '`element.firstElementChild`'],
                ['`lastElementChild`', 'Retrieves the last child HTML element.', '`element.lastElementChild`']
            ]
        }
    }, {
        title: 'Important Reminders', definitionsOrderly: [
            '`remove()` is generally the simplest method when removing a specific element.',
            '`removeChild()` is useful when working directly with parent-child relationships.',
            '`replaceChildren()` can remove all existing children or replace them with new content.',
            '`innerHTML = ""` clears the HTML contents of an element.',
            'Removing an element from the DOM does not necessarily mean that the JavaScript object immediately disappears from memory.',
            'Always check whether an element exists before attempting to remove it when its presence is uncertain.',
            'Removing a parent element also removes its descendants from the document tree.'
        ]
    }, keyTakeways([
        'DOM Removing Elements is the process of deleting HTML elements or nodes using JavaScript.',
        'The DOM allows JavaScript to manipulate webpage structures dynamically.',
        '`remove()` removes an element directly.',
        '`removeChild()` removes a specified child node from its parent.',
        '`replaceChildren()` removes existing children and optionally inserts replacements.',
        '`innerHTML = ""` clears the contents of an element.',
        '`parentNode` provides access to an element\'s parent.',
        'Loops can be used to remove multiple child nodes.',
        'JavaScript events, such as `onclick`, allow users to trigger element removal.'
    ]), links([
        '[MDN – Element: remove() Method](https://developer.mozilla.org/en-US/docs/Web/API/Element/remove?utm_source=chatgpt.com)',
        '[MDN – Node: removeChild() Method](https://developer.mozilla.org/en-US/docs/Web/API/Node/removeChild?utm_source=chatgpt.com)',
        '[MDN – Element: replaceChildren() Method](https://developer.mozilla.org/en-US/docs/Web/API/Element/replaceChildren?utm_source=chatgpt.com)',
        '[MDN – DOM Scripting Introduction](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting?utm_source=chatgpt.com)',
        '[W3Schools – HTML DOM removeChild() Method](https://www.w3schools.com/jsref/met_node_removechild.asp?utm_source=chatgpt.com)'
    ])
]
// **Suggested next topic:** DOM Replacing Elements – including `replaceWith()`, `replaceChild()`, and `replaceChildren()`, with definitions, syntax, components, examples, outputs, and explanations.

import { useState } from 'react';
import { keyTakeways, links } from "../../../../components/Reusable";

interface Task { id: string; text: string; }

export default function TaskList() {
    const [tasks, setTasks] = useState<Task[]>([
        { id: 'task1', text: 'Study JavaScript' },
        { id: 'task2', text: 'Practice HTML' },
        { id: 'task3', text: 'Learn CSS' },
    ]);
  
    const removeTask = () => setTasks((prevTasks) => prevTasks.filter((task) => task.id !== 'task1'));
  
    return (
      <div>
            <h2>My Tasks</h2>
            <ul id="taskList">
                {tasks.map((task) => (<li key={task.id} id={task.id}>{task.text}</li>))}
            </ul>
            <button onClick={removeTask}>Remove First Task</button>
      </div>
    );
}
