import type { Components } from "../../../../components/Documentation";

export const DOMManipulation: Components[] = [
    {
        title: ''
    }
]

/*
# **jQuery DOM Manipulation – Research and Cheat Sheet**

## **1. Definition of jQuery DOM Manipulation**

**jQuery DOM Manipulation** refers to the process of using jQuery methods to dynamically access, modify, add, remove, and update HTML elements, attributes, content, and CSS styles within a web page.

jQuery simplifies JavaScript DOM manipulation by providing easy-to-use methods that reduce the amount of code needed to modify HTML documents.

**DOM** stands for **Document Object Model**. It represents an HTML document as a tree structure of objects called nodes. JavaScript and jQuery can access and modify these nodes.

### **Main purposes of DOM manipulation**

1. **Modify content** – Change the text or HTML content of elements.
2. **Modify attributes** – Change attributes such as `src`, `href`, and `id`.
3. **Modify styles** – Change CSS properties dynamically.
4. **Add elements** – Insert new HTML elements into a page.
5. **Remove elements** – Delete existing HTML elements.
6. **Modify classes** – Add, remove, or toggle CSS classes.
7. **Modify form values** – Retrieve or change input field values.

According to the official jQuery documentation, DOM manipulation methods can modify element properties, styles, and the structure of the document.


## **2. Basic jQuery DOM Manipulation Syntax**

Before manipulating HTML elements, jQuery uses selectors to identify the elements that need to be modified.

**General syntax:**

```
$(selector).method();
```

### **Components**

| Component  | Definition                                        |
| ---------- | ------------------------------------------------- |
| `$`        | jQuery symbol used to access the jQuery library.  |
| `()`       | Contains the selector or arguments.               |
| `selector` | Identifies the HTML element to manipulate.        |
| `.`        | Connects the selected element to a jQuery method. |
| `method()` | Performs the DOM manipulation operation.          |
| `;`        | Terminates the JavaScript statement.              |

### **Example**

```
$("#title").text("Welcome to jQuery!");
```

**HTML:**

```
<h1 id="title">Hello World</h1>
```

**Output displayed in the browser:**

# **Welcome to jQuery!**

Text successfully changed

**Explanation:**

- `$()` accesses the jQuery library.
- `#title` selects the HTML element with the ID `title`.
- `.text()` changes the text content.
- `"Welcome to jQuery!"` is the new text displayed.

## **3. Types of jQuery DOM Manipulation**

The major categories include:

1. DOM content manipulation
2. DOM attribute manipulation
3. DOM CSS manipulation
4. DOM element insertion
5. DOM element removal
6. DOM class manipulation
7. DOM form value manipulation

## **4. DOM Content Manipulation**

DOM content manipulation involves retrieving or changing the text and HTML content of an element.

### **A. `text()` – Get or Set Text Content**

**Definition:** The `text()` method retrieves or changes the text content of selected HTML elements. It treats the supplied content as plain text rather than HTML markup.

**Syntax:**

```
// Get text
$(selector).text();

// Set text
$(selector).text("new text");
```

**Example:**

```
<p id="message">Hello World!</p>

<script>
    $("#message").text("Welcome to jQuery!");
</script>
```

**Output:**

Welcome to jQuery!

**Explanation:**

The `#message` selector identifies the paragraph, and `.text()` replaces its original text with `Welcome to jQuery!`.

### **B. `html()` – Get or Set HTML Content**

**Definition:** The `html()` method retrieves or replaces the HTML content inside a selected element. Unlike `text()`, it can interpret HTML markup.

**Syntax:**

```
// Get HTML
$(selector).html();

// Set HTML
$(selector).html("HTML content");
```

**Example:**

```
<div id="content">
    <p>Old Content</p>
</div>

<script>
    $("#content").html("<h2>New Content</h2>");
</script>
```

**Output:**

## **New Content**

**Explanation:**

The `.html()` method replaces the original paragraph with a new heading element. The browser renders the supplied HTML markup.

**Difference between `text()` and `html()`**:**

| `text()`                      | `html()`                |
| ----------------------------- | ----------------------- |
| Works with plain text.        | Works with HTML markup. |
| Does not interpret HTML tags. | Interprets HTML tags.   |
| Changes text content.         | Changes HTML content.   |

### **C. `val()` – Get or Set Form Values**

**Definition:** The `val()` method retrieves or changes the value of form elements such as text fields, dropdowns, and textareas.

**Syntax:**

```
// Get value
$(selector).val();

// Set value
$(selector).val("new value");
```

**Example:**

```
<input type="text" id="username">

<script>
    $("#username").val("John");
</script>
```

**Output:**

Username

**Explanation:**

The `#username` selector identifies the input field. The `.val("John")` method sets its value to `John`.

## **5. DOM Attribute Manipulation**

Attribute manipulation involves retrieving, changing, or removing HTML attributes such as `id`, `src`, `href`, `title`, and `alt`.

### **A. `attr()` – Get or Set Attributes**

**Definition:** The `attr()` method retrieves or modifies the attributes of selected HTML elements.

**Syntax:**

```
// Get attribute
$(selector).attr("attributeName");

// Set attribute
$(selector).attr("attributeName", "value");
```

**Example:**

```
<img id="photo" src="old.jpg">

<script>
    $("#photo").attr("src", "new.jpg");
</script>
```

**Output:**

```
<img id="photo" src="new.jpg">
```

**Explanation:**

- `#photo` selects the image.
- `attr("src")` identifies the image's source attribute.
- `"new.jpg"` replaces the original image source.

The browser will display the image located at the new source if the file exists.

### **B. `removeAttr()` – Remove an Attribute**

**Definition:** The `removeAttr()` method removes a specified attribute from selected HTML elements.

**Syntax:**

```
$(selector).removeAttr("attributeName");
```

**Example:**

```
<input type="text" id="username" disabled>

<script>
    $("#username").removeAttr("disabled");
</script>
```

**Output:**

```
<input type="text" id="username">
```

Username

Input enabled

**Explanation:**

The `removeAttr("disabled")` method removes the `disabled` attribute, allowing the user to interact with the input field.

## **6. DOM CSS Manipulation**

CSS manipulation involves dynamically changing the appearance of HTML elements using jQuery.

### **A. `css()` – Get or Set CSS Properties**

**Definition:** The `css()` method retrieves or modifies the CSS properties of selected elements.

**Syntax:**

```
// Get CSS property
$(selector).css("property");

// Set one CSS property
$(selector).css("property", "value");

// Set multiple CSS properties
$(selector).css({
    "property1": "value1",
    "property2": "value2"
});
```

**Example:**

```
<p id="text">Hello World!</p>

<script>
    $("#text").css({
        "color": "blue",
        "font-size": "25px",
        "background-color": "lightyellow"
    });
</script>
```

**Output:**

# **Hello World!**

Blue text with a light-yellow background and 25px font size.

**Explanation:**

- `#text` selects the paragraph.
- `.css()` modifies its CSS properties.
- `color` changes the text color.
- `font-size` changes the text size.
- `background-color` changes the background color.

### **B. `hide()` – Hide an Element**

**Definition:** The `hide()` method hides the selected HTML element by changing its display behavior.

**Syntax:**

```
$(selector).hide();
```

**Example:**

```
<p id="message">This message will disappear.</p>

<script>
    $("#message").hide();
</script>
```

**Output:**

```
(No message displayed)
```

**Explanation:**

The `hide()` method makes the selected paragraph invisible.

### **C. `show()` – Display a Hidden Element**

**Definition:** The `show()` method displays an element that was previously hidden.

**Syntax:**

```
$(selector).show();
```

**Example:**

```
<p id="message" style="display:none;">
    Welcome Back!
</p>

<script>
    $("#message").show();
</script>
```

**Output:**

Welcome Back!

**Explanation:**

The `.show()` method makes the previously hidden paragraph visible.

### **D. `toggle()` – Show or Hide an Element**

**Definition:** The `toggle()` method switches an element between visible and hidden states.

**Syntax:**

```
$(selector).toggle();
```

**Example:**

```
<p id="message">Hello World!</p>

<button id="toggleBtn">Toggle Message</button>

<script>
    $("#toggleBtn").click(function() {
        $("#message").toggle();
    });
</script>
```

**Initial output:**

Hello World!

Visible

**After clicking the button:**

*Message is hidden.*

**Explanation:**

Each time the button is clicked, `.toggle()` changes the visibility of the paragraph.

## **7. DOM Element Insertion**

Element insertion involves adding new HTML elements or content to an existing HTML document.

### **A. `append()` – Add Content at the End**

**Definition:** The `append()` method inserts new content at the end of the selected element's existing content.

**Syntax:**

```
$(selector).append("content");
```

**Example:**

```
<ul id="fruits">
    <li>Apple</li>
    <li>Banana</li>
</ul>

<script>
    $("#fruits").append("<li>Orange</li>");
</script>
```

**Output:**

```
• Apple
• Banana
• Orange
```

**Explanation:**

The `append()` method adds `Orange` as the last list item inside the unordered list.

### **B. `prepend()` – Add Content at the Beginning**

**Definition:** The `prepend()` method inserts new content at the beginning of the selected element's existing content.

**Syntax:**

```
$(selector).prepend("content");
```

**Example:**

```
<ul id="fruits">
    <li>Apple</li>
    <li>Banana</li>
</ul>

<script>
    $("#fruits").prepend("<li>Mango</li>");
</script>
```

**Output:**

```
• Mango
• Apple
• Banana
```

**Explanation:**

The `prepend()` method adds `Mango` as the first list item.

### **C. `after()` – Insert Content After an Element**

**Definition:** The `after()` method inserts new content immediately after the selected HTML element, making it a sibling rather than a child.

**Syntax:**

```
$(selector).after("content");
```

**Example:**

```
<p id="first">First Paragraph</p>

<script>
    $("#first").after("<p>Second Paragraph</p>");
</script>
```

**Output:**

```
First Paragraph

Second Paragraph
```

**Explanation:**

The new paragraph is inserted after the original paragraph, outside its element structure.

### **D. `before()` – Insert Content Before an Element**

**Definition:** The `before()` method inserts new content immediately before the selected HTML element.

**Syntax:**

```
$(selector).before("content");
```

**Example:**

```
<p id="second">Second Paragraph</p>

<script>
    $("#second").before("<p>First Paragraph</p>");
</script>
```

**Output:**

```
First Paragraph

Second Paragraph
```

**Explanation:**

The new paragraph is placed before the selected paragraph.

### **Comparison of Insertion Methods**

**append() – Inside, at the end**

Parent element

Existing content

New content

**prepend() – Inside, at the beginning**

Parent element

New content

Existing content

**before() – Outside, before the element**

New content

Selected element

**after() – Outside, after the element**

Selected element

New content

## **8. DOM Element Removal**

Element removal involves deleting existing HTML elements or their contents from the document.

### **A. `remove()` – Remove an Element**

**Definition:** The `remove()` method removes the selected HTML element and all its child elements from the DOM.

**Syntax:**

```
$(selector).remove();
```

**Example:**

```
<p id="message">Hello World!</p>

<script>
    $("#message").remove();
</script>
```

**Output:**

```
(No paragraph displayed)
```

**Explanation:**

The `remove()` method deletes the paragraph element itself, including its content.

### **B. `empty()` – Remove All Child Content**

**Definition:** The `empty()` method removes all child nodes and content inside the selected element without removing the parent element.

**Syntax:**

```
$(selector).empty();
```

**Example:**

```
<div id="container">
    <h2>Hello</h2>
    <p>Welcome to jQuery!</p>
</div>

<script>
    $("#container").empty();
</script>
```

**Output:**

```
<div id="container"></div>
```

**Explanation:**

The `empty()` method removes the heading and paragraph but keeps the parent `div`.

### **Difference Between `remove()` and `empty()`

| `remove()`                              | `empty()`                                    |
| --------------------------------------- | -------------------------------------------- |
| Removes the selected element.           | Keeps the selected element.                  |
| Removes its child elements.             | Removes its child elements.                  |
| Deletes the selected element's content. | Deletes only the selected element's content. |

## **9. DOM Class Manipulation**

Class manipulation involves adding, removing, checking, or switching CSS classes assigned to HTML elements.

### **A. `addClass()` – Add a CSS Class**

**Definition:** Adds one or more CSS classes to the selected elements.

**Syntax:**

```
$(selector).addClass("className");
```

**Example:**

```
<p id="message">Hello World!</p>

<script>
    $("#message").addClass("highlight");
</script>
```

**CSS:**

```
.highlight {
    color: blue;
    font-weight: bold;
}
```

**Output:**

## **Hello World!**

Bold blue text after applying the highlight class.

**Explanation:**

The `addClass()` method assigns the `highlight` class to the paragraph, applying the CSS rules associated with that class.

### **B. `removeClass()` – Remove a CSS Class**

**Definition:** Removes one or more CSS classes from selected elements.

**Syntax:**

```
$(selector).removeClass("className");
```

**Example:**

```
$("#message").removeClass("highlight");
```

**Output:**

```
Hello World!
```

**Explanation:**

The `highlight` class is removed, so the CSS formatting associated with that class no longer applies.

### **C. `toggleClass()` – Switch a CSS Class**

**Definition:** Adds a class if it is not present or removes it if it is already present.

**Syntax:**

```
$(selector).toggleClass("className");
```

**Example:**

```
<p id="message">Hello World!</p>

<button id="change">Change Style</button>

<script>
    $("#change").click(function() {
        $("#message").toggleClass("highlight");
    });
</script>
```

**Output:**

- First click: The paragraph becomes bold and blue.
- Second click: The paragraph returns to its original style.
- Subsequent clicks: The styling continues to switch.

**Explanation:**

The `toggleClass()` method switches the specified CSS class on and off each time the button is clicked.

### **D. `hasClass()` – Check Whether a Class Exists**

**Definition:** Checks whether at least one selected element has the specified CSS class.

**Syntax:**

```
$(selector).hasClass("className");
```

**Example:**

```
$("#message").addClass("highlight");

if ($("#message").hasClass("highlight")) {
    console.log("Class exists!");
}
```

**Output:**

```
Class exists!
```

**Explanation:**

The `hasClass()` method returns a Boolean value:

- `true` – The selected element has the specified class.
- `false` – The selected element does not have the specified class.

## **10. Additional jQuery DOM Manipulation Methods**

Other useful methods include the following:

| Method           | Syntax                              | Purpose                                                |
| ---------------- | ----------------------------------- | ------------------------------------------------------ |
| `clone()`        | `$(selector).clone()`               | Creates a copy of selected elements.                   |
| `replaceWith()`  | `$(selector).replaceWith(content)`  | Replaces selected elements with new content.           |
| `wrap()`         | `$(selector).wrap(html)`            | Wraps each selected element with another HTML element. |
| `unwrap()`       | `$(selector).unwrap()`              | Removes the parent element while keeping its children. |
| `appendTo()`     | `$(content).appendTo(selector)`     | Inserts content at the end of the target.              |
| `prependTo()`    | `$(content).prependTo(selector)`    | Inserts content at the beginning of the target.        |
| `insertBefore()` | `$(content).insertBefore(selector)` | Inserts content before the target.                     |
| `insertAfter()`  | `$(content).insertAfter(selector)`  | Inserts content after the target.                      |

**Example: `clone()`

```
<p id="original">Hello World!</p>

<script>
    $("#original").clone().appendTo("body");
</script>
```

**Output:**

```
Hello World!
Hello World!
```

**Explanation:** The `clone()` method creates a copy of the original paragraph, while `appendTo("body")` inserts the copied paragraph into the body of the HTML document.

## **11. Complete jQuery DOM Manipulation Example**

**Scenario:** Create a simple webpage that allows users to change text, change its color, add new content, and remove content using jQuery.

### **Step 1. Complete HTML and jQuery code**

Create a file named `index.html`.

```

<!DOCTYPE html>
<html>
<head>
    <title>jQuery DOM Manipulation</title>

    <script src="https://code.jquery.com/jquery-4.0.0.min.js"></script>

    <style>
        body {
            font-family: Arial;
        }

        #message {
            color: black;
        }
    </style>
</head>
<body>

    <h2>jQuery DOM Manipulation</h2>

    <p id="message">Hello World!</p>

    <button id="changeText">Change Text</button>
    <button id="changeColor">Change Color</button>
    <button id="addText">Add Text</button>
    <button id="removeText">Remove Text</button>

    <script>
        $(document).ready(function() {

            // Change text
            $("#changeText").click(function() {
                $("#message").text("Welcome to jQuery!");
            });

            // Change text color
            $("#changeColor").click(function() {
                $("#message").css("color", "blue");
            });

            // Add new paragraph
            $("#addText").click(function() {
                $("#message").after(
                    "<p>New paragraph added!</p>"
                );
            });

            // Remove paragraph
            $("#removeText").click(function() {
                $("#message").remove();
            });

        });
    </script>

</body>
</html>

```

### **Step 2. Initial output**

## **jQuery DOM Manipulation**

Hello World!

Change Text

Change Color

Add Text

Remove Text

Illustration of the initial webpage.

### **Step 3. Expected output after each operation**

| Button clicked | Expected result                                    |
| -------------- | -------------------------------------------------- |
| Change Text    | Displays "Welcome to jQuery!"                      |
| Change Color   | Changes the text color to blue.                    |
| Add Text       | Adds a new paragraph after the original paragraph. |
| Remove Text    | Removes the original paragraph.                    |

### **Step 4. Explanation of the code**

1. `$(document).ready()` ensures the HTML document is ready before the jQuery code executes.
2. `.click()` attaches a click event handler to a button.
3. `.text()` changes the paragraph's text.
4. `.css()` changes the paragraph's CSS properties.
5. `.after()` inserts a new paragraph after the selected paragraph.
6. `.remove()` deletes the selected paragraph.

**Important:** The buttons demonstrate separate operations. If the original paragraph is removed, the other operations targeting `#message` will no longer affect it.

## **12. jQuery DOM Manipulation Cheat Sheet Summary**

This table provides a consolidated reference for studying and reviewing jQuery DOM manipulation methods.

| Category   | Method           | Function                     |
| ---------- | ---------------- | ---------------------------- |
| Content    | `.text()`        | Get or set text              |
| Content    | `.html()`        | Get or set HTML              |
| Content    | `.val()`         | Get or set form values       |
| Attributes | `.attr()`        | Get or set attributes        |
| Attributes | `.removeAttr()`  | Remove attributes            |
| CSS        | `.css()`         | Get or set CSS properties    |
| CSS        | `.hide()`        | Hide elements                |
| CSS        | `.show()`        | Display elements             |
| CSS        | `.toggle()`      | Switch visibility            |
| Insertion  | `.append()`      | Add content at the end       |
| Insertion  | `.prepend()`     | Add content at the beginning |
| Insertion  | `.after()`       | Insert after an element      |
| Insertion  | `.before()`      | Insert before an element     |
| Removal    | `.remove()`      | Remove an element            |
| Removal    | `.empty()`       | Remove child content         |
| Classes    | `.addClass()`    | Add a CSS class              |
| Classes    | `.removeClass()` | Remove a CSS class           |
| Classes    | `.toggleClass()` | Toggle a CSS class           |
| Classes    | `.hasClass()`    | Check whether a class exists |
| Other      | `.clone()`       | Copy an element              |
| Other      | `.replaceWith()` | Replace an element           |
| Other      | `.wrap()`        | Wrap an element              |
| Other      | `.unwrap()`      | Remove an element's parent   |

## **13. Important Concepts to Remember**

1. jQuery DOM manipulation allows developers to modify HTML documents dynamically.
2. The `$()` symbol is used to select HTML elements.
3. The `text()`, `html()`, and `val()` methods manipulate content and form values.
4. The `attr()` method modifies HTML attributes.
5. The `css()` method modifies CSS properties.
6. The `append()` and `prepend()` methods insert content inside an element.
7. The `before()` and `after()` methods insert content outside an element.
8. The `remove()` and `empty()` methods remove elements or their contents.
9. The `addClass()`, `removeClass()`, and `toggleClass()` methods manipulate CSS classes.
10. jQuery DOM manipulation makes webpages more interactive without requiring a full page reload for every change.

**Security reminder:** Avoid inserting untrusted user input directly through `.html()`. Use `.text()` when displaying user-provided text to reduce the risk of cross-site scripting (XSS).

## **14. References and Further Reading**

The following references are useful for additional research and practical examples:

1. [jQuery API – Manipulation Methods](https://api.jquery.com/category/manipulation/?utm_source=chatgpt.com) – Official reference for DOM manipulation methods.
2. [jQuery API – jQuery()](https://api.jquery.com/jQuery/?utm_source=chatgpt.com) – Explains selectors and jQuery objects.
3. [jQuery API – append()](https://api.jquery.com/append/?utm_source=chatgpt.com) – Explains inserting content at the end.
4. [jQuery API – html()](https://api.jquery.com/html/?utm_source=chatgpt.com) – Explains retrieving and setting HTML content.
5. [jQuery API – remove()](https://api.jquery.com/remove/?utm_source=chatgpt.com) – Explains removing selected elements.
6. [W3Schools – jQuery DOM Manipulation](https://www.w3schools.com/jquery/jquery_dom_get.asp?utm_source=chatgpt.com) – Additional beginner-friendly examples.

## **15. Quick Knowledge Check**

Test your understanding of jQuery DOM manipulation.

**jQuery DOM Manipulation Quiz**

0/5 answered

**1. Which method changes the text content of an HTML element?**

html()

text()

css()

attr()

**2. Which method inserts content at the end of an element?**

prepend()

before()

append()

after()

**3. Which method removes an element and its contents?**

empty()

remove()

hide()

unwrap()

**4. Which method changes CSS properties?**

val()

html()

css()

text()

**5. Which method adds a CSS class?**

addClass()

removeClass()

hasClass()

toggle()

Check Answers

**Recommended next topic:** jQuery Event Handling (`click()`, `dblclick()`, `mouseenter()`, `mouseleave()`, `keydown()`, and `submit()`), which explains how to make DOM manipulation respond to user interactions.
*/