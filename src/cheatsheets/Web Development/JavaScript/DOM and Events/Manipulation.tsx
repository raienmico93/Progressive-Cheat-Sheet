import { type Components } from "../../../../components/Documentation"

export const JSDOMManipulation: Components[] = [
    {
        title: ''
    }
]

/*
# **JavaScript DOM Manipulating Elements – Research and Cheat Sheet**

## **1. Definition of JavaScript DOM Manipulation**

**DOM (Document Object Model)** is a programming interface that represents an HTML document as a structured tree of objects or nodes. It allows JavaScript to access, modify, add, and remove HTML elements and their contents.

**DOM Manipulation** is the process of using JavaScript to dynamically change the structure, content, attributes, and styles of an HTML document without manually editing the HTML file.

Through DOM manipulation, developers can:

- Change the text inside HTML elements.
- Change HTML element attributes.
- Modify CSS styles.
- Add new HTML elements.
- Remove existing HTML elements.
- Change element classes.
- Respond to user interactions, such as button clicks.

**Example of DOM manipulation:**

Original HTML:

```
<h1 id="title">Hello World</h1>
```

JavaScript:

```
document.getElementById("title").textContent = "Welcome!";
```

Output displayed on the webpage:

# **Welcome!**

Text successfully changed

**Explanation:** JavaScript selects the heading with the ID `title` and changes its text from `Hello World` to `Welcome!`.

According to MDN, DOM manipulation allows JavaScript to access and control the document's structure, content, and styling.



## **2. Understanding the DOM Tree**

The DOM represents HTML elements in a hierarchical tree structure.

**Example HTML:**

```
<html>
    <body>
        <h1>My Website</h1>
        <p>Hello World!</p>
    </body>
</html>
```

**DOM Tree structure:**

**Document**

**HTML**

**BODY**

**H1**

My Website

**P**

Hello World!

Simplified representation of the HTML document tree.

**Components of the DOM tree:**

| Component | Definition                                                     |
| --------- | -------------------------------------------------------------- |
| Document  | Represents the entire HTML document.                           |
| Element   | An HTML tag, such as `h1`, `p`, or `div`.                      |
| Node      | A general object in the DOM tree, including elements and text. |
| Parent    | An element that contains another node.                         |
| Child     | A node contained inside another node.                          |
| Sibling   | Nodes that share the same parent.                              |
| Text node | Contains the text inside an HTML element.                      |

## **3. Basic Syntax of DOM Manipulation**

The general syntax for manipulating an HTML element is:

```
document.getElementById("elementID").property = value;
```

**Components:**

| Component          | Description                                               |
| ------------------ | --------------------------------------------------------- |
| `document`         | Represents the current HTML document.                     |
| `getElementById()` | Finds an element using its ID.                            |
| `"elementID"`      | The ID of the HTML element to select.                     |
| `property`         | The property to modify, such as `textContent` or `style`. |
| `value`            | The new value assigned to the property.                   |

DOM manipulation generally involves three basic steps:

1. Select an HTML element.
2. Modify the selected element.
3. Display the updated result in the browser.

## **4. Common JavaScript DOM Manipulation Methods and Properties**

### **A. `getElementById()` – Select an Element by ID**

**Definition:** Retrieves an HTML element using its unique ID attribute.

**Syntax:**

```
document.getElementById("elementID");
```

**Example:**

```
<h1 id="title">Hello World</h1>

<script>
    let heading = document.getElementById("title");

    console.log(heading);
</script>
```

**Output in the browser console:**

```
<h1 id="title">Hello World</h1>
```

**Explanation:**

- `document` accesses the HTML document.
- `getElementById()` searches for an element with the specified ID.
- `"title"` is the ID being searched for.
- `heading` stores the selected HTML element.

If no matching element exists, the method returns `null`.

### **B. `querySelector()` – Select an Element Using a CSS Selector**

**Definition:** Selects the first HTML element that matches a specified CSS selector.

**Syntax:**

```
document.querySelector("CSS-selector");
```

**Example:**

```
<p class="message">Hello Students!</p>

<script>
    let paragraph = document.querySelector(".message");

    console.log(paragraph.textContent);
</script>
```

**Output:**

```
Hello Students!
```

**Explanation:**

- `querySelector()` selects an element using a CSS selector.
- `.message` selects an element with the class `message`.
- `textContent` retrieves its text.

Remember:

- `#title` selects an ID.
- `.message` selects a class.
- `p` selects a paragraph element.

### **C. `querySelectorAll()` – Select Multiple Elements**

**Definition:** Selects all elements that match a specified CSS selector and returns them in a NodeList.

**Syntax:**

```
document.querySelectorAll("CSS-selector");
```

**Example:**

```
<p class="item">Apple</p>
<p class="item">Banana</p>
<p class="item">Orange</p>

<script>
    let items = document.querySelectorAll(".item");

    items.forEach(function(item) {
        console.log(item.textContent);
    });
</script>
```

**Output:**

```
Apple
Banana
Orange
```

**Explanation:**

- `querySelectorAll()` selects all elements with the class `item`.
- `items` stores the returned NodeList.
- `forEach()` loops through each selected element.
- `textContent` retrieves the text of each element.

### **D. `textContent` – Change or Retrieve Text Content**

**Definition:** Gets or sets the text content of an HTML element and its descendants.

**Syntax:**

```
element.textContent = "New text";
```

**Example:**

```
<p id="demo">Original Text</p>

<script>
    let paragraph = document.getElementById("demo");

    paragraph.textContent = "Hello JavaScript!";
</script>
```

**Output on the webpage:**

**Hello JavaScript!**

**Explanation:**

The `textContent` property replaces the existing text inside the selected paragraph with `Hello JavaScript!`.

### **E. `innerHTML` – Change or Retrieve HTML Content**

**Definition:** Gets or sets the HTML markup contained inside an element.

**Syntax:**

```
element.innerHTML = "HTML content";
```

**Example:**

```
<div id="container"></div>

<script>
    let box = document.getElementById("container");

    box.innerHTML = "<h2>Welcome!</h2><p>Learn JavaScript.</p>";
</script>
```

**Output on the webpage:**

# **Welcome!**

Learn JavaScript.

**Explanation:**

- `innerHTML` inserts HTML markup inside the selected element.
- `<h2>` creates a heading.
- `<p>` creates a paragraph.

**Important:** Avoid inserting untrusted user input directly through `innerHTML`, because it can introduce cross-site scripting (XSS) vulnerabilities. Use `textContent` when inserting plain text.

### **F. `style` – Modify CSS Styles**

**Definition:** Allows JavaScript to change the inline CSS styles of an HTML element.

**Syntax:**

```
element.style.property = "value";
```

**Example:**

```
<p id="message">Hello World!</p>

<script>
    let text = document.getElementById("message");

    text.style.color = "blue";
    text.style.fontSize = "24px";
    text.style.backgroundColor = "lightyellow";
</script>
```

**Output on the webpage:**

# **Hello World!**

Blue text with a light-yellow background.

**Explanation:**

- `style.color` changes the text color.
- `style.fontSize` changes the text size.
- `style.backgroundColor` changes the background color.

Notice that CSS properties with hyphens are written in camelCase in JavaScript. For example, `background-color` becomes `backgroundColor`.

### **G. `setAttribute()` – Set an HTML Attribute**

**Definition:** Adds a new attribute or changes the value of an existing attribute of an HTML element.

**Syntax:**

```
element.setAttribute("attribute", "value");
```

**Example:**

```
<input id="username" type="text">

<script>
    let input = document.getElementById("username");

    input.setAttribute("placeholder", "Enter your name");
</script>
```

**Output on the webpage:**

Username

The placeholder is added by JavaScript.

**Explanation:**

- `setAttribute()` sets an HTML attribute.
- `"placeholder"` identifies the attribute.
- `"Enter your name"` is its value.

### **H. `getAttribute()` – Retrieve an HTML Attribute**

**Definition:** Retrieves the value of a specified attribute from an HTML element.

**Syntax:**

```
element.getAttribute("attribute");
```

**Example:**

```
<img id="photo" src="profile.jpg">

<script>
    let image = document.getElementById("photo");

    console.log(image.getAttribute("src"));
</script>
```

**Output:**

```
profile.jpg
```

**Explanation:**

The `getAttribute()` method retrieves the value of the image's `src` attribute.

### **I. `classList.add()` – Add a CSS Class**

**Definition:** Adds a CSS class to an HTML element without replacing its existing classes.

**Syntax:**

```
element.classList.add("className");
```

**Example:**

```
<p id="message">Hello World!</p>

<script>
    let text = document.getElementById("message");

    text.classList.add("highlight");
</script>
```

CSS:

```
.highlight {
    color: red;
    font-weight: bold;
}
```

**Output on the webpage:**

### **Hello World!**

Red, bold text.

**Explanation:**

The `classList.add()` method adds the `highlight` class to the paragraph, applying its CSS styling.

### **J. `classList.remove()` – Remove a CSS Class**

**Definition:** Removes a specified CSS class from an HTML element.

**Syntax:**

```
element.classList.remove("className");
```

**Example:**

```
<p id="message" class="highlight">Hello World!</p>

<script>
    let text = document.getElementById("message");

    text.classList.remove("highlight");
</script>
```

**Output:**

```
<p id="message">Hello World!</p>
```

**Explanation:**

The `highlight` class is removed from the paragraph. Therefore, the CSS styling associated with that class no longer applies.

### **K. `classList.toggle()` – Add or Remove a CSS Class**

**Definition:** Adds a CSS class if it is absent or removes it if it is already present.

**Syntax:**

```
element.classList.toggle("className");
```

**Example:**

```
<p id="message">Hello World!</p>

<script>
    let text = document.getElementById("message");

    text.classList.toggle("highlight");
</script>
```

**Output:**

```
Before: Normal text
After: Highlighted text
```

**Explanation:**

The `toggle()` method switches the presence of the `highlight` class. Calling it again reverses the change.

### **L. `createElement()` – Create a New HTML Element**

**Definition:** Creates a new HTML element using JavaScript. The newly created element is not automatically displayed until it is inserted into the DOM.

**Syntax:**

```
document.createElement("elementName");
```

**Example:**

```
<script>
    let paragraph = document.createElement("p");

    paragraph.textContent = "This is a new paragraph.";

    document.body.appendChild(paragraph);
</script>
```

**Output on the webpage:**

This is a new paragraph.

**Explanation:**

- `createElement("p")` creates a new paragraph element.
- `textContent` assigns text to the paragraph.
- `appendChild()` inserts the paragraph into the body of the document.

### **M. `appendChild()` – Add a Child Element**

**Definition:** Adds a node as the last child of a specified parent element.

**Syntax:**

```
parentElement.appendChild(childElement);
```

**Example:**

```
<div id="container">
    <p>First paragraph</p>
</div>

<script>
    let container = document.getElementById("container");

    let newParagraph = document.createElement("p");

    newParagraph.textContent = "Second paragraph";

    container.appendChild(newParagraph);
</script>
```

**Output on the webpage:**

First paragraph

Second paragraph

New element added

**Explanation:**

The `appendChild()` method inserts the newly created paragraph at the end of the container's existing child elements.

### **N. `prepend()` – Add an Element at the Beginning**

**Definition:** Inserts a node or text at the beginning of an element's child content.

**Syntax:**

```
parentElement.prepend(element);
```

**Example:**

```
<div id="container">
    <p>Second paragraph</p>
</div>

<script>
    let container = document.getElementById("container");

    let newParagraph = document.createElement("p");

    newParagraph.textContent = "First paragraph";

    container.prepend(newParagraph);
</script>
```

**Output on the webpage:**

First paragraph

Second paragraph

**Explanation:**

Unlike `appendChild()`, which inserts a child at the end, `prepend()` inserts it at the beginning.

### **O. `remove()` – Remove an HTML Element**

**Definition:** Removes an element from the DOM.

**Syntax:**

```
element.remove();
```

**Example:**

```
<p id="message">This paragraph will be removed.</p>

<script>
    let paragraph = document.getElementById("message");

    paragraph.remove();
</script>
```

**Output on the webpage:**

*No paragraph is displayed.*

Element removed

**Explanation:**

- `getElementById()` selects the paragraph.
- `remove()` deletes the selected element from the document tree.

### **P. `removeChild()` – Remove a Child Element**

**Definition:** Removes a specified child node from its parent element.

**Syntax:**

```
parentElement.removeChild(childElement);
```

**Example:**

```
<div id="container">
    <p id="message">Hello World!</p>
</div>

<script>
    let container = document.getElementById("container");

    let paragraph = document.getElementById("message");

    container.removeChild(paragraph);
</script>
```

**Output:**

```
<div id="container"></div>
```

**Explanation:**

The `removeChild()` method removes the paragraph from its parent container. Unlike `remove()`, it is called on the parent element and requires the child to remove.

### **Q. `replaceWith()` – Replace an HTML Element**

**Definition:** Replaces an existing element with another node or text.

**Syntax:**

```
oldElement.replaceWith(newElement);
```

**Example:**

```
<p id="old">Old Message</p>

<script>
    let oldElement = document.getElementById("old");

    let newElement = document.createElement("h2");

    newElement.textContent = "New Message";

    oldElement.replaceWith(newElement);
</script>
```

**Output on the webpage:**

# **New Message**

Element replaced

**Explanation:**

- `oldElement` selects the original paragraph.
- `createElement("h2")` creates a new heading.
- `replaceWith()` replaces the original paragraph with the new heading.

### **R. `insertAdjacentHTML()` – Insert HTML at a Specific Position**

**Definition:** Inserts HTML markup at a specified position relative to an existing element without replacing its entire content.

**Syntax:**

```
element.insertAdjacentHTML("position", "HTML content");
```

**Four possible positions:**

| Position      | Description                                 |
| ------------- | ------------------------------------------- |
| `beforebegin` | Before the selected element.                |
| `afterbegin`  | Inside the element, before its first child. |
| `beforeend`   | Inside the element, after its last child.   |
| `afterend`    | After the selected element.                 |

**Example:**

```
<div id="container">
    <p>Original paragraph</p>
</div>

<script>
    let container = document.getElementById("container");

    container.insertAdjacentHTML(
        "beforeend",
        "<p>New paragraph</p>"
    );
</script>
```

**Output on the webpage:**

Original paragraph

New paragraph

**Explanation:**

The `beforeend` position inserts the new paragraph inside the container, after its existing paragraph.

**Important:** Only insert trusted HTML with this method. For untrusted text, use `textContent`.

### **S. `cloneNode()` – Copy an HTML Element**

**Definition:** Creates a copy of an existing DOM node.

**Syntax:**

```
element.cloneNode(true);
```

**Components:**

- `cloneNode()` – Method used to copy a node.
- `true` – Copies the element and its descendants.
- `false` – Copies only the element itself, without its descendants.

**Example:**

```
<div id="container">
    <p>Hello World!</p>
</div>

<script>
    let original = document.getElementById("container");

    let copy = original.cloneNode(true);

    document.body.appendChild(copy);
</script>
```

**Output on the webpage:**

**Original container**

Hello World!

**Copied container**

Hello World!

**Explanation:**

The `cloneNode(true)` method creates a copy of the container, including its paragraph. `appendChild()` then adds the copied container to the document.

Note that cloning an element also copies its attributes, so duplicated IDs should be changed when necessary.

### **T. `value` – Retrieve or Change an Input Value**

**Definition:** Gets or sets the current value of an HTML form control, such as a text input.

**Syntax:**

```
element.value;

element.value = "New value";
```

**Example:**

```
<input type="text" id="username" value="John">

<script>
    let input = document.getElementById("username");

    console.log(input.value);

    input.value = "Michael";

    console.log(input.value);
</script>
```

**Output in the console:**

```
John
Michael
```

**Output on the webpage:**

Username

**Explanation:**

- The first `input.value` retrieves the original value, `John`.
- The second statement changes the input value to `Michael`.
- `console.log()` displays both values in the browser console.

### **U. `focus()` – Set Focus on an Element**

**Definition:** Moves the keyboard focus to a specified HTML element.

**Syntax:**

```
element.focus();
```

**Example:**

```
<input type="text" id="username">

<script>
    let input = document.getElementById("username");

    input.focus();
</script>
```

**Output:**

The input field automatically receives focus when the script executes.

Username

Illustration of an input field that receives focus.

**Explanation:**

The `focus()` method makes the selected input element ready to receive keyboard input.

## **5. JavaScript DOM Event Handling**

DOM manipulation is commonly combined with event handling to make webpages interactive.

**Definition:** Event handling is the process of detecting and responding to actions performed by users or the browser, such as clicking buttons, typing text, or submitting forms.

### **A. `addEventListener()` – Attach an Event**

**Definition:** Registers an event handler that executes when a specified event occurs on an element.

**Syntax:**

```
element.addEventListener("event", function() {
    // JavaScript statements
});
```

**Example:**

```
<button id="btn">Click Me</button>

<p id="message">Waiting for click...</p>

<script>
    let button = document.getElementById("btn");

    let message = document.getElementById("message");

    button.addEventListener("click", function() {
        message.textContent = "Button clicked!";
    });
</script>
```

**Initial output:**

## **Waiting for click...**

Before clicking

**Output after clicking the button:**

## **Button clicked!**

After clicking

**Explanation:**

- `addEventListener()` attaches an event handler to the button.
- `"click"` identifies the event to listen for.
- `function()` contains the statements that execute when the button is clicked.
- `textContent` changes the paragraph's text.

### **B. Common JavaScript DOM Events**

| Event       | Definition                                       | Example use                |
| ----------- | ------------------------------------------------ | -------------------------- |
| `click`     | Occurs when an element is clicked.               | Button click               |
| `dblclick`  | Occurs when an element is double-clicked.        | Open an item               |
| `mouseover` | Occurs when the pointer moves over an element.   | Highlight a section        |
| `mouseout`  | Occurs when the pointer leaves an element.       | Remove highlighting        |
| `keydown`   | Occurs when a keyboard key is pressed.           | Keyboard shortcuts         |
| `keyup`     | Occurs when a keyboard key is released.          | Detect completed key input |
| `input`     | Occurs when an input value changes.              | Live text preview          |
| `change`    | Occurs when a form control's value is committed. | Select an option           |
| `submit`    | Occurs when a form is submitted.                 | Form processing            |
| `load`      | Occurs when a resource has finished loading.     | Initialize page content    |

[image](https://www.google.com/s2/favicons?domain=https://developer.mozilla.org\&sz=32)

MDN+1

## **6. Complete JavaScript DOM Manipulation Example**

**Scenario:** Create a simple webpage that allows users to add items to a list and remove them using buttons.

This example combines several DOM manipulation methods.

### **Step 1: HTML Structure**

```
<!DOCTYPE html>
<html>
<head>
    <title>DOM Manipulation</title>
</head>
<body>

    <h1>My Shopping List</h1>

    <input type="text" id="itemInput"
           placeholder="Enter an item">

    <button id="addButton">Add Item</button>

    <ul id="itemList"></ul>

    <script src="script.js"></script>

</body>
</html>
```

### **Step 2: JavaScript Code**

File: `script.js`

```
let input = document.getElementById("itemInput");

let button = document.getElementById("addButton");

let list = document.getElementById("itemList");

button.addEventListener("click", function() {

    let itemName = input.value.trim();

    if (itemName === "") {
        alert("Please enter an item!");
        return;
    }

    let newItem = document.createElement("li");

    newItem.textContent = itemName;

    let deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function() {
        newItem.remove();
    });

    newItem.appendChild(deleteButton);

    list.appendChild(newItem);

    input.value = "";

});
```

### **Step 3: Expected Output**

# **My Shopping List**

Interactive illustration of the JavaScript example.

Add Item

1\. Milk

Delete

2\. Bread

Delete

3\. Eggs

Delete

3 item(s) in the list.Clear list

### **Step 4: Example Input and Output**

**User input:**

```
Milk
Bread
Eggs
```

**Expected webpage output:**

```
My Shopping List

• Milk       [Delete]
• Bread      [Delete]
• Eggs       [Delete]
```

**Explanation of the program:**

1. `getElementById()` selects the input, button, and list elements.
2. `addEventListener()` detects when the Add Item button is clicked.
3. `input.value` retrieves the user's input.
4. `trim()` removes unnecessary spaces at the beginning and end.
5. `createElement("li")` creates a new list item.
6. `textContent` assigns the entered item name.
7. `createElement("button")` creates a Delete button.
8. `appendChild()` adds the Delete button to the list item and the list item to the list.
9. `remove()` deletes the selected list item when its Delete button is clicked.
10. `input.value = ""` clears the input field after adding an item.

**Important:** The interactive illustration above demonstrates the same behavior using the chat's own interface. The JavaScript code is intended to run in a browser with the HTML provided in Steps 1 and 2.

## **7. JavaScript DOM Manipulation Cheat Sheet**

This table summarizes the most important methods and properties discussed in this research.

| Method / Property      | Syntax                                          | Function                      |
| ---------------------- | ----------------------------------------------- | ----------------------------- |
| `getElementById()`     | `document.getElementById("id")`                 | Select by ID                  |
| `querySelector()`      | `document.querySelector(".class")`              | Select first matching element |
| `querySelectorAll()`   | `document.querySelectorAll("p")`                | Select all matching elements  |
| `textContent`          | `element.textContent = "Hello"`                 | Change text                   |
| `innerHTML`            | `element.innerHTML = "<b>Hello</b>"`            | Change HTML content           |
| `style`                | `element.style.color = "red"`                   | Change CSS styles             |
| `setAttribute()`       | `element.setAttribute("id", "new")`             | Set an attribute              |
| `getAttribute()`       | `element.getAttribute("id")`                    | Get an attribute              |
| `classList.add()`      | `element.classList.add("active")`               | Add a class                   |
| `classList.remove()`   | `element.classList.remove("active")`            | Remove a class                |
| `classList.toggle()`   | `element.classList.toggle("active")`            | Toggle a class                |
| `createElement()`      | `document.createElement("p")`                   | Create an element             |
| `appendChild()`        | `parent.appendChild(child)`                     | Add child at the end          |
| `prepend()`            | `parent.prepend(child)`                         | Add child at the beginning    |
| `remove()`             | `element.remove()`                              | Remove an element             |
| `removeChild()`        | `parent.removeChild(child)`                     | Remove a child                |
| `replaceWith()`        | `old.replaceWith(new)`                          | Replace an element            |
| `insertAdjacentHTML()` | `element.insertAdjacentHTML("beforeend", html)` | Insert HTML                   |
| `cloneNode()`          | `element.cloneNode(true)`                       | Clone an element              |
| `value`                | `input.value`                                   | Get or change input value     |
| `focus()`              | `element.focus()`                               | Focus an element              |
| `addEventListener()`   | `element.addEventListener("click", fn)`         | Handle an event               |

## **8. Important Differences Between DOM Methods**

Understanding the differences between similar methods helps prevent programming errors.

| Methods                                    | Difference                                                                       |
| ------------------------------------------ | -------------------------------------------------------------------------------- |
| `getElementById()` vs. `querySelector()`   | The first selects by ID; the second accepts CSS selectors.                       |
| `querySelector()` vs. `querySelectorAll()` | The first returns the first match; the second returns all matches in a NodeList. |
| `textContent` vs. `innerHTML`              | The first handles text; the second handles HTML markup.                          |
| `appendChild()` vs. `prepend()`            | The first inserts at the end; the second inserts at the beginning.               |
| `remove()` vs. `removeChild()`             | The first removes itself; the second is called on its parent.                    |
| `classList.add()` vs. `classList.toggle()` | The first adds a class; the second switches its presence.                        |
| `setAttribute()` vs. `getAttribute()`      | The first sets an attribute; the second retrieves its value.                     |
| `createElement()` vs. `appendChild()`      | The first creates an element; the second inserts it into the DOM.                |

## **9. Key Takeaways**

1. DOM stands for Document Object Model.
2. JavaScript uses the DOM to interact with HTML elements.
3. DOM manipulation allows developers to modify webpages dynamically.
4. Selecting elements is generally the first step in DOM manipulation.
5. `textContent` changes the text inside an element.
6. `innerHTML` changes the HTML markup inside an element.
7. `style` modifies the inline CSS properties of an element.
8. `createElement()` creates new HTML elements.
9. `appendChild()` and `prepend()` insert elements into the DOM.
10. `remove()` and `removeChild()` remove elements from the DOM.
11. `classList` manages CSS classes.
12. `addEventListener()` allows webpages to respond to user interactions.

## **10. References and Further Reading**

The following references are useful for further study:

1. [MDN – Document Object Model (DOM)](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model.?utm_source=chatgpt.com) — General DOM concepts, properties, and methods.
2. [MDN – DOM Scripting Introduction](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting?utm_source=chatgpt.com) — Selecting, creating, adding, and removing elements.
3. [MDN – Building and Updating the DOM Tree](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Building_and_updating_the_DOM_tree?utm_source=chatgpt.com) — Practical examples of creating and modifying DOM elements.
*/