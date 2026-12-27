import { type Components } from "../../../../components/Documentation"

export const HTMLDOMModifyinglements: Components[] = [
    {
        title: ''
    }
]

/*
# **JavaScript Modifying DOM Elements – Research and Cheat Sheet**

## **1. Definition of DOM**

**DOM (Document Object Model)** is a programming interface that represents an HTML document as a structured tree of objects called nodes.

JavaScript uses the DOM to access, modify, add, and remove HTML elements dynamically.

Through DOM manipulation, JavaScript can change a webpage without requiring the browser to reload the entire page.

**Example:**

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

DOM successfully modified

**Explanation:** JavaScript finds the HTML heading using its ID and changes its text from `Hello World` to `Welcome!`.

## **2. Definition of JavaScript Modifying DOM Elements**

**JavaScript Modifying DOM Elements** refers to the process of using JavaScript properties and methods to change the content, attributes, styles, classes, and structure of HTML elements in a webpage.

It allows developers to create interactive and dynamic websites.

Common DOM modification operations include:

1. Changing text content.
2. Changing HTML content.
3. Modifying CSS styles.
4. Adding and removing CSS classes.
5. Changing HTML attributes.
6. Creating new HTML elements.
7. Adding elements to the webpage.
8. Removing existing elements.
9. Replacing existing elements.

Reference: [MDN – DOM Scripting Introduction](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting?utm_source=chatgpt.com).

## **3. Basic Syntax and Components**

Before modifying an HTML element, JavaScript must first select or access that element.

**General syntax:**

```
document.getElementById("elementId").property = value;
```

**Components:**

| Component          | Definition                                                    |
| ------------------ | ------------------------------------------------------------- |
| `document`         | Represents the current HTML document.                         |
| `getElementById()` | Finds an HTML element using its ID.                           |
| `"elementId"`      | The ID of the HTML element to select.                         |
| `property`         | The property to modify, such as `textContent` or `innerHTML`. |
| `value`            | The new value assigned to the property.                       |
| `=`                | Assignment operator used to assign a value.                   |

**General example:**

```
document.getElementById("title").textContent = "Welcome!";
```

Explanation:

- `document` accesses the HTML document.
- `getElementById("title")` selects the element with the ID `title`.
- `textContent` identifies the content to modify.
- `"Welcome!"` is the new text assigned to the element.

## **4. JavaScript DOM Modification Methods and Properties**

### **A. `textContent` – Modify Text Content**

**Definition:** The `textContent` property is used to retrieve or change the plain text content inside an HTML element.

It treats HTML tags as ordinary text rather than interpreting them as HTML elements.

**Syntax:**

```
element.textContent = "new text";
```

**Example:**

HTML:

```
<h2 id="heading">Old Heading</h2>
```

JavaScript:

```
document.getElementById("heading").textContent = "New Heading";
```

**Output:**

# **New Heading**

**Explanation:**

1. `getElementById("heading")` selects the heading.
2. `.textContent` accesses its text.
3. `"New Heading"` replaces the original text.
4. The webpage displays the updated heading.

**Important:** If you assign `"<b>Hello</b>"` to `textContent`, the browser displays the tags as plain text instead of creating bold text.

### **B. `innerHTML` – Modify HTML Content**

**Definition:** The `innerHTML` property is used to retrieve or replace the HTML content inside an element.

Unlike `textContent`, it interprets HTML tags and creates the corresponding HTML elements.

**Syntax:**

```
element.innerHTML = "HTML content";
```

**Example:**

HTML:

```
<div id="content">
    Old Content
</div>
```

JavaScript:

```
document.getElementById("content").innerHTML =
    "<h2>Hello World</h2><p>Welcome to JavaScript!</p>";
```

**Output:**

# **Hello World**

Welcome to JavaScript!

**Explanation:**

1. `getElementById("content")` selects the `div`.
2. `innerHTML` accesses its HTML content.
3. The assigned HTML string contains an `h2` and a `p` element.
4. The browser interprets the HTML and displays the new elements.

**Important:** Avoid inserting untrusted user input directly into `innerHTML` because it can introduce Cross-Site Scripting (XSS) vulnerabilities. Use `textContent` for plain user-provided text.

Reference: [MDN – innerHTML Property](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML?utm_source=chatgpt.com).

### **C. `style` – Modify CSS Styles**

**Definition:** The `style` property is used to modify the inline CSS styles of an HTML element through JavaScript.

It allows developers to change colors, backgrounds, font sizes, borders, dimensions, and other CSS properties.

**Syntax:**

```
element.style.property = "value";
```

**Example:**

HTML:

```
<p id="message">Hello World!</p>
```

JavaScript:

```
const message = document.getElementById("message");

message.style.color = "blue";
message.style.fontSize = "24px";
message.style.backgroundColor = "lightyellow";
```

**Output:**

# **Hello World!**

Blue text, 24px font size, light-yellow background.

**Explanation:**

- `message` stores the selected paragraph.
- `style.color` changes the text color.
- `style.fontSize` changes the font size.
- `style.backgroundColor` changes the background color.

**Note:** CSS properties containing hyphens are written in camelCase in JavaScript.

| CSS property       | JavaScript property |
| ------------------ | ------------------- |
| `background-color` | `backgroundColor`   |
| `font-size`        | `fontSize`          |
| `text-align`       | `textAlign`         |
| `border-color`     | `borderColor`       |
| `margin-top`       | `marginTop`         |

### **D. `classList.add()` – Add a CSS Class**

**Definition:** The `classList.add()` method adds one or more CSS classes to an HTML element without removing its existing classes.

**Syntax:**

```
element.classList.add("className");
```

**Example:**

HTML:

```
<p id="message">Hello World!</p>
```

CSS:

```
.highlight {
    color: white;
    background-color: blue;
    padding: 10px;
}
```

JavaScript:

```
document.getElementById("message")
    .classList.add("highlight");
```

**Output:**

**Hello World!**

White text with blue background and padding.

**Explanation:**

1. `getElementById()` selects the paragraph.
2. `classList` accesses its CSS class list.
3. `add("highlight")` adds the `highlight` class.
4. The CSS rule for `.highlight` is applied.

### **E. `classList.remove()` – Remove a CSS Class**

**Definition:** The `classList.remove()` method removes a specified CSS class from an HTML element.

**Syntax:**

```
element.classList.remove("className");
```

**Example:**

HTML:

```
<p id="message" class="highlight">
    Hello World!
</p>
```

JavaScript:

```
document.getElementById("message")
    .classList.remove("highlight");
```

**Output:**

Hello World!

Default paragraph appearance after removing the highlight class.

**Explanation:**

The `remove()` method removes the `highlight` class. Consequently, the CSS styles associated with that class are no longer applied, unless another CSS rule provides the same styling.

### **F. `classList.toggle()` – Toggle a CSS Class**

**Definition:** The `classList.toggle()` method adds a class if it does not exist or removes it if it already exists.

**Syntax:**

```
element.classList.toggle("className");
```

**Example:**

HTML:

```
<p id="message">Hello World!</p>

<button onclick="changeStyle()">Change Style</button>
```

CSS:

```
.highlight {
    color: white;
    background-color: green;
    padding: 10px;
}
```

JavaScript:

```
function changeStyle() {
    document.getElementById("message")
        .classList.toggle("highlight");
}
```

**Output:**

Hello World!

Change StyleInteractive demonstration of `classList.toggle()`.

**Explanation:**

- When the button is clicked, `changeStyle()` executes.
- `toggle()` checks whether the `highlight` class exists.
- If absent, it adds the class.
- If present, it removes the class.

Reference: [Khan Academy – DOM Modification Techniques](https://www.khanacademy.org/computing/computer-programming/html-css-js/html-js-dom-modification/a/summary-dom-modification-techniques?utm_source=chatgpt.com).

### **G. `setAttribute()` – Modify HTML Attributes**

**Definition:** The `setAttribute()` method adds a new attribute or changes the value of an existing attribute of an HTML element.

**Syntax:**

```
element.setAttribute("attributeName", "value");
```

**Example:**

HTML:

```
<a id="link" href="https://example.com">
    Visit Website
</a>
```

JavaScript:

```
const link = document.getElementById("link");

link.setAttribute("href", "https://google.com");
link.setAttribute("target", "_blank");
```

**Output (resulting HTML):**

```
<a id="link"
   href="https://google.com"
   target="_blank">
    Visit Website
</a>
```

**Explanation:**

- `setAttribute()` modifies an HTML attribute.
- `"href"` specifies the link destination.
- `"https://google.com"` is the new destination.
- `"target"` specifies where the linked document opens.
- `"_blank"` opens the link in a new browsing context.

### **H. `getAttribute()` – Retrieve an HTML Attribute**

**Definition:** The `getAttribute()` method retrieves the value of a specified HTML attribute.

**Syntax:**

```
element.getAttribute("attributeName");
```

**Example:**

HTML:

```
<img id="photo" src="profile.jpg">
```

JavaScript:

```
const image = document.getElementById("photo");

console.log(image.getAttribute("src"));
```

**Output:**

```
profile.jpg
```

**Explanation:**

- `getElementById("photo")` selects the image.
- `getAttribute("src")` retrieves the image's `src` attribute.
- `console.log()` displays the retrieved value in the browser console.

### **I. `removeAttribute()` – Remove an HTML Attribute**

**Definition:** The `removeAttribute()` method removes a specified attribute from an HTML element.

**Syntax:**

```
element.removeAttribute("attributeName");
```

**Example:**

HTML:

```
<button id="submit" disabled>
    Submit
</button>
```

JavaScript:

```
document.getElementById("submit")
    .removeAttribute("disabled");
```

**Output (resulting HTML):**

```
<button id="submit">
    Submit
</button>
```

**Explanation:**

The `removeAttribute()` method removes the `disabled` attribute. As a result, the button becomes enabled.

### **J. `createElement()` – Create a New HTML Element**

**Definition:** The `createElement()` method creates a new HTML element dynamically using JavaScript.

The newly created element is not automatically displayed on the webpage. It must first be inserted into the DOM.

**Syntax:**

```
document.createElement("elementName");
```

**Example:**

JavaScript:

```
const paragraph = document.createElement("p");

paragraph.textContent = "This is a new paragraph.";

console.log(paragraph);
```

**Output (browser console):**

```
<p>This is a new paragraph.</p>
```

**Explanation:**

1. `document.createElement("p")` creates a new paragraph element.
2. `paragraph` stores the created element.
3. `textContent` assigns text to the paragraph.
4. `console.log()` displays the element in the console.

**Important:** The paragraph has been created in memory, but it will not appear on the webpage until it is inserted into an existing DOM element.

### **K. `appendChild()` – Add a Child Element**

**Definition:** The `appendChild()` method adds a node as the last child of a specified parent element.

**Syntax:**

```
parentElement.appendChild(childElement);
```

**Example:**

HTML:

```
<div id="container">
    <p>First Paragraph</p>
</div>
```

JavaScript:

```
const paragraph = document.createElement("p");

paragraph.textContent = "Second Paragraph";

document.getElementById("container")
    .appendChild(paragraph);
```

**Output:**

First Paragraph

Second Paragraph

**Explanation:**

- `createElement("p")` creates a paragraph.
- `textContent` assigns its text.
- `getElementById("container")` selects the parent element.
- `appendChild(paragraph)` inserts the new paragraph at the end of the container.

### **L. `prepend()` – Add an Element at the Beginning**

**Definition:** The `prepend()` method inserts one or more nodes or text strings at the beginning of an element's child content.

**Syntax:**

```
parentElement.prepend(childElement);
```

**Example:**

HTML:

```
<div id="container">
    <p>Second Paragraph</p>
</div>
```

JavaScript:

```
const paragraph = document.createElement("p");

paragraph.textContent = "First Paragraph";

document.getElementById("container")
    .prepend(paragraph);
```

**Output:**

First Paragraph

Second Paragraph

**Explanation:**

Unlike `appendChild()`, which inserts an element at the end, `prepend()` inserts it at the beginning.

### **M. `remove()` – Remove an HTML Element**

**Definition:** The `remove()` method removes an element from the DOM.

**Syntax:**

```
element.remove();
```

**Example:**

HTML:

```
<p id="message">Hello World!</p>
```

JavaScript:

```
document.getElementById("message").remove();
```

**Output:**

*No paragraph is displayed.*

**Explanation:**

1. `getElementById("message")` selects the paragraph.
2. `remove()` removes the selected element from the document.
3. The paragraph is no longer displayed.

### **N. `replaceWith()` – Replace an Existing Element**

**Definition:** The `replaceWith()` method replaces an existing DOM element with another node or text.

**Syntax:**

```
existingElement.replaceWith(newElement);
```

**Example:**

HTML:

```
<p id="old">Old Paragraph</p>
```

JavaScript:

```
const oldElement = document.getElementById("old");

const newElement = document.createElement("h2");

newElement.textContent = "New Heading";

oldElement.replaceWith(newElement);
```

**Output:**

# **New Heading**

**Explanation:**

- `oldElement` stores the existing paragraph.
- `createElement("h2")` creates a new heading.
- `textContent` assigns the new heading's text.
- `replaceWith()` replaces the original paragraph with the new heading.

### **O. `insertAdjacentHTML()` – Insert HTML at a Specific Position**

**Definition:** The `insertAdjacentHTML()` method inserts HTML markup at a specified position relative to an existing element without replacing that element's existing content.

**Syntax:**

```
element.insertAdjacentHTML("position", "HTML content");
```

**Four available positions:**

| Position      | Description                                              |
| ------------- | -------------------------------------------------------- |
| `beforebegin` | Inserts HTML before the selected element.                |
| `afterbegin`  | Inserts HTML inside the element, before its first child. |
| `beforeend`   | Inserts HTML inside the element, after its last child.   |
| `afterend`    | Inserts HTML after the selected element.                 |

**Example:**

HTML:

```
<div id="container">
    <p>Original Paragraph</p>
</div>
```

JavaScript:

```
const container = document.getElementById("container");

container.insertAdjacentHTML(
    "beforeend",
    "<p>New Paragraph</p>"
);
```

**Output:**

Original Paragraph

New Paragraph

**Explanation:**

- `container` selects the existing `div`.
- `insertAdjacentHTML()` inserts HTML relative to that element.
- `"beforeend"` places the new paragraph inside the `div`, after its existing content.
- The original paragraph remains unchanged.

**Security reminder:** Like `innerHTML`, this method parses HTML. Do not insert untrusted user-provided HTML directly.

Reference: [MDN – Building and Updating the DOM Tree](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Building_and_updating_the_DOM_tree?utm_source=chatgpt.com).

## **5. Additional DOM Selection Methods**

Before modifying DOM elements, developers need to select the correct HTML elements.

Here are four commonly used selection methods:

| Method                     | Definition                                         | Syntax                                     |
| -------------------------- | -------------------------------------------------- | ------------------------------------------ |
| `getElementById()`         | Selects an element by ID.                          | `document.getElementById("id")`            |
| `getElementsByClassName()` | Selects elements by class name.                    | `document.getElementsByClassName("class")` |
| `getElementsByTagName()`   | Selects elements by tag name.                      | `document.getElementsByTagName("p")`       |
| `querySelector()`          | Selects the first element matching a CSS selector. | `document.querySelector(".class")`         |
| `querySelectorAll()`       | Selects all elements matching a CSS selector.      | `document.querySelectorAll("p")`           |

**Example:**

HTML:

```
<h2 id="title">JavaScript</h2>

<p class="description">First Paragraph</p>
<p class="description">Second Paragraph</p>
```

JavaScript:

```
const title = document.getElementById("title");

const paragraphs =
    document.querySelectorAll(".description");

console.log(title.textContent);

paragraphs.forEach(function(paragraph) {
    console.log(paragraph.textContent);
});
```

**Output (browser console):**

```
JavaScript
First Paragraph
Second Paragraph
```

**Explanation:**

- `getElementById()` retrieves the heading.
- `querySelectorAll()` retrieves both paragraphs with the `description` class.
- `forEach()` executes a function for every selected paragraph.
- `textContent` retrieves the text inside each element.

Reference: [MDN – DOM Scripting](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting?utm_source=chatgpt.com).

## **6. JavaScript DOM Modification Cheat Sheet**

This table summarizes the most important DOM modification properties and methods.

| Property / Method      | Purpose                            | Syntax                                          |
| ---------------------- | ---------------------------------- | ----------------------------------------------- |
| `textContent`          | Change plain text                  | `element.textContent = "Hello"`                 |
| `innerHTML`            | Change HTML content                | `element.innerHTML = "<b>Hello</b>"`            |
| `style`                | Modify CSS styles                  | `element.style.color = "red"`                   |
| `classList.add()`      | Add CSS class                      | `element.classList.add("active")`               |
| `classList.remove()`   | Remove CSS class                   | `element.classList.remove("active")`            |
| `classList.toggle()`   | Add or remove CSS class            | `element.classList.toggle("active")`            |
| `setAttribute()`       | Set an attribute                   | `element.setAttribute("id", "box")`             |
| `getAttribute()`       | Retrieve an attribute              | `element.getAttribute("id")`                    |
| `removeAttribute()`    | Remove an attribute                | `element.removeAttribute("disabled")`           |
| `createElement()`      | Create an element                  | `document.createElement("p")`                   |
| `appendChild()`        | Add element at the end             | `parent.appendChild(child)`                     |
| `prepend()`            | Add element at the beginning       | `parent.prepend(child)`                         |
| `remove()`             | Remove an element                  | `element.remove()`                              |
| `replaceWith()`        | Replace an element                 | `oldElement.replaceWith(newElement)`            |
| `insertAdjacentHTML()` | Insert HTML at a specific position | `element.insertAdjacentHTML("beforeend", html)` |

## **7. Complete JavaScript DOM Modification Example**

**Scenario:** Create a simple webpage where users can change a heading, modify its color, and add or remove paragraphs using buttons.

### **Complete source code**

Save this as `index.html`.

```

<!DOCTYPE html>
<html>
<head>
    <title>DOM Modification</title>

    <style>
        body {
            font-family: Arial, sans-serif;
            padding: 20px;
        }

        .highlight {
            background-color: lightyellow;
            padding: 10px;
        }

        button {
            margin: 5px;
            padding: 8px;
            cursor: pointer;
        }
    </style>
</head>

<body>

    <h1 id="heading">Welcome to JavaScript</h1>

    <div id="container">
        <p>Original Paragraph</p>
    </div>

    <button onclick="changeText()">
        Change Text
    </button>

    <button onclick="changeColor()">
        Change Color
    </button>

    <button onclick="addParagraph()">
        Add Paragraph
    </button>

    <button onclick="removeParagraph()">
        Remove Paragraph
    </button>

    <script>
        function changeText() {
            document.getElementById("heading")
                .textContent = "DOM Successfully Modified!";
        }

        function changeColor() {
            document.getElementById("heading")
                .style.color = "blue";
        }

        function addParagraph() {
            const paragraph = document.createElement("p");

            paragraph.textContent = "New Paragraph Added!";

            document.getElementById("container")
                .appendChild(paragraph);
        }

        function removeParagraph() {
            const container =
                document.getElementById("container");

            const lastParagraph = container.lastElementChild;

            if (lastParagraph) {
                lastParagraph.remove();
            }
        }
    </script>

</body>
</html>

```

### **Expected output and explanations**

## **DOM Modification Demo**

# **Welcome to JavaScript**

Original Paragraph

Try the JavaScript operations:

Change TextChange ColorAdd ParagraphRemove Paragraph

Interactive illustration of the expected browser behavior.

**Explanation of each operation:**

1. **Change Text:** Uses `textContent` to replace the heading.
2. **Change Color:** Uses `style.color` to change the heading's text color.
3. **Add Paragraph:** Uses `createElement()` to create a paragraph and `appendChild()` to insert it.
4. **Remove Paragraph:** Uses `lastElementChild` to select the last child element and `remove()` to delete it.

The example demonstrates how JavaScript modifies webpage elements dynamically in response to user interactions.

## **8. Important Differences Between DOM Modification Methods**

| Comparison                                 | Difference                                                                    |
| ------------------------------------------ | ----------------------------------------------------------------------------- |
| `textContent` vs. `innerHTML`              | `textContent` handles plain text; `innerHTML` interprets HTML markup.         |
| `appendChild()` vs. `prepend()`            | `appendChild()` inserts at the end; `prepend()` inserts at the beginning.     |
| `classList.add()` vs. `classList.remove()` | One adds a CSS class; the other removes it.                                   |
| `classList.toggle()` vs. `classList.add()` | `toggle()` adds or removes depending on the current state; `add()` only adds. |
| `setAttribute()` vs. `getAttribute()`      | One changes an attribute; the other retrieves its value.                      |
| `remove()` vs. `removeAttribute()`         | `remove()` deletes an element; `removeAttribute()` deletes only an attribute. |
| `createElement()` vs. `appendChild()`      | One creates an element; the other inserts a node into the DOM.                |
| `replaceWith()` vs. `remove()`             | One replaces an element; the other removes it.                                |

## **9. Importance of JavaScript DOM Modification**

DOM modification is important in web development because it allows developers to:

1. Create interactive webpages.
2. Update webpage content without reloading.
3. Change the appearance of HTML elements.
4. Display information dynamically.
5. Respond to user actions.
6. Add and remove webpage elements.
7. Build interactive forms and navigation menus.
8. Develop dynamic user interfaces.

## **10. Conclusion**

JavaScript DOM modification is the process of dynamically changing HTML elements through JavaScript. It uses DOM properties and methods to manipulate text, HTML content, CSS styles, attributes, classes, and webpage structures.

The most commonly used properties and methods include `textContent`, `innerHTML`, `style`, `classList`, `setAttribute()`, `createElement()`, `appendChild()`, and `remove()`.

Understanding these concepts is essential for developing interactive and dynamic websites.

## **11. References and Further Reading**

The following resources provide additional explanations and technical documentation:

1. [MDN – DOM Scripting Introduction](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting?utm_source=chatgpt.com) – Introduction to DOM manipulation and element selection.
2. [MDN – Building and Updating the DOM Tree](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Building_and_updating_the_DOM_tree?utm_source=chatgpt.com) – Creating, inserting, and removing DOM elements.
3. [MDN – innerHTML Property](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML?utm_source=chatgpt.com) – Understanding HTML content modification and security.
4. [Khan Academy – DOM Modification Techniques](https://www.khanacademy.org/computing/computer-programming/html-css-js/html-js-dom-modification/a/summary-dom-modification-techniques?utm_source=chatgpt.com) – Modifying HTML attributes, styles, classes, and content.
5. [MDN – Dynamic Styling Information](https://developer.mozilla.org/en-US/docs/Web/API/CSS_Object_Model/Using_dynamic_styling_information?utm_source=chatgpt.com) – Modifying CSS styles using JavaScript.
*/