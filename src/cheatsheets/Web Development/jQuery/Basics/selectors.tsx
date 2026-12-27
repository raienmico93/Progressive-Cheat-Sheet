import type { Components } from "../../../../components/Documentation";

export const Selectors: Components[] = [
    {
        title: ''
    }
]/*
# **jQuery Selectors – Research and Cheat Sheet**

## **1. Definition of jQuery Selectors**

**jQuery Selectors** are expressions used to find and select HTML elements from a webpage's Document Object Model (DOM). They allow developers to identify specific HTML elements so they can perform operations such as changing content, modifying styles, handling events, hiding elements, and manipulating webpage elements.

jQuery selectors are primarily based on CSS selectors, with additional selectors provided by jQuery itself.

**Example:**

```
$("#title").hide();
```

This selects the HTML element with the ID `title` and hides it.

According to the official jQuery documentation, selectors are used to match elements within an HTML or XML document.


## **2. Basic Syntax of jQuery Selectors**

**General syntax:**

```
$("selector").action();
```

**Components:**

| Component    | Description                                        |
| ------------ | -------------------------------------------------- |
| `$`          | jQuery shortcut or alias for `jQuery()`.           |
| `()`         | Parentheses that contain the selector expression.  |
| `"selector"` | Identifies the HTML element or elements to select. |
| `.`          | Accesses a jQuery method or action.                |
| `action()`   | Performs an operation on the selected element(s).  |
| `;`          | Terminates the JavaScript statement.               |

**Example:**

```
$("p").hide();
```

**Explanation:**

- `$` accesses the jQuery function.
- `"p"` selects all paragraph elements.
- `hide()` hides the selected paragraph elements.

**Output:**

All paragraph elements on the webpage become hidden.

## **3. Types of jQuery Selectors**

jQuery selectors can be grouped into several categories:

1. Basic Selectors
2. Hierarchy Selectors
3. Attribute Selectors
4. Basic Filter Selectors
5. Content Filter Selectors
6. Child Filter Selectors
7. Form Selectors
8. Visibility Filter Selectors

## **4. Basic Selectors**

Basic selectors identify HTML elements using their tag names, IDs, classes, or other basic selection expressions.

### **A. Element Selector**

**Definition:** Selects all HTML elements with a specified tag name.

**Syntax:**

```
$("elementName");
```

**Example:**

HTML:

```
<p>Hello World!</p>
<p>Welcome to jQuery!</p>
<h2>Introduction</h2>
```

jQuery:

```
$("p").css("color", "blue");
```

**Output:**

**Hello World!**

**Welcome to jQuery!**

## **Introduction**

**Explanation:**

- `$("p")` selects all paragraph elements.
- `.css()` modifies the CSS style of the selected elements.
- `"color"` identifies the CSS property.
- `"blue"` specifies the new color.

Both paragraph elements become blue, while the heading remains unchanged.

### **B. ID Selector**

**Definition:** Selects an HTML element using its unique `id` attribute.

**Syntax:**

```
$("#idName");
```

**Example:**

HTML:

```
<h1 id="title">Welcome</h1>
<p>This is a paragraph.</p>
```

jQuery:

```
$("#title").css("color", "red");
```

**Output:**

# **Welcome**

This is a paragraph.

**Explanation:**

- `#` identifies an ID selector.
- `title` is the ID of the heading.
- `.css("color", "red")` changes the heading's text color to red.

Only the element with `id="title"` is selected.

### **C. Class Selector**

**Definition:** Selects all HTML elements that have a specified class name.

**Syntax:**

```
$(".className");
```

**Example:**

HTML:

```
<p class="highlight">First paragraph</p>
<p>Second paragraph</p>
<p class="highlight">Third paragraph</p>
```

jQuery:

```
$(".highlight").css("background-color", "yellow");
```

**Output:**

First paragraph

Second paragraph

Third paragraph

**Explanation:**

- `.` identifies a class selector.
- `highlight` is the class name.
- `.css()` changes the background color.

Both paragraphs with the `highlight` class receive a yellow background.

### **D. Universal Selector**

**Definition:** Selects all HTML elements in the document.

**Syntax:**

```
$("*");
```

**Example:**

HTML:

```
<h1>Title</h1>
<p>Paragraph</p>
<button>Click Me</button>
```

jQuery:

```
$("*").css("font-family", "Arial");
```

**Output:**

All three elements use the Arial font family.

**Explanation:**

The `*` symbol represents all elements. Therefore, every matching HTML element receives the specified CSS property.

Note: The universal selector can be expensive on large documents, so avoid using it unnecessarily.

[image](https://www.google.com/s2/favicons?domain=https://api.jquery.com\&sz=32)

jQuery API Documentation+1



### **E. Multiple Selector**

**Definition:** Selects multiple groups of HTML elements using a comma-separated list of selectors.

**Syntax:**

```
$("selector1, selector2, selector3");
```

**Example:**

HTML:

```
<h1>Welcome</h1>
<p>Paragraph One</p>
<h2>About Us</h2>
<button>Submit</button>
```

jQuery:

```
$("h1, h2, p").css("color", "green");
```

**Output:**

# **Welcome**

Paragraph One

# **About Us**

**Submit**

**Explanation:**

- `h1` selects heading level one.
- `h2` selects heading level two.
- `p` selects paragraph elements.
- Commas separate the selectors.

All matching headings and paragraphs become green. The button is unaffected.

## **5. Hierarchy Selectors**

Hierarchy selectors identify HTML elements based on their relationships with other elements in the DOM.

### **A. Descendant Selector**

**Definition:** Selects all elements that are descendants of a specified parent element, including children, grandchildren, and deeper nested elements.

**Syntax:**

```
$("ancestor descendant");
```

**Example:**

HTML:

```
<div>
    <p>First paragraph</p>

    <section>
        <p>Second paragraph</p>
    </section>
</div>

<p>Third paragraph</p>
```

jQuery:

```
$("div p").css("color", "blue");
```

**Output:**

**Inside DIV:**

First paragraph

Second paragraph

**Outside DIV:**

Third paragraph

**Explanation:**

- `div` identifies the ancestor element.
- `p` identifies paragraph elements.
- The space between `div` and `p` represents a descendant relationship.

The first and second paragraphs are selected because they are descendants of the `div` element. The third paragraph is not selected.

### **B. Child Selector**

**Definition:** Selects only the direct child elements of a specified parent element.

**Syntax:**

```
$("parent > child");
```

**Example:**

HTML:

```
<div>
    <p>First paragraph</p>

    <section>
        <p>Second paragraph</p>
    </section>
</div>
```

jQuery:

```
$("div > p").css("color", "red");
```

**Output:**

First paragraph

Inside section:

Second paragraph

**Explanation:**

- `div` identifies the parent.
- `>` specifies a direct-child relationship.
- `p` identifies the child paragraph.

Only the first paragraph is selected because it is a direct child of the `div`. The second paragraph is nested inside a `section`.

### **C. Adjacent Sibling Selector**

**Definition:** Selects an element that immediately follows another specified element and shares the same parent.

**Syntax:**

```
$("previous + next");
```

**Example:**

HTML:

```
<h2>Heading</h2>
<p>First paragraph</p>
<p>Second paragraph</p>
```

jQuery:

```
$("h2 + p").css("color", "green");
```

**Output:**

## **Heading**

First paragraph

Second paragraph

**Explanation:**

- `h2` identifies the preceding heading.
- `+` identifies the immediately following sibling.
- `p` identifies the paragraph to select.

Only the first paragraph is selected because it immediately follows the heading.

### **D. General Sibling Selector**

**Definition:** Selects all specified sibling elements that appear after a particular element and share the same parent.

**Syntax:**

```
$("previous ~ siblings");
```

**Example:**

HTML:

```
<h2>Heading</h2>
<p>First paragraph</p>
<p>Second paragraph</p>
<div>Another element</div>
<p>Third paragraph</p>
```

jQuery:

```
$("h2 ~ p").css("color", "blue");
```

**Output:**

## **Heading**

First paragraph

Second paragraph

Another element

Third paragraph

**Explanation:**

The `~` symbol selects all matching sibling paragraphs that follow the heading, even when other element types appear between them.

## **6. Attribute Selectors**

**Definition:** Attribute selectors identify HTML elements based on the presence or value of their attributes.

Attributes include `id`, `class`, `name`, `type`, `href`, and `value`.

### **A. Has Attribute Selector**

**Definition:** Selects elements that contain a specified attribute, regardless of its value.

**Syntax:**

```
$("[attribute]");
```

**Example:**

HTML:

```
<input type="text" name="username">
<input type="text">
<input type="email" name="email">
```

jQuery:

```
$("input[name]").css("background-color", "yellow");
```

**Output:**

username input

Input without name attribute

email input

**Explanation:**

`[name]` selects input elements that have a `name` attribute. The second input is excluded because it does not have one.

### **B. Attribute Equals Selector**

**Definition:** Selects elements whose specified attribute has an exact matching value.

**Syntax:**

```
$("[attribute='value']");
```

**Example:**

HTML:

```
<input type="text">
<input type="password">
<input type="email">
```

jQuery:

```
$("input[type='password']").css("border", "2px solid red");
```

**Output:**

The password input receives a red border. The text and email inputs remain unchanged.

**Explanation:**

`[type='password']` selects only input elements whose `type` attribute is exactly `password`.

### **C. Attribute Starts With Selector**

**Definition:** Selects elements whose specified attribute value begins with a particular string.

**Syntax:**

```
$("[attribute^='value']");
```

**Example:**

HTML:

```
<a href="https://google.com">Google</a>
<a href="https://facebook.com">Facebook</a>
<a href="http://example.com">Example</a>
```

jQuery:

```
$("a[href^='https']").css("color", "green");
```

**Output:**

Google and Facebook become green. Example remains unchanged.

**Explanation:**

The `^=` operator means starts with. The selector matches links whose `href` starts with `https`.

### **D. Attribute Ends With Selector**

**Definition:** Selects elements whose specified attribute value ends with a particular string.

**Syntax:**

```
$("[attribute$='value']");
```

**Example:**

HTML:

```
<a href="document.pdf">PDF File</a>
<a href="image.jpg">Image File</a>
<a href="report.pdf">Report File</a>
```

jQuery:

```
$("a[href$='.pdf']").css("color", "red");
```

**Output:**

PDF File and Report File become red. Image File remains unchanged.

**Explanation:**

The `$=` operator means ends with. It selects links whose `href` ends in `.pdf`.

### **E. Attribute Contains Selector**

**Definition:** Selects elements whose specified attribute contains a particular string anywhere within its value.

**Syntax:**

```
$("[attribute*='value']");
```

**Example:**

HTML:

```
<a href="google.com">Google</a>
<a href="facebook.com">Facebook</a>
<a href="mygooglepage.com">My Page</a>
```

jQuery:

```
$("a[href*='google']").css("color", "blue");
```

**Output:**

Google and My Page become blue. Facebook remains unchanged.

**Explanation:**

The `*=` operator means contains. It matches an attribute value containing the word `google`.

### **Attribute Selector Summary**

| Selector          | Meaning          | Example                 |
| ----------------- | ---------------- | ----------------------- |
| `[name]`          | Has an attribute | `$("[name]")`           |
| `[name='value']`  | Exact value      | `$("[name='John']")`    |
| `[name^='value']` | Starts with      | `$("[href^='https']")`  |
| `[name$='value']` | Ends with        | `$("[href$='.pdf']")`   |
| `[name*='value']` | Contains         | `$("[href*='google']")` |
| `[name!='value']` | Not equal to     | `$("[name!='John']")`   |

The last selector is a jQuery-specific extension and does not have the same meaning as a standard CSS attribute selector.

[image](https://www.google.com/s2/favicons?domain=https://api.jquery.com\&sz=32)

jQuery API Documentation+1



## **7. Basic Filter Selectors**

**Definition:** Basic filter selectors narrow down a group of selected elements according to their position, state, or other conditions.

### **A. `:first` Selector**

**Definition:** Selects the first element from the matched set.

**Syntax:**

```
$("element:first");
```

**Example:**

HTML:

```
<p>First</p>
<p>Second</p>
<p>Third</p>
```

jQuery:

```
$("p:first").css("color", "red");
```

**Output:**

First

Second\
Third

**Explanation:** Only the first matching paragraph becomes red.

### **B. `:last` Selector**

**Definition:** Selects the last element from the matched set.

**Syntax:**

```
$("element:last");
```

**Example:**

```
$("p:last").css("color", "blue");
```

**Output:**

The third paragraph becomes blue.

**Explanation:** `:last` identifies the last matching paragraph.

### **C. `:even` Selector**

**Definition:** Selects elements at even zero-based indexes (0, 2, 4, and so on).

**Syntax:**

```
$("element:even");
```

**Example:**

HTML:

```
<p>One</p>
<p>Two</p>
<p>Three</p>
<p>Four</p>
<p>Five</p>
```

jQuery:

```
$("p:even").css("color", "red");
```

**Output:**

One (index 0)

Two (index 1)

Three (index 2)

Four (index 3)

Five (index 4)

**Explanation:** `:even` selects the first, third, and fifth paragraphs because jQuery uses zero-based indexing for this selector.

### **D. `:odd` Selector**

**Definition:** Selects elements at odd zero-based indexes (1, 3, 5, and so on).

**Syntax:**

```
$("element:odd");
```

**Example:**

```
$("p:odd").css("color", "blue");
```

**Output:**

One (index 0)

Two (index 1)

Three (index 2)

Four (index 3)

Five (index 4)

**Explanation:** The second and fourth paragraphs become blue.

### **E. `:eq()` Selector**

**Definition:** Selects the element at a specified zero-based index from the matched elements.

**Syntax:**

```
$("element:eq(index)");
```

**Example:**

```
$("p:eq(2)").css("color", "green");
```

**Output:**

Only the third paragraph becomes green.

**Explanation:** The index starts at zero, so `eq(2)` selects the third paragraph.

### **F. `:not()` Selector**

**Definition:** Selects all matching elements except those that match the specified selector.

**Syntax:**

```
$("element:not(selector)");
```

**Example:**

HTML:

```
<p class="special">First</p>
<p>Second</p>
<p class="special">Third</p>
```

jQuery:

```
$("p:not(.special)").css("color", "blue");
```

**Output:**

First

Second

Third

**Explanation:** The selector excludes paragraphs with the `special` class. Only the second paragraph becomes blue.

### **G. `:header` Selector**

**Definition:** Selects all heading elements from `h1` through `h6`.

**Syntax:**

```
$(":header");
```

**Example:**

HTML:

```
<h1>Main Heading</h1>
<h2>Subheading</h2>
<p>Paragraph</p>
```

jQuery:

```
$(":header").css("color", "purple");
```

**Output:**

Both headings become purple. The paragraph remains unchanged.

**Explanation:** `:header` matches heading elements regardless of their heading level.

## **8. Content Filter Selectors**

**Definition:** Content filter selectors identify HTML elements based on the content they contain or whether they have content.

### **A. `:contains()` Selector**

**Definition:** Selects elements containing a specified text string.

**Syntax:**

```
$("element:contains('text')");
```

**Example:**

HTML:

```
<p>Hello World</p>
<p>Good Morning</p>
<p>Welcome World</p>
```

jQuery:

```
$("p:contains('World')").css("color", "red");
```

**Output:**

Hello World

Good Morning

Welcome World

**Explanation:** The selector matches paragraphs containing the text `World`.

### **B. `:empty` Selector**

**Definition:** Selects elements that have no child nodes, including text nodes.

**Syntax:**

```
$("element:empty");
```

**Example:**

HTML:

```
<p>Hello</p>
<p></p>
<div></div>
```

jQuery:

```
$(":empty").css("background-color", "yellow");
```

**Output:**

The empty paragraph and empty `div` receive yellow backgrounds.

**Explanation:** Elements containing text or child elements are not considered empty.

### **C. `:parent` Selector**

**Definition:** Selects elements that have at least one child node, including text nodes.

**Syntax:**

```
$("element:parent");
```

**Example:**

HTML:

```
<p>Hello World</p>
<p></p>
<div>
    <span>Text</span>
</div>
```

jQuery:

```
$(":parent").css("background-color", "lightblue");
```

**Output:**

The paragraph containing text and the `div` containing a `span` receive a light blue background.

**Explanation:** `:parent` selects elements with child nodes. It is effectively the opposite of `:empty` for the same set of elements.

## **9. Child Filter Selectors**

**Definition:** Child filter selectors identify elements according to their position among their siblings or their relationship with their parent.

### **A. `:first-child` Selector**

**Definition:** Selects elements that are the first child of their parent.

**Syntax:**

```
$("element:first-child");
```

**Example:**

HTML:

```
<div>
    <p>First paragraph</p>
    <p>Second paragraph</p>
</div>
```

jQuery:

```
$("p:first-child").css("color", "red");
```

**Output:**

The first paragraph becomes red.

**Explanation:** `:first-child` selects the paragraph because it is the first child of its parent.

### **B. `:last-child` Selector**

**Definition:** Selects elements that are the last child of their parent.

**Syntax:**

```
$("element:last-child");
```

**Example:**

```
$("p:last-child").css("color", "blue");
```

**Output:**

The last paragraph becomes blue.

**Explanation:** The selector matches paragraphs that are the final child of their respective parent elements.

### **C. `:nth-child()` Selector**

**Definition:** Selects elements based on their numerical position among their siblings.

**Syntax:**

```
$("element:nth-child(number)");
```

**Example:**

HTML:

```
<ul>
    <li>Apple</li>
    <li>Banana</li>
    <li>Orange</li>
    <li>Grapes</li>
</ul>
```

jQuery:

```
$("li:nth-child(2)").css("color", "green");
```

**Output:**

Apple

Banana

Orange\
Grapes

**Explanation:** `nth-child(2)` selects the second child element. Unlike `:eq(1)`, `:nth-child(2)` uses one-based CSS sibling positions.

### **D. `:only-child` Selector**

**Definition:** Selects elements that are the only child of their parent.

**Syntax:**

```
$("element:only-child");
```

**Example:**

HTML:

```
<div>
    <p>First paragraph</p>
</div>

<div>
    <p>Second paragraph</p>
    <p>Third paragraph</p>
</div>
```

jQuery:

```
$("p:only-child").css("color", "red");
```

**Output:**

Only the first paragraph becomes red.

**Explanation:** The first paragraph is the only child of its parent `div`. The other two paragraphs have a sibling.

## **10. Form Selectors**

**Definition:** Form selectors identify HTML form elements, such as text fields, password fields, checkboxes, radio buttons, dropdown lists, and buttons.

They are commonly used when validating forms, retrieving user input, and responding to user interactions.

### **A. `:input` Selector**

**Definition:** Selects all form controls, including `input`, `textarea`, `select`, and `button` elements.

**Syntax:**

```
$(":input");
```

**Example:**

HTML:

```
<form>
    <input type="text">
    <textarea></textarea>
    <select>
        <option>Male</option>
    </select>
    <button>Submit</button>
</form>
```

jQuery:

```
$(":input").css("border", "2px solid blue");
```

**Output:**

All four form controls receive a blue border.

**Explanation:** `:input` selects the different types of form controls, not just elements with the HTML `input` tag.

### **B. `:text` Selector**

**Definition:** Selects text input fields.

**Syntax:**

```
$(":text");
```

**Example:**

HTML:

```
<input type="text" placeholder="Enter Name">
<input type="password" placeholder="Password">
<input type="email" placeholder="Email">
```

jQuery:

```
$(":text").css("background-color", "yellow");
```

**Output:**

Only the text input field receives a yellow background.

**Explanation:** `:text` identifies text-type input fields. For modern CSS-based selection, `input[type='text']` is also available.

### **C. `:password` Selector**

**Definition:** Selects password input fields.

**Syntax:**

```
$(":password");
```

**Example:**

HTML:

```
<input type="text">
<input type="password">
```

jQuery:

```
$(":password").css("border", "2px solid red");
```

**Output:**

The password field receives a red border.

**Explanation:** The selector identifies input elements with `type="password"`.

### **D. `:radio` Selector**

**Definition:** Selects radio button input elements.

**Syntax:**

```
$(":radio");
```

**Example:**

HTML:

```
<input type="radio" name="gender" value="Male"> Male
<input type="radio" name="gender" value="Female"> Female
```

jQuery:

```
$(":radio").css("accent-color", "green");
```

**Output:**

Both radio buttons receive a green accent color.

**Explanation:** `:radio` identifies all radio button inputs.

### **E. `:checkbox` Selector**

**Definition:** Selects checkbox input elements.

**Syntax:**

```
$(":checkbox");
```

**Example:**

HTML:

```
<input type="checkbox" name="hobby"> Reading
<input type="checkbox" name="hobby"> Gaming
```

jQuery:

```
$(":checkbox").css("accent-color", "blue");
```

**Output:**

Both checkboxes receive a blue accent color.

**Explanation:** `:checkbox` selects all checkbox input elements.

### **F. `:checked` Selector**

**Definition:** Selects radio buttons and checkboxes that are currently checked.

**Syntax:**

```
$(":checked");
```

**Example:**

HTML:

```
<input type="checkbox" checked> Reading
<input type="checkbox"> Writing
<input type="checkbox" checked> Drawing
```

jQuery:

```
$(":checked").each(function() {
    console.log($(this).parent().text());
});
```

**Output:**

The selected checkbox elements are:

```
Reading
Drawing
```

**Explanation:**

- `:checked` identifies checked inputs.
- `.each()` loops through the selected elements.
- `this` refers to the current DOM element.
- `$(this)` converts the current element into a jQuery object.

For the example, the checkboxes are wrapped in individual parent elements for the displayed text to work as intended.

### **G. `:selected` Selector**

**Definition:** Selects currently selected options inside dropdown lists.

**Syntax:**

```
$("option:selected");
```

**Example:**

HTML:

```
<select>
    <option>Red</option>
    <option selected>Blue</option>
    <option>Green</option>
</select>
```

jQuery:

```
$("option:selected").css("color", "blue");
```

**Output:**

The selected option, Blue, receives blue text.

**Explanation:** `option:selected` identifies the option currently selected by the user.

### **H. `:enabled` Selector**

**Definition:** Selects form elements that are enabled and available for user interaction.

**Syntax:**

```
$(":enabled");
```

**Example:**

HTML:

```
<input type="text" value="Enabled">
<input type="text" value="Disabled" disabled>
```

jQuery:

```
$(":enabled").css("background-color", "lightgreen");
```

**Output:**

The enabled input receives a light green background. The disabled input remains unchanged.

**Explanation:** `:enabled` selects elements that are not disabled.

### **I. `:disabled` Selector**

**Definition:** Selects form elements that have been disabled.

**Syntax:**

```
$(":disabled");
```

**Example:**

HTML:

```
<input type="text" value="Available">
<input type="text" value="Unavailable" disabled>
```

jQuery:

```
$(":disabled").css("background-color", "lightgray");
```

**Output:**

The disabled input receives a light gray background.

**Explanation:** `:disabled` identifies elements that cannot normally be interacted with because they are disabled.

## **11. Visibility Filter Selectors**

**Definition:** Visibility filter selectors identify elements according to whether jQuery considers them visible or hidden in the rendered webpage.

### **A. `:visible` Selector**

**Definition:** Selects elements that jQuery considers visible on the webpage.

**Syntax:**

```
$("element:visible");
```

**Example:**

HTML:

```
<p>Visible paragraph</p>
<p style="display:none;">Hidden paragraph</p>
```

jQuery:

```
$("p:visible").css("color", "green");
```

**Output:**

Visible paragraph

The hidden paragraph is not displayed.

**Explanation:** `:visible` selects elements that occupy visible layout space according to jQuery's visibility rules.

### **B. `:hidden` Selector**

**Definition:** Selects elements that jQuery considers hidden.

**Syntax:**

```
$("element:hidden");
```

**Example:**

HTML:

```
<p>Visible paragraph</p>
<p style="display:none;">Hidden paragraph</p>
```

jQuery:

```
$("p:hidden").show();
```

**Output:**

Visible paragraph

Hidden paragraph (now displayed)

**Explanation:**

- `:hidden` identifies hidden paragraph elements.
- `.show()` makes the selected elements visible.

Note: jQuery's `:visible` and `:hidden` selectors are based on layout dimensions and related rendering conditions, not simply whether an element has a particular CSS visibility property.

[image](https://www.google.com/s2/favicons?domain=https://learn.jquery.com\&sz=32)

jQuery Learning Center+1



## **12. Additional Useful jQuery Selectors**

| Selector          | Definition                                                    | Example                 |
| ----------------- | ------------------------------------------------------------- | ----------------------- |
| `:focus`          | Selects the element currently receiving focus.                | `$(":focus")`           |
| `:first-of-type`  | Selects the first sibling of its element type.                | `$("p:first-of-type")`  |
| `:last-of-type`   | Selects the last sibling of its element type.                 | `$("p:last-of-type")`   |
| `:nth-of-type(n)` | Selects the nth sibling of the same element type.             | `$("p:nth-of-type(2)")` |
| `:only-of-type`   | Selects elements with no siblings of the same element type.   | `$("p:only-of-type")`   |
| `:has()`          | Selects elements containing at least one matching descendant. | `$("div:has(p)")`       |
| `:lang()`         | Selects elements associated with a specified language.        | `$(":lang(en)")`        |
| `:target`         | Selects the element identified by the URL fragment.           | `$(":target")`          |
| `:root`           | Selects the root element of the document.                     | `$(":root")`            |

These selectors extend the selection capabilities available through CSS and jQuery.

[image](https://www.google.com/s2/favicons?domain=https://api.jquery.com\&sz=32)

jQuery API Documentation+1



## **13. Complete jQuery Selectors Example**

**Scenario:** A webpage displays a list of students. The program uses different jQuery selectors to identify elements and modify their appearance.

### **Step 1: Create an HTML file**

File: `index.html`

```
<!DOCTYPE html>
<html>
<head>
    <title>jQuery Selectors</title>

    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>

</head>
<body>

    <h1 id="title">Student List</h1>

    <p class="highlight">John</p>
    <p>Maria</p>
    <p class="highlight">David</p>

    <button id="change">Change Colors</button>

    <script>

        $(document).ready(function() {

            $("#title").css("color", "blue");

            $(".highlight").css("background-color", "yellow");

            $("p:last").css("color", "red");

            $("#change").click(function() {

                $("p").css("font-size", "20px");

            });

        });

    </script>

</body>
</html>
```

### **Step 2: Expected initial output**

# **Student List**

John

Maria

David

Change Colors button

### **Step 3: Expected output after clicking the button**

# **Student List**

## **John**

## **Maria**

## **David**

Font size changed to 20px

### **Step 4: Explanation of the code**

| Code                  | Explanation                                     |
| --------------------- | ----------------------------------------------- |
| `$(document).ready()` | Executes the code after the DOM is ready.       |
| `$("#title")`         | Selects the element with ID `title`.            |
| `$(".highlight")`     | Selects all elements with class `highlight`.    |
| `$("p:last")`         | Selects the last paragraph.                     |
| `$("#change")`        | Selects the button with ID `change`.            |
| `.click()`            | Executes a function when the button is clicked. |
| `$("p").css()`        | Changes the CSS of all selected paragraphs.     |

**Overall explanation:** This program demonstrates how different jQuery selectors identify specific HTML elements and how selected elements can be modified using jQuery methods.

## **14. jQuery Selectors Cheat Sheet Summary**

This table summarizes the most commonly used jQuery selectors for quick reference.

### **A. Basic Selectors**

| Selector  | Syntax        | Purpose                         |
| --------- | ------------- | ------------------------------- |
| Element   | `$("p")`      | Selects all paragraphs.         |
| ID        | `$("#title")` | Selects an element by ID.       |
| Class     | `$(".box")`   | Selects elements by class.      |
| Universal | `$("*")`      | Selects all elements.           |
| Multiple  | `$("h1, p")`  | Selects multiple element types. |

### **B. Hierarchy Selectors**

| Selector         | Syntax         | Purpose                                      |
| ---------------- | -------------- | -------------------------------------------- |
| Descendant       | `$("div p")`   | Selects descendant paragraphs.               |
| Child            | `$("div > p")` | Selects direct child paragraphs.             |
| Adjacent sibling | `$("h2 + p")`  | Selects the immediately following paragraph. |
| General sibling  | `$("h2 ~ p")`  | Selects all following sibling paragraphs.    |

### **C. Attribute Selectors**

| Selector      | Syntax                  | Purpose                                |
| ------------- | ----------------------- | -------------------------------------- |
| Has attribute | `$("[name]")`           | Selects elements with an attribute.    |
| Equals        | `$("[type='text']")`    | Selects an exact attribute value.      |
| Starts with   | `$("[href^='https']")`  | Selects values starting with a string. |
| Ends with     | `$("[href$='.pdf']")`   | Selects values ending with a string.   |
| Contains      | `$("[href*='google']")` | Selects values containing a string.    |

### **D. Basic Filter Selectors**

| Selector | Syntax             | Purpose                              |
| -------- | ------------------ | ------------------------------------ |
| First    | `$("p:first")`     | Selects the first matched paragraph. |
| Last     | `$("p:last")`      | Selects the last matched paragraph.  |
| Even     | `$("p:even")`      | Selects even zero-based indexes.     |
| Odd      | `$("p:odd")`       | Selects odd zero-based indexes.      |
| Equal    | `$("p:eq(2)")`     | Selects the element at index 2.      |
| Not      | `$("p:not(.box)")` | Excludes matching elements.          |
| Header   | `$(":header")`     | Selects heading elements.            |

### **E. Content Filter Selectors**

| Selector | Syntax                     | Purpose                            |
| -------- | -------------------------- | ---------------------------------- |
| Contains | `$("p:contains('Hello')")` | Selects elements containing text.  |
| Empty    | `$("p:empty")`             | Selects empty elements.            |
| Parent   | `$("p:parent")`            | Selects elements with child nodes. |

### **F. Child Filter Selectors**

| Selector    | Syntax                | Purpose                                      |
| ----------- | --------------------- | -------------------------------------------- |
| First child | `$("p:first-child")`  | Selects first child paragraphs.              |
| Last child  | `$("p:last-child")`   | Selects last child paragraphs.               |
| nth child   | `$("p:nth-child(2)")` | Selects second children that are paragraphs. |
| Only child  | `$("p:only-child")`   | Selects paragraphs that are only children.   |

### **G. Form Selectors**

| Selector | Syntax                 | Purpose                    |
| -------- | ---------------------- | -------------------------- |
| Input    | `$(":input")`          | Selects form controls.     |
| Text     | `$(":text")`           | Selects text inputs.       |
| Password | `$(":password")`       | Selects password inputs.   |
| Radio    | `$(":radio")`          | Selects radio buttons.     |
| Checkbox | `$(":checkbox")`       | Selects checkboxes.        |
| Checked  | `$(":checked")`        | Selects checked inputs.    |
| Selected | `$("option:selected")` | Selects selected options.  |
| Enabled  | `$(":enabled")`        | Selects enabled controls.  |
| Disabled | `$(":disabled")`       | Selects disabled controls. |

### **H. Visibility Filter Selectors**

| Selector | Syntax           | Purpose                   |
| -------- | ---------------- | ------------------------- |
| Visible  | `$("p:visible")` | Selects visible elements. |
| Hidden   | `$("p:hidden")`  | Selects hidden elements.  |

## **15. Important Notes When Using jQuery Selectors**

1. **Use the correct symbol.**
   - `#` identifies an ID.
   - `.` identifies a class.
   - `*` identifies all elements.
   - identifies an attribute.
2. **ID selectors should generally be unique.** An HTML document should not contain multiple elements with the same ID.
3. **Class selectors can select multiple elements.** Several HTML elements can share the same class.
4. **Selectors do not automatically change elements.** They identify elements, while methods such as `.css()`, `.hide()`, `.show()`, and `.text()` perform operations on them.
5. **Use quotation marks correctly.** For example:
   ```
   $("p").css("color", "red");
   ```
6. **Understand zero-based indexing.** jQuery's `:even`, `:odd`, and `:eq()` filters use zero-based indexes. CSS child selectors such as `:nth-child()` use one-based positions.
7. **Prefer standard CSS selectors when possible.** Some jQuery-specific selectors require additional processing and may be less efficient than native CSS selectors.
8. **Be aware of deprecated selectors.** For example, `:eq()` remains available but is deprecated in favor of methods such as `.eq()`. Prefer modern alternatives when writing new code.

## **16. Conclusion**

jQuery Selectors are an essential part of jQuery because they allow developers to identify and access HTML elements easily. They provide a convenient way to select elements according to their IDs, classes, tag names, attributes, hierarchy, content, position, form type, and visibility.

By understanding the different selector categories and their syntax, developers can efficiently manipulate webpage content, modify CSS properties, handle user interactions, and create dynamic and interactive webpages.

## **17. References and Further Reading**

The following are official jQuery documentation and learning resources:

1. [jQuery API – Selectors](https://api.jquery.com/category/selectors/?utm_source=chatgpt.com) – Complete reference for jQuery selector categories.
2. [jQuery Learning Center – Selecting Elements](https://learn.jquery.com/using-jquery-core/selecting-elements/?utm_source=chatgpt.com) – Guide to selecting elements using jQuery.
3. [jQuery API – Basic CSS Selectors](https://api.jquery.com/category/selectors/basic-css-selectors/?utm_source=chatgpt.com) – Element, ID, class, universal, and multiple selectors.
4. [jQuery API – Basic Filter Selectors](https://api.jquery.com/category/selectors/basic-filter-selectors/?utm_source=chatgpt.com) – Reference for filtering matched elements.
5. [jQuery API – Input Selector](https://api.jquery.com/input-selector/?utm_source=chatgpt.com) – Reference for selecting form controls.
6. [jQuery API – jQuery()](https://api.jquery.com/jquery/?utm_source=chatgpt.com) – Explanation of the jQuery function and selector syntax.

**Suggested next study topic:** jQuery Events – definitions, syntax, components, examples, outputs, and explanations. This builds on selectors because events are commonly attached to elements selected using jQuery.

[
    {
        title: 'What is jQuery Selectors?', definitions: [
            'jQuery selectors are the absolute backbone of the library they let you target exactly which HTML elements using their name, ID, classes, and attributes that you want to change, animate, or listen to.',
            'They use CSS-style syntax with a few powerful custom filters baked in.',
            'Written inside the syntax $(selector), they retrieve elements from the DOM and allow you to chain methods like .hide(), .css(), or .html() to them instantly.'
        ]
    }, {
        title: 'Basic Selectors', definition: 'These form the backbone of DOM targeting and represent standard CSS queries.', table: {
            equalWidth: true, th: ['Selector', 'Description'], td: [
                [<code>$("*")</code>, 'Selects every element on the current webpage.$("p") – Matches all instances of a specific HTML tag (e.g., all paragraphs).'],
                [<code>$(".menu")</code>, 'Targets elements sharing a specific class name.'],
                [<code>$("#header")</code>, 'Isolates a singular, unique element matching the specified ID.'],
                [<code>$("h1, div, p")</code>, 'Combines multiple queries to select all groups simultaneously.'],
            ]
        }
    }, {
        title: 'Hierarchy Selectors', definition: 'These rely on DOM tree relationships to pick out target elements relative to their structural neighbors.', table: {
            equalWidth: true, th: ['Selector', 'Description'], td: [
                [<code>$("div p")</code>, 'Selects all <p> elements nested anywhere inside a <div> (descendants).'],
                [<code>$("div &gt; p")</code>, 'Targets only <p> elements that are immediate children of a <div>.'],
                [<code>$("label + input")</code>, 'Finds the very next sibling element if it directly follows the <label>.'],
                [<code>$("form ~ input")</code>, 'Selects all sibling elements that follow a <form> at the same nesting level.'],
            ]
        }
    }, {
        title: 'Basic Filters', definition: 'Filters inject positional index or runtime states to pinpoint specific nodes within a broader collection.', table: {
            equalWidth: true, th: ['Selector', 'Description'], td: [
                [<code>$("tr:first")</code>, 'Isolate the absolute first matched element in a collection.'],
                [<code>$("tr:last")</code>, 'Isolate the absolute last matched element in a collection.'],
                [<code>$("tr:even")</code>, 'Targets alternating entries, matching indices 0, 2, 4, etc.'],
                [<code>$("tr:odd")</code>, 'Targets alternating entries, matching indices 1, 3, 5, etc.'],
                [<code>$("p:eq(2)")</code>, 'Selects exactly the third paragraph element (using zero-based indexing).'],
                [<code>$("p:gt(2)")</code>, 'Matches elements with index positions greater than the defined parameter.'],
                [<code>$("p:lt(2)")</code>, 'Matches elements with index positions less than the defined parameter.'],
                [<code>$(":header")</code>, 'Targets all HTML heading elements including <h1>, <h2>, <h3>, etc.'],
                [<code>$(":animated")</code>, 'Selects nodes undergoing a active jQuery visual animation.'],
                [<code>$("p:not(.highlight)")</code>, 'Filters out any matches that contain the specified selector inside.'],
            ]
        }
    }, {
        title: 'Content Filters', definition: 'These select elements dynamically by examining the text or children contained within them.', table: {
            equalWidth: true, th: ['Selector', 'Description'], td: [
                [<code>$("div:contains('Submit')")</code>, 'Targets elements containing the exact specified text string.'],
                [<code>$("div:has(p)")</code>, 'Matches an element only if it contains at least one element matching the sub-selector.'],
                [<code>$("p:empty")</code>, 'Selects elements containing no text nodes or child elements.'],
                [<code>$("p:parent")</code>, 'Selects elements acting as parents (must contain at least one text or child element).'],
            ]
        }
    }, {
        title: 'Visibility Filters', definition: 'These track the layout rendering properties of structural elements on the page.', table: {
            equalWidth: true, th: ['Selector', 'Description'], td: [
                [<code>$("div:hidden")</code>, 'Matches all items currently hidden from layout view (e.g., display: none).'],
                [<code>$("div:visible")</code>, 'Matches all items currently rendered visually on the document.'],
            ]
        }
    }, {
        title: 'Attribute Selectors', definition: 'These evaluate standard metadata traits inside HTML tags to refine match accuracy.', table: {
            equalWidth: true, th: ['Selector', 'Description'], td: [
                [<code>$("[href]")</code>, 'Matches elements carrying the specified attribute, regardless of its value.'],
                [<code>$("[target='_blank']")</code>, 'Selects elements where the attribute is exactly equal to the given value.'],
                [<code>$("[href!='home.html']")</code>, 'Selects elements whose attribute value does not equal the given string.'],
                [<code>$("[title^='app']")</code>, 'Finds elements whose attribute value begins with the specified characters.'],
                [<code>$("[title$='test']")</code>, 'Finds elements whose attribute value ends with the specified characters.'],
                [<code>$("[title*='box']")</code>, 'Finds elements whose attribute value contains the string anywhere inside.'],
                [<code>$("[id][title*='box']")</code>, 'Chains multiple rules together, matching elements that fulfill all attribute conditions.'],
            ]
        }
    }, {
        title: 'Child Filters', definition: 'Unlike basic filters, child filters evaluate structural positions directly relative to each unique parent wrapper.', table: {
            equalWidth: true, th: ['Selector', 'Description'], td: [
                [<code>$("li:first-child")</code>, 'Selects elements that are the absolute first child of their respective parent.'],
                [<code>$("li:last-child")</code>, 'Selects elements that are the absolute final child of their respective parent.'],
                [<code>$("li:nth-child(2)")</code>, 'Selects elements that are the n-th child (uses 1-based indexing: 2, even, odd, or algebraic formulas like 3n).'],
                [<code>$("span:only-child")</code>, 'Targets elements that are the sole child under a parent element.'],
            ]
        }
    }, {
        title: 'Form Filters', definition: 'These custom extensions simplify working with interactive form elements and state configurations.', table: {
            equalWidth: true, th: ['Selector', 'Description'], td: [
                [<code>$(":input")</code>, 'Targets all input, textarea, select, and button element tags.'],
                [<code>$(":text")</code>, 'Filters specifically to inputs explicitly utilizing type="text".'],
                [<code>$(":password")</code>, 'Isolates form inputs utilizing type="password".'],
                [<code>$(":radio")</code>, 'Isolates input nodes marked with type="radio".'],
                [<code>$(":checkbox")</code>, 'Isolates input nodes marked with type="checkbox".'],
                [<code>$(":submit")</code>, 'Matches all inputs with type="submit" as well as form submission buttons.'],
                [<code>$(":button")</code>, 'Selects form button elements alongside input nodes configured with type="button".'],
                [<code>$(":enabled")</code>, 'Collects all active elements capable of receiving interaction.'],
                [<code>$(":disabled")</code>, 'Collects all elements locked down via a disabled attribute flag.'],
                [<code>$(":checked")</code>, 'Grabs checked checkboxes, selected radio options, or active values.'],
                [<code>$(":selected")</code>, 'Targets selected option nodes nested within standard drop-down layouts.'],
            ]
        }
    }
]
*/