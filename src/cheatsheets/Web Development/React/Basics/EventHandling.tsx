import { type Components } from "../../../../components/Documentation"

export const ReactEventHandling: Components[] = [
    {
        title: ''
    }
]
/*
# **React Event Handling – Research and Cheat Sheet**

## **1. Definition of React Event Handling**

**React Event Handling** is the process of responding to user interactions in a React application by executing specific functions called *event handlers*.
These interactions include clicking buttons, typing in input fields, submitting forms, moving the mouse, pressing keyboard keys, and selecting items.
React allows developers to attach event handlers to JSX elements using event attributes (also called event props).
**Purpose:** React Event Handling makes web applications interactive by allowing them to respond to user actions and perform specific operations.

### **Definition of an Event**

An **event** is an action or occurrence recognized by the browser that can trigger a particular response in an application.

Examples:

- Clicking a button.
- Typing a character into a text field.
- Submitting a form.
- Moving the mouse over an element.
- Pressing a keyboard key.

### **Definition of an Event Handler**

An **event handler** is a JavaScript function that executes when a particular event occurs.

For example, `handleClick()` is an event handler that can execute when a user clicks a button.

React uses function references as event handlers rather than strings of JavaScript code.



## **2. Basic React Event Handling Syntax**

### **General Syntax**

```
<Element eventName={eventHandler}>
    Content
</Element>
```

### **Example**

```
function App() {

    function handleClick() {
        alert("Button clicked!");
    }

    return (
        <button onClick={handleClick}>
            Click Me
        </button>
    );
}

export default App;
```

### **Components of the Syntax**

| Component                | Description                                      |
| ------------------------ | ------------------------------------------------ |
| `function App()`         | Declares a React function component.             |
| `function handleClick()` | Defines the event handler function.              |
| `return`                 | Returns the JSX elements to display.             |
| `<button>`               | HTML button element.                             |
| `onClick`                | React event prop that responds to click events.  |
| `{handleClick}`          | Passes the event handler function to the button. |
| `alert()`                | Displays a browser alert message.                |
| `export default App`     | Exports the component for use in other files.    |

### **Expected Output**

## **Button Example**

Simulated application output

Click Me

Click the button to trigger the event.

**Explanation:**

1. The user clicks the button.
2. React detects the `onClick` event.
3. React executes the `handleClick` function.
4. The `alert()` function displays the message `Button clicked!`.

## **3. Types of React Event Handling**

React supports different event handlers depending on the user's interaction with the application.

### **A. `onClick` – Click Event**

**Definition:** The `onClick` event handler executes a function when a user clicks an element.

**Syntax:**

```
<Element onClick={functionName}>
    Content
</Element>
```

**Example:**

```
function App() {

    function handleClick() {
        alert("Hello, React!");
    }

    return (
        <button onClick={handleClick}>
            Click Here
        </button>
    );
}
```

**Expected Output:**

```
Hello, React!
```

**Explanation:**

When the user clicks the button, React executes `handleClick()`, displaying an alert containing `Hello, React!`.

### **B. `onChange` – Change Event**

**Definition:** The `onChange` event handler executes when the value of an input element changes.

It is commonly used with text fields, checkboxes, and select elements.

**Syntax:**

```
<input
    type="text"
    onChange={functionName}
/>
```

**Example:**

```
function App() {

    function handleChange(event) {
        console.log(event.target.value);
    }

    return (
        <input
            type="text"
            onChange={handleChange}
            placeholder="Enter your name"
        />
    );
}
```

**Sample Input:**

```
John
```

**Expected Console Output:**

```
J
Jo
Joh
John
```

**Explanation:**

- `onChange` detects changes in the input field.
- `event` receives the React event object.
- `event.target` refers to the element that triggered the event.
- `event.target.value` retrieves the current input value.
- `console.log()` displays the value in the browser console.

Each output represents the value after another character is entered.

### **C. `onSubmit` – Form Submission Event**

**Definition:** The `onSubmit` event handler executes when a form is submitted.

**Syntax:**

```
<form onSubmit={functionName}>
    Form elements
    <button type="submit">Submit</button>
</form>
```

**Example:**

```
function App() {

    function handleSubmit(event) {
        event.preventDefault();

        alert("Form submitted!");
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter name" />

            <button type="submit">
                Submit
            </button>
        </form>
    );
}
```

**Expected Output:**

```
Form submitted!
```

**Explanation:**

- `onSubmit` detects form submission.
- `handleSubmit()` executes when the form is submitted.
- `event.preventDefault()` prevents the browser's default form submission behavior.
- `alert()` displays the confirmation message.

### **D. `onMouseOver` – Mouse Over Event**

**Definition:** The `onMouseOver` event handler executes when the mouse pointer moves over an element.

**Syntax:**

```
<Element onMouseOver={functionName}>
    Content
</Element>
```

**Example:**

```
function App() {

    function handleMouseOver() {
        console.log("Mouse is over the element!");
    }

    return (
        <h2 onMouseOver={handleMouseOver}>
            Move your mouse here
        </h2>
    );
}
```

**Expected Console Output:**

```
Mouse is over the element!
```

**Explanation:**

When the mouse pointer moves over the heading, React triggers `onMouseOver` and executes `handleMouseOver()`.

### **E. `onMouseOut` – Mouse Out Event**

**Definition:** The `onMouseOut` event handler executes when the mouse pointer leaves an element or moves from it to another element.

**Syntax:**

```
<Element onMouseOut={functionName}>
    Content
</Element>
```

**Example:**

```
function App() {

    function handleMouseOut() {
        console.log("Mouse left the element!");
    }

    return (
        <h2 onMouseOut={handleMouseOut}>
            Move your mouse here
        </h2>
    );
}
```

**Expected Console Output:**

```
Mouse left the element!
```

**Explanation:**

When the mouse pointer leaves the heading, React executes the `handleMouseOut()` function.

### **F. `onKeyDown` – Keyboard Key Press Event**

**Definition:** The `onKeyDown` event handler executes when a keyboard key is pressed while an element has keyboard focus.

**Syntax:**

```
<input onKeyDown={functionName} />
```

**Example:**

```
function App() {

    function handleKeyDown(event) {
        console.log("Key pressed: " + event.key);
    }

    return (
        <input
            type="text"
            onKeyDown={handleKeyDown}
            placeholder="Press a key"
        />
    );
}
```

**Sample Input:**

```
A
```

**Expected Console Output:**

```
Key pressed: a
```

**Explanation:**

- `onKeyDown` detects a keyboard key press.
- `event.key` retrieves the key associated with the event.
- `console.log()` displays the pressed key.

### **G. `onFocus` – Focus Event**

**Definition:** The `onFocus` event handler executes when an element receives focus, such as when a user clicks an input field or navigates to it using the keyboard.

**Syntax:**

```
<input onFocus={functionName} />
```

**Example:**

```
function App() {

    function handleFocus() {
        console.log("Input field is focused!");
    }

    return (
        <input
            type="text"
            onFocus={handleFocus}
            placeholder="Click this field"
        />
    );
}
```

**Expected Console Output:**

```
Input field is focused!
```

**Explanation:**

When the input field receives focus, React triggers the `onFocus` event and executes the corresponding function.

### **H. `onBlur` – Blur Event**

**Definition:** The `onBlur` event handler executes when an element loses focus.

**Syntax:**

```
<input onBlur={functionName} />
```

**Example:**

```
function App() {

    function handleBlur() {
        console.log("Input field lost focus!");
    }

    return (
        <input
            type="text"
            onBlur={handleBlur}
            placeholder="Click this field"
        />
    );
}
```

**Expected Console Output:**

```
Input field lost focus!
```

**Explanation:**

When the user clicks outside the input field or moves focus elsewhere, React executes the `handleBlur()` function.

## **4. Other Common React Event Handlers**

Here are additional event handlers frequently used in React applications.

| Event handler   | Definition / Purpose                               |
| --------------- | -------------------------------------------------- |
| `onDoubleClick` | Executes when an element is double-clicked.        |
| `onMouseEnter`  | Executes when the mouse pointer enters an element. |
| `onMouseLeave`  | Executes when the mouse pointer leaves an element. |
| `onKeyUp`       | Executes when a keyboard key is released.          |
| `onInput`       | Responds to user input in an element.              |
| `onSelect`      | Responds when text is selected.                    |
| `onScroll`      | Executes when an element is scrolled.              |
| `onCopy`        | Responds when content is copied.                   |
| `onPaste`       | Responds when content is pasted.                   |
| `onCut`         | Responds when content is cut.                      |
| `onDrag`        | Responds while an element is being dragged.        |
| `onDrop`        | Responds when dragged content is dropped.          |

**Example of `onDoubleClick`**:**

```
function App() {

    function handleDoubleClick() {
        alert("You double-clicked!");
    }

    return (
        <button onDoubleClick={handleDoubleClick}>
            Double Click Me
        </button>
    );
}
```

**Expected Output:**

```
You double-clicked!
```

**Explanation:** When the user double-clicks the button, React triggers `onDoubleClick` and executes the `handleDoubleClick()` function.

## **5. Different Ways to Write React Event Handlers**

React supports different ways of defining event handler functions.

### **A. Using a Named Function**

**Definition:** A named function is a separately declared function that is passed to an event prop.

**Syntax:**

```
function handleClick() {
    // Statements
}

<button onClick={handleClick}>
    Click Me
</button>
```

**Example:**

```
function App() {

    function handleClick() {
        console.log("Button clicked!");
    }

    return (
        <button onClick={handleClick}>
            Click Me
        </button>
    );
}
```

**Output:**

```
Button clicked!
```

**Explanation:** The `handleClick` function is declared separately and passed to the `onClick` event prop. React executes it when the button is clicked.

### **B. Using an Arrow Function**

**Definition:** An arrow function is a shorter way of defining a JavaScript function. It can also be used as an event handler in React.

**Syntax:**

```
<button onClick={() => {
    // Statements
}}>
    Click Me
</button>
```

**Example:**

```
function App() {

    return (
        <button onClick={() => {
            alert("Hello!");
        }}>
            Click Me
        </button>
    );
}
```

**Output:**

```
Hello!
```

**Explanation:** The arrow function is written directly inside the JSX event prop. It executes when the user clicks the button.

### **C. Passing Arguments to Event Handlers**

**Definition:** Passing arguments allows an event handler to receive specific values when it executes.

**Syntax:**

```
<button onClick={() => functionName(argument)}>
    Click Me
</button>
```

**Example:**

```
function App() {

    function handleClick(name) {
        alert("Hello, " + name);
    }

    return (
        <button onClick={() => handleClick("John")}>
            Greet User
        </button>
    );
}
```

**Output:**

```
Hello, John
```

**Explanation:**

- `handleClick(name)` defines a function with a parameter.
- `"John"` is passed as an argument.
- The arrow function delays the function call until the button is clicked.
- The function combines `"Hello, "` with the supplied name.

**Important:** Use `onClick={handleClick}` when passing a function reference. Use `onClick={() => handleClick("John")}` when you need to pass an argument.

Avoid writing `onClick={handleClick()}` because that executes the function during rendering rather than waiting for a click.

[image](https://www.google.com/s2/favicons?domain=https://react.dev\&sz=32)

React+1



## **6. React Event Object**

**Definition:** The React Event Object is an object automatically passed to an event handler when an event occurs. It provides information about the event and methods for controlling its behavior.

React provides a normalized event interface commonly called a **Synthetic Event**.

### **Basic Syntax**

```
function handleClick(event) {
    // Access event information
}
```

### **Common Event Object Properties**

| Property              | Description                                                  |
| --------------------- | ------------------------------------------------------------ |
| `event.type`          | Retrieves the event type.                                    |
| `event.target`        | Identifies the element that triggered the event.             |
| `event.currentTarget` | Identifies the element whose handler is currently executing. |
| `event.target.value`  | Retrieves the value of an input element.                     |
| `event.key`           | Retrieves the keyboard key associated with the event.        |
| `event.nativeEvent`   | Provides access to the underlying browser event.             |

### **Example**

```
function App() {

    function handleClick(event) {
        console.log(event.type);
        console.log(event.target.tagName);
    }

    return (
        <button onClick={handleClick}>
            Click Me
        </button>
    );
}
```

**Expected Console Output:**

```
click
BUTTON
```

**Explanation:**

1. The user clicks the button.
2. React passes the event object to `handleClick`.
3. `event.type` retrieves the event type, which is `click`.
4. `event.target.tagName` retrieves the HTML tag name, which is `BUTTON`.

## **7. Important React Event Handling Methods**

### **A. `preventDefault()` – Prevent Default Browser Behavior**

**Definition:** Prevents the browser's default action associated with an event.

**Syntax:**

```
event.preventDefault();
```

**Example:**

```
function App() {

    function handleSubmit(event) {
        event.preventDefault();

        console.log("Default submission prevented!");
    }

    return (
        <form onSubmit={handleSubmit}>
            <button type="submit">
                Submit
            </button>
        </form>
    );
}
```

**Expected Console Output:**

```
Default submission prevented!
```

**Explanation:**

Normally, submitting a form can cause the browser to navigate or reload the page. Calling `preventDefault()` prevents that default action, allowing React to handle the submission.

### **B. `stopPropagation()` – Stop Event Propagation**

**Definition:** Prevents an event from continuing to propagate to parent elements in the event propagation process.

**Syntax:**

```
event.stopPropagation();
```

**Example:**

```
function App() {

    function handleParent() {
        console.log("Parent clicked!");
    }

    function handleChild(event) {
        event.stopPropagation();

        console.log("Child clicked!");
    }

    return (
        <div onClick={handleParent}>
            <button onClick={handleChild}>
                Click Child
            </button>
        </div>
    );
}
```

**Expected Console Output:**

```
Child clicked!
```

**Explanation:**

- The button is inside a parent `<div>`.
- Clicking the button triggers its `onClick` event.
- `stopPropagation()` prevents the click event from reaching the parent's click handler.
- Therefore, only `Child clicked!` appears.

Without `stopPropagation()`, both handlers would execute:

```
Child clicked!
Parent clicked!
```

### **Difference Between `preventDefault()` and `stopPropagation()`

| Method              | Purpose                                              |
| ------------------- | ---------------------------------------------------- |
| `preventDefault()`  | Prevents the browser's default action.               |
| `stopPropagation()` | Stops the event from propagating to parent elements. |

These methods perform different functions and are not interchangeable.


## **8. React Event Handling with State (**`useState`**)**

**Definition:** React State is a component's memory that stores information and allows the interface to update when that information changes.

Event handling and state are commonly used together to create interactive applications.

### **Syntax**

```
import { useState } from "react";

const [state, setState] = useState(initialValue);
```

**Components:**

| Component      | Description                                  |
| -------------- | -------------------------------------------- |
| `useState`     | React Hook used to manage state.             |
| `state`        | Variable containing the current state value. |
| `setState`     | Function used to update the state.           |
| `initialValue` | Initial value assigned to the state.         |

### **Example: Click Counter**

```
import { useState } from "react";

function App() {

    const [count, setCount] = useState(0);

    function handleClick() {
        setCount(count + 1);
    }

    return (
        <div>
            <h2>Counter: {count}</h2>

            <button onClick={handleClick}>
                Increase
            </button>
        </div>
    );
}

export default App;
```

**Initial Output:**

```
Counter: 0

[Increase]
```

**After one click:**

```
Counter: 1

[Increase]
```

**After two clicks:**

```
Counter: 2

[Increase]
```

**Explanation:**

1. `useState(0)` initializes the counter to zero.
2. `count` stores the current counter value.
3. `setCount()` updates the counter.
4. `onClick={handleClick}` detects button clicks.
5. `setCount(count + 1)` increases the counter by one.
6. React re-renders the component to display the updated value.

### **Interactive Example**

## **React Click Counter**

Demonstration of event handling and state updates

# **0**

Current counter value

Increase +1Reset

**What happens?**

- Increase triggers a click event.
- The counter state increases.
- React updates the displayed number.
- Reset returns the value to zero.

This example demonstrates how event handlers can update component state and change the user interface.

[image](https://www.google.com/s2/favicons?domain=https://react.dev\&sz=32)

React+1



## **9. Complete React Event Handling Example**

**Scenario:** Create a simple interactive student information form that accepts a student's name and displays it after submission.

### **Step 1: Create the React component**

File: `App.jsx`

```
import { useState } from "react";

function App() {

    const [name, setName] = useState("");
    const [displayName, setDisplayName] = useState("");

    function handleChange(event) {
        setName(event.target.value);
    }

    function handleSubmit(event) {
        event.preventDefault();

        setDisplayName(name);
    }

    return (
        <div>
            <h2>Student Information</h2>
            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    value={name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                />

                <button type="submit">
                    Submit
                </button>

            </form>

            <h3>Student Name: {displayName}</h3>
        </div>
    );
}

export default App;
```

### **Step 2: Sample Input**

The user enters:

```
John
```

Then clicks the Submit button.

### **Step 3: Expected Output**

```
Student Information

[John] [Submit]

Student Name: John
```

### **Step 4: Explanation**

1. `useState("")` creates two state variables: `name` and `displayName`.
2. `onChange={handleChange}` detects changes in the input field.
3. `event.target.value` retrieves the student's entered name.
4. `setName()` updates the `name` state.
5. `onSubmit={handleSubmit}` detects when the form is submitted.
6. `event.preventDefault()` prevents the browser's default form submission behavior.
7. `setDisplayName(name)` updates the displayed student name.
8. `{displayName}` displays the submitted name in the interface.

**Important concepts demonstrated:**

- Event handling
- Event objects
- Input handling
- Form submission
- State management
- React component rendering

## **10. React Event Handling Cheat Sheet**

This table summarizes the important syntax and methods discussed in this research.

| Event / Method   | Syntax                              | Purpose                            |
| ---------------- | ----------------------------------- | ---------------------------------- |
| Click            | `onClick={handleClick}`             | Handles button clicks.             |
| Change           | `onChange={handleChange}`           | Handles input changes.             |
| Submit           | `onSubmit={handleSubmit}`           | Handles form submissions.          |
| Mouse Over       | `onMouseOver={handleMouseOver}`     | Handles mouse-over events.         |
| Mouse Out        | `onMouseOut={handleMouseOut}`       | Handles mouse-out events.          |
| Double Click     | `onDoubleClick={handleDoubleClick}` | Handles double clicks.             |
| Key Down         | `onKeyDown={handleKeyDown}`         | Handles keyboard presses.          |
| Key Up           | `onKeyUp={handleKeyUp}`             | Handles keyboard releases.         |
| Focus            | `onFocus={handleFocus}`             | Handles element focus.             |
| Blur             | `onBlur={handleBlur}`               | Handles loss of focus.             |
| Prevent Default  | `event.preventDefault()`            | Prevents default browser behavior. |
| Stop Propagation | `event.stopPropagation()`           | Stops event propagation.           |
| Event Target     | `event.target`                      | Identifies the event source.       |
| Event Value      | `event.target.value`                | Retrieves an input value.          |
| State            | `useState(value)`                   | Manages component state.           |

## **11. Important Rules in React Event Handling**

1. **Use camelCase:** React event names use camelCase, such as `onClick`, not `onclick`.
2. **Pass functions, not strings:** Use `onClick={handleClick}`, not `onClick="handleClick"`.
3. **Do not immediately call the handler:** Use `onClick={handleClick}`, not `onClick={handleClick()}`.
4. **Use arrow functions for arguments:** Use `onClick={() => handleClick("John")}`.
5. **Use the event object:** Access event information through parameters such as `event` or `e`.
6. **Use `preventDefault()` when necessary:** This prevents the browser's default behavior.
7. **Use `stopPropagation()` when necessary:** This prevents an event from reaching parent handlers.
8. **Use `useState` for changing interface data:** State updates allow React to render updated information.
9. **Use appropriate HTML elements:** Use actual buttons for button actions and form elements for user input.

## **12. Key Takeaways**

React Event Handling is an essential concept in React development because it allows applications to respond to user interactions.

The most important concepts to remember are:

- **Event:** An action performed by a user or recognized by the browser.
- **Event Handler:** A function that executes when an event occurs.
- **Event Prop:** A JSX property used to attach an event handler.
- **Event Object:** An object containing information about an event.
- `onClick`**:** Handles click interactions.
- `onChange`**:** Handles changes in input values.
- `onSubmit`**:** Handles form submissions.
- `preventDefault()`**:** Prevents default browser actions.
- `stopPropagation()`**:** Stops event propagation.
- `useState`**:** Stores and updates component information.

## **13. References and Further Reading**

The following are official React documentation sources used for this research.

1. **Responding to Events** – [React Official Documentation](https://react.dev/learn/responding-to-events?utm_source=chatgpt.com)
2. **Adding Interactivity** – [React Official Documentation](https://react.dev/learn/adding-interactivity?utm_source=chatgpt.com)
3. **Common React Components and Event Object** – [React API Reference](https://react.dev/reference/react-dom/components/common?utm_source=chatgpt.com)
4. **Separating Events from Effects** – [React Official Documentation](https://react.dev/learn/separating-events-from-effects?utm_source=chatgpt.com)
5. **Quick Start** – [React Official Documentation](https://react.dev/learn?utm_source=chatgpt.com)

Documentation note: Examples use modern React function components, JSX, and Hooks.

**Recommended next study topic:** React State Management (`useState`) — definitions, syntax, components, examples, outputs, and explanations. This builds directly on event handling because state allows React to update the interface in response to user interactions.
*/