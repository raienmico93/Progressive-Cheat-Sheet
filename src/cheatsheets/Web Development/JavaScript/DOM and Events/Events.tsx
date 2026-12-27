import { type Components } from "../../../../components/Documentation"
import { keyTakeways, links } from "../../../../components/Reusable";

export const DOMEvents: Components[] = [
    {
        title: 'What are DOM Events?', definitions: [
            '**DOM Events (Document Object Model Events)** are actions or occurrences that happen within a web page or browser and can be detected and handled using JavaScript.',
            'An event allows a web page to respond to user interactions or browser activities. These interactions may include clicking a button, typing on a keyboard, submitting a form, moving a mouse, or loading a webpage.',
            'For example, when a user clicks a button, JavaScript can detect the click event and execute a particular function.',
            <>Purpose of DOM Events:<ul>
                <li>Make webpages interactive.</li>
                <li>Respond to user actions.</li>
                <li>Execute JavaScript functions when specific events occur.</li>
                <li>Validate form inputs.</li>
                <li>Update webpage content dynamically.</li>
                <li>Control how users interact with webpage elements.</li>
            </ul></>,
            'According to MDN Web Docs, events are signals generated when something significant happens in a system, allowing developers to execute code in response.'
        ]
    }, {
        title: 'Basic DOM Event Syntax', definition: 'There are several ways to handle DOM events using JavaScript.', lists: [{
            title: 'A. Using HTML Event Attributes (Inline Events)', definition: 'An inline event attaches an event handler directly to an HTML element using an event attribute.', example: {
                syntax: {codeSyntax: `<element event="JavaScript code">\n</element>`, explanations: [
                    '**`<element>`** - HTML element that receives the event.',
                    '**`event`** - Event attribute, such as `onclick`.',
                    '**`JavaScript code`** - Code executed when the event occurs.'
                ]}, codeExample: {code: `<button onclick="alert("Hello World!")">\n    Click Me\n</button>`, explanations: [
                    '`<button>` creates a clickable button.',
                    '`onclick` detects when the button is clicked.',
                    '`alert()` displays a popup message.',
                    '`"Hello World!"` is the message displayed.'
                ]},
                outputExample: {outputHTML: <button onClick={() => alert("Hello World!")}>Click Me</button>}
            }
        }, {
            title: 'B. Using the DOM Event Handler Property', definition: 'This method assigns a JavaScript function to an HTML element\'s event property.', example: {
                syntax: {codeSyntax: `element.onevent = functionName;`, explanations: [
                    '**`element`** - HTML element that will receive the event.',
                    '**`on`** - Prefix used in the event property name.',
                    '**`event`** - Event type, such as `click`.',
                    '**`functionName`** - Function executed when the event occurs.'
                ]}, codeExample: {code: `<button id="myButton">Click Me</button>

<script>
    let button = document.getElementById("myButton");

    button.onclick = function() {
        alert("Button Clicked!");
    };
</script>`, explanations: [
                    '`getElementById()` selects the button using its ID.',
                    '`button.onclick` assigns an event handler.',
                    '`function()` defines the code to execute.',
                    '`alert()` displays the message when the button is clicked.'
                ]}, outputExample: {outputHTML: <button onClick={() => alert("Button Clicked!")}>Click Me</button>},
                explanation: '**Important:** Assigning another function to the same `onclick` property replaces the previous handler.'
            }
        }, {
            title: 'C. Using `addEventListener()`', definitions: [
                '`addEventListener()` is a JavaScript method used to attach an event listener to an HTML element.',
                'It allows developers to execute a function whenever a particular event occurs.',
                'This is generally the recommended approach because multiple event listeners can be attached to the same element independently.'
            ], example: {
                syntax: {codeSyntax: `element.addEventListener("event", functionName);`, explanations: [
                    '**`element`** - HTML element being monitored.',
                    '**`addEventListener()`** - Method that registers an event listener.',
                    '**`"event"`** - Name of the event to detect.',
                    '**`functionName`** - Function executed when the event occurs.'
                ]}, codeExample: {code: `<button id="myButton">Click Me</button>

<script>
    let button = document.getElementById("myButton");

    button.addEventListener("click", function() {
        alert("Welcome to JavaScript!");
    });
</script>`, explanations: [
                    '`getElementById()` selects the button.',
                    '`addEventListener()` registers an event listener.',
                    '`"click"` specifies the event being monitored.',
                    '`function()` contains the instructions to execute.',
                    '`alert()` displays the message after the button is clicked.'
                ]}, outputExample: {outputHTML: <button onClick={() => alert("Welcome to JavaScript!")}>Click Me</button>}
            }
        }]
    }, {
        title: 'Common Types of DOM Events', definition: 'DOM events can be classified according to the type of interaction or browser activity they represent.', lists: [{
            title: 'A. Mouse Events', definition: 'Mouse events occur when a user interacts with webpage elements using a mouse or similar pointing device.<ul>', definitions: [
                '**`click`** - Occurs when an element is clicked.',
                '**`dblclick`** - Occurs when an element is double-clicked.',
                '**`mouseover`** - Occurs when the pointer enters an element or one of its descendants.',
                '**`mouseout`** - Occurs when the pointer leaves an element or one of its descendants.',
                '**`mousedown`** - Occurs when a mouse button is pressed. ',
                '**`mouseup`** - Occurs when a mouse button is released.',
                '**`mousemove`** - Occurs when the pointer moves over an element.'
            ], example: {
                codeExample: {code: `<button id="btn">Click Me</button>

<script>
    document.getElementById("btn")
        .addEventListener("click", function() {
            document.body.style.backgroundColor = "lightblue";
        });
</script>`, explanations: [
                    '`click` detects the button click.',
                    '`document.body` selects the webpage body.',
                    '`style.backgroundColor` changes the background color.',
                    '`"lightblue"` specifies the new background color.'
                ]}, outputExample: {explanation: 'When the user clicks the button, the webpage background changes to light blue.'}
            }
        }, {
            title: 'B. Keyboard Events', definition: 'Keyboard events occur when a user presses or releases a key on the keyboard.', definitions: [
                '**`keydown`** - Occurs when a keyboard key is pressed down.',
                '**`keyup`** - Occurs when a keyboard key is released.',
                '**`keypress`** - Legacy event for character-producing key presses; deprecated and should generally be avoided.'
            ], example: {
                codeExample: {code: `<input type="text" id="username" placeholder="Type something">

<p id="output"></p>

<script>
    let input = document.getElementById("username");
    let output = document.getElementById("output");

    input.addEventListener("keydown", function(event) {
        output.textContent = "You pressed: " + event.key;
    });
</script>`, explanations: [
                    '`keydown` detects when a key is pressed.',
                    '`event` represents the event object.',
                    '`event.key` identifies the key that was pressed.',
                    '`textContent` displays the result inside the paragraph.'
                ]}, outputExample: {description: '**Sample input:** The user presses the letter `A`.', outputHTML: <>You pressed: a</>}
            }
        }, {
            title: 'C. Form Events', definition: 'Form events occur when users interact with HTML form elements, such as text fields, dropdown menus, checkboxes, and submit buttons.', definitions: [
                '**`submit`** - Occurs when a form is submitted.',
                '**`input`** - Occurs when the value of an input element changes through user interaction.',
                '**`change`** - Occurs when a form control\'s value is committed as a change.',
                '**`focus`** - Occurs when an element receives focus.',
                '**`blur`** - Occurs when an element loses focus.',
                '**`reset`** - Occurs when a form is reset.'
            ], example: {
                codeExample: {code: `<form id="myForm">
    <input type="text" id="name"
           placeholder="Enter your name">

    <button type="submit">Submit</button>
</form>

<p id="result"></p>

<script>
    document.getElementById("myForm")
        .addEventListener("submit", function(event) {

            event.preventDefault();

            let name = document.getElementById("name").value;

            document.getElementById("result").textContent =
                "Welcome, " + name + "!";
        });
</script>`, explanations: [
                    '`submit` detects when the form is submitted.',
                    '`event.preventDefault()` prevents the browser\'s default form submission behavior.',
                    '`.value` retrieves the user\'s input.',
                    '`textContent` displays the personalized welcome message.'
                ]}, outputExample: {description: '**Sample input:** Enter your name: John', outputHTML: <>Welcome, John!</>}
            }
        }, {
            title: 'D. Window and Document Events', definition: 'Window and document events occur when browser or webpage activities take place, such as loading a page, scrolling, or resizing a browser window.', definitions: [
                '**`load`** - Occurs when the page and its dependent resources have finished loading.',
                '**`DOMContentLoaded`** - Occurs when the HTML document has been fully parsed and deferred scripts have executed.',
                '**`resize`** - Occurs when the browser window is resized.',
                '**`scroll`** - Occurs when the document or an element is scrolled.',
                '**`beforeunload`** - Occurs when the page is about to be unloaded.'
            ], example: {
                codeExample: {code: `<script>
    window.addEventListener("load", function() {
        console.log("Page successfully loaded!");
    });
</script>`, explanations: [
                    '`window` represents the browser window.',
                    '`addEventListener()` registers the event listener.',
                    '`load` detects when the page and its dependent resources finish loading.',
                    '`console.log()` displays a message in the browser developer console.'
                ]}, outputExample: {description: 'Browser console', outputCode: 'Page successfully loaded!'}
            }
        }, {
            title: 'E. Clipboard Events', definition: 'Clipboard events occur when users copy, cut, or paste content.', definitions: [
                '**`copy`** - Occurs when content is copied.',
                '**`cut`** - Occurs when content is cut.',
                '**`paste`** - Occurs when content is pasted.'
            ], example: {
                codeExample: {code: `<input type="text" id="textBox"
       value="Hello World">

<p id="result"></p>

<script>
    document.getElementById("textBox")
        .addEventListener("copy", function() {
            document.getElementById("result").textContent =
                "Text copied!";
        });
</script>`, explanations: [
                    '`copy` detects a copy operation.',
                    'The event listener executes the assigned function.',
                    '`textContent` displays a confirmation message.',
                ]}, outputExample: {description: 'When the user copies the text inside the input field', outputHTML: <>Text copied!</>}
            }
        }]
    }, {
        title: 'Event Object', definitions: [
            'An Event Object is an object automatically passed to an event handler when an event occurs. It contains information about the event, including the target element, event type, and other event-related properties.',
            'The event object is commonly represented by the variable `event`, `e`, or `evt`.'
        ], example: {
            syntax: {codeSyntax: `element.addEventListener("event", function(event) {
    // Access event information
});`, explanations: [
                '**`event.type`** - Returns the event type.',
                '**`event.target`** - Identifies the element where the event originated.',
                '**`event.currentTarget`** - Identifies the element whose event listener is currently executing.',
                '**`event.key`** - Returns the keyboard key involved in a keyboard event.',
                '**`event.clientX`** - Returns the horizontal mouse position relative to the viewport.',
                '**`event.clientY`** - Returns the vertical mouse position relative to the viewport.  ',
                '**`event.defaultPrevented`** - Indicates whether the event\'s default action was prevented. '
            ]}, codeExample: {code: `<button id="btn">Click Me</button>

<script>
    document.getElementById("btn")
        .addEventListener("click", function(event) {
            console.log(event.type);
            console.log(event.target);
        });
</script>`, explanations: [
                '`event.type` identifies the event as a click.',
                '`event.target` identifies the button that was clicked.',
                '`console.log()` displays the event information in the browser console.',
            ]}, outputExamples: [
                {outputHTML: <button id="btn">Click Me</button>},
                {description: 'browser console', outputCode: `click\n<button id="btn">Click Me</button>`}
            ]
        }
    }, {
        title: 'Event Propagation', definitions: [
            'Event propagation is the process through which an event travels through the DOM tree when an event occurs on an element.',
            <>There are three event propagation phases:<ul>
                <li><b>A. Capturing Phase</b> - The event travels from the outermost ancestor element toward the target element.</li>
                <li><b>B. Target Phase</b> - The event reaches the actual element where the event originated.</li>
                <li><b>C. Bubbling Phase</b> - The event travels from the target element back toward its ancestor elements.</li>
            </ul></>
        ], example: {
            codeExample: {description: 'Event Bubbling', code: `<div id="parent">
    Parent
    <button id="child">Click Me</button>
</div>

<script>
    document.getElementById("parent")
        .addEventListener("click", function() {
            console.log("Parent clicked");
        });

    document.getElementById("child")
        .addEventListener("click", function() {
            console.log("Child clicked");
        });
</script>`, explanations: [
                'The button is the child element.',
                'The `div` is the parent element.',
                'The button\'s click handler executes first.',
                'The event then bubbles upward to the parent.',
                'Therefore, the parent handler executes second.'
            ]}, outputExample: {description: 'Output when the button is clicked', outputCode: `Child clicked\nParent clicked`},
            explanation: 'By default, `addEventListener()` registers listeners for the bubbling phase unless capturing is specified.'
        }
    }, {
        title: 'Important DOM Event Methods', lists: [{
            title: 'A. `preventDefault()`', definition: 'Prevents the browser from performing an event\'s default action, provided the event is cancelable.', 
            example: {
                syntax: {codeSyntax: `event.preventDefault();`},
                codeExample: {code: `<a href="https://example.com" id="link">
    Visit Website
</a>

<script>
    document.getElementById("link")
        .addEventListener("click", function(event) {
            event.preventDefault();

            alert("Navigation prevented!");
        });
</script>`}, 
                outputExample: {outputHTML: <a onClick={(e) => {e?.preventDefault(); alert("Navigation prevented");}}>Visit Website</a>},
                explanation: 'Normally, clicking the link navigates to another webpage. The `preventDefault()` method cancels that default navigation, allowing the JavaScript alert to appear instead.'
            }
        }, {
            title: 'B. `stopPropagation()`', definition: 'Prevents an event from continuing to propagate to other elements along the event propagation path.', 
            example: {
                syntax: {codeSyntax: `event.stopPropagation();`},
                codeExample: {code: `<div id="parent">
    <button id="child">Click Me</button>
</div>

<script>
    document.getElementById("parent")
        .addEventListener("click", function() {
            alert("Parent clicked");
        });

    document.getElementById("child")
        .addEventListener("click", function(event) {
            event.stopPropagation();

            alert("Child clicked");
        });
</script>`}, 
                outputExample: {outputHTML: <div id="parent" onClick={() => alert('Parent clicked')}>
        <button id="child" onClick={(event) => { event.stopPropagation(); alert('Child clicked'); }}>
            Click Me
        </button>
    </div>}, explanations: [
                    'Clicking the button triggers the child event handler.',
                    '`stopPropagation()` stops the event from bubbling to the parent.',
                    'Therefore, only `Child clicked` appears.'
                ]
            }
        }, {
            title: 'C. `removeEventListener()`', definition: 'Removes an event listener previously registered using `addEventListener()`.', 
            example: {
                syntax: {codeSyntax: `element.removeEventListener("event", functionName);`},
                codeExample: {code: `<button id="btn">Click Me</button>

<script>
    let button = document.getElementById("btn");

    function greet() {
        alert("Hello!");
    }

    button.addEventListener("click", greet);

    button.removeEventListener("click", greet);
</script>`}, 
                outputExample: {explanation: 'Clicking the button produces no alert.'}, explanations: [
                    'The event listener is removed before the user clicks the button. Therefore, the `greet()` function is no longer executed by that listener.',
                    '**Important:** The function reference and event type must match the ones used when registering the listener.'
                ]
            }
        }]
    }, {
        title: 'Advanced `addEventListener()` Syntax', definition: 'The `addEventListener()` method also accepts an optional third parameter called `options`.', 
        example: {
            syntax: {codeSyntax: `element.addEventListener("event", callback, options);`, explanations: [
                '**`capture`** - Determines whether the listener executes during the capturing phase.',
                '**`once`** - Executes the listener only once, then automatically removes it.',
                '**`passive`** - Indicates that the listener will not call `preventDefault()`.'
            ]}, codeExample: {description: 'Using `once`', code: `<button id="btn">Click Me</button>

<script>
    document.getElementById("btn")
        .addEventListener("click", function() {
            alert("This message appears once!");
        }, { once: true });
</script>`}, 
            outputExample: {explanations: [
                'First click: Displays `This message appears once!`',
                'Second click: No alert appears.'
            ]}, explanation: 'The `{ once: true }` option automatically removes the event listener after its first execution.'
        }
    }, {
        title: 'DOM Events Cheat Sheet / Quick Reference', definition: 'This table summarizes the most important DOM event names, methods, and properties.', table: {
            th: ['Category', 'Event / Method', 'Purpose'], td: [
                ['Mouse', '`click`', 'Detects a click.'],
                ['Mouse', '`dblclick`', 'Detects a double-click.'],
                ['Mouse', '`mouseover`', 'Detects pointer entry.'],
                ['Mouse', '`mouseout`', 'Detects pointer exit.'],
                ['Mouse', '`mousemove`', 'Detects pointer movement.'],
                ['Keyboard', '`keydown`', 'Detects key press.'],
                ['Keyboard', '`keyup`', 'Detects key release.'],
                ['Form', '`submit`', 'Detects form submission.'],
                ['Form', '`input`', 'Detects input changes.'],
                ['Form', '`change`', 'Detects committed changes.'],
                ['Form', '`focus`', 'Detects element focus.'],
                ['Form', '`blur`', 'Detects loss of focus.'],
                ['Window', '`load`', 'Detects completed page-resource loading.'],
                ['Window', '`resize`', 'Detects window resizing.'],
                ['Window', '`scroll`', 'Detects scrolling.'],
                ['Clipboard', '`copy`', 'Detects copying.'],
                ['Clipboard', '`cut`', 'Detects cutting.'],
                ['Clipboard', '`paste`', 'Detects pasting.'],
                ['Method', '`addEventListener()`', 'Registers an event listener.'],
                ['Method', '`removeEventListener()`', 'Removes an event listener.'],
                ['Method', '`preventDefault()`', 'Prevents a default action.'],
                ['Method', '`stopPropagation()`', 'Stops event propagation.'],
                ['Property', '`event.type`', 'Returns event type.'],
                ['Property', '`event.target`', 'Returns the originating element.'],
                ['Property', '`event.key`', 'Returns the keyboard key.']
            ]
        }
    }, {
        title: 'Differences Between DOM Event Handling Methods', table: {
            th: ['Feature', 'Inline Event', 'Event Handler Property', '`addEventListener()`'], td: [
                ['Syntax', '`onclick="..."`', '`element.onclick`', '`addEventListener()`'],
                ['Location', 'HTML', 'JavaScript', 'JavaScript'],
                ['Multiple handlers', 'Not independently supported per attribute', 'One handler per event property', 'Multiple handlers supported'],
                ['Event removal', 'Remove or modify attribute', 'Set property to `null`', '`removeEventListener()`'],
                ['Recommended', 'Generally avoid', 'Suitable for simple cases', 'Generally preferred']
            ]
        }
    }, keyTakeways([
        'DOM Events allow webpages to respond to user interactions and browser activities.',
        'JavaScript handles DOM events through event handlers and event listeners.',
        '`onclick` detects mouse clicks.',
        '`keydown` and `keyup` detect keyboard interactions.',
        '`submit` detects form submissions.',
        '`addEventListener()` registers event listeners.',
        'The Event Object provides information about an event.',
        '`preventDefault()` prevents a browser\'s default action.',
        '`stopPropagation()` stops an event from continuing along its propagation path.',
        'Event propagation consists of capturing, target, and bubbling phases.',
        '`removeEventListener()` removes previously registered event listeners.'
    ]), links([
        '[MDN – Introduction to Events](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events?utm_source=chatgpt.com) — Event fundamentals and event handling.',
        '[MDN – DOM Events](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Events?utm_source=chatgpt.com) — DOM event mechanisms and propagation.',
        '[MDN – addEventListener()](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener...?utm_source=chatgpt.com) — Syntax, parameters, and options.',
        '[MDN – Event Interface](https://developer.mozilla.org/en-US/docs/Web/API/Event?utm_source=chatgpt.com) — Event object properties and methods.',
        '[MDN – Event Bubbling](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling?utm_source=chatgpt.com) — Event capturing, bubbling, and delegation.',
        '[W3C – DOM Events Specification](https://www.w3.org/TR/DOM-Level-2-Events/?utm_source=chatgpt.com) — Technical specifications for DOM event behavior.'
    ])
]
/*
{
            title: '', definition: '', 
            example: {
                syntax: {codeSyntax: ``},
                codeExample: {code: ``}, 
                outputExample: {outputHTML: <></>}
            }
        }

**Recommended next topic:** JavaScript DOM Manipulation — definitions, syntax, components, examples, outputs, and explanations. This complements DOM Events because event listeners often work together with DOM manipulation to make webpages interactive.
*/