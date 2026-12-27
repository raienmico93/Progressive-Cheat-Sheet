import { type Components } from "../../../../components/Documentation"

export const EventTypes: Components[] = [
    {
        title: "Common Properties", lists: [
            {
                title: "", definition: ""
            }
        ]
    }
]

export const MouseEvents: Components[] = [
    {
        title: "click", definitions: [
            `onclick is an event handler or property in JavaScript that fires when a pointing device button (usually the primary/left button) is both pressed and released on a single element.`,
            `**Purpose**: To trigger interactive, dynamic JavaScript functions or code blocks when a user clicks an element, enabling user-driven actions on a webpage.`,
            `**Example Scenario**: Imagine your computer mouse is a physical doorbell. A single click is a quick tap to ring it once.`
        ], example: {
            codeExample: {
                code: `<!-- HTML Button Element with an initial text state -->\n<button id="counterBtn">Clicks: 0</button>\n\n<script>\n    // Select the button element from the DOM using its unique ID\n    const myButton = document.getElementById("counterBtn");\n
    // Initialize a mutable variable to track the total number of clicks\n    let count = 0;\n\n    // Attach a click event listener to execute code every time the button is pressed\n    myButton.addEventListener('click', (event) => {
        // Increment the click counter by 1\n        count++;\n\n        // Update the button's visible text directly using the event target reference\n        event.target.textContent = "Clicks: " + count;\n    });\n</script>`,
            }, outputExample: {
                explanations: [`A single button displaying "Clicks: 0".`,`Each time you click the button, the number increases sequentially: "Clicks: 1", "Clicks: 2", etc.`]
            }
        }, commonCases: [
            `Toggling visibility classes on mobile navigation menus.`,`Validating input fields right when a "Submit" button is pressed.`,
            `Opening modal windows or overlay popups.`,`Incrementing e-commerce item counters.`
        ]
    }, {
        title: "dblclick", definitions: [
            `ondblclick is an event handler property (and HTML attribute) that fires when a user clicks an element twice within a highly restricted timeframe.`,
            `**Purpose**: It distinguishes complex user intents (like opening, expanding, or maximizing an item) from standard navigational actions (like selecting or highlighting an item).`,
            `**Example Scenario**: Imagine your computer mouse is a physical doorbell. A single click is a quick tap to ring it once. A double-click (ondblclick) is pressing that button twice in rapid succession.`
        ], example: {
            codeExample: {code: `<button id="actionBtn">Double Tap to Run</button>\n\n<script>\n    // 1. Select the DOM element\n    const box = document.getElementById('actionBtn');\n
    // 2. Define the execution function\n    function changeColor(event) {\n        // 'event' is the auto-generated object containing click data\n        alert('Action triggered via DOM property!');\n    }\n
    // 3. Attach the event listener to the element\n    box.addEventListener('dblclick', changeColor);\n</script>`},
            outputExample: {
                explanations: ['A Button showing "Double Tap to Run". After double-clicking, it instantly displays alert message "Action trigered via DOM property!".']
            }
        }, commonCases: [
            `Desktop-like Web Apps: Opening a file, folder, or document icon within a cloud storage interface (like Google Drive).`,`Inline Editing: Double-clicking text (like a To-Do list item) to instantly transform it into an editable <input> field.`,
            `Interactive Maps/Images: Double-clicking to zoom in on a specific location or canvas layout.`,`Data Grids: Double-clicking a row in an admin table to open an item's full detail modal.`
        ]
    }, {
        title: "mouseenter", definitions: [
            `The mouseenter event fires when a pointing device (usually a mouse or trackpad) is moved from outside an element to inside the boundaries of that element.`,
            `**Purpose**: To detect and respond to the exact moment a user hovers onto an interface element, allowing developers to trigger visual changes, load data, or show UI overlays.`,
            `**Example Scenario**: Imagine your computer screen is a room and your mouse cursor is a person. The mouseenter event is like a sensor on the doorway of a specific room (like a <div> box).`
        ], example: {
            codeExample: {
                code: `<div id="hover-box" style="width: 150px; height: 100px; background-color: lightgray;">\n    Hover over me!\n</div>\n\n<script>\n    // Select the target element by its ID\n    const hoverBox = document.getElementById("hover-box");\n
    // Add the mouseenter event listener\n    hoverBox.addEventListener("mouseenter", (event) => {\n      // Change the background color of the element directly\n      hoverBox.style.backgroundColor = "gold";\n
        // Log the action to the console\n        alert("Mouse entered the box!");\n    });\n</script>`, 
            }, outputExample: {
                explanations: ['The background of the box changes from light gray to gold the instant the cursor touches it. The alert displays: "Mouse entered the box!".']
            }
        }, commonCases: [
            'Revealing hidden tooltips.','Activating navigation dropdown menus.','Launching micro-animations on interactive UI buttons.','Fetching API pre-load data when a user shows intent by hovering over a link.'
        ]
    }, {
        title: "mouseleave", definitions: [
            `The mouseleave event fires when a pointing device (usually a mouse or trackpad pointer) is moved out of the element that has the listener attached.`,
            `**Purpose**: To detect when a user stops interacting with a specific UI component, allowing developers to hide dropdowns, pause animations, reset UI states, or remove temporary visual cues.`,
            `**Example Scenario**: Imagine your web page is a map of different countries (HTML elements). When a user moves their mouse pointer across the map, the browser tracks exactly which country they are visiting.`
        ], example: {
            codeExample: {
                code: `<div id="hover-box" style="width: 150px; height: 100px; background-color: lightgray;">\n    Hover over me!\n</div>\n\n<script>\n    // Select the target element by its ID\n    const hoverBox = document.getElementById("hover-box");\n
    // Add the mouseenter event listener\n    hoverBox.addEventListener("mouseenter", (event) => {\n        // Change the background color of the element directly\n        hoverBox.style.backgroundColor = "gold";\n    });\n
    // Add the mouseleave event listener\n    hoverBox.addEventListener("mouseleave", (event) => {\n        // Reverts it back to the original background color\n        hoverBox.style.backgroundColor = "lightgray";\n    });\n</script>`, 
            }, outputExample: {
                explanations: ['The background of the box changes from light gray to gold the instant the cursor touches it.','Move mouse outside boundaries, Box immediately snaps back to the original color.']
            }
        }, commonCases: [
            'Revealing hidden tooltips.','Activating navigation dropdown menus.','Launching micro-animations on interactive UI buttons.','Fetching API pre-load data when a user shows intent by hovering over a link.'
        ]
    }, {
        title: "mouseout", definitions: [
            `The mouseout event fires when a pointing device (usually a mouse) is moved off the element where the listener is attached, or off one of its children.`,
            `**Purpose**: To detect when a user stops interacting with a specific visual zone so you can revert styles, hide popups, pause animations, or track user movement.`,
            `**Example Scenario**: Imagine your mouse cursor is a physical person walking around a grid of rooms (HTML elements). The mouseout event is like a sensor on the doorway leaving a room.`
        ], example: {
            codeExample: {
                code: `<!-- HTML Structure -->\n<div id="card" style="padding: 20px; border: 1px solid black; width: 200px;">\n    Hover over me!\n</div>\n\n<script>\n    // Select the element\n    const card = document.getElementById('card');\n
    // Add the mouseout listener\n    card.addEventListener('mouseout', (event) => {\n        // Reset background color to white\n        card.style.backgroundColor = '#ffffff';\n    });\n
    // Complementary mouseover to see the effect\n    card.addEventListener('mouseover', () => {\n        card.style.backgroundColor = '#dbf0ff';\n    });\n</script>`, 
            }, outputExample: {
                explanations: ['The box turns blue when entered, and snaps back to white the instant the cursor leaves.']
            }
        }, commonCases: [
            'Hiding dropdown menus or tooltips.','Reverting hover animations or image swaps.','Tracking user engagement zones on landing pages.','Cleaning up temporary UI overlays.'
        ]
    }, {
        title: "mousemove", definitions: [
            `The mousemove event is a standard W3C User Interface (UI) Event that fires continuously as the user moves a pointing device (usually a mouse or trackpad) within the boundaries of a DOM element.`,
            `**Purpose**: To capture real-time spatial data (X and Y coordinates) and state changes (such as pressed modifier keys or buttons) during pointer motion to drive interactive user interfaces.`,
            `**Example Scenario**: Imagine your computer screen is a massive grid of pixels. Every time you move your physical mouse, the operating system tracks its position.`
        ], example: {
            codeExample: {
                code: `<div id="box" style="background-color: #ddd; padding: 10px;">\n    <p>Move mouse inside this box</p>\n    <p>X: <span id="x-val">0</span></p>\n    <p>Y: <span id="y-val">0</span></p>\n</div>\n\n<script>
    // 1. Select the DOM elements to interact with\n    const box = document.getElementById('box');\n    const xVal = document.getElementById('x-val');\n    const yVal = document.getElementById('y-val');\n
    // 2. Define the event handler function\n    function updateCoordinates(event) {\n        // event.clientX gets the X coordinate relative to viewport\n        xVal.textContent = event.clientX;
        // event.clientY gets the Y coordinate relative to viewport\n        yVal.textContent = event.clientY;\n    }\n\n    // 3. Attach the event listener to the box\n    box.addEventListener('mousemove', updateCoordinates);\n</script>`, 
            }, outputExample: {
                explanations: ['Prints coordinate matrices (e.g., X: 7 | Y: 11) to the developer console instantly upon movement.']
            }
        }, commonCases: [
            'Custom Cursors: Replacing standard system pointers with customized interactive SVG graphics.','Drag-and-Drop Engines: Moving puzzle pieces, elements, or Kanban task cards across a layout.',
            'Analytical Heatmaps: Tracking cursor positions to evaluate user engagement hot-spots.','Interactive Graphics: Adjusting canvas drawing tools, custom image croppers, or 3D product viewpanes'
        ]
    }, {
        title: "mousedown", definitions: [
            `The mousedown event is  built-in JavaScript mouse event that fires when a pointing device button (like a mouse left-click, right-click, or trackpad press) is pressed down while the pointer is inside an element.`,
            `It is different from a regular click. A full click requires you to press down and let go. mousedown only cares about the downward press.`,
            `**Purpose**: To detect and respond to the immediate initiation of a user interaction. It allows developers to capture the exact moment an interaction begins, which is critical for drag-and-drop actions, drawing apps, or custom UI controls.`,
            `**Example Scenario**: Imagine your computer mouse button is like a physical doorbell. The mousedown event fires the exact millisecond you press the mouse button down, even before you lift your finger.`
        ], example: {
            codeExample: {
                code: `<!-- The interactive area target -->\n<div id="clickBox" style="padding: 10px; border: 1px solid black;">\n    Click inside this box...\n</div>\n\n<script>\n    // Select the interactive area element from the DOM\n    const trackBox = document.getElementById('clickBox');
    // Prevent the default browser context menu from appearing on right-click\n    trackBox.addEventListener('contextmenu', (event) => {\n        event.preventDefault();\n    });\n\n    // Add the mousedown event listener\n    trackBox.addEventListener('mousedown', (event) => {
        // event.button identifies which physical mouse key was pressed:\n        // 0 = Left click, 1 = Middle scroll wheel, 2 = Right click\n        if (event.button === 0) {\n            trackBox.textContent = "Left Click Pressed!";\n            trackBox.style.backgroundColor = "lightblue";
        } else if (event.button === 2) {\n            trackBox.textContent = "Right Click Pressed!";\n            trackBox.style.backgroundColor = "lightcoral";\n        }\n    });\n</script>`, 
            }, outputExample: {
                explanations: ['Clicking the box with the left mouse button turns the box light blue and updates its text immediately before the finger releases the mouse.']
            }
        }, commonCases: [
            'Drag-and-Drop Systems: Activating the tracking mode when an element is grabbed.','Drawing & Canvas Tools: Initiating a line stroke or painting operation.',
            'Custom Context Menus: Intercepting right-clicks (event.button === 2) to show custom menus.','Games: Instantly firing weapons or executing actions without waiting for a click release.'
        ]
    }, {
        title: "mouseup", definitions: [
            `The mouseup event fires when a user releases a button on a pointing device (like a mouse, trackpad, or trackball) while the pointer is located inside an element.`,
            `**Purpose**: It tracks the completion of a mouse click action. It is essential for detecting the end of user interactions like dragging, drawing, text selection, or custom button presses.`,
            `**Example Scenario**: Imagine your computer mouse is like a physical pen. When you press down, you are preparing to draw, but nothing finishes until you lift the pen off the paper.`
        ], example: {
            codeExample: {
                code: `<!-- The interactive area target -->\n<div id="clickBox" style="padding: 10px; border: 1px solid black; background-color: pink;">\n    Click inside this box...\n</div>\n\n<script>
    // Select the interactive area element from the DOM\n    const trackBox = document.getElementById('clickBox');\n\n    // Prevent the default browser context menu from appearing on right-click\n    trackBox.addEventListener('contextmenu', (event) => {\n        event.preventDefault();\n    });\n
    // Add the mousedown event listener\n    trackBox.addEventListener('mousedown', (event) => {
        // event.button identifies which physical mouse key was pressed:\n        // 0 = Left click, 1 = Middle scroll wheel, 2 = Right click\n        if (event.button === 0) {\n            trackBox.textContent = "Left Click Pressed!";\n            trackBox.style.backgroundColor = "lightblue";
        } else if (event.button === 2) {\n            trackBox.textContent = "Right Click Pressed!";\n            trackBox.style.backgroundColor = "lightcoral";\n        }\n    });\n\n    // Add the mouseup event listener\n    trackBox.addEventListener('mouseup', (event) => {\n        trackBox.textContent = "Released!";\n        trackBox.style.backgroundColor = "lightgreen";\n    });\n</script>`, 
            }, outputExample: {
                explanations: ['In this example added a mouseup event from the previous example (mousedown)', 'When you release or mouse up, it changes content "Released!" and background-color after click.']
            }
        }, commonCases: [
            'Drag and Drop: Signaling the exact moment a user drops a draggable item into a zone.','Drawing Apps: Stopping the canvas brush stroke line when the user lifts their mouse.','Slider Adjustments: Ending updates to custom audio volume or range sliders when the user lets go.'
        ]
    }
]

// Comparison with Similar FeaturesFeatureBubbles?Fires when entering/leaving Child Elements?Primary Use CasemouseoutYesYes (Fires when moving to a child)Complex interactive widgets, event delegationmouseleaveNoNo (Ignores child boundaries)Simple UI tooltips, side menus, basic hover statesblurNoN/A (Applies to keyboard focus)Form validation on input fields

export const KeyboardEvents: Components[] = [
    {title: "Overview", definitions: ['JavaScript keyboard events (keydown, keypress (deprecated), and keyup) let you track when a user presses keys on a keyboard.','keydown fires when a key goes down, keypress (no longer recommended) fired for character keys, and keyup fires when the key is released.']}, 
    {
        title: "keydown", definitions: [
            `The keydown event fires the exact moment a user presses any key on the keyboard. It triggers repeatedly if the key is held down.`,
            `**Purpose**: It detects keyboard inputs instantly. This allows developers to build interactive features like game controls, keyboard shortcuts, and form accessibility.`,
            `**Example Scenario**: Imagine your keyboard is a grid of buttons connected to an alarm system. The moment your finger pushes a key downward, the alarm goes off. That alarm is the keydown event. It does not matter if you type a character or press a modifier key like Shift—the moment the key goes down, JavaScript notices it`
        ], example: {
            codeExample: {
                code: `// Universal listener attached to the global window object\nwindow.addEventListener('keydown', (event) => {\n    // Display key details\n    alert(\`Key pressed: $\{event.key} | Code: $\{event.code}\`);\n});`, 
                explanations: ['The event.key property returns the visual character string (a literal space character " ").','The event.code property represents the physical key position on the keyboard layout (Space).']
            }, outputExample: {
                explanations: ['If you press the Spacebar, the display outputs:\nKey pressed:   | Code: Space']
            }
        }, commonCases: [
            'Gaming Controls: Moving characters using W, A, S, D or arrow keys.','Keyboard Shortcuts: Triggering actions via custom combinations (e.g., Ctrl + K to search).',
            'UI Accessibility: Closing modals or dropdown menus instantly when pressing Escape.','Auto-Suggest UI: Navigating list items using arrow keys.'
        ]
    }, {
        title: "keyup", definitions: [
            `The keyup event is a standard JavaScript keyboard event that fires after a user releases a key on the keyboard. It signals that a key is no longer being pressed down.`,
            `**Purpose**: To detect when a user has finished interacting with a key. This allows developers to read the final, updated value of an input field, trigger actions after typing stops, or handle single-press actions like closing a modal with the Escape key.`,
            `**Example Scenario**: Imagine typing on a mechanical keyboard. When you press a key down, it clicks. That click is the keydown event. When you lift your finger and the key pops back up to its normal position, that is the keyup event.`
        ], example: {
            codeExample: {
                code: `<label for="username">Type something:</label>\n<input type="text" id="username" placeholder="Type here...">\n<p>Last released key: <span id="output">None</span></p>\n\n<script>
    // Select the input element and the output text display\n    const inputField = document.getElementById('username');\n    const outputDisplay = document.getElementById('output');\n
    // Add the keyup event listener to the input field\n    inputField.addEventListener('keyup', function(event) {\n        // Update the text content with the key value that was released\n        outputDisplay.textContent = event.key;\n    });\n</script>`, 
                explanation: "The event handler triggers when you let go of the key, reads event.key, and updates the text inside the <span>."
            }, outputExample: {
                explanations: ['Action: Click the input field and press the A key. Release it.','Result: The text "Last released key: None" instantly changes to "Last released key: A".']
            }
        }, commonCases: [
            'Live Input Validation: Checking password strength or email formats while the user types.','Instant Search / Filtering: Filtering a long list of items instantly as letters are released.',
            'Keyboard Shortcuts: Detecting game controls or hotkeys (e.g., hitting Space to pause a video).','Character Limits: Displaying warnings when a text area gets close to a max-character limit.'
        ]
    }
]

export const FormEvents: Components[] = [
    {
        title: "submit", definitions: [
            `The JavaScript submit event fires when a <form> is submitted. It is an event that attaches exclusively to the <form> element itself, not to the submit buttons.`,
            `**Purpose**: The primary purpose of onsubmit is to intercept the form submission process. It allows developers to validate user inputs, format data, perform asynchronous API operations, or cancel the submission entirely before data reaches a server.`,
            `**Example Scenario**: Imagine a mailbox at a post office. When you drop a letter inside and pull the lever, the mail is immediately sent away. The onsubmit event acts like a security guard standing next to that mailbox. Before your letter drops into the bin, the guard stops you, reads your form, checks if you forgot your address or stamp, and can say, "Wait, fix this first!" if you made a mistake.`
        ], example: {
            codeExample: {
                code: `<!-- Simple Form Structure -->\n<form id="signupForm">\n    <label for="username">Username:</label>\n    <input type="text" id="username" name="username" required>\n    <button type="submit">Register</button>\n</form>\n\n<script>
    // Select the form element\n    const form = document.getElementById('signupForm');\n\n    // Listen for the submit event\n    form.addEventListener('submit', function(event) {\n        // Prevent the default browser page reload\n        event.preventDefault();\n
        // Extract the data using FormData API\n        const formData = new FormData(event.target);\n        const usernameValue = formData.get('username');\n\n        // Display a message\n        alert("Username submitted: " + usernameValue);\n    });\n</script>`, 
            }, outputExample: {
                explanations: ['Type "Alice" into the box and click Register.','Displays a message after submission: "Username submitted: Alice"']
            }, explanations: [
                'The URL does not change, and the page does not flash/reload.','JavaScript successfully halts the browser\'s native engine, grabs the value inside the input field tied to the name "username", and prints it to the console log.'
            ]
        }, commonCases: [
            `Asynchronous API requests (AJAX/Fetch): Shipping data to databases without breaking the user's interface flow.`,`Client-side security filters: Scrubbing inputs or validating formatting (like matching passwords) before utilizing bandwidth.`,
            `Dynamic Search UIs: Extracting search input values to filter an on-screen list instantly.`,`Form Validation: Checking password strength, matching fields, or verifying email formats prior to transmission.`
        ]
    }, {
        title: "reset", definitions: [
            `The reset event is an event handler property in JavaScript that runs a script when a <form> element is reset.`,
            `**Purpose**: It allows developers to intercept, modify, validate, or prevent the clearing of form fields when a user clicks a reset button (or triggers a reset programmatically).`,
            `**Example Scenario**: Imagine filling out a long form on a website. If you click a "Clear Form" button, all the inputs reset to their starting values. The onreset event is like a security guard standing next to that button. Right before the form gets cleared, the guard stops the action and asks your JavaScript code: "Are you sure you want to clear this? Do we need to do anything else first?"`
        ], example: {
            codeExample: {
                code: `<form id="registrationForm">\n    <label for="username">Username:</label>\n\n    <!-- The defaultValue here is "GuestUser" -->\n    <input type="text" id="username" value="GuestUser"><br><br>\n    <button type="reset">Reset Form</button>\n</form>\n\n<script>
    // Select the form element\n    const form = document.getElementById('registrationForm');\n\n    // Attach the reset event listener\n    form.addEventListener('reset', function(event) {\n        // Ask the user for confirmation\n        const confirmReset = confirm("Are you sure you want to wipe all inputs?");\n
        // If user clicks "Cancel", stop the reset process\n        if (!confirmReset) {\n            event.preventDefault();\n            alert("Reset canceled by the user.");\n        } else {\n            alert("Form is resetting...");s\n        }\n    });\n</script>`, 
            }, outputExample: {
                explanations: ['Initial State: The username field shows "GuestUser";.','Action: Change username to "JohnDoe", and click "Reset Form".',
                    'Trigger: A browser confirmation dialog pops up.','If you click "Cancel": The input fields keep "JohnDoe". The form is not resetted.','If you click "OK": The username field reverts to its original default value ("GuestUser").']
            }
        }, commonCases: [
            'Confirmation Dialogs: Double-checking with users before deleting complex inputs.','Resetting Custom Components: Syncing third-party libraries, text counters, or toggle switches back to default states.','Clearing Error Messages: Removing validation styling or alert banners when starting fresh.'
        ]
    }, {
        title: "change", definitions: [
            `The change event is an asynchronous event handler that detects when a user modifies the value of an HTML element and finalizes that modification.`,
            `**Purpose**: To capture user input data after a selection or entry is complete. It allows you to validate inputs, update UI states, or send data to a server only when necessary, preventing redundant operations.`,
            `**Example Scenario**: Imagine filling out a physical form. While typing your name, you are still editing. The moment you move your pen to the next box, you have "changed" and completed that input field. The onchange event acts like a guard watching that box. It stays quiet while you type, but the exact second you click away or press Enter, it shouts, "Hey, the user finished changing this!" and runs your JavaScript code.`
        ], examples: [
            {
                codeExample: {
                    code: `<label for="username">Enter Username (Click outside when done):</label><br>\n<!-- HTML Element with a unique ID -->\n<input type="text" id="username" placeholder="Type here...">\n
<!-- Container to display the live output -->\n<div class="output-box" id="result">Waiting for change...</div>\n\n<script>\n    // 1. Select the DOM element\n    const inputElement = document.getElementById('username');\n    const outputElement = document.getElementById('result');\n
    // 2. Attach the event listener using modern standard syntax\n    inputElement.addEventListener('change', function(event) {\n        // 'event.target' refers to the input element itself\n        const newValue = event.target.value;\n
        // 3. Execute logic based on the new value\n        outputElement.innerHTML = \`<strong>Event Fired!</strong> New value submitted: "$\{newValue}"\`;\n    });\n</script>`, 
                }, outputExample: {
                    explanations: ['Initial State: The page loads. The text box is empty. The grey box reads: Waiting for change....','Action: You click inside the text box and type Alice. (Nothing changes yet).','Trigger: You click anywhere outside the text box on the white page.','Result: The box instantly updates to display: Event Fired! New value submitted: "Alice".']
                }
            }, {
                codeExample: {
                    code: `<select id="colorPicker">\n    <option value="white">White</option>\n    <option value="lightblue">Blue</option>\n    <option value="lightgreen">Green</option>\n</select>\n
<script>\n    document.getElementById('colorPicker').addEventListener('change', (e) => {\n        // Changes the page background color instantly on selection change\n        document.body.style.backgroundColor = e.target.value;\n    });\n</script>`, 
                }, outputExample: {
                    explanations: ['Selecting "Blue" from the dropdown instantly turns the whole webpage background blue. No loss of focus required.']
                }
            }, {
                codeExample: {
                    code: `<label><input type="checkbox" id="termsCheckbox"> I accept the terms</label>\n<button id="submitBtn" disabled>Submit</button>\n
<script>\n    const checkbox = document.getElementById('termsCheckbox');\n    const button = document.getElementById('submitBtn');\n\n    checkbox.addEventListener('change', (e) => {\n        // e.target.checked evaluates to true or false\n        button.disabled = !e.target.checked;\n    });\n</script>`, 
                }, outputExample: {
                    explanations: ['Checking the box instantly enables the button.','Unchecking it disables it again.']
                }
            }
        ], commonCases: [
            'Form Validation: Checking if an email is valid after the user finishes typing.','Dynamic UI Adjustments: Showing hidden form options based on dropdown choices.',
            'Auto-Save Functionality: Saving draft content to a database when a user navigates away from an input field.','File Previews: Reading a file name or rendering an uploaded image before form submission'
        ]
    }, {
        title: "input", definitions: [
            `The input event listener fires synchronously when the value of an <input>, <textarea>, or contenteditable element changes as a direct result of user modification`,
            `**Purpose**: It provides real-time tracking of user input. It allows developers to capture every single keystroke, deletion, paste, or voice-to-text insertion the exact millisecond it happens, before the user moves focus away from the element.`,
            `**Example Scenario**: input event acts like that mirror for text boxes, catching every single keystroke, deletion, or paste the exact millisecond it happens.`
        ], examples: [
            {
                codeExample: {
                    code: `<label for="username">Type Username:</label>\n<!-- The HTML input element that triggers the event -->\n<input type="text" id="username" placeholder="Enter text here...">\n\n<!-- The display area to show real-time changes -->\n<p>Live Preview: <span id="preview"></span></p>\n\n<script>
    // 1. Select the DOM elements\n    const inputEl = document.getElementById('username');\n    const previewEl = document.getElementById('preview');\n\n    // 2. Attach the input event listener\n    inputEl.addEventListener('input', function(event) {
        // event.target refers to the input element itself\n        // event.target.value grabs the current text inside the box\n        previewEl.textContent = event.target.value;\n    });\n</script>`, 
                }, outputExample: {
                    explanations: ['Initial State: The text box is empty. The preview line reads: "Live Preview: ".','Action: The user types the letter "H".','Result: The event fires. event.target.value becomes "H". The webpage instantly updates to display: "Live Preview: H".','Action: The user adds "i".','Result: The event fires again. The preview updates instantly to: "Live Preview: Hi".']
                }
            }, {
                codeExample: {
                    code: `<textarea id="bio" placeholder="Write your bio..."></textarea>\n<p>Characters: <span id="charCount">0</span> | Words: <span id="wordCount">0</span></p>\n\n<script>
    const bio = document.getElementById('bio');\n    const charCount = document.getElementById('charCount');\n    const wordCount = document.getElementById('wordCount');\n
    bio.addEventListener('input', (e) => {\n        const text = e.target.value;\n\n        // Character counting\n        charCount.textContent = text.length;\n\n        // Word counting logic: split by spaces, filter out empty strings
        const words = text.trim().split(/\s+/);\n        wordCount.textContent = text.trim() === "" ? 0 : words.length;\n    });\n</script>`, 
                }, outputExample: {
                    explanations: ['As you type "Hello World", the character count ticks up smoothly with every keystroke until it hits 11.','The word count changes from 0 to 1 on "H", and switches to 2 right after you type the "W" in "World".']
                }
            }, {
                codeExample: {
                    code: `<label for="size">Adjust Text Size:</label>\n<input type="range" id="size" min="10" max="50" value="16">\n\n<label for="colorPicker">Choose Text Color:</label>\n<input type="type" type="color" id="colorPicker" value="#000000">\n\n<p id="dynamicText">Watch my style change smoothly!</p>\n\n<script>
    const sizeSlider = document.getElementById('size');\n    const colorPicker = document.getElementById('colorPicker');\n    const dynamicText = document.getElementById('dynamicText');\n
    // Smooth styling update while dragging the slider\n    sizeSlider.addEventListener('input', (e) => {\n        dynamicText.style.fontSize = e.target.value + 'px';\n    });\n
    // Smooth styling update while sliding through the color palette\n    colorPicker.addEventListener('input', (e) => {\n        dynamicText.style.color = e.target.value;\n    });\n</script>`, 
                }, outputExample: {
                    explanations: ['When dragging the size slider up, the paragraph text expands smoothly in real time while you drag it, rather than jumping in size only when you release the mouse button.']
                }
            }, 
        ], commonCases: [
                'Instant Form Validation: Checking if a password contains special characters or matches a strength threshold while typing.','Live Search Form Autocomplete: Querying internal datasets instantly.','Dynamic Calculations: Mortgage calculators, currency converters, and invoice row calculation.'
            ]
    }, {
        title: "focus", definitions: [
            `The onfocus event handler in JavaScript executes a function when an element gains focus. Focus occurs when a user clicks on an element, taps it on a touchscreen, or navigates to it using the keyboard's Tab key.`,
            `**Purpose**: The primary purpose is to enhance user experience (UX) and accessibility (a11y) by reacting visually or functionally the exact moment an element becomes active and ready for user input.`,
            `**Example Scenario**: Imagine walking into a dark room and a spotlight turns on directly over the chair you sit in. In web development, that chair is an input field, and the spotlight turning on is the onfocus event. It tells your website exactly where the user is looking or typing right now, so you can make that spot stand out or display helpful tips.`
        ], examples: [
            {
                codeExample: {
                    code: `<form id="registrationForm">\n    <label for="password">Password:</label>\n    <input type="password" id="password"><br>\n    <span id="passwordHint" style="display:none;">Must be at least 8 characters long.</span>\n</form>\n\n<script>
    const passwordField = document.getElementById('password');\n    const hintText = document.getElementById('passwordHint');\n
    // Attach event listener for the 'focus' event\n    passwordField.addEventListener('focus', (event) => {\n        // event.target refers directly to the passwordField element\n        hintText.style.display = "block";\n    });\n
    // Hide hint when user leaves the field\n    passwordField.addEventListener('blur', () => {\n        hintText.style.display = "none";\n    });\n</script>`, 
                }, outputExample: {
                    explanations: ['Initial State: A password input field is visible. The helper text is hidden (display: none).','Trigger Action: The user clicks or tabs into the password field.','Result: The text "Must be at least 8 characters long." smoothly appears to the right of the field.']
                }, explanation: "The onfocus handler executes, explicitly mutating the element's inline CSS styles."
            }, {
                codeExample: {
                    code: `<label for="username">Username:</label>\n<input type="text" id="username" class="input-field" placeholder="Enter username">\n\n<script>
    // Select the input element\n    const usernameInput = document.getElementById('username');\n\n    // Attach onfocus event handler\n    usernameInput.addEventListener('focus', function() {
        // Highlight the background when focused\n        usernameInput.style.backgroundColor = "#e6f7ff";\n        usernameInput.style.borderColor = "#1890ff";\n    });\n
    // Attach onblur to reset when focus leaves\n    usernameInput.addEventListener('blur', function() {\n        // Revert styles when user clicks away\n        usernameInput.style.backgroundColor = "";\n        usernameInput.style.borderColor = "";\n    });\n</script>`, 
                }, outputExample: {
                    explanations: ['Initial State: A standard input box with a grey border and a white background.','Action: Click inside the input field.','Result: The box background instantly turns light blue, and the border turns vibrant blue.']
                }, explanation: "The addEventListener('focus') fires, switching the hint's CSS display property from none to block."
            }, 
        ], commonCases: [
            'Form Validation Hints: Showing password strength requirements or date formatting rules only when the user is actively filling out that field.','Auto-Expanding Fields: Expanding a compact "Search" bar or a "Leave a comment" box into a larger text area once selected.',
            'Contextual Help: Showing tooltips, requirements, or validation rules only when a specific input is active.','Analytics Tracking: Recording user intent and form abandonment drop-off rates by logging when users focus on specific checkout inputs.'
        ]
    }, {
        title: "blur", definitions: [
            `The onblur event occurs when an element loses focus. It is the opposite of the onfocus event.`,
            `**Purpose**: To trigger a function or execute JavaScript code the exact moment a user clicks outside of a form input, tabs away from a field, or switches to a different window.`,
            `**Example Scenario**: Imagine you are filling out a physical paperwork form. When you move your pen away from the "Email" box to start writing in the "Phone Number" box, you have "blurred" the Email box. In JavaScript, onblur lets the webpage watch for that exact moment so it can instantly check if you typed a valid email address.`
        ], examples: [
            {
                codeExample: {
                    code: `<label for="username">Username (min 5 chars):</label>\n<input type="text" id="username" placeholder="Enter username">\n<p id="msg"></p>\n\n<script>
    const userImg = document.getElementById('username');\n    const msg = document.getElementById('msg');\n\n    // Listen for when the user clicks away from the input\n    userImg.addEventListener('blur', (event) => {\n        const value = event.target.value.trim();\n
        if (value.length < 5) {\n            userImg.style.border = '2px solid red';\n            msg.textContent = 'Username is too short.';\n            msg.style.color = 'red';\n        } else {
            userImg.style.border = '2px solid green';\n            msg.textContent = 'Username is valid!';\n            msg.style.color = 'green';\n        }\n    });\n</script>`, 
                }, outputExample: {
                    explanations: ['Action: Type "abc" into the box and click anywhere outside the box.','Result: The box gets a red border, and red text appears saying "Username is too short."']
                }, explanation: "The blur event fired when focus was lost, running the conditional length check."
            }, {
                codeExample: {
                    code: `<label for="currency">Amount ($):</label>\n<input type="text" id="currency" placeholder="0.00">\n\n<script>\n    const currencyInput = document.getElementById('currency');\n\n    currencyInput.addEventListener('blur', (e) => {\n        const rawValue = parseFloat(e.target.value);\n            
        // Check if the input is a valid number\n        if (!isNaN(rawValue)) {\n            // Format numbers to exactly 2 decimal places\n            e.target.value = rawValue.toFixed(2);\n        }\n    });\n</script>`, 
                }, outputExample: {
                    explanations: ['Action: Type "45" into the box and press Tab.','Result: The text inside the box automatically changes to "45.00".']
                }, explanation: "The logic intercepts the raw user text upon loss of focus and normalizes it to a financial decimal standard."
            }, 
        ], commonCases: [
            'Inline Form Validation: Checking for email formats, password strength, or empty fields instantly.','Data Normalization: Capitalizing names, stripping white spaces, or adding currency decimals automatically.',
            'Saving Drafts: Silently sending field data via API to save a draft when a user leaves a section.','UI Resetting: Hiding dropdown menus or auto-suggest lists when a user clicks away from a search bar.'
        ]
    }, 
]


export const WindowPageEvents: Components[] = [
    {
        title: "load", definitions: [
            `The JavaScript load event fires on the window object when the whole page and all dependent resources, like stylesheets and images, finish loading. It ensures all DOM elements and external assets are fully ready before code runs, preventing missing asset errors at the cost of slower initial interactivity.`,
            `**Purpose**:  To run code only when every part of the web page is fully visible and ready for use.`,
            `**Example Scenario**: Imagine baking a cake. The DOMContentLoaded event fires when the cake layers are out of the oven. The load event fires only when the cake is frosted, decorated, and put on the table. You wait for the load event if your code needs to measure the exact size of a loaded image.`
        ], examples: [
            {
                codeExample: {code: `<p id="loading-spinner"></p>\n\n<script>\n// Hide the loading screen once everything is ready\nwindow.addEventListener('load', () => {\n    const loader = document.getElementById('loading-spinner');\n    loader.style.display = 'none';\n    alert('Page fully loaded and loader hidden.');\n});\n</script>`, }, 
                outputExample: {explanations: ['The spinner disappears from the screen, and the console prints the log message.']}, 
                explanation: "Ensures the user does not see a hidden layout or broken images while the page assets are still downloading."
            }, {
                codeExample: {code: `<img id="hero-img" src="hero.png" alt="hero"/>\n\n<script>\n// Wait for images to load to get correct pixel sizes\nwindow.addEventListener('load', () => {\n    const heroImage = document.getElementById('hero-img');\n    alert(\`Image width is $\{heroImage.naturalWidth}px\`);\n});\n\n</script>`, }, 
                outputExample: {explanations: ['Image width is 1200px (depending on the actual asset size).']}, 
                explanation: "Without the load event, naturalWidth might return 0 because the image file has not finished downloading yet."
            }, 
        ], commonCases: ['Hiding loading spinners or splash screens.','Measuring precise dimensions of images, canvases, or external fonts.','Executing heavy analytics tracking that requires total page readiness.','Initializing third-party widgets that depend on complete asset rendering.']
    }, {
        title: "unload", definitions: [
            `The JavaScript unload event fires when a document and its resources are completely unloaded, such as when the user navigates away or closes the window. Modern browsers deprecate this event because it prevents browser caching optimizations (bfcache). Use visibilitychange or pagehide instead.`,
            `**Purpose**: To run final cleanup tasks or save user data before the page disappears completely.`,
            `**Example Scenario**: Think of it as a final goodbye wave from your code. Right before the tab shuts down, this event says, "Do you have any last-minute things to do?"`
        ], examples: [
            {
                codeExample: {code: `// Add listener to window\n\nwindow.addEventListener('unload', () => {\n    console.log('The user has left the page.');\n});`, }, 
                outputExample: {explanations: ['The user has left the page. in the console right before closure.']}, 
                explanation: "Explanation: Executes a synchronous console log during teardown."
            }, {
                codeExample: {code: `window.addEventListener('unload', () => {\n    const data = JSON.stringify({ leftAt: Date.now() });\n\n    // navigator.sendBeacon ensures data delivery during unload\n    navigator.sendBeacon('/log-exit', data);\n});`}, 
                outputExample: {explanations: ['A background network POST request sent to /log-exit containing the timestamp.']},
                explanation: "sendBeacon survives page destruction unlike normal requests."
            }, 
        ], commonCases: ['Sending final analytics or tracking pixels.','Closing active WebSocket connections synchronously.','Clearing minor local timers or tracking states.']
    }, {
        title: "resize", definitions: [
            `The JavaScript resize event fires on the window object whenever the browser window changes size. You use it to track layout shifts, update responsive components, or redraw canvases. Because it triggers rapidly during resizing, you must optimize it with debouncing or ResizeObserver to prevent performance lag.`,
            `**Purpose**: To adapt user interfaces, reposition elements, or recalculate layout dimensions dynamically as the screen changes size.`,
            `**Example Scenario**: Imagine a rubber band. When you stretch or shrink the rubber band, it reacts. The resize event is like a notification bell that rings every time you stretch or shrink your browser window. Your code listens for this bell and changes website parts to fit the new space.`
        ], examples: [
            {
                codeExample: {
                    code: `<div id="info"></div>\n\n<script>\n    const infoDiv = document.getElementById('info');\n\n    function updateDimensions() {\n        const width = window.innerWidth;\n        const height = window.innerHeight;
        infoDiv.textContent = \`Width: $\{width}px | Height: $\{height}px\`;\n    }\n\n    window.addEventListener('resize', updateDimensions);\n\n    // Run once on load to initialize\n    updateDimensions();\n</script>`, 
                }, outputExample: {
                    explanations: ['Initial Load: Displays the exact width and height of your current browser panel (e.g., Width: 1280px | Height: 720px).','On Drag: As you click and drag the browser edge to make it smaller, the numbers fluidly count down in real-time (e.g., Width: 1024px | Height: 600px)']
                }, //explanation: ""
            }, {
                codeExample: {
                    code: `<div id="navMenu" class="nav-box">Initializing...</div>\n\n<script>\n    const navMenu = document.getElementById('navMenu');\n\n    const adjustLayout = () => {
        if(window.innerWidth < 768) {\n            navMenu.textContent = "📱 Mobile Navigation Menu Active";\n            navMenu.className = 'mobile-ui'
        } else {\n            navMenu.textContent = "💻 Desktop Navigation Bar Active";\n            navMenu.className = 'desktop-ui'\n        }\n    };\n\n    window.addEventListener('resize', adjustLayout);\n    adjustLayout();\n</script>`, 
                }, outputExample: {
                    explanations: ['On screens < 768px wide:📱 Mobile Navigation Menu Active (with class mobile-ui)','On screens ≥ 768px wide:💻 Desktop Navigation Bar Active (with class desktop-ui)']
                }, //explanation: ""
            }, 
        ], commonCases: [
                'Adjusting canvas graphics or chart dimensions.','Toggling desktop and mobile navigation menus.','Recalculating slider or carousel item widths.'
            ]
    }, {
        title: "scroll", definitions: [
            `The JavaScript scroll event fires on an element or the window when the document view or an element is scrolled. It tracks user movement to trigger animations, load data, or update UI elements, but it fires very frequently and can slow down performance if not managed properly.`,
            `**Purpose**: To detect when and how far a user has scrolled so scripts can react with visual updates or data loading.`,
            `**Example Scenario**: Think of it like a security guard watching a hallway. Every time someone takes a step, the guard writes it down. In JS, the browser yells "scrolled!" rapidly as the user moves down the page.`
        ], examples: [
            {
                codeExample: {
                    code: `<button id="topBtn" style="display:none; position:fixed; bottom:20px; right:20px;">\n    Top\n</button>\n<div style="height: 2000px;">Scroll down this long page.</div>\n\n<script>\n    const topBtn = document.getElementById('topBtn');\n
    window.addEventListener('scroll', () => {\n        // Check how far user scrolled down\n        if (window.scrollY > 300) {\n            topBtn.style.display = 'block'; // Show button\n        } else {\n            topBtn.style.display = 'none';  // Hide button\n        }\n    });\n</script>`, 
                }, outputExample: {
                    explanations: ['The "Top" button is hidden initially. Once the user scrolls past 300px, the button appears on the screen.']
                }, //explanation: ""
            }, {
                codeExample: {
                    code: `<header id="header" style="position:fixed; top:0; width:100%; background:white;">\n    My Header\n</header>\n<div style="height: 2000px; padding-top: 50px;">Content goes here.</div>\n\n<script>
    const header = document.getElementById('header');\n\n    window.addEventListener('scroll', () => {\n        if (window.scrollY > 50) {\n            header.style.backgroundColor = 'lightgray'; // Change style on scroll\n        } else {\n            header.style.backgroundColor = 'white';    // Revert style at top\n        }\n    });\n</script>`, 
                }, outputExample: {
                    explanations: ['The header background turns gray when scrolling down and turns white again when at the very top.']
                }, //explanation: ""
            }, 
        ], commonCases: [
                'Common Use CasesRevealing a "Scroll to Top" button.','Changing navigation bar styles or shrinking headers.','Infinite scrolling (loading more content near the bottom).','Scroll-based fade-in or slide-in animations.','Tracking reading progress bars.'
            ]
    }, 
]

export const DragDropEvents: Components[] = [
    {title: "Overview", definition: "HTML Drag and Drop API events are divided into two main categories: events fired on the draggable element (the item being moved) and events fired on the drop target (the area where the item can be dropped). To make any HTML element draggable, you must first add the draggable=\"true\" attribute to it."}, {
        title: "dragstart", definitions: [
            `Fires on the source element when the user starts dragging it.`,
            `**Purpose**: Set up the drag data payload, define allowed effects, and change visual styles (like opacity).`,
            `**Example Scenario**: This is the "start gun." It runs one time the exact second you click an item and move your mouse. It prepares what data you are taking with you.`
        ], example: {
            codeExample: {
                code: `<div id="dragItem" class="box" draggable="true">Drag Me</div>\n<p id="dragStartMessage"></p>\n\n<script>\n    const item = document.getElementById('dragItem');\n\n    item.addEventListener('dragstart', (e) => {
        document.getElementById("dragStartMessage").innerHTML = 'Drag started!';\n\n        // Store data to transfer\n        e.dataTransfer.setData('text/plain', e.target.id);\n\n        // Change appearance slightly\n        e.target.style.opacity = '0.5';\n    });\n</script>`, 
            }, outputExample: {explanations: ['Browser Action: When you click and move the red box, the browser creates a semi-transparent ghost image of the box.','Display Output "Drag started"','The element dragItem turns semi-transparent (opacity: 0.5) on the screen while dragging.']}, 
        }, commonCases: ['Setting e.dataTransfer.setData to pass IDs or text.','Adding a CSS class to change the dragged element\'s look.']
    }, {
        title: "drag", definitions: [
            `Fires continuously every few hundred milliseconds while the source element is being dragged.`,
            `**Purpose**: Monitor coordinates or update visual feedback during movement.`,
            `**Example Scenario**: This event shouts "I am moving! I am still moving!" over and over while your mouse moves across the page.`
        ], example: {
            codeExample: {
                code: `<div id="dragItem" style="width:100px;height:100px;background:#bbb;" draggable="true">\n    Drag Me\n</div>\n<p id="status">Position: 0, 0</p>\n\n<script>\n    const item = document.getElementById('dragItem');\n    const status = document.getElementById('status');\n
    item.addEventListener('drag', (e) => {\n        // clientX and clientY show current mouse coordinates\n        if (e.clientX > 0 && e.clientY > 0) {\n            status.textContent = \`Position: $\{e.clientX}, $\{e.clientY}\`;\n        }\n    });\n</script>`, 
            }, outputExample: {
                explanations: ['The text under the box updates continuously with numbers like Position: 240, 115 as you move the mouse.']
            }, 
        }, commonCases: ['Updating custom floating tooltips or helper coordinates.','Tracking distance dragged for specialized UI games.',]
    }, {
        title: "dragend", definitions: [
            `Fires when a drag operation ends (whether successful or canceled, when the mouse button is released).`,
            `**Purpose**: Clean up temporary visual changes, reset opacities, or remove items from the original list if moved.`,
            `**Example Scenario**: This is the cleanup crew. When you let go of the mouse button, dragend fixes styles back to normal no matter where you dropped the item.`
        ], example: {
            codeExample: {
                code: `<div id="dragItem" style="width:100px;height:100px;background:#bbb;" draggable="true">\n    Drag Me\n</div>\n\n<script>\n    const item = document.getElementById('dragItem');\n\n    item.addEventListener('dragstart', (e) => {\n        e.target.style.opacity = '0.4';\n    });\n
    item.addEventListener('dragend', (e) => {\n        alert('Drag ended!');\n        // Reset the opacity back to normal\n        e.target.style.opacity = '1.0';\n    });\n</script>`, 
            }, outputExample: {
                explanations: ['Drag ended! when you release the mouse button.','The element returns to full solid color (opacity: 1.0).']
            }, 
        }, commonCases: ['Restoring element styles after a failed drop.','Removing an item from a source container if it was successfully moved to a new list.']
    }, {
        title: "dragenter", definitions: [
            `The dragenter event fires when a dragged element or text selection is first dragged over a valid drop target. `,
            `**Purpose**: To signal that the user has entered a valid drop zone, often used to add visual cues (like changing background colors).`,
            `**Example Scenario**: Think of this as a doorbell ringing when a delivery person steps onto your front porch. It tells your code: "Hey, something wants to come in here!"`
        ], example: {
            codeExample: {
                code: `<div id="drop-zone" style="width: 200px; height: 200px; border: 2px dashed #000;">\n    Drop Zone\n</div>\n<div id="drag-item" draggable="true" style="width: 50px; height: 50px; background: red; margin-top: 10px;">\n    Drag Me\n</div>\n\n<script>
    const dropZone = document.getElementById('drop-zone');\n\n    dropZone.addEventListener('dragenter', (event) => {\n        event.preventDefault(); // Required to allow a drop later\n        dropZone.style.backgroundColor = 'lightgreen';\n        console.log('Dragenter: Item entered the drop zone.');\n    });\n</script>`, 
            }, outputExample: {
                explanations: ['When you drag the red box and touch the dashed box box, the dashed box turns light green. The console logs: Dragenter: Item entered the drop zone.']
            },
        }, commonCases: ['Highlighting a drop zone border.','Changing the background color of a container.','Opening a closed folder icon when a file hovers over it.']
    }, {
        title: "dropover", definitions: [
            `The dragover event fires continuously (every few hundred milliseconds) as a dragged element is being dragged over a valid drop target.`,
            `**Purpose**: You must call event.preventDefault() inside this event, or the browser will block the drop action entirely.`,
            `**Example Scenario**: This is like a security guard standing at a doorway saying, "Keep holding that package, you are allowed to drop it here." You must keep telling the guard "yes" by preventing the default action.`
        ], example: {
            codeExample: {
                code: `<div id="drop-zone" style="width: 200px; height: 200px; border: 2px dashed #000;">\n    Drop Zone\n</div>\n<div id="drag-item" draggable="true" style="width: 50px; height: 50px; background: blue; margin-top: 10px;">\n    Drag Me\n</div>\n\n<script>
    const dropZone = document.getElementById('drop-zone');\n\n    dropZone.addEventListener('dragover', (event) => {\n        event.preventDefault(); // Crucial: allows drop to happen\n        // You can check coordinates or data types here if needed\n    });\n</script>`, 
            }, outputExample: {
                explanations: ['While moving the blue item over the drop zone, the browser shows a cursor indicator allowing a drop instead of a block/forbidden symbol.']
            }, 
        }, commonCases: ['Keeping the drop zone active.','Tracking the exact coordinates of the mouse to determine where an item should land (e.g., reordering a list).']
    }, {
        title: "dragleave", definitions: [
            `The dragleave event fires when a dragged item is pulled away from the drop target without being dropped.`,
            `**Purpose**: To clean up visual states, such as removing a highlight border or background color.`,
            `**Example Scenario**: This is like the delivery person turning around and walking off your porch. Your website removes the welcome mat because they left.`
        ], example: {
            codeExample: {
                code: `<div id="drop-zone" style="width: 200px; height: 200px; background: #eee; border: 2px solid #000;">\n    Drop Zone\n</div>\n<div id="drag-item" draggable="true" style="width: 50px; height: 50px; background: orange; margin-top: 10px;">\n    Drag Me\n</div>\n\n<script>
    const dropZone = document.getElementById('drop-zone');\n\n    dropZone.addEventListener('dragenter', (e) => e.preventDefault());\n    dropZone.addEventListener('dragover', (e) => e.preventDefault());\n
    dropZone.addEventListener('dragleave', (event) => {\n        dropZone.style.backgroundColor = '#eee';\n        alert('Dragleave: Item left the drop zone.');\n    });\n\n    dropZone.addEventListener('dragenter', () => {\n        dropZone.style.backgroundColor = 'pink';\n    });\n</script>`, 
            }, outputExample: {
                explanations: ['Dragging the item in turns the box pink. Dragging it back out resets the background color to #eee, and the console logs: Dragleave: Item left the drop zone.']
            },
        }, commonCases: ['Removing highlights or active border styles.','Hiding temporary help text or "Drop Here!" overlays.']
    }, {
        title: "drop", definitions: [
            `The drop event fires when an element is dropped onto a valid drop target.`,
            `**Purpose**: To capture the dropped data (using event.dataTransfer) and perform the core logic, like moving a DOM element or uploading a file.`,
            `**Example Scenario**: This is the moment the delivery person actually hands you the package and lets go. You take the box inside and open it.`
        ], example: {
            codeExample: {
                code: `<div id="drop-zone" style="width: 200px; height: 200px; border: 2px dashed #000; text-align: center; line-height: 200px;">\n    Drop Here\n</div>\n<div id="drag-item" draggable="true" style="width: 50px; height: 50px; background: purple; margin-top: 10px;">\n    Drag Me\n</div>\n\n<script>
    const dropZone = document.getElementById('drop-zone');\n    const dragItem = document.getElementById('drag-item');\n\n    dragItem.addEventListener('dragstart', (event) => {\n        event.dataTransfer.setData('text/plain', 'purple-box');\n    });\n\n    dropZone.addEventListener('dragover', (event) => event.preventDefault());\n
    dropZone.addEventListener('drop', (event) => {\n        event.preventDefault();\n        const data = event.dataTransfer.getData('text/plain');\n        dropZone.innerHTML = \`Dropped: $\{data}\`;\n        dropZone.style.backgroundColor = 'lavender';\n        alert(\`Drop event successful for data: $\{data}\`);\n    });\n</script>`, 
            }, outputExample: {
                explanations: ['Dragging the purple item and releasing it inside the drop zone changes the box text to Dropped: purple-box, changes the background to lavender, and logs Drop event successful for data: purple-box.']
            }, 
        }, commonCases: ['Moving a task card to a new column in Kanban.','Uploading a dragged file to a server.','Appending an item to a shopping cart.']
    }, 
]

export const MediaEvents: Components[] = [
    {
        title: "", definitions: [
            ``,
            `**Purpose**: `,
            `**Example Scenario**: `
        ], examples: [
            {
                codeExample: {
                    code: ``, 
                }, outputExample: {
                    explanations: ['','','']
                }, explanation: ""
            }, {
                codeExample: {
                    code: ``, 
                }, outputExample: {
                    explanations: ['','','']
                }, explanation: ""
            }, 
        ], commonCases: [
                '','',''
            ]
    }, {
        title: "", definitions: [
            ``,
            `**Purpose**: `,
            `**Example Scenario**: `
        ], examples: [
            {
                codeExample: {
                    code: ``, 
                }, outputExample: {
                    explanations: ['','','']
                }, explanation: ""
            }, {
                codeExample: {
                    code: ``, 
                }, outputExample: {
                    explanations: ['','','']
                }, explanation: ""
            }, 
        ], commonCases: [
                '','',''
            ]
    }, 
]

export const AnimationEvents: Components[] = [
    {
        title: "", definitions: [
            ``,
            `**Purpose**: `,
            `**Example Scenario**: `
        ], example: {
            codeExample: {
                code: ``, 
            }, outputExample: {
                explanations: ['','','']
            }
        }, commonCases: [
                '','',''
            ]
    }, {
        title: "", definitions: [
            ``,
            `**Purpose**: `,
            `**Example Scenario**: `
        ], example: {
            codeExample: {
                code: ``, 
            }, outputExample: {
                explanations: ['','','']
            }
        }, commonCases: [
                '','',''
            ]
    }, {
        title: "", definitions: [
            ``,
            `**Purpose**: `,
            `**Example Scenario**: `
        ], example: {
            codeExample: {
                code: ``, 
            }, outputExample: {
                explanations: ['','','']
            }
        }, commonCases: [
                '','',''
            ]
    }
]

export const TouchEvents: Components[] = [
    {
        title: "", definitions: [
            ``,
            `**Purpose**: `,
            `**Example Scenario**: `
        ], example: {
            codeExample: {
                code: ``, 
            }, outputExample: {
                explanations: ['','','']
            }
        }, commonCases: [
                '','',''
            ]
    }, {
        title: "", definitions: [
            ``,
            `**Purpose**: `,
            `**Example Scenario**: `
        ], example: {
            codeExample: {
                code: ``, 
            }, outputExample: {
                explanations: ['','','']
            }
        }, commonCases: [
                '','',''
            ]
    }, {
        title: "", definitions: [
            ``,
            `**Purpose**: `,
            `**Example Scenario**: `
        ], example: {
            codeExample: {
                code: ``, 
            }, outputExample: {
                explanations: ['','','']
            }
        }, commonCases: [
                '','',''
            ]
    }
]

export const ClipboardEvents: Components[] = [
    {
        title: "", definitions: [
            ``,
            `**Purpose**: `,
            `**Example Scenario**: `
        ], example: {
            codeExample: {
                code: ``, 
            }, outputExample: {
                explanations: ['','','']
            }
        }, commonCases: [
                '','',''
            ]
    }
]

export const PrintingEvents: Components[] = [
    {
        title: "", definitions: [
            ``,
            `**Purpose**: `,
            `**Example Scenario**: `
        ], example: {
            codeExample: {
                code: ``, 
            }, outputExample: {
                explanations: ['','','']
            }
        }, commonCases: [
                '','',''
            ]
    }
]

export const MiscellaneousEvents: Components[] = [
    {
        title: "", definitions: [
            ``,
            `**Purpose**: `,
            `**Example Scenario**: `
        ], example: {
            codeExample: {
                code: ``, 
            }, outputExample: {
                explanations: ['','','']
            }
        }, commonCases: [
                '','',''
            ]
    }
]

/*
Window & Page Eventsload: Page finishes loading.unload: Page is being unloaded.beforeunload: Fires before document unloads.error: Resource fails to load.resize: Browser window changes size.scroll: Element or page scrolls.hashchange: URL anchor part changes.pageshow: User navigates to webpage.pagehide: User navigates away.Form Eventsblur: Element loses focus.change: Form element value changes.contextmenu: User right-clicks element.focus: Element gains focus.focusin: Element about to focus.focusout: Element about to blur.input: Element receives user input.invalid: Element fails validation constraints.reset: Form reset button clicked.search: Text cleared from input.select: Text selection in field.submit: Form submission requested.
Mouse Eventsclick: User clicks an element.dblclick: User double-clicks an element.mousedown: Mouse button is pressed.mouseenter: Mouse enters element boundaries.mouseleave: Mouse leaves element boundaries.mousemove: Mouse moves over element.mouseover: Mouse enters element/children.mouseout: Mouse leaves element/children.mouseup: Mouse button is released.wheel: Mouse wheel rolls over.
Keyboard Eventskeydown: Key is pressed down.keypress: Character key is pressed.keyup: Key is released up.
Drag & Drop Eventsdrag: Element is being dragged.dragend: Drag operation is finished.dragenter: Dragged item enters target.dragleave: Dragged item leaves target.dragover: Dragged item over target.dragstart: User starts dragging item.drop: Dragged item is dropped.
Media Events (Audio/Video)abort: Media loading is aborted.canplay: Media can start playing.canplaythrough: Media can play through.durationchange: Media duration time changes.ended: Media playback finishes completely.loadeddata: First media frame loads.loadedmetadata: Media metadata finishes loading.loadstart: Browser begins loading media.pause: Media playback is paused.play: Media playback has started.playing: Media plays after pause.progress: Browser fetches media data.ratechange: Media playback speed changes.seeked: Media seeking operation finishes.seeking: Media seeking operation begins.stalled: Browser trying media data.suspend: Media data loading suspended.timeupdate: Playback position changes format.volumechange: Media volume changes level.waiting: Playback stops lacking data.
Animation & Transition Eventsanimationstart: CSS animation begins running.animationiteration: CSS animation repeats cycle.animationend: CSS animation finishes running.transitionend: CSS transition finishes running.
Touch Eventstouchstart: Touch point placed surface.touchmove: Touch point moves surface.touchend: Touch point removed surface.touchcancel: Touch point disrupted unexpectedly.
Clipboard Eventscopy: Element content gets copied.cut: Element content gets cut.paste: Clipboard content gets pasted.
Printing Eventsbeforeprint: Print dialog opens up.afterprint: Print dialog closes down.
Miscellaneous Eventsfullscreenchange: Element enters/exits fullscreen.fullscreenerror: Fullscreen switch technical failure.message: Script receives a message.offline: Browser loses network access.online: Browser gains network access.open: WebSocket connection opens up.toggle: <details> element opens/closes.If
*/