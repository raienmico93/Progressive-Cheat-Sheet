import { type Components } from "../../../../components/Documentation"
import { keyTakeways, links } from "../../../../components/Reusable"
import { TDESCEOhtmlE } from "../Hooks/UseState"

export const ReactJSX: Components[] = [{
    title: 'What is React JSX?', definitions: [
        '**JSX (JavaScript XML)** is a syntax extension of JavaScript that allows developers to write HTML-like markup directly inside JavaScript code.',
        'JSX is commonly used with React to describe how a user interface (UI) should look and what content should appear on a webpage.',
        'Although JSX looks similar to HTML, it follows JavaScript and React-specific rules. It allows developers to combine UI markup, JavaScript expressions, and reusable components in one place.'
    ], example: {codeExample: {code: `const element = <h1>Hello, World!</h1>;`, explanations: [
        '`const` declares a JavaScript variable.',
        '`element` is the variable name.',
        '`<h1>` is a JSX element representing a heading.',
        '`Hello, World!` is the displayed text.',
        '`</h1>` closes the JSX element.'
    ]}, outputExample: {outputHTML: <h1>Hello, World!</h1>}, explanation: 'JSX is not HTML itself. It is transformed into JavaScript that React can process.'}
}, {
    title: 'Definitions of Important JSX Terms', table: {
        th: ['Term', 'Definition'], td: [
            ['JSX', 'A JavaScript syntax extension used to describe UI structures.'],
            ['Element', 'A description of a UI element, such as a heading, paragraph, or button.'],
            ['Component', 'A reusable piece of UI, usually defined as a JavaScript function.'],
            ['Props', 'Data passed from a parent component to a child component.'],
            ['State', 'Data managed inside a component that can change over time.'],
            ['Fragment', 'A wrapper that groups multiple JSX elements without adding an extra DOM element.'],
            ['Expression', 'A JavaScript value or operation embedded inside JSX using curly braces.'],
            ['Rendering', 'The process of displaying React elements and components in the UI.']
        ]
    }
}, {
    title: 'Basic JSX Syntaxes and Components', lists: [TDESCEOhtmlE(
        'A. Basic JSX Element', 'A JSX element represents an HTML-like structure that React can render in the user interface.', `const variableName = <tagName>Content</tagName>;`,
        `const heading = <h1>Welcome to React</h1>;\n\nfunction App() {\n    return heading;\n}`, 
        ['`const heading` declares a variable.', '`<h1>` creates a heading element.', '`function App()` defines a React component.', '`return heading` tells React what to display.'], 
        <h1>Welcome to React</h1>
    ), TDESCEOhtmlE(
        'B. JSX Expressions `{ }`', 'Curly braces allow JavaScript expressions to be embedded inside JSX.', `{javascriptExpression}`,
        `function App() {
    const name = "John";
    const age = 20;

    return (
        <div>
            <h1>Hello, {name}!</h1>
            <p>Age: {age}</p>
            <p>Next year: {age + 1}</p>
        </div>
    );
}`, [
    '`name` stores the string `"John"`.', '`age` stores the number `20`.', '`{name}` displays the value of the variable.', 
    '`{age}` displays the age.', '`{age + 1}` evaluates a JavaScript expression before displaying its result.'
], <><h1>Hello, {'John!'}</h1><p>Age: {20}</p><p>Next year: {21}</p></>, 'Curly braces are used to access JavaScript expressions inside JSX.'
    ), {...TDESCEOhtmlE(
        'C. JSX Attributes', 'Attributes provide additional information or properties to JSX elements.', `<tagName attributeName="value">\n    Content\n</tagName>`,
        `function App() {\n    return (\n        <h1 className="title">\n            Hello, React!\n        </h1>\n    );\n}`, [
    '`<h1>` creates a heading.',
    '`className` assigns a CSS class to the element.',
    '`"title"` is the assigned class name.',
    'The text inside the heading is displayed on the webpage.'
],
        <h1>Hello, React!</h1>, '**Important:** JSX uses `className` instead of HTML\'s `class` attribute.'
    ), table: {
        caption: 'Other common JSX attributes include:', th: ['JSX attribute', 'Purpose'], td: [
            ['`className`', 'Assigns a CSS class.'], ['`id`', 'Assigns an element ID.'], ['`src`', 'Specifies an image source.'],
            ['`alt`', 'Provides alternative text for an image.'], ['`href`', 'Specifies a link destination.'], ['`onClick`', 'Handles click events.'],
            ['`value`', 'Specifies an input value.'], ['`disabled`', 'Disables an element.']
        ]
    }
}, TDESCEOhtmlE(
        'D. Multiple JSX Elements', 'JSX allows multiple elements to be grouped together inside one parent element.', 
        `return (\n    <parentElement>\n        <element1>Content</element1>\n        <element2>Content</element2>\n    </parentElement>\n);`,
        `function App() {
    return (
        <div>
            <h1>Student Information</h1>
            <p>Name: John</p>
            <p>Course: BSIT</p>
        </div>
    );
}`, [
    '`<div>` serves as the parent element.', '`<h1>` displays the heading.', 
    'The two `<p>` elements display student information.', 'All elements are grouped inside one parent element.'
], <><h1>Student Information</h1><p>Name: John</p><p>Course: BSIT</p></>, 'JSX requires a single root element for a component\'s returned JSX.'
    )]
}, {
    title: 'Important JSX Syntax Rules', definition: 'JSX has specific rules that developers must follow.', table: {
        th: ['Rule', 'Incorrect syntax', 'Correct syntax'], td: [
            ['Use `className`', '`class="title"`', '`className="title"`'],
            ['Close elements', '`<img>`', '`<img />`'],
            ['Close paired tags', '`<p>Hello`', '`<p>Hello</p>`'],
            ['Use one root element', 'Two separate root elements', 'Wrap in `<div>` or Fragment'],
            ['Embed JavaScript', '`<h1>name</h1>`', '`<h1>{name}</h1>`'],
            ['Use camelCase attributes', '`onclick={handleClick}`', '`onClick={handleClick}`'],
            ['Use uppercase component names', '`<student />`', '`<Student />`'],
            ['Use JavaScript objects for inline styles', '`style="color:red"`', '`style={{ color: "red" }}`']
        ], explanation: 'These rules help ensure that JSX is valid and can be properly transformed into JavaScript.'
    }
}, {
    title: 'JSX Components Summary', definition: 'The following table summarizes the major JSX syntaxes and components.', table: {
        th: ['JSX syntax/component', 'Purpose', 'Example'], td: [
            ['JSX Element', 'Creates UI elements', '`<h1>Hello</h1>`'],
            ['Expression', 'Displays JavaScript values', '`{name}`'],
            ['Attributes', 'Provides element properties', '`className="title"`'],
            ['Multiple Elements', 'Groups UI elements', '`<div>...</div>`'],
        ]
    }
}, {
    title: 'Complete React JSX Example', definition: '**Scenario:** Create a simple student information page that displays a student\'s name, course, year level, and enrollment status.', lists: [{
        header: 'Step 1: Create the React component', 
        example: {codeExample: {description: '`App.jsx`', code: `function App() {
    const student = {\n        name: "Raien Mico",\n        course: "BS Information Technology",\n        year: 3,\n        section: 'A'\n    };\n
    return (
        <div className="container">
            <h1>Student Information</h1>
            <p>Name: {student.name}</p>
            <p>Course: {student.course}</p>
            <p>Year Level: {student.year}</p>
            <p>Section: {student.section}</p>
        </div>
    );
}

export default App;`}}
    }, {
        header: 'Step 2: Add CSS styling', 
        example: {codeExample: {description: '`App.css`', code: `.container {\n    padding: 20px;\n    font-family: Arial, sans-serif;\n}\n
h1 {\n    color: blue;\n}`}}
    }, {
        header: 'Step 3: Render the component', 
        example: {codeExample: {description: '`main.jsx`', code: `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./App.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>
);`}}
    }, {
        header: 'Step 4: Expected browser output', 
        example: {outputExample: {outputHTML: <div className="container" style={{padding: '20px', fontFamily: 'Arial, sans-serif'}}>
            <h1 style={{color: 'blue'}}>Student Information</h1>
            <p>Name: Raien Mico</p><p>Course: BS Information Technology</p><p>Year Level: 3</p><p>Section: A</p>
        </div>}}
    }, {
        title: 'Step 5: Explanation of the complete example', table: {
            th: ['Code component', 'Explanation'], td: [
                ['`function App()`', 'Defines the main React component.'], ['`const student`', 'Creates an object containing student information.'], ['`name: "John"`', "Stores the student's name."],
                ['`course`', "Stores the student's course."], ['`year: 2`', 'Stores the year level.'], ['`isEnrolled: true`', 'Stores the enrollment status as a Boolean.'],
                ['`{student.name}`', "Displays the student's name."], ['`{student.course}`', "Displays the student's course."], ['`{student.year}`', 'Displays the year level.'],  
                ['`{student.section}`', 'Displays the section.'], ['`export default App`', 'Makes the component available for importing into another file.'],
                ['`createRoot()`', 'Creates a React root for rendering the application.']
            ], explanation: 'This example demonstrates how JSX combines JavaScript objects, expressions, HTML-like elements, conditional rendering, and CSS styling to create a student information page.'
        }
    }]
}, {
    title: 'Difference Between HTML and JSX', definition: 'Although JSX resembles HTML, they have several differences.', table: {
        th: ['HTML', 'JSX'], td: [
            ['Uses `class`', 'Uses `className`'],
            ['Uses `for` for labels', 'Uses `htmlFor`'],
            ['Uses lowercase event attributes such as `onclick`', 'Uses camelCase such as `onClick`'],
            ['Can contain multiple top-level elements in an HTML document', "A component's returned JSX must have one root element"],
            ['Allows certain unclosed elements', 'Requires elements to be properly closed'],
            ['Uses text and markup', 'Can embed JavaScript expressions using `{}`'],
            ['Uses CSS strings for inline styles', 'Uses JavaScript style objects']
        ]
    }
}, {
    title: 'Advantages of React JSX', definitionsOrderly: [
        '**Readable code** – JSX makes UI structures easier to understand.',
        '**Reusable components** – Developers can create components and use them multiple times.',
        '**JavaScript integration** – JavaScript expressions can be embedded directly into markup.',
        '**Dynamic rendering** – JSX can display changing data and conditional content.',
        '**Maintainability** – Rendering logic and UI descriptions can be organized together.',
        '**Component-based development** – Large interfaces can be divided into smaller, manageable components.'
    ]
}, {
    title: 'Disadvantages and Limitations of JSX', definitionsOrderly: [
        '**Learning curve** – Beginners must understand both JavaScript and JSX syntax.',
        '**Different from HTML** – Developers must learn JSX-specific attributes and rules.',
        '**Requires transformation tools** – JSX must be transformed into JavaScript before browsers can execute it.',
        '**Complex expressions** – Excessive JavaScript logic inside JSX can make code difficult to read.',
        '**Additional setup** – A React development environment and appropriate build tools are generally needed.'
    ]
}, keyTakeways([
    'JSX stands for JavaScript XML and is a syntax extension of JavaScript.',
    'JSX allows developers to write HTML-like markup inside JavaScript.',
    'JSX elements describe the structure of the user interface.',
    'Components are reusable parts of a React application.',
    'Props pass information between components.',
    'State stores information that can change over time.',
    'Curly braces `{}` allow JavaScript expressions inside JSX.',
    'Conditional rendering displays elements based on conditions.',
    'The `map()` method renders lists from arrays.',
    'Event handlers respond to user interactions.',
    'JSX uses `className`, camelCase event attributes, and properly closed elements.'
]), links([
    'React – Writing Markup with JSX - https://react.dev/learn/writing-markup-with-jsx?utm_source=chatgpt.com — JSX definition, syntax, expressions, and attributes.',
    'React – Describing the UI - https://react.dev/learn/describing-the-ui?utm_source=chatgpt.com — Components, JSX, and props.',
    'React – Your First Component - https://react.dev/learn/your-first-component?utm_source=chatgpt.com — Creating and using components.',
    'React – Conditional Rendering - https://react.dev/learn/conditional-rendering?utm_source=chatgpt.com — Conditional JSX.',
    'React – Quick Start](https://react.dev/learn?utm_source=chatgpt.com — JSX rules, styling, and rendering lists.',
    'React – Adding Interactivity - https://react.dev/learn/adding-interactivity?utm_source=chatgpt.com — Events and state.',
    'React – Component Reference - https://react.dev/reference/react/Component?utm_source=chatgpt.com — Class components and component fundamentals.'
])]
/*
Note: The examples use modern React functional components and Hooks. JSX is optional in React, but it is widely used in modern React applications.
**Suggested next research topic:** React Components and Props, covering functional components, component types, component composition, prop passing, prop destructuring, and practical examples with outputs.
*/