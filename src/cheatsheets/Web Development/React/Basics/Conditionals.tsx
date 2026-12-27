import { type Components } from "../../../../components/Documentation"
import { keyTakeways, links } from "../../../../components/Reusable"

export const ReactConditionals: Components[] = [{
    title: 'What is React Conditional Rendering?', definitions: [
        '**Conditional Rendering** in React is a technique used to display different user interface (UI) elements or components depending on whether a specific condition is true or false.',
        <>It allows a React application to dynamically determine what content should appear on the screen based on conditions such as:<ul>
            <li>User login status</li><li>User permissions</li><li>Available data</li><li>Button clicks</li>
            <li>Loading status</li><li>Error messages</li><li>Form validation results</li>
        </ul></>,
        'React uses standard JavaScript conditional statements and operators to control which JSX elements are rendered.',
        <>A website checks whether a user is logged in.<ul>
            <li>If the user is logged in, display <b>"Welcome, User!"</b></li>
            <li>If the user is not logged in, display <b>"Please Log In."</b></li>
        </ul></>,
        'This is conditional rendering because the displayed content depends on the user\'s login status.',
        'According to the official React documentation, conditional rendering can be implemented using JavaScript `if` statements, the ternary operator (`? :`), and the logical AND (`&&`) operator.'
    ], example: {syntax: {
        description: 'React conditional rendering uses JavaScript expressions and statements inside functional components.',
        codeSyntax: `function ComponentName() {
    if (condition) {\n        return <h1>Content if true</h1>;\n    }\n
    return <h1>Content if false</h1>;\n}`, explanations: [
            '**`function`** - Declares a JavaScript function.', '**`ComponentName`** - Name of the React component.', '**`condition`** - Expression evaluated as true or false.',
            '**`if`** - Executes a block when the condition is true.', '**`return`** - Specifies the JSX to render.', '**`<h1>`** - JSX element displayed in the browser.'
        ]
    }, explanation: <>React evaluates the condition and determines which JSX content should be returned.<ul>
        <li>If the condition is `true`, the first JSX content is displayed.</li><li>If the condition is `false`, the alternative JSX content is displayed.</li>
    </ul></>}
}, {
    title: 'Types of React Conditional Rendering', definition: 'There are several ways to implement conditional rendering in React.', 
    lists: [{
        title: 'A. If Statement', definitions: [
            'The `if` statement executes a specific block of code when a given condition evaluates to true.',
            'It is useful when you want to render different components or return different JSX structures based on a condition.'
        ], example: {
            codeExample: {code: `function App() {
    const isLoggedIn = true;\n
    if (isLoggedIn) {
        return <h1>Welcome, User!</h1>;
    }\n
    return <h1>Please Log In.</h1>;
}\n
export default App;`, explanations: [
                '`isLoggedIn` is a Boolean variable.', 'Its value is set to `true`.', 'The `if` statement checks the value.',
                'Since the condition is true, React returns `<h1>Welcome, User!</h1>`.', 'The alternative content is not rendered.'
            ]}, outputExamples: [
                {description: 'If isLoggedIn = true',  outputHTML: <h1>Welcome, User!</h1>},
                {description: 'If isLoggedIn = false', outputHTML: <h1>Please Log In.</h1>}
            ]
        }
    }, {
        title: 'B. If-Else Statement', definitions: [
            'The `if-else` statement provides two possible execution paths depending on whether a condition is true or false.',
            'It is useful when you need to display one of two different UI elements.'
        ], example: {
            codeExample: {code: `function App() {\n    const isStudent = false;\n
    if (isStudent) {\n        return <h1>Welcome, Student!</h1>;
    } else {\n        return <h1>Welcome, Guest!</h1>;
    }
}\n
export default App;`, explanations: [
                '`isStudent` is assigned `false`.', 'React evaluates the `if` condition.',
                'Since the condition is false, the `else` block executes.', 'The browser displays "Welcome, Guest!"'
            ]}, outputExamples: [
                {description: 'If isStudent = false',  outputHTML: <h1>Welcome, Guest!</h1>},
                {description: 'If isStudent = true', outputHTML: <h1>Welcome, Student!</h1>}
            ]
        }
    }, {
        title: 'C. Ternary Operator (**`? :`**)', definitions: [
            'The ternary operator is a shorthand way of writing an `if-else` condition inside a JavaScript expression.',
            'It is commonly used in JSX when you want to display one of two possible outputs.'
        ], example: {
            codeExample: {code: `function App() {
    const age = 20;

    return (
        <div>
            <h1>{age >= 18 ? "You are an adult." : "You are a minor."}</h1>
        </div>
    );
}\n
export default App;`, explanations: [
                'The variable `age` contains the value `20`.',
                'The condition `age >= 18` checks whether the age is at least 18.',
                'Since the condition is true, the expression after `?` is selected.',
                'React displays "You are an adult."'
            ]}, outputExamples: [
                {description: 'age = 20',  outputHTML: <h1>You are an adult.</h1>},
                {description: 'age = 15',  outputHTML: <h1>You are a minor.</h1>}
            ], explanation: '**Important:** The ternary operator is useful for simple conditions. Avoid deeply nested ternary expressions because they can make JSX difficult to understand.'
        }
    }, {
        title: 'D. Logical AND Operator (`&&`)', definitions: [
            'The logical AND operator (`&&`) is used to conditionally display an element only when a given condition is true.',
            'If the condition is false, React renders nothing for the false Boolean expression.'
        ], examples: [{
            codeExample: {code: `function App() {
    const isLoggedIn = true;

    return (
        <div>
            <h1>My Website</h1>
            {isLoggedIn && <p>Welcome back!</p>}
        </div>
    );
}\n
export default App;`, explanations: [
                '`isLoggedIn` is assigned `true`.',
                'The `&&` operator evaluates the left-hand condition.',
                'Since the condition is true, React renders the paragraph.',
                'If `isLoggedIn` becomes false, the paragraph is not displayed.'
            ]}, outputExamples: [
                {description: '',  outputHTML: <><h1></h1><p></p></>},
                {description: '', outputHTML:  <><h1></h1><p></p></>}
            ], explanation: '**Important note:** Avoid using a number directly on the left side of `&&`.'
        }, {
            codeExamples: [
                {description: 'Incorrect',  code: `{messageCount && <p>New messages</p>}`, explanation: 'If `messageCount` is `0`, React displays `0` instead of rendering nothing.'},
                {description: 'Correct',  code: `{messageCount > 0 && <p>New messages</p>}`, explanation: 'This ensures that the condition evaluates to a Boolean.'}
            ]
        }]
    }, {
        title: 'E. Logical OR Operator (`||`)', definitions: [
            'The logical OR operator (`||`) can provide a fallback value or UI content when the first expression is falsy.',
            'It is useful when displaying default content if a variable does not contain a usable value.'
        ], example: {
            codeExample: {code: `function App() {
    const username = "";

    return (
        <div>
            <h1>
                {username || "Guest User"}
            </h1>
        </div>
    );
}

export default App;`, explanations: [
                '`username` is assigned an empty string.',
                'An empty string is considered falsy in JavaScript.',
                'The OR operator selects the second expression.',
                'React displays "Guest User."'
            ]}, outputExamples: [
                {description: 'username = ""', outputHTML: <h1>Guest User</h1>},
                {description: 'username = "Raien"', outputHTML: <h1>Raien</h1>}
            ], explanation: '**Note:** Unlike `&&`, which conditionally displays JSX, `||` is often used to provide fallback content. It treats values such as `0` and `""` as falsy, so use the nullish coalescing operator (`??`) instead when only `null` or `undefined` should trigger the fallback.'
        }
    }, {
        title: 'F. Returning `null`', definitions: [
            'Returning `null` from a React component means that the component renders no visible UI.',
            'It is useful when you want to hide an entire component based on a condition.'
        ], example: {
            codeExample: {code: `function Notification() {
    const hasNotification = false;

    if (!hasNotification) {
        return null;
    }

    return <h2>You have a new notification!</h2>;
}

export default Notification;`, explanations: [
                '`hasNotification` is false.',
                'The `!` operator reverses the Boolean value.',
                '`!hasNotification` becomes true.',
                'React executes `return null`.',
                'Nothing is displayed by the `Notification` component.'
            ]}, outputExamples: [
                {description: 'hasNotification = false', explanation: 'No visible content is rendered.'},
                {description: 'If `hasNotification` were true, the output would be', outputHTML: <h2>You have a new notification!</h2>}
            ]
        }
    }, {
        title: 'G. Using a Variable to Store Conditional JSX', definitions: [
            'This technique stores JSX in a variable and changes its value depending on a condition before returning it.',
            'It is useful when conditional rendering involves several lines of JSX or multiple conditions.'
        ], example: {
            codeExample: {code: `function App() {
    const isAdmin = true;\n
    let message;\n
    if (isAdmin) {
        message = <h1>Admin Dashboard</h1>;
    } else {
        message = <h1>User Dashboard</h1>;
    }\n
    return <div>{message}</div>
}\n\nexport default App;`, explanations: [
                '`isAdmin` is assigned `true`.',
                'The `message` variable is initially declared.',
                'The `if-else` statement checks whether the user is an administrator.',
                'Since the condition is true, `message` receives the Admin Dashboard JSX.',
                '`{message}` inserts the stored JSX into the returned component.'
            ]}, outputExamples: [
                {description: 'if is admin', outputHTML: <h1>Admin Dashboard</h1>},
                {description: 'if is guest', outputHTML: <h1>User Dashboard</h1>}
            ]
        }
    }, {
        title: 'H. Switch Statement', definitions: [
            'The `switch` statement is a JavaScript control-flow statement that selects one of several possible code blocks based on the value of an expression.',
            'It is useful when a component has several possible states or categories to display.'
        ], example: {
            codeExample: {code: `function App() {
    const status = "loading";\n
    let content;\n
    switch (status) {
        case "loading":\n            content = <h2>Loading...</h2>;\n            break;
        case "success":\n            content = <h2>Data Loaded!</h2>;\n            break;
        case "error":\n            content = <h2>Error Occurred!</h2>;\n            break;
        default:\n            content = <h2>Unknown Status</h2>;
    }\n
    return (
        <div>
            {content}
        </div>
    );
}

export default App;`, explanations: [
                '`status` contains `"loading"`.',
                'The `switch` statement compares the value with each case.',
                'The `"loading"` case matches.',
                'The corresponding JSX is assigned to `content`.',
                'React displays "Loading..."'
            ]}, outputExample: {description: 'status = loading',  outputHTML: <h1>Loading...</h1>},
            explanation: 'The `switch` statement itself is JavaScript, not a special JSX feature. The selected JSX is rendered through the `content` variable.'
        }
    }]
}, {
    title: 'Conditional Rendering Using React Props', definition: 'Props (properties) are values passed from a parent component to a child component. They can be used to determine which UI elements the child component displays.', example: {
        syntax: {codeSyntax: `function ChildComponent({ condition }) {
    return (
        condition
            ? <h1>True Content</h1>
            : <h1>False Content</h1>
    );
}`},
        codeExample: {code: `function Greeting({ isLoggedIn }) {
    return (
        <div>
            {isLoggedIn\n                ? <h1>Welcome Back!</h1>\n                : <h1>Please Log In.</h1>\n            }
        </div>
    );
}

function App() {
    return (
        <div>
            <Greeting isLoggedIn={true} />  // Welcome Back!
            <Greeting isLoggedIn={false} /> // Please Log In.
        </div>
    );
}

export default App;`, explanations: [
            '`Greeting` is a child component.',
            '`isLoggedIn` is a prop received from its parent.',
            'The parent component passes `true` to the first Greeting component.',
            'The parent passes `false` to the second Greeting component.',
            'Each child evaluates its own condition and displays the appropriate content.'
        ]}, outputExample: {outputHTML: <><h1>Welcome Back!</h1><h1>Please Log In.</h1></>},
        explanation: 'This approach makes components reusable because the same component can display different results depending on the props it receives.'
    }
}, {
    title: 'Comparison of React Conditional Rendering Methods', definition: 'The following table summarizes the different approaches and their purposes.', table: {
        th: ['Method', 'Syntax', 'Main purpose'], td: [
            ['If statement', '`if (condition)`', 'Execute JSX return logic'],
            ['If-else', '`if...else`', 'Choose between two outputs'],
            ['Ternary', '`condition ? A : B`', 'Choose between two JSX expressions'],
            ['Logical AND', '`condition && A`', 'Display content only when true'],
            ['Logical OR', '`value || fallback`', 'Display fallback content'],
            ['Null', '`return null`', 'Render nothing'],
            ['JSX variable', '`content = <A />`', 'Store conditional JSX'],
            ['Switch', '`switch (value)`', 'Choose among multiple conditions'],
            ['Props', '`{isLoggedIn}`', 'Control rendering using parent data']
        ]
    }
}, {
    title: 'Practical Applications of Conditional Rendering', definition: 'Conditional rendering is commonly used in real-world React applications.', table: {
        th: ['Application', 'Condition', 'Expected UI'], td: [
            ['Login system', 'User is logged in', 'Welcome message'],
            ['Login system', 'User is logged out', 'Login form'],
            ['Loading screen', 'Data is loading', 'Loading indicator'],
            ['Error handling', 'An error occurs', 'Error message'],
            ['Notifications', 'Notification exists', 'Notification component'],
            ['Admin dashboard', 'User is an admin', 'Admin dashboard'],
            ['Shopping cart', 'Cart is empty', 'Empty cart message'],
            ['Shopping cart', 'Cart contains products', 'Product list']
        ]
    }
}, {
    title: 'Important Concepts to Remember', definitionsOrderly: [
        '**JSX:** JavaScript XML, a syntax extension used to describe UI elements in React.',
        '**Components:** Reusable pieces of a React user interface.',
        '**Props:** Values passed from parent components to child components.',
        '**State:** Data managed within a React component.',
        '**Boolean:** A JavaScript data type with two possible values: `true` and `false`.',
        '**Ternary operator:** A shorthand conditional expression using `?` and `:`.',
        '**Logical operators:** Operators such as `&&` and `||` used to evaluate conditions.',
        '**Conditional rendering:** The process of displaying UI elements based on conditions.',
        '**Re-rendering:** React updating a component\'s rendered output after relevant state or prop changes.'
    ]
}, keyTakeways([
    'Conditional rendering allows React to display different content depending on specific conditions.',
    'React uses standard JavaScript conditional statements and operators.',
    'The `if-else` statement is useful for more complex branching logic.',
    'The ternary operator is useful for choosing between two outputs.',
    'The `&&` operator is useful for displaying content only when a condition is true.',
    'The `||` operator provides fallback content.',
    'Returning `null` prevents a component from displaying visible content.',
    'Props allow parent components to control what child components display.',
    '`useState` allows conditional rendering to respond to user interactions.',
    '**Recommended approach:** Use `if-else` for complex conditions, ternary operators for simple two-way conditions, and `&&` when you only need to conditionally display an element.'
]), links([
    '**React Official Documentation – Conditional Rendering:** [React: Conditional Rendering](https://react.dev/learn/conditional-rendering?utm_source=chatgpt.com)',
    '**React Official Documentation – Quick Start:** [React Learn](https://react.dev/learn?utm_source=chatgpt.com)',
    '**React Official Documentation – State: A Component\'s Memory:** [React useState and State](https://react.dev/learn/state-a-components-memory?utm_source=chatgpt.com)',
    '**W3Schools – React Conditional Rendering:** [React Conditional Rendering Tutorial](https://www.w3schools.com/react/react_conditional_rendering.asp?utm_source=chatgpt.com)'
])]
/*
Research note: The explanations and examples are based on React's official documentation and standard JavaScript behavior. Code examples use React functional components and JSX.
**Suggested next study topic:** React Lists and Keys, including definitions, syntax, components, examples, outputs, and explanations. This follows naturally after learning how React decides which components and elements to display.
*/