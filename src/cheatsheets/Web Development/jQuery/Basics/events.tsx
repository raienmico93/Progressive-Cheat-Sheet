import type { Components } from "../../../../components/Documentation";

export const Events: Components[] = [
    {
        title: ''
    }
]
/*
# **jQuery Events – Research and Cheat Sheet**

## **1. Definition of jQuery Events**

**jQuery Events** are actions or occurrences on a webpage that jQuery can detect and respond to through JavaScript code.

These events allow developers to make webpages interactive by executing specific functions when users interact with webpage elements or when certain browser activities occur.

Examples include:

- Clicking a button.
- Typing text into an input field.
- Moving the mouse over an element.
- Submitting a form.
- Pressing a keyboard key.
- Loading a webpage.
- Scrolling through a page.

**Purpose:** jQuery Events allow developers to create interactive webpages by responding to user actions and browser events without manually handling all the underlying JavaScript event operations.

### **What is an Event Handler?**

An **Event Handler** is a function that executes when a particular event occurs.

For example, when a user clicks a button, an event handler can display a message.

```
$("button").on("click", function() {
    alert("Button clicked!");
});
```

**Explanation:**

- `$()` selects the button.
- `.on()` attaches an event handler.
- `"click"` specifies the event.
- `function()` contains the instructions to execute.
- `alert()` displays a message.

## **2. Basic jQuery Event Syntax**

### **General syntax**

```
$(selector).on("event", function() {
    // Statements to execute
});
```

### **Syntax components**

| Component    | Definition                                                 |
| ------------ | ---------------------------------------------------------- |
| `$()`        | jQuery function used to select HTML elements.              |
| `selector`   | Identifies the HTML element where the event will occur.    |
| `.on()`      | Attaches an event handler to the selected element.         |
| `"event"`    | Specifies the event type, such as click or mouseover.      |
| `function()` | Defines the instructions to execute when the event occurs. |
| `{ }`        | Contains the statements executed by the event handler.     |

### **Example**

```
<button id="myButton">Click Me</button>

<script>
$(document).ready(function() {
    $("#myButton").on("click", function() {
        alert("Hello, World!");
    });
});
</script>
```

**Output:**

## **Example webpage**

Click the button in an actual browser to trigger the event.

myButton

**Click Me**

Button element

Expected browser alert: Hello, World!

**Explanation:**

1. `$(document).ready()` waits until the HTML document is ready.
2. `$("#myButton")` selects the button using its ID.
3. `.on("click", ...)` attaches a click event handler.
4. When the user clicks the button, the function executes.
5. `alert()` displays the message.

## **3. Types of jQuery Events**

jQuery Events can be grouped into several categories according to the type of user interaction or browser activity.

## **jQuery Event categories**

**Mouse Events**

click, dblclick, mouseenter, mouseleave

**Keyboard Events**

keydown, keyup, keypress

**Form Events**

submit, change, focus, blur

**Document Events**

ready, load, resize, scroll

## **4. Mouse Events**

**Definition:** Mouse Events are events triggered when a user performs an action using a mouse or a similar pointing device.

### **A. `click()`

**Definition:** Occurs when the user clicks an HTML element.

**Syntax:**

```
$(selector).on("click", function() {
    // Statements
});
```

**Example:**

```
<button id="btn">Click Me</button>

<script>
$("#btn").on("click", function() {
    alert("You clicked the button!");
});
</script>
```

**Output:**

```
You clicked the button!
```

**Explanation:** When the user clicks the button, the click event executes the function and displays an alert message.

### **B. `dblclick()`

**Definition:** Occurs when the user double-clicks an HTML element.

**Syntax:**

```
$(selector).on("dblclick", function() {
    // Statements
});
```

**Example:**

```
<p id="text">Double-click this text.</p>

<script>
$("#text").on("dblclick", function() {
    alert("Text double-clicked!");
});
</script>
```

**Output:**

```
Text double-clicked!
```

**Explanation:** The message appears when the user double-clicks the paragraph.

### **C. `mouseenter`

**Definition:** Occurs when the mouse pointer enters an HTML element.

**Syntax:**

```
$(selector).on("mouseenter", function() {
    // Statements
});
```

**Example:**

```
<div id="box">Move your mouse here.</div>

<script>
$("#box").on("mouseenter", function() {
    $(this).css("background-color", "yellow");
});
</script>
```

**Output:**

```
Before: Normal background

After: Yellow background
```

**Explanation:**

- `mouseenter` detects when the pointer enters the box.
- `$(this)` refers to the element that triggered the handler.
- `.css()` changes its background color.

### **D. `mouseleave`

**Definition:** Occurs when the mouse pointer leaves an HTML element.

**Syntax:**

```
$(selector).on("mouseleave", function() {
    // Statements
});
```

**Example:**

```
<div id="box">Move your mouse here.</div>

<script>
$("#box").on("mouseleave", function() {
    $(this).css("background-color", "white");
});
</script>
```

**Output:**

```
Mouse leaves the box.

Background changes to white.
```

**Explanation:** The event detects when the pointer leaves the selected element and changes its background color.

### **E. `mousemove`

**Definition:** Occurs when the mouse pointer moves within an HTML element.

**Syntax:**

```
$(selector).on("mousemove", function(event) {
    // Statements
});
```

**Example:**

```
<div id="area">Move your mouse here.</div>
<p id="position"></p>

<script>
$("#area").on("mousemove", function(event) {
    $("#position").text(
        "X: " + event.pageX +
        " Y: " + event.pageY
    );
});
</script>
```

**Sample output:**

```
X: 250 Y: 180
```

**Explanation:** The event tracks the mouse position. `event.pageX` and `event.pageY` provide the pointer coordinates relative to the document.

## **5. Keyboard Events**

**Definition:** Keyboard Events are triggered when a user presses, releases, or interacts with keys on a keyboard.

### **A. `keydown`

**Definition:** Occurs when a keyboard key is pressed down.

**Syntax:**

```
$(selector).on("keydown", function(event) {
    // Statements
});
```

**Example:**

```
<input type="text" id="name">
<p id="output"></p>

<script>
$("#name").on("keydown", function() {
    $("#output").text("A key was pressed!");
});
</script>
```

**Sample output:**

```
A key was pressed!
```

**Explanation:** When the user presses a key while the input field is focused, the `keydown` event executes and displays a message.

### **B. `keyup`

**Definition:** Occurs when the user releases a pressed keyboard key.

**Syntax:**

```
$(selector).on("keyup", function(event) {
    // Statements
});
```

**Example:**

```
<input type="text" id="name">
<p id="output"></p>

<script>
$("#name").on("keyup", function() {
    $("#output").text("Key released!");
});
</script>
```

**Sample output:**

```
Key released!
```

**Explanation:** When the user releases a keyboard key, the event handler executes.

### **C. `keypress`

**Definition:** Historically used for detecting keyboard input associated with character-producing keys.

**Syntax:**

```
$(selector).on("keypress", function(event) {
    // Statements
});
```

**Example:**

```
<input type="text" id="name">

<script>
$("#name").on("keypress", function() {
    console.log("Character key pressed!");
});
</script>
```

**Expected console output:**

```
Character key pressed!
```

**Explanation:** The handler responds to the legacy `keypress` event.



Important

The `keypress` event is deprecated. For modern applications, use `keydown` or `keyup` instead.



### **Comparison of Keyboard Events**

| Event      | When it occurs                          |
| ---------- | --------------------------------------- |
| `keydown`  | When a key is pressed down.             |
| `keyup`    | When a pressed key is released.         |
| `keypress` | Legacy character-key event; deprecated. |

## **6. Form Events**

**Definition:** Form Events occur when users interact with HTML form elements, such as text fields, checkboxes, dropdown menus, and submit buttons.

### **A. `submit`

**Definition:** Occurs when a user submits an HTML form.

**Syntax:**

```
$(selector).on("submit", function(event) {
    // Statements
});
```

**Example:**

```
<form id="myForm">
    <input type="text" id="name" placeholder="Enter name">
    <button type="submit">Submit</button>
</form>

<script>
$("#myForm").on("submit", function(event) {
    event.preventDefault();

    alert("Form submitted!");
});
</script>
```

**Output:**

```
Form submitted!
```

**Explanation:**

- `#myForm` selects the form.
- `submit` detects when the form is submitted.
- `event.preventDefault()` prevents the browser's default form submission behavior.
- `alert()` displays the message.

### **B. `change`

**Definition:** Occurs when the value of a form element changes and the change is committed.

**Syntax:**

```
$(selector).on("change", function() {
    // Statements
});
```

**Example:**

```
<select id="course">
    <option value="">Select Course</option>
    <option value="BSIT">BSIT</option>
    <option value="BSCS">BSCS</option>
</select>

<p id="output"></p>

<script>
$("#course").on("change", function() {
    $("#output").text(
        "Selected: " + $(this).val()
    );
});
</script>
```

**Sample output:**

```
Selected: BSIT
```

**Explanation:**

- `change` detects when the selected option changes.
- `$(this).val()` retrieves the selected value.
- `.text()` displays the selected course.

### **C. `focus`

**Definition:** Occurs when an input element receives focus, usually when a user clicks it or navigates to it using the keyboard.

**Syntax:**

```
$(selector).on("focus", function() {
    // Statements
});
```

**Example:**

```
<input type="text" id="username" placeholder="Username">

<script>
$("#username").on("focus", function() {
    $(this).css("background-color", "lightyellow");
});
</script>
```

**Output:**

```
When the input is selected:

Background becomes light yellow.
```

**Explanation:** The `focus` event detects when the input field becomes active and changes its background color.

### **D. `blur`

**Definition:** Occurs when an element loses focus.

**Syntax:**

```
$(selector).on("blur", function() {
    // Statements
});
```

**Example:**

```
<input type="text" id="username">

<script>
$("#username").on("blur", function() {
    alert("Input field lost focus!");
});
</script>
```

**Output:**

```
Input field lost focus!
```

**Explanation:** The event executes when the user leaves the input field or moves focus to another element.

### **E. `select`

**Definition:** Occurs when text inside a text input or textarea is selected.

**Syntax:**

```
$(selector).on("select", function() {
    // Statements
});
```

**Example:**

```
<input type="text" id="text" value="Hello World">

<script>
$("#text").on("select", function() {
    alert("Text selected!");
});
</script>
```

**Output:**

```
Text selected!
```

**Explanation:** When the user highlights text inside the input field, the `select` event executes.

### **Form Events Summary**

| Event    | Purpose                                             |
| -------- | --------------------------------------------------- |
| `submit` | Detects form submission.                            |
| `change` | Detects a committed value change.                   |
| `focus`  | Detects when an element receives focus.             |
| `blur`   | Detects when an element loses focus.                |
| `select` | Detects text selection inside an input or textarea. |

## **7. Document and Window Events**

**Definition:** Document and Window Events are triggered by browser activities involving the webpage, document, or browser window.

### **A. `ready`

**Definition:** Occurs when the HTML document has been parsed and the DOM is ready for manipulation.

**Syntax:**

```
$(document).ready(function() {
    // Statements
});
```

**Example:**

```
<p id="message">Welcome!</p>

<script>
$(document).ready(function() {
    $("#message").text("Page is ready!");
});
</script>
```

**Output:**

```
Page is ready!
```

**Explanation:** The `ready` event ensures that the HTML elements are available before jQuery attempts to manipulate them.

A shorter equivalent syntax is:

```
$(function() {
    // Statements
});
```

### **B. `load`

**Definition:** Occurs when the browser finishes loading a resource, such as a window or image.

**Syntax:**

```
$(window).on("load", function() {
    // Statements
});
```

**Example:**

```
$(window).on("load", function() {
    alert("Page and its resources have loaded!");
});
```

**Output:**

```
Page and its resources have loaded!
```

**Explanation:** The handler executes after the window and its dependent resources have finished loading.

### **C. `resize`

**Definition:** Occurs when the browser window changes its dimensions.

**Syntax:**

```
$(window).on("resize", function() {
    // Statements
});
```

**Example:**

```
$(window).on("resize", function() {
    console.log("Window resized!");
});
```

**Output:**

```
Window resized!
```

**Explanation:** Whenever the user changes the browser window size, the event handler executes.

### **D. `scroll`

**Definition:** Occurs when the user scrolls through a webpage or a scrollable element.

**Syntax:**

```
$(window).on("scroll", function() {
    // Statements
});
```

**Example:**

```
<script>
$(window).on("scroll", function() {
    console.log("Page is scrolling!");
});
</script>
```

**Output:**

```
Page is scrolling!
```

**Explanation:** The event detects scrolling activity and executes the specified function.

### **Document and Window Events Summary**

| Event    | Purpose                                                   |
| -------- | --------------------------------------------------------- |
| `ready`  | Detects when the DOM is ready.                            |
| `load`   | Detects when the window and its resources finish loading. |
| `resize` | Detects browser window resizing.                          |
| `scroll` | Detects scrolling activity.                               |

## **8. Important jQuery Event Methods**

Aside from individual event types, jQuery provides methods for attaching, removing, and manually triggering event handlers.

### **A. `.on()` – Attach an Event Handler**

**Definition:** Attaches one or more event handlers to selected HTML elements.

**Syntax:**

```
$(selector).on("event", function() {
    // Statements
});
```

**Example:**

```
$("button").on("click", function() {
    alert("Button clicked!");
});
```

**Output:**

```
Button clicked!
```

**Explanation:** The `.on()` method registers a function that executes whenever the selected button is clicked.

### **B. `.off()` – Remove an Event Handler**

**Definition:** Removes an event handler previously attached using `.on()`.

**Syntax:**

```
$(selector).off("event");
```

**Example:**

```
$("#btn").on("click", function() {
    alert("Button clicked!");
});

$("#btn").off("click");
```

**Output:**

```
No alert appears when the button is clicked.
```

**Explanation:**

- `.on("click", ...)` attaches the click handler.
- `.off("click")` removes the click handler.
- Clicking the button no longer executes the attached function.

### **C. `.one()` – Execute an Event Handler Only Once**

**Definition:** Attaches an event handler that executes only once for each selected element and event type.

**Syntax:**

```
$(selector).one("event", function() {
    // Statements
});
```

**Example:**

```
<button id="btn">Click Me</button>

<script>
$("#btn").one("click", function() {
    alert("This message appears only once!");
});
</script>
```

**Output:**

First click:

```
This message appears only once!
```

Second click:

```
No alert appears.
```

**Explanation:** The `.one()` method automatically removes the event handler after it has executed once.

### **D. `.trigger()` – Manually Trigger an Event**

**Definition:** Manually executes event handlers attached to a selected element.

**Syntax:**

```
$(selector).trigger("event");
```

**Example:**

```
<button id="btn">Click Me</button>

<script>
$("#btn").on("click", function() {
    alert("Click event executed!");
});

$("#btn").trigger("click");
</script>
```

**Output:**

```
Click event executed!
```

**Explanation:**

- `.on()` attaches the click event handler.
- `.trigger("click")` manually invokes the click event.
- The alert appears even without the user physically clicking the button.

Note: `.trigger()` invokes jQuery handlers and may also invoke associated browser behavior. It does not perfectly reproduce every aspect of a real user interaction.

### **E. `.triggerHandler()` – Trigger an Event Handler Without Bubbling**

**Definition:** Executes the event handlers associated with the first matched element without triggering the event's normal bubbling behavior.

**Syntax:**

```
$(selector).triggerHandler("event");
```

**Example:**

```
$("#btn").on("click", function() {
    alert("Button handler executed!");
});

$("#btn").triggerHandler("click");
```

**Output:**

```
Button handler executed!
```

**Explanation:** The method executes the jQuery event handler on the first selected element. Unlike `.trigger()`, it does not bubble the event or invoke the element's native default action.

### **Event Handler Methods Summary**

| Method              | Purpose                                                         |
| ------------------- | --------------------------------------------------------------- |
| `.on()`             | Attach an event handler.                                        |
| `.off()`            | Remove an event handler.                                        |
| `.one()`            | Attach an event handler that executes once.                     |
| `.trigger()`        | Manually trigger an event.                                      |
| `.triggerHandler()` | Execute handlers on the first matched element without bubbling. |

## **9. The jQuery Event Object**

**Definition:** The jQuery Event Object is an object automatically passed to an event handler when an event occurs. It contains information about the event, including the event type, target element, and mouse or keyboard information.

### **Syntax**

```
$(selector).on("event", function(event) {
    // Access event properties
});
```

### **Common Event Object Properties**

| Property              | Definition                                                            |
| --------------------- | --------------------------------------------------------------------- |
| `event.type`          | Returns the type of event.                                            |
| `event.target`        | Identifies the original element that triggered the event.             |
| `event.currentTarget` | Identifies the element currently handling the event.                  |
| `event.pageX`         | Returns the horizontal mouse position relative to the document.       |
| `event.pageY`         | Returns the vertical mouse position relative to the document.         |
| `event.which`         | Returns a normalized key or mouse-button identifier where applicable. |
| `event.data`          | Retrieves data passed when the handler was attached.                  |

### **Example**

```
<button id="btn">Click Me</button>

<script>
$("#btn").on("click", function(event) {
    console.log("Event: " + event.type);
    console.log("Element: " + event.target.id);
});
</script>
```

**Expected console output:**

```
Event: click
Element: btn
```

**Explanation:**

- `event` receives the jQuery Event Object.
- `event.type` identifies the event as a click.
- `event.target.id` retrieves the ID of the element that triggered the event.

### **Important Event Object Methods**

**1. `preventDefault()`

Prevents the browser's default action associated with an event.

Syntax:

```
event.preventDefault();
```

Example:

```
$("a").on("click", function(event) {
    event.preventDefault();

    alert("Link navigation prevented!");
});
```

Output:

```
Link navigation prevented!
```

Explanation: The link's normal navigation is prevented, and the alert is displayed.

**2. `stopPropagation()`

Prevents an event from continuing to propagate or bubble to ancestor elements.

Syntax:

```
event.stopPropagation();
```

Example:

```
$("#child").on("click", function(event) {
    event.stopPropagation();

    alert("Child clicked!");
});

$("#parent").on("click", function() {
    alert("Parent clicked!");
});
```

**Output when the child is clicked:**

```
Child clicked!
```

Explanation: The child's click event does not continue bubbling to the parent, so the parent's event handler does not execute.

**Difference between the two:**

| Method              | Purpose                                  |
| ------------------- | ---------------------------------------- |
| `preventDefault()`  | Prevents the browser's default action.   |
| `stopPropagation()` | Stops event propagation through the DOM. |

## **10. Event Delegation in jQuery**

**Definition:** Event Delegation is a technique in which an event handler is attached to a parent element to handle events triggered by its matching child elements.

It is especially useful for elements dynamically added to a webpage after the original page has loaded.

### **Syntax**

```
$(parentSelector).on("event", childSelector, function() {
    // Statements
});
```

### **Syntax components**

| Component        | Description                                                    |
| ---------------- | -------------------------------------------------------------- |
| `parentSelector` | Parent element that receives the event.                        |
| `.on()`          | Attaches the event handler.                                    |
| `"event"`        | Specifies the event type.                                      |
| `childSelector`  | Identifies the child elements that should trigger the handler. |
| `function()`     | Contains the instructions to execute.                          |

### **Example**

```
<div id="container">
    <button class="item">First Button</button>
</div>

<script>
$("#container").on("click", ".item", function() {
    alert("Button clicked!");
});

// Add another button dynamically
$("#container").append(
    '<button class="item">Second Button</button>'
);
</script>
```

**Output:**

Both buttons display:

```
Button clicked!
```

**Explanation:**

1. The event handler is attached to `#container`.
2. `.item` specifies which child elements should respond.
3. The first button already exists in the HTML.
4. The second button is added dynamically using `.append()`.
5. Both buttons respond to clicks because the parent handles their bubbled events.

**Direct vs. Delegated Event Handling**

| Direct Event Handling                                    | Delegated Event Handling                                          |
| -------------------------------------------------------- | ----------------------------------------------------------------- |
| Attaches an event handler directly to selected elements. | Attaches an event handler to a parent element.                    |
| Suitable for existing elements.                          | Suitable for existing and dynamically added matching descendants. |
| Uses `.on("click", handler)`.                            | Uses `.on("click", selector, handler)`.                           |

## **11. Complete jQuery Events Example**

**Scenario:** Create a simple webpage that demonstrates multiple jQuery events, including click, mouseenter, keyup, and change.

### **Complete HTML, CSS, and jQuery Code**

```
<!DOCTYPE html>
<html>
<head>
    <title>jQuery Events Example</title>

    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>

    <style>
        #box {
            width: 200px;
            padding: 30px;
            background-color: lightblue;
            text-align: center;
        }
    </style>
</head>
<body>

    <h2>jQuery Events Demonstration</h2>

    <!-- Click Event -->
    <button id="btn">Click Me</button>
    <p id="message"></p>

    <!-- Mouse Event -->
    <div id="box">Move Mouse Here</div>

    <!-- Keyboard Event -->
    <input type="text" id="username"
           placeholder="Enter your name">
    <p id="typing"></p>

    <!-- Form Event -->
    <select id="course">
        <option value="">Select Course</option>
        <option value="BSIT">BSIT</option>
        <option value="BSCS">BSCS</option>
    </select>

    <p id="selected"></p>

    <script>
    $(document).ready(function() {

        // Click Event
        $("#btn").on("click", function() {
            $("#message").text("Button clicked!");
        });

        // Mouse Event
        $("#box").on("mouseenter", function() {
            $(this).css("background-color", "yellow");
        });

        // Keyboard Event
        $("#username").on("keyup", function() {
            $("#typing").text("Hello, " + $(this).val());
        });

        // Change Event
        $("#course").on("change", function() {
            $("#selected").text(
                "Selected Course: " + $(this).val()
            );
        });

    });
    </script>

</body>
</html>
```

### **Expected Outputs and Explanations**

| Event      | User action                       | Expected output            |
| ---------- | --------------------------------- | -------------------------- |
| Click      | Click the button.                 | Button clicked!            |
| Mouseenter | Move the mouse over the box.      | Background becomes yellow. |
| Keyup      | Type `John` and release the keys. | Hello, John                |
| Change     | Select BSIT.                      | Selected Course: BSIT      |

**Explanation:**

This program demonstrates how jQuery Events make a webpage interactive.

- The click event responds to button clicks.
- The mouseenter event changes the box background.
- The keyup event displays the text entered by the user.
- The change event displays the selected course.
- The ready event ensures that the HTML document is ready before the event handlers are attached.

## **12. jQuery Events Cheat Sheet Summary**

This table provides a quick reference to the commonly used jQuery Events and their syntax.

### **Mouse Events**

| Event        | Syntax                                |
| ------------ | ------------------------------------- |
| Click        | `$("button").on("click", handler)`    |
| Double-click | `$("button").on("dblclick", handler)` |
| Mouse enter  | `$("div").on("mouseenter", handler)`  |
| Mouse leave  | `$("div").on("mouseleave", handler)`  |
| Mouse move   | `$("div").on("mousemove", handler)`   |
| Mouse down   | `$("div").on("mousedown", handler)`   |
| Mouse up     | `$("div").on("mouseup", handler)`     |

### **Keyboard Events**

| Event                  | Syntax                               |
| ---------------------- | ------------------------------------ |
| Key down               | `$("input").on("keydown", handler)`  |
| Key up                 | `$("input").on("keyup", handler)`    |
| Key press (deprecated) | `$("input").on("keypress", handler)` |

### **Form Events**

| Event  | Syntax                             |
| ------ | ---------------------------------- |
| Submit | `$("form").on("submit", handler)`  |
| Change | `$("input").on("change", handler)` |
| Focus  | `$("input").on("focus", handler)`  |
| Blur   | `$("input").on("blur", handler)`   |
| Select | `$("input").on("select", handler)` |

### **Document and Window Events**

| Event  | Syntax                            |
| ------ | --------------------------------- |
| Ready  | `$(document).ready(handler)`      |
| Load   | `$(window).on("load", handler)`   |
| Resize | `$(window).on("resize", handler)` |
| Scroll | `$(window).on("scroll", handler)` |

### **Event Handling Methods**

| Method                   | Syntax                                |
| ------------------------ | ------------------------------------- |
| Attach handler           | `$(selector).on("click", handler)`    |
| Remove handler           | `$(selector).off("click")`            |
| Execute once             | `$(selector).one("click", handler)`   |
| Trigger event            | `$(selector).trigger("click")`        |
| Trigger without bubbling | `$(selector).triggerHandler("click")` |

## **13. Important Differences to Remember**

| Concept           | Description                                                               |
| ----------------- | ------------------------------------------------------------------------- |
| Event             | An action or occurrence, such as clicking a button.                       |
| Event Handler     | A function that executes when an event occurs.                            |
| Event Listener    | A mechanism for listening for an event.                                   |
| Event Object      | Contains information about the event.                                     |
| Event Delegation  | Uses a parent element to handle events from matching descendants.         |
| Event Propagation | The process by which an event travels through the DOM.                    |
| Event Bubbling    | The process of an event moving from a child element toward its ancestors. |

## **14. Key Takeaways**

1. jQuery Events allow webpages to respond to user interactions.
2. Mouse Events handle mouse-related actions.
3. Keyboard Events handle keyboard interactions.
4. Form Events handle form-related activities.
5. Document and Window Events handle browser and webpage activities.
6. `.on()` attaches event handlers.
7. `.off()` removes event handlers.
8. `.one()` executes an event handler only once.
9. `.trigger()` manually triggers an event.
10. The Event Object provides information about an event.
11. `preventDefault()` prevents the default browser action.
12. `stopPropagation()` prevents an event from bubbling.
13. Event Delegation allows parent elements to handle events from dynamically added child elements.

## **15. References and Further Reading**

The following are official jQuery documentation and learning resources:

1. [jQuery API – Events](https://api.jquery.com/category/events/?utm_source=chatgpt.com) – Overview of jQuery event types.
2. [jQuery API – .on()](https://api.jquery.com/on/?utm_source=chatgpt.com) – Attaching event handlers.
3. [jQuery API – .off()](https://api.jquery.com/off/?utm_source=chatgpt.com) – Removing event handlers.
4. [jQuery API – .trigger()](https://api.jquery.com/trigger/?utm_source=chatgpt.com) – Triggering events programmatically.
5. [jQuery API – Event Object](https://api.jquery.com/category/events/event-object/?utm_source=chatgpt.com) – Event properties and information.
6. [jQuery Learning Center – Triggering Event Handlers](https://learn.jquery.com/events/triggering-event-handlers/?utm_source=chatgpt.com) – Understanding event triggering.

Technical note: This research uses the modern `.on()` and `.off()` event-handling approach. Older event shorthand methods such as `.click()` and `.keypress()` have deprecated aspects in modern jQuery versions. Prefer `.on()` for event attachment.

**Recommended next topic:** jQuery Effects (Hide, Show, Toggle, Fade, and Slide), with definitions, syntax components, examples, expected outputs, and explanations.
*/