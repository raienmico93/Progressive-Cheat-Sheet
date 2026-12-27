import { type Components } from "../../../../components/Documentation"

export const EventObjects: Components[] = [
    {
        title: "Common Properties", lists: [
            {
                title: "", definition: ""
            }
        ]
    }
]

/*
General / Universal PropertiesbubblescancelablecurrentTargetdefaultPreventedeventPhaseisTrustedtargettimeStamptypeview
Mouse EventsaltKey (Mouse)buttonbuttonsclientXclientYctrlKey (Mouse)metaKey (Mouse)offsetXoffsetYpageXpageYrelatedTarget (shared)screenXscreenYshiftKey (Mouse)which (Mouse)
Keyboard EventsaltKey (Key)charCodecodectrlKey (Key)keykeyCodelocationmetaKey (Key)shiftKey (Key)which (Key)
Wheel EventsdeltaModedeltaXdeltaYdeltaZTouch EventstargetTouchestouches
Animation EventsanimationNameelapsedTime (shared/animation)Input, Media, & Other PropertiesdatadetailinputTypenewURLoldURLpersistedpropertyName
*/

export const EventObjectCommonTypes: Components[] = [
    {
        title: "event.type", definitions: [
            `The event.type property is a string that tells you the name of the event that just happened, such as "click", "keydown", or "submit".`,
            `You use it inside an event function to check which action took place.`
        ], example: {
            codeExamplesWithButtons: [
                {description: "JS", code: `function eventType(event) {\n    alert("Event Type: " + event.type);\n}\n
const button1 = document.querySelector('#actionBtn1');\nconst button2 = document.querySelector('#actionBtn2');\n
button1.addEventListener('click', eventType);\nbutton2.addEventListener('dblclick', eventType);`},
                {description: "HTML", code: `<button id="actionBtn1">Click</button>\n<button id="actionBtn2">Double Click</button>`},
            ], outputExample: {
                outputHTML: <><button id="actionBtn1" onClick={(e) => alert("Event Type: " + e.type)}>Click</button>
                <button id="actionBtn2" onDoubleClick={(e) => alert("Event Type: " + e.type)}>Double Click</button></>
            }, explanations: [
                'When a user clicks the specific button, the listener triggers.', 'The code logs event.type. The output will be the string of event type.',
            ]
        }
    }, {
        title: "event.target", definitions: [
            `The event.target property points to the exact HTML element that triggered an event.`,
            `It is read-only and helps you find out what the user clicked or touched, even if the listener is on a parent container via Event Delegation.`
        ], example: {
            codeExamplesWithButtons: [
                {description: "JS", code: `const div = document.querySelector('div');\n\ndiv.addEventListener('click', (event) => {
    alert("Event Type: " + event.target + "\\n" +\n          "Content Name: " + event.target.innerText);\n});`},
                {description: "HTML", code: `<div>\n    <h1>Header 1</h1>\n    <p>Paragraph 1</p>\n    <ul>\n        <li>List 1</li>\n        <li>List 2</li>\n        <li>List 3</li>\n    </ul>\n</div>`},
            ], outputExample: {outputHTML: <div onClick={(e) => alert("Event Target: " + e.target + "\n" + "Content Name: " + (e.target as HTMLElement).innerHTML)}>
                <h1>Header 1</h1><p>Paragraph 1</p><ul><li>List 1</li><li>List 2</li><li>List 3</li></ul></div>},
            explanations: [
                'The listener is on a <div> parent list.', 'If a user clicks an inner children item, event.target points exactly to that specific child element.',
                'The code will displays like "Heading", "Paragraph", "UL", or "LI", revealing the exact source of the click.'
            ]
        }
    }, {
        title: "event.currentTarget", definitions: [
            `The event.currentTarget property refers to the element whose event listener triggered the event. `,
            `It always points to the element attached to the handler, unlike event.target, which points to the exact element clicked or activated.`
        ], example: {
            codeExamplesWithButtons: [
                {description: "JS", code: `const div = document.querySelector('div');\n\ndiv.addEventListener('click', (event) => {
    alert("Event Type: " + event.currentTarget + "\\n" +\n          "Content Name: " + event.currentTarget.innerText);\n});`},
                {description: "HTML", code: `<div>\n    <h1>Header 1</h1>\n    <p>Paragraph 1</p>\n    <ul>\n        <li>List 1</li>\n        <li>List 2</li>\n        <li>List 3</li>\n    </ul>\n</div>`},
            ], outputExample: {outputHTML: <div onClick={(e) => alert("Event Target: " + e.currentTarget + "\n" + "Content Name: " + e.currentTarget.innerHTML)}>
                <h1>Header 1</h1><p>Paragraph 1</p><ul><li>List 1</li><li>List 2</li><li>List 3</li></ul></div>},
            explanations: [
                'Even if a user clicks a deeply nested child element, This always identifies the parent element because that is where addEventListener was placed.','The code will always display parent.'
            ]
        }
    }, {
        title: "event.bubbles", definitions: [`event.bubbles is a read-only boolean property of an Event object that returns true if the event bubbles up through the DOM tree, or false if it does not`], example: {
            codeExamplesWithButtons: [
                {description: "HTML", code: `<div id="parentBox" style="background-color:lightgray;padding:10px;">\n    <button id="myButton">Click Me</button>\n</div>`},
                {description: "JS", code: `const button = document.getElementById('myButton');\nconst parentBox = document.getElementById('parentBox');\n
button.addEventListener('click', (event) => {\n    alert("Does click bubble? " + event.bubbles); // Logs: true\n});\n
button.addEventListener('focus', (event) => {\n    console.log("Does focus bubble? " + event.bubbles);\n});\n
parentBox.addEventListener('click', (event) => {\n    alert("Parent caught it, target was: " + event.target.id);\n});`},
            ], outputExample: {outputHTML: <div id="parentBox" style={{backgroundColor: 'lightgray', padding: '10px'}}>
  <button id="myButton">Click Me</button>
</div>},
            explanations: [
                'This checks if the event will bubble up to parent elements. The click event does bubble. It displays true.',
                'The focus event does not bubble. It displays false.'
            ]
        }
    }, {
        title: "event.cancelable", definitions: [
            `event.cancelable is a read-only Boolean property on the JavaScript Event Interface that returns true if an event's default action can be prevented using event.preventDefault(), and false otherwise.`
        ], example: {
            codeExamplesWithButtons: [
                {description: "HTML", code: `<form id="myForm">\n    <button>Cancel</button>\n</form>`},
                {description: "JS", code: `const form = document.querySelector('#myForm');\n\nform.addEventListener('submit', (event) => {\n    event.preventDefault();\n    alert('Is cancelled? ' + event.cancelable);\n});`},
            ], outputExample: {outputHTML: <form id="myForm" onClick={(event) => {event.preventDefault(); alert('Is cancelled? ' + event.cancelable);}}><button>Cancel</button></form>},
            explanations: [' User actions like clicks have a default behavior. Because cancelable is true, calling preventDefault() stops that normal action.',]
        }
    }, {
        title: "event.defaultPrevented", definitions: [
            `The event.defaultPrevented property is a read-only boolean in JavaScript. It tells code if default browser actions were canceled.`,
            `It returns true if the event's preventDefault() method was called on it, and false otherwise.`
        ], example: {
            codeExamplesWithButtons: [
                {description: "HTML", code: `<form id="myForm">\n    <label><input type="checkbox" id="agree"> I agree</label>\n    <button type="submit" id="submitBtn">Submit</button>\n</form>`},
                {description: "JS", code: `const form = document.getElementById("myForm");\nconst agree = document.getElementById("agree");\n
form.addEventListener("submit", function(event) {\n    // If box is not checked, block default submit action\n    if (!agree.checked) {\n        event.preventDefault();\n    }\n\n    // Check the boolean status of defaultPrevented
    if (event.defaultPrevented) {\n        alert("Submission blocked! Please check the box.");\n    } else {\n        alert("Thank you! Form is submitting...");\n    }\n});`},
            ], explanations: ['When you click submit without check "I agree", it displays "Submission blocked! Please check the box.", which means prevent default.',]
        }
    }, {
        title: "event.timestamp", definitions: [
            `The JavaScript event.timeStamp property is a read-only feature that returns the time in milliseconds when an event was created.`,
            `Depending on the environment or specification standards, it measures either from the document's time origin or the Unix epoch.`,
            `It helps track user action timing and page performance.`
        ], example: {
            codeExamplesWithButtons: [
                {description: "HTML", code: `<button id="myButton">Click Me</button>`},
                {description: "JS", code: `const btn = document.getElementById("myButton");\n
btn.addEventListener("click", function(event) {\n    // Get the timestamp from the event object\n    const timeVal = event.timeStamp;\n
    // Show the value in the paragraph tag\n    alert(timeVal + " ms");\n});`},
            ], outputExample: {outputHTML: <button id="myButton" onClick={(event) => alert(event.timeStamp + "ms")}>Click Me</button>},
            explanations: [
                'If a page loads and you click a button exactly 2.5 seconds later, event.timeStamp will return 2500 (or 2500.43 for microsecond precision). ',
                'It uses the DOMHighResTimeStamp standard, making it independent of system clock changes or user time adjustments'
            ]
        }
    }, {
        title: "event.phase", definition: "JavaScript event flow follows a three-phase cycle tracked by the event.eventPhase property", definitions: [
            `Capturing Phase (1) - where the event travels down from the root to the target`,
            `Target Phase (2) - where it hits the exact element`,
            `Bubbling Phase (3) - where it travels back up to the root. A value of 0 (NONE) means no event is currently processed.`
        ], lists: [
            {
                title: "Capturing Phase", 
                definition: "The event is dispatched to the target's ancestors, starting from the Window, moving through Document, <html>, <body>, and down the DOM tree until it reaches the parent of the event target.", example: {
                    codeExamplesWithButtons: [
                        {description: "JS", code: `const parent = document.getElementById('parent');\n\nparent.addEventListener('click', (event) => {
    alert(\`Phase: $\{event.eventPhase} \\nCurrent Element: Parent (Capturing)\`);\n}, true); // <--- 'true' enables capture mode`},
                        {description: "HTML", code: `<div id="parent" style="padding: 20px; background: lightblue;">\n    <button id="child">Click Me</button>\n</div>`},                        
                    ], // outputExample: {outputHTML: <></>},
                    explanations: [
                        'The user clicks the <button>.','The browser creates a click event.','Before reaching the button, the browser trickles the event down from the top of the DOM.',
                        'The event hits the div#parent first.','Because useCapture is true, the parent\'s listener triggers.','event.eventPhase returns 1, proving the event is still journeying downward.'
                    ]
                }
            }, {
                title: "At Target", definition: "The event has arrived at the actual DOM element that initiated the interaction (the event target).", example: {
                    codeExamplesWithButtons: [
                        {description: "JS", code: `const btn = document.getElementById('targetBtn');\n
// Registered in bubbling mode (false)\nbtn.addEventListener('click', (event) => {\n    alert("Phase: "  + event.eventPhase + "\\n" +\n          "Target: " + event.target.id);\n}, false);\n
// Registered in capturing mode (true)\nbtn.addEventListener('click', (event) => {\n    alert("Phase: "  + event.eventPhase + "\\n" +\n          "Target: " + event.target.id);\n}, true);`},
                        {description: "HTML", code: `<button id="targetBtn">Click Me</button>`},                        
                    ], // outputExample: {outputHTML: <></>},
                    explanations: [
                        'The user clicks button#targetBtn.','The capturing phase completes its descent down to the parent.','The event reaches the button itself.',
                        'The browser executes all listeners directly attached to this button.','Both listeners output 2 for event.eventPhase.','Note: At the target element, listeners execute in the order they were registered, ignoring the useCapture flag.'
                    ]
                }
            }, {
                title: "Bubbling Phase", definition: "The event travels back up the DOM tree, moving sequentially from the target's immediate parent up to the Window.", example: {
                    codeExamplesWithButtons: [
                        {description: "JS", code: `const ancestor = document.getElementById('ancestor');\n
ancestor.addEventListener('click', (event) => {\n    alert("Phase: "+ event.eventPhase + "\\n" + 
          "Current Element: Ancestor (Bubbling)");\n}, false); // <--- 'false' (or omitting) enables bubbling mode`},
                        {description: "HTML", code: `<div id="ancestor" style="padding: 20px; background: lightcoral;">\n    <button id="clicker">Click Me</button>\n</div>`},                        
                    ], // outputExample: {outputHTML: <></>},
                    explanations: [
                        'The user clicks button#clicker.','The event completes phases 1 (Capture) and 2 (At Target).','The event begins its ascent up the DOM tree to find handlers looking for bubbles.',
                        'The event rises and hits div#ancestor.','Because the ancestor\'s listener is configured for bubbling (false), it fires.event.','eventPhase evaluates to 3, confirming the upward journey.'
                    ]
                }
            }
        ]
    }
]

export const EventObjectKeyboardTypes: Components[] = [
    {
        title: "event.key", definitions: [
            `The event.key property returns the actual value of the key pressed by the user, taking into account the state of modifier keys like Shift (e.g., returning "a" or "A").`,
            `It provides the printed character or functional name of the key.`
        ], example: {
            codeExamplesWithButtons: [
                //{description: "HTML", code: ``},
                {description: "JS", code: `document.addEventListener('keydown', (event) => {\n    alert(\`Key pressed: $\{event.key}\`);\n});`},
            ], //outputExample: {outputHTML: <></>},
            explanations: [
                'If you press the A key, event.key returns "A". If typed normally, it returns "a".','If you press the Up Arrow key, event.key returns "ArrowUp".'
            ]
        }
    }, {
        title: "event.code", definitions: [
            `The event.code property returns the physical key pressed on the keyboard, regardless of the user's layout or modifier keys. `,
            `It is ideal for game controls (like WASD) because the code remains tied to the key's physical location.`
        ], example: {
            codeExamplesWithButtons: [
                //{description: "HTML", code: ``},
                {description: "JS", code: `window.addEventListener("keydown", (event) => {\n    // Logs the physical key code, e.g., "KeyA" or "Space"\n    alert(\`Pressed physical key code: $\{event.code}\`);\n});`},
            ], //outputExample: {outputHTML: <></>},
            explanations: [
                'If you press the A key, event.key returns "KeyA".','If you press the Shift key on the left side, event.key returns "ShiftLeft".'
            ]
        }
    }, {
        title: "event.repeat", definitions: [
            'The event.repeat property is a read-only boolean on the KeyboardEvent interface that returns true if a user holds down a key long enough to make it auto-repeat. ',
            'It helps detect and ignore continuous hardware-driven key presses'
        ], example: {
            codeExamplesWithButtons: [
                //{description: "HTML", code: ``},
                {description: "JS", code: `let demo = document.getElementById("demo");\n\bdocument.addEventListener('keydown', (event) => {
    if (event.repeat) {\n        // Ignore automated repeats when a key is held down\n        return;\n    }\b    demo.innerHTML += \`Key pressed once: $\{event.key} <br>\`;\n});`},
            ], //outputExample: {outputHTML: <></>},
            explanations: [
                'The very first time you push a key down, event.repeat is false. The code runs normally.',
                'If you keep holding the key, the operating system fires rapid, automated keydown signals. For all these extra triggers, event.repeat becomes true.',
                'The if (event.repeat) block intercepts these extra triggers and exits immediately (return), ensuring your function only runs once per physical press.'
            ]
        }
    }, {
        title: "Modifier Key Properties", definitions: [
            '**event.shiftKey**: Returns true if the Shift key was held down during the event, otherwise false.',
            '**event.ctrlKey**: Returns true if the Control (Ctrl) key was active during the event.',
            '**event.altKey**: Returns true if the Alt key (or Option key on macOS) was held down.',
            '**event.metaKey**: Returns true if the Meta key (Windows key on Windows, Command ⌘ key on Mac) was pressed.'
        ], example: {
            codeExamplesWithButtons: [
                //{description: "HTML", code: ``},
                {description: "JS", code: `document.addEventListener("click", function(event) {
    if (event.shiftKey) {\n        alert("Shift + Click was used!");
    } else if (event.ctrlKey) {\n        alert("Ctrl + Click was used!");
    } else if (event.altKey) {\n        alert("Alt + Click was used!");
    } else if (event.metaKey) {\n        alert("Meta + Click was used!");
    } else {\n        alert("Normal click without Shift.");\n    }\n});`},
            ], //outputExample: {outputHTML: <></>}, explanations: ['','']
        }
    }
]

export const EventObjectMouseTypes: Components[] = [
    {
        title: "clientX / clientY", 
        definition: 'clientX and clientY are JavaScript properties that return the horizontal (clientX) and vertical (clientY) coordinates of a mouse or touch pointer relative to the browser\'s visible viewing area (the viewport), ignoring any scroll offset.',  definitions: [
            '**clientX**: Horizontal coordinate of the pointer from the left edge of the visible viewport.',
            '**clientY**: Vertical coordinate of the pointer from the top edge of the visible viewport.'
        ], example: {
            codeExamplesWithButtons: [
                {description: "JS", code: `const box = document.getElementById('box');\n\nwindow.addEventListener('mousemove', function(event) {\n    let x = event.clientX;\n    let y = event.clientY;\n
    box.innerText = \`X: $\{x}, Y: $\{y}\`;\n});`},
                {description: "HTML", code: `<div id="box">Move your mouse here or click!</div>`},
                
            ], // outputExample: {outputHTML: <></>},
            explanations: [
                'When you enter anywhere on your screen using mouse, event.clientX reads how far your click is from the far-left side of the open window frame.',
                'If you enter the absolute top=left border of the visible white space, it outputs 0.'
            ]
        }
    }, {
        title: "pageX and pageY", 
        definition: 'pageX and pageY are JavaScript properties of a MouseEvent. They return the horizontal and vertical coordinates of the mouse pointer in pixels relative to the whole page, including any parts hidden by scrolling. They do not change when you scroll the page.', definitions: [
            '**pageX**: Horizontal coordinate relative to the entire document.',
            '**pageY**: Vertical coordinate relative to the entire document.'
        ], example: {
            codeExamplesWithButtons: [
                {description: "JS", code: `document.addEventListener('click', function(event) {\n    alert("pageX: " + event.pageX + "\n" + "pageY: " + event.pageY);\n});`},
                {description: "HTML", code: `<div id="box"></div>`},
                {description: "CSS", code: `#box {\n    position: absolute;\n    top: 100px;\n    left: 100px;\n    width: 100px;\n    height: 100px;\n    background: red;\n}`},
            ], //outputExample: {outputHTML: <></>},
            explanations: [
                'Listens for a click anywhere on the web page, then holds data about the mouse click event.',
                'Gets the exact both vertical and  horizontal pixel distance from the left edge of the total document to where you clicked and displays both values',
            ]
        }
    }, {
        title: "screenX / screenY", definition: "JavaScript screenX and screenY properties return the horizontal and vertical coordinates of a mouse click or pointer event relative to the entire physical computer screen, including the taskbar and browser window frames.", definitions: [
            '**screenX**: The horizontal distance (in pixels) from the left edge of the screen to the mouse cursor.',
            '**screenY**: The vertical distance (in pixels) from the top edge of the screen to the mouse cursor.'
        ], example: {
            codeExamplesWithButtons: [
                {description: "JS", code: `const info = document.getElementById('info');\n\nwindow.addEventListener('mousemove', function(event) {
    let x = event.pageX;\n    let y = event.pageY;\n\n    info.textContent = \`Screen X: $\{x}, Screen Y: $\{y}\`;\n});`},
                {description: "HTML", code: `<h1 id="info">Move your mouse here</h1>`},
            ], // outputExample: {outputHTML: <></>},
            explanations: [
                'Measures distance starting from the top-left corner of the physical monitor display.',
            ]
        }
    }, 
]

export const EventObjectOtherTypes: Components[] = [
    {
        title: ""
    }
]

export const EventControlMethods: Components[] = [
    {
        title: "preventDefault()", definitions: [
            'preventDefault() method in JavaScript tells the browser to stop the default action that normally belongs to an event.',
            'It stops things like a link opening a page, a form submitting and reloading, or a checkbox checking, allowing you to write custom code instead.'
        ], example: {
            codeExamplesWithButtons: [
                {description: "JS", code: `const form = document.querySelector('form');\n\nform.addEventListener('submit', (event) => {\n    event.preventDefault();\n    alert('Form submission intercepted.');\n});`},
                {description: "HTML", code: `<form>\n    <button type="submit">Submit</button>\n</form>`},
            ], // outputExample: {outputHTML: <></>},
            explanations: [
                `**form.addEventListener('submit', ...)**: Listens for the form submission event.`,
                `**event.preventDefault()**: Blocks the browser from refreshing the page and sending data via the URL.`,
                `**console.log(...)**: Runs custom JavaScript logic (like AJAX validation) instead of a page reload.`
            ]
        }
    }, {
        title: "stopPropaation()", definitions: [
            'The event.stopPropagation() method in JavaScript stops an event from moving further up or down the DOM tree during the bubbling or capturing phases. ',
            'It prevents parent or child element event listeners from running when a nested element is triggered, without affecting default browser behaviors.'
        ], example: {
            codeExamplesWithButtons: [
                {description: "JS", code: `const parentDiv = document.getElementById("parent-div");\nconst childButton = document.getElementById("child-button");\n
parentDiv.addEventListener("click", () => {\n    alert("Parent div was clicked!");\n});\n
childButton.addEventListener("click", (event) => {\n    event.stopPropagation(); // Stops the event from bubbling up\n    alert("Child button was clicked!");\n});`},
                {description: "HTML", code: `<div id="parent-div">\n    <button id="child-button">Click Me</button>\n</div>`},
            ], // outputExample: {outputHTML: <></>},
            explanations: [
                `**parentDiv.addEventListener(...)**: Listens for click events on the outer container box.`,
                `**childButton.addEventListener(...)**: Listens for click events on the inner button.`,
                `**event.stopPropagation()**: When you click the button, this method runs inside the button's listener and kills the event. It prevents the click event from "bubbling up" to the parent div.`,
                `**Display Output Result**: Clicking the button outputs only "Child button was clicked!". Without event.stopPropagation(), it would have display both messages because the event would bubble to the parent.`
            ]
        }
    }, {
        title: "stopImmediatePropagation()", definitions: [
            'The event.stopImmediatePropagation() method halts the current event by preventing other listeners on the exact same element from running and stopping the event from bubbling up or capturing down the DOM tree. ',
            'Subsequent event handlers queued after an earlier listener that invokes this method will never execute.'
        ], example: {
            codeExamplesWithButtons: [
                {description: "JS", code: `function myFunction(event) {\n    alert ("Only display a message.");\n    event.stopImmediatePropagation();\n}\n
function someOtherFunction() {\n    alert("This will no longer display a message.");\n}\n
var x = document.getElementById("myBtn");\nx.addEventListener("click", myFunction);\nx.addEventListener("click", someOtherFunction);`},
                {description: "HTML", code: `<button id="myBtn">Try it</button>`},
            ], // outputExample: {outputHTML: <></>},
            explanations: [
                'If you click the button displays only "Only display a message.".',
                'Without event.stopImmediatePropagation(), it would have display both messages because the event would activate the another event listener.'
            ]
        }
    }
]