import { type Components } from "../../../../components/Documentation"

export const ReactCSS: Components[] = [
    {
        title: ''
    }
]
/*
# **React Styling Research and Cheat Sheet**

## **1. Definition of React Styling**

**React Styling** refers to the process of applying visual designs and formatting to React components and elements using CSS (Cascading Style Sheets) and other styling techniques.

It allows developers to customize the appearance of a React application, including:

- Text colors, fonts, and sizes
- Background colors and images
- Element dimensions and spacing
- Borders, shadows, and alignment
- Layouts and positioning
- Buttons, forms, and navigation bars
- Responsive designs for different screen sizes
- Hover effects and animations

React supports standard CSS styling techniques while also allowing developers to use JavaScript-based styling approaches and third-party styling libraries.

**Purpose:** React Styling makes applications visually appealing, organized, consistent, responsive, and easier for users to interact with.

## **2. Common Methods of Styling in React**

There are several ways to apply styles to React components.

| Styling method    | Definition                                                                                |
| ----------------- | ----------------------------------------------------------------------------------------- |
| Inline CSS        | Applies CSS directly to an element using the JSX `style` attribute.                       |
| CSS Stylesheets   | Uses an external CSS file imported into a React component.                                |
| CSS Modules       | Uses locally scoped CSS class names to avoid naming conflicts.                            |
| CSS-in-JS         | Writes CSS styles using JavaScript-based libraries or techniques.                         |
| Styled Components | Uses the `styled-components` library to create React components with attached CSS styles. |
| Tailwind CSS      | Uses predefined utility classes directly in JSX to style elements.                        |

The following sections explain each method, including its syntax, components, examples, outputs, and explanations.

## **3. Inline CSS Styling**

Basic method

### **Definition**

Inline CSS is a styling method in React that applies CSS properties directly to an HTML element using the `style` attribute.

Unlike traditional HTML, React requires inline styles to be written as a JavaScript object.

### **Syntax**

```
<Element
    style={{
        propertyName: "value",
        propertyName2: "value"
    }}
>
    Content
</Element>
```

### **Components of the syntax**

| Component      | Description                                              |
| -------------- | -------------------------------------------------------- |
| `<Element>`    | HTML element being styled.                               |
| `style`        | JSX attribute used to apply inline CSS.                  |
| `{}`           | Allows JavaScript expressions inside JSX.                |
| `{}` (inner)   | Defines the JavaScript object containing CSS properties. |
| `propertyName` | CSS property written in camelCase.                       |
| `"value"`      | Value assigned to the CSS property.                      |
| `Content`      | Text or other elements displayed inside the element.     |

### **Example**

**App.jsx**

```
function App() {
    return (
        <div>
            <h1 style={{
                color: "blue",
                fontSize: "30px",
                textAlign: "center"
            }}>
                Hello React!
            </h1>

            <p style={{
                color: "green",
                fontSize: "18px"
            }}>
                Welcome to React Styling.
            </p>
        </div>
    );
}

export default App;
```

### **Expected output**

# **Hello React!**

## Welcome to React Styling.

### **Explanation**

- `color: "blue"` changes the heading text color to blue.
- `fontSize: "30px"` sets the heading font size.
- `textAlign: "center"` centers the heading.
- `color: "green"` changes the paragraph text to green.
- `fontSize: "18px"` sets the paragraph font size.

**Important:** React uses camelCase for CSS property names when writing inline styles.

Examples:

| Traditional CSS    | React inline CSS  |
| ------------------ | ----------------- |
| `background-color` | `backgroundColor` |
| `font-size`        | `fontSize`        |
| `text-align`       | `textAlign`       |
| `margin-top`       | `marginTop`       |
| `border-radius`    | `borderRadius`    |

Also, numeric values such as `fontSize: 20` automatically receive the `px` unit where appropriate. Some properties, such as `opacity` and `fontWeight`, are unitless.

[image](https://www.google.com/s2/favicons?domain=https://react.dev\&sz=32)

React+1



## **4. CSS Stylesheet Styling**

Common method

### **Definition**

CSS Stylesheet Styling is a method of styling React components by creating a separate `.css` file containing CSS rules and importing that file into a React component.

This method separates the design from the component's JavaScript logic.

### **Syntax**

**CSS file:**

```
.className {
    property: value;
    property: value;
}
```

**React component:**

```
import "./style.css";

function App() {
    return (
        <Element className="className">
            Content
        </Element>
    );
}

export default App;
```

### **Components of the syntax**

| Component       | Description                                     |
| --------------- | ----------------------------------------------- |
| `import`        | Imports an external stylesheet.                 |
| `"./style.css"` | Location of the CSS file.                       |
| `.className`    | CSS selector identifying the element to style.  |
| `className`     | React JSX attribute used to assign a CSS class. |
| `property`      | CSS property being modified.                    |
| `value`         | Value assigned to the property.                 |

### **Example**

**App.jsx**

```
import "./App.css";

function App() {
    return (
        <div className="container">
            <h1 className="heading">
                Hello React!
            </h1>

            <p className="paragraph">
                Learning CSS Stylesheets.
            </p>
        </div>
    );
}

export default App;
```

**App.css**

```
.container {
    background-color: lightgray;
    padding: 20px;
}

.heading {
    color: blue;
    text-align: center;
    font-size: 30px;
}

.paragraph {
    color: green;
    font-size: 18px;
}
```

### **Expected output**

# **Hello React!**

Learning CSS Stylesheets.

### **Explanation**

1. `import "./App.css"` connects the CSS stylesheet to the React component.
2. `className="container"` applies the container class.
3. `background-color: lightgray` sets the container background.
4. `padding: 20px` adds space inside the container.
5. `className="heading"` applies the heading styles.
6. `className="paragraph"` applies the paragraph styles.

**Important:** React uses `className` instead of the traditional HTML `class` attribute in JSX.

## **5. CSS Modules Styling**

### **Definition**

CSS Modules is a styling technique that allows developers to create CSS classes that are locally scoped to a particular component or stylesheet.

It helps prevent CSS naming conflicts when different components use identical class names.

### **Syntax**

**CSS Module file:**

```
ComponentName.module.css
```

**React component:**

```
import styles from "./ComponentName.module.css";

function App() {
    return (
        <div className={styles.className}>
            Content
        </div>
    );
}

export default App;
```

### **Components of the syntax**

| Component          | Description                                         |
| ------------------ | --------------------------------------------------- |
| `.module.css`      | Identifies a CSS Module file.                       |
| `import`           | Imports the CSS Module.                             |
| `styles`           | Object containing the generated CSS class mappings. |
| `styles.className` | Accesses a specific CSS class.                      |
| `className`        | Applies the generated class to a JSX element.       |

### **Example**

**App.jsx**

```
import styles from "./App.module.css";

function App() {
    return (
        <div className={styles.container}>
            <h1 className={styles.heading}>
                Hello React!
            </h1>

            <p className={styles.paragraph}>
                Learning CSS Modules.
            </p>
        </div>
    );
}

export default App;
```

**App.module.css**

```
.container {
    background-color: lightblue;
    padding: 20px;
}

.heading {
    color: darkblue;
    text-align: center;
}

.paragraph {
    color: darkgreen;
    font-size: 18px;
}
```

### **Expected output**

# **Hello React!**

Learning CSS Modules.

### **Explanation**

- `App.module.css` contains the component's CSS rules.
- `styles` imports the CSS Module as a JavaScript object.
- `styles.container` applies the container class.
- `styles.heading` applies the heading class.
- `styles.paragraph` applies the paragraph class.

CSS Modules typically generate unique class names during the build process, helping prevent unintended styling conflicts.

## **6. CSS-in-JS Styling**

### **Definition**

CSS-in-JS is a styling approach that allows developers to define CSS styles within JavaScript files or React components.

It makes it possible to combine styling logic with component logic, particularly when styles depend on JavaScript variables, properties, or application state.

### **Syntax**

One native React option is to use a JavaScript style object:

```
const styles = {
    heading: {
        color: "blue",
        fontSize: "30px"
    }
};

function App() {
    return (
        <h1 style={styles.heading}>
            Hello React!
        </h1>
    );
}
```

Another option is React's built-in `<style>` element:

```
function App() {
    return (
        <>
            <style>{`
                h1 {
                    color: blue;
                    font-size: 30px;
                }
            `}</style>

            <h1>Hello React!</h1>
        </>
    );
}
```

### **Components of the syntax**

| Component         | Description                                       |
| ----------------- | ------------------------------------------------- |
| `const styles`    | Declares a JavaScript variable containing styles. |
| `heading`         | Name of the style object property.                |
| `color`           | CSS property controlling text color.              |
| `fontSize`        | CSS property controlling font size.               |
| `<style>`         | Browser style element rendered by React.          |
| Template literals | Backticks used to write CSS as a string.          |

### **Example**

**App.jsx**

```
function App() {

    const boxStyle = {
        backgroundColor: "lightblue",
        padding: "20px",
        borderRadius: "10px",
        textAlign: "center"
    };

    return (
        <div style={boxStyle}>
            <h1>React CSS-in-JS</h1>
            <p>Styling with JavaScript objects.</p>
        </div>
    );
}

export default App;
```

### **Expected output**

# **React CSS-in-JS**

Styling with JavaScript objects.

### **Explanation**

- `boxStyle` stores the CSS properties in a JavaScript object.
- `backgroundColor` changes the background to light blue.
- `padding` adds internal spacing.
- `borderRadius` rounds the corners.
- `textAlign` centers the content.
- `style={boxStyle}` applies the stored styles to the element.

**Important:** CSS-in-JS is a broad styling approach, not one specific React library. Libraries such as styled-components provide additional functionality.

[image](https://www.google.com/s2/favicons?domain=https://react.dev\&sz=32)

React+1



## **7. Styled Components Styling**

Third-party library

### **Definition**

Styled Components is a CSS-in-JS library used in React applications to create reusable React components with CSS styles attached to them.

Instead of assigning CSS classes to ordinary HTML elements, developers create styled React components using CSS syntax inside JavaScript template literals.

### **Installation**

Run the following command in your React project:

```
npm install styled-components
```

### **Syntax**

```
import styled from "styled-components";

const ComponentName = styled.elementName`
    CSS property: value;
    CSS property: value;
`;

function App() {
    return (
        <ComponentName>
            Content
        </ComponentName>
    );
}

export default App;
```

### **Components of the syntax**

| Component       | Description                                                    |
| --------------- | -------------------------------------------------------------- |
| `import styled` | Imports the styled-components library.                         |
| `styled`        | Function used to create styled components.                     |
| `elementName`   | HTML element to be rendered, such as `h1`, `div`, or `button`. |
| `ComponentName` | Name assigned to the styled React component.                   |
| Backticks       | Define the CSS template literal.                               |
| `CSS property`  | CSS property being applied.                                    |
| `value`         | Value assigned to the CSS property.                            |

### **Example**

**App.jsx**

```
import styled from "styled-components";

const Container = styled.div`
    background-color: lightgray;
    padding: 20px;
    text-align: center;
`;

const Heading = styled.h1`
    color: blue;
    font-size: 30px;
`;

const Paragraph = styled.p`
    color: green;
    font-size: 18px;
`;

function App() {
    return (
        <Container>
            <Heading>Hello React!</Heading>
            <Paragraph>
                Learning Styled Components.
            </Paragraph>
        </Container>
    );
}

export default App;
```

### **Expected output**

# **Hello React!**

Learning Styled Components.

### **Explanation**

- `styled.div` creates a styled div component named `Container`.
- `styled.h1` creates a styled heading component named `Heading`.
- `styled.p` creates a styled paragraph component named `Paragraph`.
- CSS properties are written inside template literals.
- The created components are used like ordinary React components.

**Important:** Styled Components supports reusable styles and dynamic styling through component props. Define styled components outside the main component's render function to avoid recreating them on every render.

[image](https://www.google.com/s2/favicons?domain=https://styled-components.com\&sz=32)

styled-components+1



## **8. Tailwind CSS Styling**

Utility-first CSS framework

### **Definition**

Tailwind CSS is a utility-first CSS framework that allows developers to style React elements using predefined CSS utility classes directly in JSX.

Instead of writing separate CSS rules for every element, developers combine utility classes to control colors, spacing, typography, layouts, borders, and other visual properties.

### **Installation**

For a Vite-based React project, Tailwind CSS can be installed using:

```
npm install tailwindcss @tailwindcss/vite
```

Configure the Tailwind Vite plugin in `vite.config.js`:

```
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    plugins: [
        react(),
        tailwindcss()
    ],
});
```

In your main CSS file, such as `src/index.css`:

```
@import "tailwindcss";
```

### **Syntax**

```
<Element className="utility-class1 utility-class2 utility-class3">
    Content
</Element>
```

### **Components of the syntax**

| Component        | Description                                          |
| ---------------- | ---------------------------------------------------- |
| `<Element>`      | HTML element being styled.                           |
| `className`      | JSX attribute for applying CSS classes.              |
| `utility-class1` | First Tailwind utility class.                        |
| `utility-class2` | Second Tailwind utility class.                       |
| `utility-class3` | Third Tailwind utility class.                        |
| `Content`        | Text or other elements displayed inside the element. |

### **Example**

**App.jsx**

```
function App() {
    return (
        <div className="bg-gray-200 p-5 text-center">

            <h1 className="text-3xl font-bold text-blue-600">
                Hello React!
            </h1>

            <p className="text-lg text-green-700">
                Learning Tailwind CSS.
            </p>

        </div>
    );
}

export default App;
```

### **Expected output**

# **Hello React!**

Learning Tailwind CSS.

### **Explanation**

| Tailwind class   | Purpose                            |
| ---------------- | ---------------------------------- |
| `bg-gray-200`    | Sets a light gray background.      |
| `p-5`            | Adds padding.                      |
| `text-center`    | Centers text.                      |
| `text-3xl`       | Sets a large font size.            |
| `font-bold`      | Makes text bold.                   |
| `text-blue-600`  | Sets the heading color to blue.    |
| `text-lg`        | Sets a large paragraph font size.  |
| `text-green-700` | Sets the paragraph color to green. |

Tailwind CSS generates styles from the utility classes detected in your source files.

[image](https://www.google.com/s2/favicons?domain=https://react.dev\&sz=32)

React+1



## **9. Conditional Styling in React**

### **Definition**

Conditional Styling is a technique that changes the appearance of React elements depending on a condition, such as a Boolean variable, component property, or application state.

It is useful when developers want elements to have different appearances depending on user interactions or application conditions.

### **Syntax**

```
<Element
    className={condition ? "class1" : "class2"}
>
    Content
</Element>
```

### **Components of the syntax**

| Component   | Description                                        |
| ----------- | -------------------------------------------------- |
| `condition` | Expression that determines which style is applied. |
| `?`         | Ternary operator representing the true condition.  |
| `"class1"`  | Class applied when the condition is true.          |
| `:`         | Separates the true and false results.              |
| `"class2"`  | Class applied when the condition is false.         |

### **Example**

**App.jsx**

```
import { useState } from "react";
import "./App.css";

function App() {

    const [isActive, setIsActive] = useState(false);

    return (
        <div>
            <h1 className={isActive ? "active" : "inactive"}>
                {isActive ? "Active" : "Inactive"}
            </h1>

            <button onClick={() => setIsActive(!isActive)}>
                Change Status
            </button>
        </div>
    );
}

export default App;
```

**App.css**

```
.active {
    color: green;
}

.inactive {
    color: red;
}
```

### **Expected output**

# **Inactive**

Change Status

Interactive illustration of the expected React behavior.

**Initial output:**

```
Inactive
```

**After clicking the button:**

```
Active
```

### **Explanation**

1. `useState(false)` creates a state variable named `isActive`, initially set to false.
2. The ternary operator checks whether `isActive` is true or false.
3. If true, the `active` CSS class is applied.
4. If false, the `inactive` CSS class is applied.
5. `setIsActive(!isActive)` changes the state when the button is clicked.
6. React re-renders the component and updates its appearance.

This technique is useful for active navigation links, error messages, selected buttons, and status indicators.

## **10. React Styling Syntax Cheat Sheet**

This table summarizes the styling techniques discussed above.

| Method              | Main syntax                  | Purpose                                 |
| ------------------- | ---------------------------- | --------------------------------------- |
| Inline CSS          | `style={{ color: "red" }}`   | Apply styles directly to an element.    |
| CSS Stylesheet      | `className="heading"`        | Apply styles from an external CSS file. |
| CSS Modules         | `className={styles.heading}` | Apply locally scoped CSS classes.       |
| CSS-in-JS           | `style={styles.heading}`     | Apply JavaScript-based style objects.   |
| Styled Components   | `styled.h1\`...\`\`          | Create reusable styled components.      |
| Tailwind CSS        | `className="text-blue-500"`  | Apply predefined utility classes.       |
| Conditional Styling | `className=DIL2`           | Apply styles depending on a condition.  |

## **11. Comparison of React Styling Methods**

| Method              | Advantages                                 | Disadvantages                                                                   |
| ------------------- | ------------------------------------------ | ------------------------------------------------------------------------------- |
| Inline CSS          | Simple and easy to implement.              | Limited support for pseudo-classes and media queries directly in style objects. |
| CSS Stylesheets     | Easy to understand and maintain.           | Global class names may conflict.                                                |
| CSS Modules         | Prevents many class naming conflicts.      | Requires separate CSS Module files.                                             |
| CSS-in-JS           | Supports dynamic styling using JavaScript. | Some approaches introduce additional complexity.                                |
| Styled Components   | Reusable components and dynamic styles.    | Requires installing an additional library.                                      |
| Tailwind CSS        | Fast styling using utility classes.        | JSX can contain many class names.                                               |
| Conditional Styling | Makes dynamic interfaces possible.         | Complex conditions can make JSX harder to read.                                 |

## **12. Important React Styling Concepts**

Here are additional terms that are useful when studying React Styling.

**A. CSS Properties**

These define the visual characteristics of an element.

Examples:

```
color: red;
background-color: blue;
font-size: 20px;
margin: 10px;
padding: 15px;
```

**B. CSS Selectors**

These identify which HTML elements receive particular styles.

Examples:

```
h1 {
    color: blue;
}

.heading {
    color: green;
}

#title {
    color: red;
}
```

- `h1` – Element selector.
- `.heading` – Class selector.
- `#title` – ID selector.

**C. JSX `className`

React uses `className` to assign CSS classes to JSX elements.

```
<h1 className="heading">
    Hello React!
</h1>
```

**D. JSX `style`

React uses the `style` attribute to apply JavaScript style objects.

```
<h1 style={{ color: "blue" }}>
    Hello React!
</h1>
```

**E. Responsive Styling**

Responsive styling allows a React application to adapt its layout and appearance to different screen sizes.

Example using CSS:

```
.container {
    width: 100%;
}

@media (min-width: 768px) {
    .container {
        width: 50%;
    }
}
```

Explanation:

- `width: 100%` makes the container occupy the available width by default.
- `@media (min-width: 768px)` applies additional styles when the viewport is at least 768 pixels wide.
- `width: 50%` reduces the container width on larger screens.

**F. Pseudo-classes**

Pseudo-classes apply styles when an element is in a particular state.

Example:

```
button {
    background-color: blue;
    color: white;
}

button:hover {
    background-color: darkblue;
}
```

Explanation:

- `button` applies the default button styles.
- `button:hover` applies different styles when the pointer hovers over the button.

## **13. Key Takeaways**

1. React Styling controls the visual appearance of React applications.
2. Inline CSS applies styles directly through the JSX `style` attribute.
3. CSS Stylesheets separate styling rules from React components.
4. CSS Modules provide locally scoped CSS classes.
5. CSS-in-JS allows developers to define styles using JavaScript.
6. Styled Components creates reusable React components with attached CSS.
7. Tailwind CSS uses predefined utility classes to style elements.
8. Conditional Styling changes an element's appearance based on conditions.
9. Responsive Styling adjusts application layouts according to screen sizes.
10. Pseudo-classes apply styles based on element states, such as hovering.

## **14. References and Further Reading**

The following official documentation sources support this research:

1. React – [Official React Documentation: Quick Start](https://react.dev/learn?utm_source=chatgpt.com).
2. React – [Common Components and CSS Styling](https://react.dev/reference/react-dom/components/common?utm_source=chatgpt.com).
3. React – [Style Component Reference](https://react.dev/reference/react-dom/components/style?utm_source=chatgpt.com).
4. styled-components – [Official Documentation](https://styled-components.com/docs/basics?utm_source=chatgpt.com).
5. Tailwind CSS – [Official Installation Guide for Vite](https://tailwindcss.com/docs/installation/using-vite?utm_source=chatgpt.com).
6. React – [Styled Components Documentation and Concepts](https://styled-components.com/docs?utm_source=chatgpt.com).

Technical note: The Tailwind installation example follows the current Tailwind CSS v4 Vite setup. Older versions use different configuration steps.

**Recommended next study topic:** React Props and State, including definitions, syntax, components, examples, expected outputs, and explanations. These concepts will help you understand how React components manage data and dynamically change their appearance.
*/