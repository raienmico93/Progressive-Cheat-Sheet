import { type Components } from "../../../../components/Documentation"
import { keyTakeways, links } from "../../../../components/Reusable"

export const ReactComponents: Components[] = [{
    title: 'What are React Components?', definitions: [
        '**React Components** are independent, reusable pieces of code that define and display parts of a website or application\'s user interface (UI).',
        'A component can represent a small element, such as a button, heading, or navigation bar, or a larger section, such as a registration form, dashboard, or entire webpage.',
        'React applications are built by combining multiple components together. Each component can have its own structure, appearance, and functionality.',
        'React components are primarily written as JavaScript functions that return JSX (JavaScript XML). React also supports class components, although function components are recommended for new applications.',
        <>Main purposes of React Components:<ul>
            <li><b>Reusability:</b> Allows developers to reuse the same component in different parts of an application.</li>
            <li><b>Organization:</b> Divides a large application into smaller, manageable sections.</li>
            <li><b>Maintainability:</b> Makes code easier to update, debug, and maintain.</li>
            <li><b>Modularity:</b> Allows each component to handle a specific part of the UI.</li>
            <li><b>Consistency:</b> Helps maintain a uniform design throughout an application.</li>
        </ul></>
    ]
}, {
    title: 'Basic React Component Syntax', lists: [{
        title: 'A. Function Component', definition: 'A function component is a JavaScript function that returns JSX to describe what should appear on the screen.', example: {
            syntax: {codeSyntax: `function ComponentName() {
    return (
        <div>
            <h1>Hello World!</h1>
        </div>
    );
}

export default ComponentName;`, explanations: [
                '**`function`** - Declares a JavaScript function.', '**`ComponentName`** - Name of the React component.', '**`()`** - Holds the function parameters, if any.',
                '**`{}`** - Contains the component\'s JavaScript statements.', '**`return`** - Returns the JSX to be displayed.', '**`()` after return** - Groups multiline JSX.',
                '**`<div>`** - HTML element used as a container.', '**`<h1>`** - HTML heading element.', '**`export default`** - Makes the component available for importing into another file.'
            ]}, codeExample: {code: `function Welcome() {
    return <h1>Welcome to React!</h1>;
}

export default Welcome;`, explanations: [
                '`Welcome` is the name of the component.',
                'The component returns an `<h1>` heading.',
                'React renders the heading on the webpage.',
                '`export default` allows the component to be imported into another file.'
            ]}, outputExample: {outputHTML: <h1>Welcome to React!</h1>},
        }
    }, {
        title: 'B. Class Component', definitions: [
            'A class component is a React component created using a JavaScript class that extends React\'s `Component` class. It uses a `render()` method to return JSX.',
            'Class components are still supported, but function components are generally preferred for new React applications.'
        ], example: {
            syntax: {codeSyntax: `import { Component } from 'react';

class ComponentName extends Component {
    render() {
        return (
            <div>
                <h1>Hello World!</h1>
            </div>
        );
    }
}

export default ComponentName;`, explanations: [
                '**`import`** - Imports a class from React.', '**`Component`** - React\'s base class for class components.', '**`class`** - Declares a JavaScript class.',
                '**`extends Component`** - Inherits functionality from React\'s Component class.', '**`render()`** - Defines what the component displays.', 
                '**`return`** - Returns JSX.', '**`export default`** - Exports the component.'
            ]}, codeExample: {code: `import { Component } from 'react';\n
class Greeting extends Component {\n    render() {\n        return <h1>Hello, Student!</h1>;\n    }\n}\n
export default Greeting;`, explanations: [
                '`Greeting` is a class component.',
                '`extends Component` allows it to use React\'s class component functionality.',
                '`render()` returns the heading.',
                'React displays the returned heading in the browser.'
            ]}, outputExample: {outputHTML: <h1>Hello, Student!</h1>},
        }
    }]
}, {
    title: 'Types and Common Concepts of React Components', definition: 'React components can be organized and used in different ways depending on the requirements of an application.', lists: [{
        title: 'A. Parent and Child Components', definition: 'A parent component is a component that contains or renders another component. The component being rendered inside it is called a child component.', example: {
            syntax: {codeSyntax: `function ChildComponent() {
    return <h2>This is a child component.</h2>;
}

function ParentComponent() {
    return (
        <div>
            <h1>This is the parent component.</h1>
            <ChildComponent />
        </div>
    );
}`},
            codeExample: {code: `function Header() {
    return <h1>My Website</h1>;
}

function App() {
    return (
        <div>
            <Header />
            <p>Welcome to my website!</p>
        </div>
    );
}

export default App;`, explanations: [
    '`Header` is the child component.',
    '`App` is the parent component.',
    '`<Header />` includes the Header component inside App.',
    'React displays both the heading and paragraph.'
]},
            outputExample: {outputHTML: <><h1>My Website</h1><p>Welcome to my website!</p></>},
        }
    }, {
        title: 'B. Reusable Components', definition: 'Reusable components are components that can be used multiple times in an application without rewriting their code.', example: {
            syntax: {codeSyntax: `function ComponentName() {\n    return <h2>Reusable Content</h2>;\n}\n
function App() {
    return (
        <>
            <ComponentName />
            <ComponentName />
            <ComponentName />
        </>
    );
}`},
            codeExample: {code: `function Button() {\n    return <button>Click Me</button>;\n}\n
function App() {
    return (
        <div>
            <Button />
            <Button />
            <Button />
        </div>
    );
}

export default App;`, explanations: [
    '`Button` is created only once.',
    '`<Button />` is used three times inside `App`.',
    'React displays three buttons using the same component.'
]},
            outputExample: {outputHTML: <>{[1,2,3].map(() => <button>Click Me</button>)}</>},
            explanation: 'This reduces duplicated code and makes the application easier to maintain.'
        }
    }]
}, {
    title: 'Importing and Exporting React Components', definitions: [
        'Importing and exporting allow developers to organize components into separate files and reuse them throughout an application.',
        'React supports default exports and named exports.'
    ], lists: [{
        title: 'A. Default Export', example: {
            syntax: {codeSyntax: `export default ComponentName;`},
            codeExamples: [
                {description: '`Header.jsx`', code: `function Header() {\n    return <h1>My Website</h1>;\n}\n\nexport default Header;`},
                {description: '`App.jsx`', code: `import Header from './Header';

function App() {
    return (
        <div>
            <Header />
        </div>
    );
}

export default App;`, explanations: [
    '`export default Header` exports the Header component.',
    '`import Header from \'./Header\'` imports it into App.',
    '`<Header />` renders the imported component.'
]},
            ], outputExample: {outputHTML: <h1>My Website</h1>}
        }
    }, {
        title: 'B. Named Export', example: {
            syntax: {codeSyntax: `export function ComponentName() {\n    return <h1>Content</h1>;\n}`},
            codeExamples: [
                {description: '`Header.jsx`', code: `export function Header() {\n    return <h1>My Website</h1>;\n}`},
                {description: '`App.jsx`', code: `import { Header } from './Header';\n\nfunction App() {\n    return <Header />;\n}\n\nexport default App;`}
            ], outputExample: {outputHTML: <h1>My Website</h1>},
            explanation: 'Named exports require curly braces when importing the component, and the imported name must match the exported name unless an alias is used.'
        }
    }]
}, {
    title: 'React Fragments', definition: 'A React Fragment allows developers to group multiple JSX elements without adding an unnecessary HTML element to the webpage.', example: {
        syntax: {codeSyntax: `<>\n    <Component1 />\n    <Component2 />\n</>`},
        codeExample: {code: `function App() {
    return (
        <>
            <h1>Welcome!</h1>
            <p>This is React.</p>
        </>
    );
}

export default App;`, explanations: [
            '`<>` opens a Fragment.', '`</>` closes the Fragment.',
            'Both JSX elements are grouped together.',
            'No additional `<div>` is created in the HTML output.'
        ]}, outputExample: {outputHTML: <><h1>Welcome!</h1><p>This is React.</p></>},
        explanation: 'Fragments are useful when a component needs to return multiple elements without introducing extra DOM elements.'
    }
}, {
    title: 'React Components Cheat Sheet', definition: 'This table summarizes the important React component concepts, their syntax, and their purposes.', table: {
        th: ['Concept', 'Syntax', 'Purpose'], td: [
            ['Function Component', '`function App() { return <h1>Hello</h1>; }`', 'Creates a component using a function.'],
            ['Class Component', '`class App extends Component`', 'Creates a component using a class.'],
            ['Parent Component', '`<Child />` inside `Parent`', 'Contains another component.'],
            ['Child Component', '`function Child() {}`', 'Component rendered inside a parent.'],
            ['Reusable Component', '`<Button />`', 'Reuses the same component.'],
            ['Default Export', '`export default App`', 'Exports one default component.'],
            ['Named Export', '`export function App()`', 'Exports a named component.'],
            ['Fragment', '`<>...</>`', 'Groups elements without an extra DOM element.']
        ]
    }
}, {
    title: 'Difference Between React Components, Elements, and Props', definition: 'These three concepts are related but have different purposes.', table: {
        th: ['Concept', 'Definition', 'Example'], td: [
            ['Component', 'A reusable function or class that defines UI.', '`function Welcome() {}`'],
            ['Element', 'A description of what React should render.', '`<h1>Hello</h1>`'],
            ['Props', 'Information passed from a parent to a child component.', '`<Welcome name="John" />`']
        ]
    }, lists: [{example: {
        description: 'combining all three', codeExample: {code: `function Welcome(props) {\n    return <h1>Hello, {props.name}!</h1>;\n}\n
function App() {\n    return <Welcome name="John" />;\n}\n
export default App;`, explanations: [
    '`Welcome` is the component.',
    '`<h1>Hello, {props.name}!</h1>` describes the element to render.',
    '`name="John"` is the prop passed to the component.'
]},
        outputExample: {outputHTML: <h1>Hello, John!</h1>}
    }}]
}, keyTakeways([
    'React components are reusable building blocks of a user interface.',
    'Function components are the recommended approach for new React applications.',
    'Class components are still supported by React.',
    'Component names must begin with an uppercase letter.',
    'JSX allows developers to write HTML-like markup inside JavaScript.',
    'Props pass information from parent components to child components.',
    'State manages data that changes over time.',
    'Event handling allows components to respond to user interactions.',
    'Conditional rendering displays content depending on conditions.',
    'List rendering allows React to display multiple elements using `map()`.',
    'Importing and exporting allow components to be organized into separate files.',
    'React Fragments group multiple elements without creating an additional DOM element.'
]), links([
    '[React Quick Start](https://react.dev/learn?utm_source=chatgpt.com) – Introduction to components, JSX, lists, and events.',
    '[Describing the UI](https://react.dev/learn/describing-the-ui?utm_source=chatgpt.com) – Component creation, nesting, and props.',
    '[React Component API](https://react.dev/reference/react/Component?utm_source=chatgpt.com) – Class components and their functionality.',
    '[Adding Interactivity](https://react.dev/learn/adding-interactivity?utm_source=chatgpt.com) – State and event handling.',
    '[Conditional Rendering](https://react.dev/learn/conditional-rendering?utm_source=chatgpt.com) – Rendering components based on conditions.',
    '[React DOM Components](https://react.dev/reference/react-dom/components?utm_source=chatgpt.com) – Built-in HTML and form components.',
    '[React Calls Components and Hooks](https://react.dev/reference/rules/react-calls-components-and-hooks?utm_source=chatgpt.com) – Rules for using components and Hooks.'
])]
/*
Research note: This guide follows the current official React documentation. Examples use modern function-component syntax and JSX.
**Suggested next research topic:** React Props vs. State. This is an important topic because understanding the difference between passing data to components and managing changing data is essential when developing React applications.
*/