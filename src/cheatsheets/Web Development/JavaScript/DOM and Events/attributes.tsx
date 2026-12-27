import { type Components } from "../../../../components/Documentation"

export const HTMLDOMAttributes: Components[] = [
    {
        title: 'What is DOM Element Attributes?', definitions: [
            '**DOM Element Attributes** are properties or characteristics specified in an HTML element\'s opening tag. They provide additional information about an element, define its behavior, identify it, or control how it is displayed and interacted with.',
            'In JavaScript, DOM (Document Object Model) methods allow developers to access, retrieve, add, modify, and remove HTML attributes dynamically.',
            'JavaScript can access and modify these attributes using DOM methods.',
            <>Main purpose of DOM Element Attributes:<ol>
                <li>Identify HTML elements.</li><li>Retrieve existing attribute values.</li><li>Add new attributes.</li>
                <li>Modify existing attributes.</li><li>Remove unnecessary attributes.</li><li>Control element behavior and configuration.</li>
            </ol></>
        ], example: {
            codeExample: {code: `<input type="text" id="username" placeholder="Enter your name">`}, explanations: [
                'The attributes in this HTML element are: type, id, and placeholder',
                '`type="text"` – Specifies the type of input field.',
                '`id="username"` – Gives the element a unique identifier.',
                '`placeholder="Enter your name"` – Displays a hint inside the input field.'
            ]
        }
    }, {
        title: 'Types of HTML Element Attributes', definition: 'HTML attributes can be classified according to their purpose.', lists: [
            {
                title: 'A. Global Attributes', definition: 'Attributes that can be used on most HTML elements.', example: {
                    codeExample: {code: `<p id="message"
   class="notice"
   title="Important information">
    Welcome to JavaScript!
</p>`},
                    outputExample: {outputHTML: <p>Welcome to JavaScript!</p>}, 
                    explanation: 'The paragraph has an ID, a CSS class, and a title attribute.'
                }, table: {
                    th: ['Attribute', 'Description'], td: [
                        ['`id`', 'Assigns a unique identifier.'],
                        ['`class`', 'Assigns one or more CSS classes.'],
                        ['`style`', 'Defines inline CSS styles.'],
                        ['`title`', 'Provides additional information, often shown as a tooltip.'],
                        ['`hidden`', 'Hides an element.'],
                        ['`tabindex`', 'Controls keyboard focus order.']
                    ]
                }
            }, {
                title: 'B. Specific Element Attributes', definition: 'Attributes designed for particular HTML elements.', example: {
                    codeExample: {code: `<a href="https://example.com">
    Visit Website
</a>`},
                    outputExample: {outputHTML: <p>Visit Website</p>}, 
                    explanation: 'The text becomes a clickable hyperlink that points to the specified URL.'
                }, table: {
                    th: ['Element', 'Attribute', 'Purpose'], td: [
                        ['`<a>`', '`href`', 'Specifies a hyperlink destination.'],
                        ['`<img>`', '`src`', 'Specifies an image source.'],
                        ['`<img>`', '`alt`', 'Provides alternative text.'],
                        ['`<input>`', '`type`', 'Specifies the input type.'],
                        ['`<input>`', '`placeholder`', 'Displays input guidance.'],
                        ['`<form>`', '`action`', 'Specifies where form data is submitted.'],
                        ['`<form>`', '`method`', 'Specifies the HTTP submission method.'],
                        ['`<button>`', '`disabled`', 'Disables the button.']
                    ]
                }
            }, {
                title: 'C. Custom Data Attributes (`data-*`)', definition: 'Custom attributes beginning with `data-` allow developers to store additional information directly in HTML elements.', example: {
                    codeExamples: [{code: `<div id="student"\n     data-name="John"\n     data-age="20">\n</div>`, explanations: [
                        <>The element contains two custom data attributes:<ul><li>`data-name`</li><li>`data-age`</li></ul></>,
                        'JavaScript can retrieve these values through the `dataset` property.'
                    ]}, {
                        code: `const student = document.getElementById("student");\n
console.log(student.dataset.name);
console.log(student.dataset.age);`
                    }],
                    outputExample: {outputCode: `John\n20`}, 
                    explanation: 'The `dataset` property provides access to an element\'s `data-*` attributes. The `data-name` attribute becomes `dataset.name`, while `data-age` becomes `dataset.age`.'
                }
            }
        ]
    }, {
        title: 'DOM Element Attribute Methods', definition: 'The following are the most important JavaScript methods used to manipulate HTML attributes.', lists: [
            {
                title: 'A. `getAttribute()` – Retrieve an Attribute Value', definition: 'The `getAttribute()` method retrieves the value of a specified attribute from an HTML element.', example: {
                    syntax: {codeSyntax: `element.getAttribute(attributeName);`, explanation: '**attributeName** - Name of the attribute to retrieve.'}, 
                    codeExample: {code: `<p id="message" class="welcome">
    Hello World!
</p>

<script>
    const element = document.getElementById("message");

    const result = element.getAttribute("class");

    console.log(result);
</script>`},
                    outputExample: {outputCode: `welcome`, explanations: [
                        '`document.getElementById("message")` selects the paragraph.',
                        '`getAttribute("class")` retrieves its class attribute.',
                        'The returned value is stored in `result`.',
                        '`console.log()` displays the result.'
                    ]}, explanation: 'If the specified attribute does not exist, `getAttribute()` returns `null`.'
                }
            }, {
                title: 'B. `setAttribute()` – Add or Modify an Attribute', definition: 'The `setAttribute()` method adds a new attribute to an HTML element or changes the value of an existing attribute.', example: {
                    syntax: {codeSyntax: `element.setAttribute(attributeName, value);`, explanations: [
                        '**`attributeName`** - Name of the attribute.',
                        '**`value`** - New value assigned to the attribute.'
                    ]}, codeExample: {code: `<p id="message">
    Hello World!
</p>

<script>
    const element = document.getElementById("message");

    element.setAttribute("class", "highlight");

    console.log(element.getAttribute("class"));
</script>`},
                    outputExample: {description: 'Resulting HTML', outputCode: `<p id="message" class="highlight">
    Hello World!
</p>`}, 
                    explanations: [
                        'The paragraph is selected using `getElementById()`.',
                        '`setAttribute()` assigns the class attribute.',
                        'The class attribute is now `highlight`.',
                        '`getAttribute()` retrieves the updated value.',
                        'If the attribute already exists, its value is updated instead of creating a duplicate.'
                    ]
                }
            }, {
                title: 'C. `removeAttribute()` – Remove an Attribute', definition: 'The `removeAttribute()` method removes a specified attribute from an HTML element.', example: {
                    syntax: {codeSyntax: `element.removeAttribute(attributeName);`, explanation: '**`attributeName`** - Name of the attribute to remove.'},
                    codeExample: {code: `<button id="submit" disabled>
    Submit
</button>

<script>
    const button = document.getElementById("submit");

    button.removeAttribute("disabled");

    console.log(button.hasAttribute("disabled"));
</script>`},
                    outputExamples: [{outputCode: `false`}, {description: 'Resulting HTML', outputCode: `<button id="submit">
    Submit
</button>`}], 
                    explanations: [
                        'JavaScript selects the button.',
                        '`removeAttribute("disabled")` removes its disabled attribute.',
                        '`hasAttribute()` checks whether the attribute still exists.',
                        'The result is `false` because the attribute has been removed.'
                    ]
                }
            }, {
                title: 'D. `hasAttribute()` – Check Whether an Attribute Exists', definition: 'The `hasAttribute()` method checks whether an HTML element contains a specified attribute. It returns a Boolean value (`true` or `false`).', example: {
                    syntax: {codeSyntax: `element.hasAttribute(attributeName);`, explanation: '**`attributeName`** - Name of the attribute being checked.'}, 
                    codeExample: {code: `<input id="username" type="text" required>

<script>
    const input = document.getElementById("username");

    const result = input.hasAttribute("required");

    console.log(result);
</script>`},
                    outputExample: {outputCode: `true`}, explanations: [
                        'JavaScript selects the input element.',
                        '`hasAttribute("required")` checks whether the `required` attribute exists.',
                        'Since the attribute is present, the method returns `true`.',
                        'If the attribute does not exist, it returns `false`.'
                    ]
                }
            }, {
                title: 'E. `toggleAttribute()` – Add or Remove an Attribute', definition: 'The `toggleAttribute()` method adds an attribute if it does not exist or removes it if it already exists.', example: {
                    syntaxes: [
                        {codeSyntax: `element.toggleAttribute(attributeName);`}, 
                        {description: 'An optional second parameter can force the attribute to be added or removed', 
                            codeSyntax: `element.toggleAttribute(attributeName, force);`, explanations: [
                        '**`attributeName`** - Name of the attribute.',
                        '**`force`** - Optional Boolean value that forces addition (`true`) or removal (`false`).'
                    ]}], codeExample: {code: `<button id="submit">
    Submit
</button>

<script>
    const button = document.getElementById("submit");

    button.toggleAttribute("disabled");

    console.log(button.hasAttribute("disabled"));
</script>`},
                    outputExamples: [
                        {outputCode: `true`},
                        {description: 'Resulting HTML', outputCode: `<button id="submit" disabled>\n    Submit\n</button>`}
                    ], 
                    explanations: [
                        'Initially, the button does not have a `disabled` attribute.',
                        '`toggleAttribute("disabled")` adds the attribute.',
                        '`hasAttribute()` checks whether it exists.',
                        'The result is `true`.',
                        'If the same toggle operation is executed again, the attribute will be removed.'
                    ]
                }
            }, {
                title: 'F. `getAttributeNames()` – Retrieve All Attribute Names', definition: 'The `getAttributeNames()` method returns an array containing the names of all attributes belonging to an HTML element.', example: {
                    syntax: {codeSyntax: `element.getAttributeNames();`}, 
                    codeExample: {code: `<input id="username"
       type="text"
       placeholder="Enter username">

<script>
    const input = document.getElementById("username");

    const attributes = input.getAttributeNames();

    console.log(attributes);
</script>`},
                    outputExample: {outputCode: `["id", "type", "placeholder"]`}, 
                    explanation: 'The method retrieves the names of all three attributes assigned to the input element and returns them as an array.'
                }
            }, {
                title: 'G. `getAttributeNode()` – Retrieve an Attribute Node', definition: 'The `getAttributeNode()` method retrieves an attribute as an `Attr` object rather than returning only its value.', example: {
                    syntax: {codeSyntax: `element.getAttributeNode(attributeName);`}, 
                    codeExample: {code: `<p id="message" class="welcome">
    Hello World!
</p>

<script>
    const element = document.getElementById("message");

    const attribute = element.getAttributeNode("class");

    console.log(attribute.name);
    console.log(attribute.value);
</script>`},
                    outputExample: {outputCode: `class\nwelcome`}, 
                    explanations: [
                        '`getAttributeNode("class")` retrieves the class attribute as an `Attr` object.',
                        '`attribute.name` retrieves its name.',
                        '`attribute.value` retrieves its value.',
                        'Use `getAttribute()` when you only need the attribute value. Use `getAttributeNode()` when you need the attribute object itself.'
                    ]
                }
            }
        ]
    }, {
        title: 'DOM Element Attribute Syntax Summary', definition: 'This table provides a quick reference to the most commonly used attribute methods.', table: {
            th: ['Method', 'Syntax', 'Purpose'], td: [
                ['`getAttribute()`', '`element.getAttribute("id")`', 'Retrieves an attribute value.'],
                ['`setAttribute()`', '`element.setAttribute("id", "demo")`', 'Adds or modifies an attribute.'],
                ['`removeAttribute()`', '`element.removeAttribute("id")`', 'Removes an attribute.'],
                ['`hasAttribute()`', '`element.hasAttribute("id")`', 'Checks attribute existence.'],
                ['`toggleAttribute()`', '`element.toggleAttribute("hidden")`', 'Adds or removes an attribute.'],
                ['`getAttributeNames()`', '`element.getAttributeNames()`', 'Retrieves all attribute names.'],
                ['`getAttributeNode()`', '`element.getAttributeNode("id")`', 'Retrieves an attribute object.'],
                ['`dataset`', '`element.dataset.name`', 'Retrieves a custom data attribute.']
            ]
        }
    }, {
        title: 'DOM Attributes vs. DOM Properties', definitions: [
            'An important concept in JavaScript is the difference between an **HTML attribute** and a **DOM property**.',
            '**HTML attribute:** The value specified in the HTML markup.',
            '**DOM property:** A property exposed by the JavaScript DOM object representing an HTML element.'
        ], examples: [{
            codeExamples: [
                {description: 'HTML', code: `<input id="username" value="John">`},
                {description: 'JS', code: `const input = document.getElementById("username");

console.log(input.getAttribute("value"));
console.log(input.value);`}
            ], outputExample: {outputCode: `John\nJohn`}, 
            explanation: 'Initially, both values are the same.'
        }, {
            description: 'However, if the user changes the input', codeExample: {
                description: 'JS', code: `input.value = "Michael";

console.log(input.getAttribute("value"));
console.log(input.value);`},
            outputExample: {outputCode: `John\nMichael`}, explanations: [
                '`getAttribute("value")` retrieves the original HTML attribute value.',
                '`input.value` retrieves the current value of the input element.',
                'Changing the DOM property does not necessarily change the original HTML attribute.',
                'This distinction is particularly important when working with forms and user input.'
            ]
        }]
    }, {
        title: 'Complete DOM Element Attribute Example', definition: '**Scenario:** Create a webpage that allows a user to change an HTML element\'s attributes using JavaScript.', lists: [
            {
                header: 'Step 1: Create the HTML structure', example: {
                    codeExample: {description: 'index.html', code: `<!DOCTYPE html>
<html>
<head>
    <title>DOM Attributes</title>
</head>
<body>

    <h2 id="heading">Welcome!</h2>

    <button onclick="changeAttribute()">
        Change Attribute
    </button>

    <button onclick="removeAttributeDemo()">
        Remove Attribute
    </button>

    <script src="script.js"></script>

</body>
</html>`}
                }
            }, {
                header: 'Step 2: Create the JavaScript code', example: {
                    codeExample: {description: 'script.js', code: `function changeAttribute() {
    const heading = document.getElementById("heading");

    heading.setAttribute("class", "highlight");

    console.log(heading.getAttribute("class"));
}

function removeAttributeDemo() {
    const heading = document.getElementById("heading");

    heading.removeAttribute("class");

    console.log(heading.hasAttribute("class"));
}`}
                }
            }, {
                header: 'Step 3: Expected outputs', example: {
                    outputExamples: [
                        {description: 'Initial Page', outputHTML: <DomAttributesDemo/>}, 
                        {description: 'After clicking Change Attribute', outputCode: `highlight`},
                        {description: 'Resulting HTML', outputCode: `<h2 id="heading" class="highlight">
    Welcome!
</h2>`}, 
                        {description: 'After clicking Remove Attribute', outputCode: `false`},
                        {description: 'Resulting HTML', outputCode: `<h2 id="heading">
    Welcome!
</h2>`},
                    ], explanations: [
                        '`getElementById()` selects the heading element.',
                        '`setAttribute()` adds the class attribute.',
                        '`getAttribute()` retrieves the class value.',
                        '`removeAttribute()` removes the class attribute.',
                        '`hasAttribute()` verifies that the class attribute no longer exists.',
                        'This example demonstrates how JavaScript can dynamically manipulate HTML attributes without manually editing the HTML document.'
                    ]
                }
            }
        ]
    }, {
        title: 'Practical Applications of DOM Element Attributes', definition: 'DOM attribute manipulation is useful in many web development situations.', table: {
            th: ['Application', 'Attribute methods', 'Example'], td: [
                ['Form validation', '`hasAttribute()`', 'Check if an input is required.'],
                ['Dynamic styling', '`setAttribute()`', 'Assign a CSS class.'],
                ['Button control', '`toggleAttribute()`', 'Enable or disable a button.'],
                ['Image manipulation', '`getAttribute()`', 'Retrieve an image source.'],
                ['HTML modification', '`removeAttribute()`', 'Remove a disabled attribute.'],
                ['Custom information', '`dataset`', 'Retrieve student information.'],
                ['Element inspection', '`getAttributeNames()`', 'List all element attributes.']
            ]
        }
    }, keyTakeways([
        'DOM Element Attributes provide additional information and configuration to HTML elements.', 'HTML attributes are written inside an element\'s opening tag.',
        'JavaScript can access and manipulate attributes through the DOM.', '`getAttribute()` retrieves an attribute value.',
        '`setAttribute()` adds or modifies an attribute.', '`removeAttribute()` removes an attribute.',
        '`hasAttribute()` checks whether an attribute exists.', '`toggleAttribute()` switches an attribute between present and absent.',
        '`getAttributeNames()` retrieves all attribute names.', '`dataset` accesses custom `data-*` attributes.',
        'HTML attributes and DOM properties are related but are not always identical.'
    ]), links([
        '[WHATWG – DOM Standard](https://dom.spec.whatwg.org/?source=:so:ch:or:dg::::+:ow:lp:cpo::\&utm_source=chatgpt.com) — Official DOM specification.',
        '[MDN – getAttribute()](https://developer.mozilla.org/en-US/docs/Web/API/Element/getAttribute?utm_source=chatgpt.com) — Retrieving attribute values.',
        '[MDN – setAttribute()](https://developer.mozilla.org/en-US/docs/Web/API/Element/setAttribute?utm_source=chatgpt.com) — Adding and modifying attributes.',
        '[MDN – removeAttribute()](https://developer.mozilla.org/en-US/docs/Web/API/Element/removeAttribute?utm_source=chatgpt.com) — Removing attributes.',
        '[MDN – toggleAttribute()](https://developer.mozilla.org/en-US/docs/Web/API/Element/toggleAttribute?utm_source=chatgpt.com) — Toggling attributes.',
        '[MDN – Attribute Reflection](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Reflected_attributes?utm_source=chatgpt.com) — Understanding attributes and DOM properties.'
    ])
]

import { useState } from 'react';
import { keyTakeways, links } from "../../../../components/Reusable";

export default function DomAttributesDemo() {
    // Store the class attribute in React state instead of manipulating the DOM directly
    const [headingClass, setHeadingClass] = useState<string | undefined>(undefined);

    const changeAttribute = () => {
        const newClass = 'highlight';
        setHeadingClass(newClass);
        console.log(newClass);   // Equivalent to getAttribute("class")
    };

    const removeAttributeDemo = () => {
        setHeadingClass(undefined);
        console.log(false);      // Equivalent to hasAttribute("class")
    };

    return (
        <div>
            <h2 id="heading" className={headingClass}>Welcome!</h2>
            <button onClick={changeAttribute}>Change Attribute</button>
            <button onClick={removeAttributeDemo}>Remove Attribute</button>
        </div>
    );
}

// **Suggested next topic:** DOM Element Properties and DOM Manipulation Methods. These concepts build on attributes and help you understand how JavaScript interacts with HTML elements dynamically.