import { type Components } from "../../../../components/Documentation"
import { keyTakeways, links } from "../../../../components/Reusable"

export const ReactCustomHooks: Components[] = [
    {
        title: 'What is React Custom Hooks?', definitions: [
            'A **React Custom Hook** is a reusable JavaScript function that allows developers to extract and share stateful logic and React features between multiple functional components.',
            <ul>Custom Hooks are created by combining React's built-in Hooks, such as:
                <li>`useState()` – manages component state.</li>
                <li>`useEffect()` – handles side effects.</li>
                <li>`useContext()` – accesses context data.</li>
                <li>`useRef()` – stores mutable references.</li>
                <li>`useMemo()` – caches calculated values.</li>
                <li>`useCallback()` – caches function definitions.</li>
            </ul>,
            'A Custom Hook allows developers to reuse logic without repeatedly writing the same code in different components.',
            'According to the official React documentation, Custom Hooks help developers reuse logic between components without sharing the actual state between those components.',
            <ol>A Custom Hook is a function that:
                <li>Starts with the word `use`.</li>
                <li>Can call other React Hooks.</li>
                <li>Can accept parameters.</li>
                <li>Can return values, objects, arrays, or functions.</li>
                <li>Allows reusable logic to be shared across functional components.</li>
            </ol>,
            <ul>Purpose of Custom Hooks:
                <li>Reduce repetitive code.</li>
                <li>Organize application logic.</li>
                <li>Reuse stateful logic.</li>
                <li>Improve code readability.</li>
                <li>Make components easier to maintain.</li>
                <li>Separate application logic from user interface code.</li>
            </ul>
        ], example: {
            syntax: {codeSyntax: `import { useState } from 'react';

function useCustomHook() {

    // Declare React Hooks
    const [value, setValue] = useState(initialValue);

    // Custom logic

    // Return values
    return value;
}`, explanations: [
                '**`import`** - Imports the required React Hooks.',
                '**`{ useState }`** - Specifies the React Hook to be imported.',
                '**`function`** - Declares a JavaScript function.',
                '**`useCustomHook`** - Name of the Custom Hook. Must begin with `use`.',
                '**`()`** - Contains optional parameters.',
                '**`useState()`** - Built-in React Hook used to manage state.',
                '**`value`** - Stores the current state value.',
                '**`setValue`** - Updates the state value.',
                '**`return`** - Returns the result of the Custom Hook.'
            ]}, explanation: '**Important:** The name of a Custom Hook must begin with `use`, followed by a capitalized word. Examples include `useCounter`, `useFetch`, and `useFormInput`.'
        }
    }, {
        title: 'Different Syntaxes of React Custom Hooks', lists: [
            {
                title: 'A. Custom Hook using **`useState()`', definition: 'A Custom Hook that uses `useState()` to manage and update stateful information.', example: {
                    syntax: {codeSyntax: `function useCounter() {
    const [count, setCount] = useState(0);

    return [count, setCount];
}`, explanations: [
                        '`useCounter` – name of the Custom Hook.',
                        '`useState(0)` – initializes the state to zero.',
                        '`count` – current state value.',
                        '`setCount` – function that updates the state.',
                        '`return` – returns the state and update function.'
                    ]}
                }
            }, {
                title: 'B. Custom Hook using `useEffect()`', definition: 'A Custom Hook that uses `useEffect()` to perform side effects, such as interacting with browser APIs or subscribing to external systems.', example: {
                    syntax: {codeSyntax: `function useCustomEffect() {
    useEffect(() => {
        // Side effect logic
        return () => {
            // Cleanup logic
        };
    }, []);
}`, explanations: [
                        '**`useCustomEffect`** - Custom Hook name.',
                        '**`useEffect()`** - Handles synchronization with external systems.',
                        '**`() => {}`** - Effect callback function.',
                        '**`return () => {}`** - Optional cleanup function.',
                        '**`[]`** - Dependency array; effect runs after the initial commit when dependencies are empty.'
                    ]}
                }
            }, {
                title: 'C. Custom Hook with Parameters', definition: 'A Custom Hook that accepts arguments to customize its behavior.', example: {
                    syntax: {codeSyntax: `function useCustomHook(parameter) {

    // Custom logic

    return parameter;
}`},
                    codeExamples: [
                        {code: `function useGreeting(name) {
    return \`Hello, \${name}!\`;
}`},
                        {description: 'Usage', code: `const message = useGreeting("John");`}
                    ], outputExample: {outputCode: `Hello, John!`},
                    explanation: 'The `useGreeting()` Hook receives `"John"` as an argument and returns a personalized greeting.'
                }
            }, {
                title: 'D. Custom Hook returning an Object', definition: 'A Custom Hook that returns multiple related values and functions using a JavaScript object.', example: {
                    syntax: {codeSyntax: `function useCustomHook() {
    const [value, setValue] = useState(0);

    return { value, setValue };
}`},
                    codeExample: {description: 'Usage', code: `const { value, setValue } = useCustomHook();`}, 
                    explanations: [
                        '`value` contains the current state.',
                        '`setValue` updates the state.',
                        '`{ value, setValue }` returns both properties as an object.',
                        'Object destructuring retrieves the returned properties.'
                    ]
                }
            }
        ]
    }, {
        title: 'Examples of React Custom Hooks', definition: 'The following examples demonstrate how to create, use, and understand Custom Hooks in React applications.',
        examples: [
            {
                description: '**Custom Hook for a Counter:** Create a reusable Custom Hook that increments, decrements, and resets a counter.', 
                codeExamples: [
                    {description: '`useCounter.js`', code: `import { useState } from 'react';

function useCounter() {
    const [count, setCount] = useState(0);

    const increment = () => setCount(count + 1);

    const decrement = () => setCount(count - 1);

    const reset = () => setCount(0);

    return { count, increment, decrement, reset };
}

export default useCounter;`},
                    {description: '`App.jsx`', code: `import useCounter from './useCounter';

function App() {
    const { count, increment, decrement, reset } = useCounter();

    return (
        <div>
            <h1>Counter: {count}</h1>

            <button onClick={increment}>
                Increment
            </button>

            <button onClick={decrement}>
                Decrement
            </button>

            <button onClick={reset}>
                Reset
            </button>
        </div>
    );
}

export default App;`}
                ], outputExample: {outputHTML: <></>, explanations: [
                    '`useState(0)` initializes the counter to zero.',
                    '`increment()` increases the counter by one.',
                    '`decrement()` decreases the counter by one.',
                    '`reset()` returns the counter to zero.',
                    'The Custom Hook returns the counter value and its three functions.',
                    'The `App` component uses the returned values to display and update the counter.'
                ]}, explanation: '**Important concept:** The counter logic is separated from the user interface, allowing other components to reuse the same logic.'
            }, {
                description: '**Custom Hook for Form Input:** Create a reusable Custom Hook that manages the value of an input field.', 
                codeExamples: [
                    {description: '`useFormInput.js`', code: `import { useState } from 'react';

function useFormInput(initialValue) {

    const [value, setValue] = useState(initialValue);

    const handleChange = (event) => {
        setValue(event.target.value);
    };

    return {
        value,
        onChange: handleChange
    };
}

export default useFormInput;`},
                    {description: '`App.jsx`', code: `import useFormInput from './useFormInput';

function App() {

    const name = useFormInput('');
    const email = useFormInput('');

    return (
        <div>
            <h2>Registration Form</h2>

            <input type="text"  placeholder="Enter name"  {...name} />
            <input type="email" placeholder="Enter email" {...email}/>

            <p>Name: {name.value}</p>
            <p>Email: {email.value}</p>
        </div>
    );
}

export default App;`}
                ], outputExample: {outputHTML: <></>, explanations: [
                    '`useFormInput(\'\')` initializes an empty input value.',
                    '`useState()` stores the current input value.',
                    '`handleChange()` handles changes made by the user.',
                    '`event.target.value` retrieves the text entered into the input field.',
                    '`onChange` connects the input event to the state update.',
                    '`{...name}` uses the spread operator to pass the returned `value` and `onChange` properties to the input element.'
                ]}, explanation: '**Important concept:** The `name` and `email` fields use the same Custom Hook, but each call maintains its own independent state.'
            }, {
                description: '**Custom Hook for Toggle Functionality:** Create a reusable Custom Hook that switches a Boolean value between `true` and `false`.', 
                codeExamples: [
                    {description: '`useToggle.js`', code: `import { useState } from 'react';

function useToggle(initialValue = false) {

    const [value, setValue] = useState(initialValue);

    const toggle = () => {
        setValue(previousValue => !previousValue);
    };

    return [value, toggle];
}

export default useToggle;`},
                    {description: '`App.jsx`', code: `import useToggle from './useToggle';

function App() {

    const [isVisible, toggleVisibility] = useToggle(false);

    return (
        <div>

            <button onClick={toggleVisibility}>
                Toggle
            </button>

            {isVisible && <p>Hello, React!</p>}

        </div>
    );
}

export default App;`}
                ], outputExample: {outputHTML: <></>, explanations: [
                    '`useToggle(false)` initializes the state to `false`.',
                    '`toggle()` changes the Boolean value to its opposite.',
                    '`setValue(previousValue => !previousValue)` updates the state based on its previous value.',
                    '`onClick={toggleVisibility}` executes the toggle function when the button is clicked.',
                    '`{isVisible && ...}` conditionally displays the paragraph when the state is `true`.'
                ]}, explanation: '**Important concept:** The same toggle logic can be reused for showing and hiding messages, menus, and other interface elements.'
            }, {
                description: '**Custom Hook for Document Title**: Create a Custom Hook that changes the browser tab title based on a supplied value.', 
                codeExamples: [
                    {description: '`useDocumentTitle.js`', code: `import { useEffect } from 'react';

function useDocumentTitle(title) {
    useEffect(() => {
        document.title = title;
    }, [title]);
}

export default useDocumentTitle;`},
                    {description: '`App.jsx`', code: `import useDocumentTitle from './useDocumentTitle';

function App() {
    useDocumentTitle('My React Application');

    return (
        <div>
            <h1>Welcome to React!</h1>
        </div>
    );
}

export default App;`}
                ], outputExample: {outputHTML: <><h1>Welcome to React!</h1></>, explanations: [
                    'The actual browser tab title changes to "My React Application".',
                    '`useDocumentTitle(title)` receives a title as its parameter.',
                    '`useEffect()` runs after the component commits.',
                    '`document.title` updates the browser tab title.',
                    '`[title]` is the dependency array.',
                    'When `title` changes, the effect runs again and updates the document title.'
                ]}, explanation: '**Important concept:** This example demonstrates how a Custom Hook can reuse side-effect logic.'
            }, {
                description: '**Custom Hook for Window Width:** Create a Custom Hook that detects the browser window width and updates the value when the window is resized.', 
                codeExamples: [
                    {description: '`useWindowWidth.js`', code: `import { useState, useEffect } from 'react';

function useWindowWidth() {

    const [width, setWidth] = useState(window.innerWidth);

    useEffect(() => {

        const handleResize = () => {
            setWidth(window.innerWidth);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };

    }, []);

    return width;
}

export default useWindowWidth;`},
                    {description: '`App.jsx`', code: `import useWindowWidth from './useWindowWidth';

function App() {
    const width = useWindowWidth();

    return (
        <div>
            <h2>Window Width</h2>
            <p>{width}px</p>
        </div>
    );
}

export default App;`}
                ], outputExample: {explanations: [
                    'The number is illustrative; the actual output depends on the browser window.',
                    '`useState(window.innerWidth)` stores the initial window width.',
                    '`useEffect()` registers a resize event listener.',
                    '`window.addEventListener()` listens for browser resizing.',
                    '`handleResize()` retrieves the updated width.',
                    '`setWidth()` updates the state.',
                    'The cleanup function removes the event listener when the component using the Hook unmounts.',
                    '`return width` provides the latest width to the component.'
                ]}, explanation: '**Important concept:** This example demonstrates the use of `useState()`, `useEffect()`, browser events, and cleanup functions inside a Custom Hook.'
            }
        ]
    }, {
        title: 'Rules of React Custom Hooks', definition: 'When creating Custom Hooks, developers must follow the official Rules of Hooks.', lists: [
            {
                header: 'Rule 1: Custom Hook names must start with `use`', example: {
                    codeExamples: [
                        {description: 'Correct', code: `function useCounter() {
    // Hook logic
}`}, 
                        {description: 'Incorrect', code: `function counter() {
    // Hook logic
}`}
                    ], explanation: 'The `use` naming convention allows React\'s linting tools to recognize Hooks and enforce their rules.'
                }
            }, {
                header: 'Rule 2: Only call Hooks at the top level', example: {
                    codeExamples: [
                        {description: 'Correct', code: `function useCounter() {

    const [count, setCount] = useState(0);

    return count;
}`}, 
                        {description: 'Incorrect', code: `function useCounter() {
    if (true) {
        const [count, setCount] = useState(0);
    }
}`}
                    ], explanation: 'Hooks must not be called inside conditions, loops, or nested functions. React depends on Hooks being called in the same order on every render.'
                }
            }, {
                header: 'Rule 3: Only call Hooks inside React functions', definitions: [
                    <ul>Hooks can be called inside:
                        <li>Functional components.</li>
                        <li>Custom Hooks.</li>
                    </ul>,
                    'They must not be called inside ordinary JavaScript functions or class components.'
                ]
            }, {
                header: 'Rule 4: Custom Hooks can call other Hooks', example: {
                    codeExample: {code: `function useCounter() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log(count);
    }, [count]);

    return count;
}`},
                    explanation: 'A Custom Hook can combine multiple built-in Hooks to create reusable functionality.'
                }
            } // These rules are documented in React's official [Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks?utm_source=chatgpt.com) reference.
        ]
    }, {
        title: 'Advantages of React Custom Hooks', table: {
            th: ['Advantage', 'Explanation'], td: [
                ['Code reusability', 'Allows logic to be reused across components.'],
                ['Less code duplication', 'Avoids repeatedly writing the same logic.'],
                ['Maintainability', 'Makes application logic easier to modify.'],
                ['Readability', 'Keeps components organized and understandable.'],
                ['Separation of concerns', 'Separates reusable logic from user interface code.'],
                ['Flexibility', 'Allows developers to create Hooks for different application requirements.'],
                ['Organization', 'Groups related functionality into reusable functions.']
            ]
        }
    }, {
        title: 'Difference Between Built-in Hooks and Custom Hooks', table: {
            th: ['Built-in Hooks', 'Custom Hooks'], td: [
                ['Provided by React.', 'Created by developers.'],
                ['Have predefined functionality.', 'Have functionality designed for specific needs.'],
                ['Examples: `useState`, `useEffect`, `useContext`.', 'Examples: `useCounter`, `useToggle`, `useFetch`.'],
                ['Imported from React.', 'Usually defined in separate JavaScript files.'],
                ['Provide fundamental React features.', 'Combine Hooks to create reusable logic.']
            ]
        }
    }, {
        title: 'Important Concepts to Remember', lists: [
            {
                title: 'A. Custom Hooks share logic, not state', definition: 'This is one of the most important concepts in React Custom Hooks.', example: {
                    codeExample: {code: `function ComponentA() {
    const [count, setCount] = useCounter();
}

function ComponentB() {
    const [count, setCount] = useCounter();
}`},
                    explanations: [
                        'Both components use the same Custom Hook, but each receives its own independent state.',
                        'If `ComponentA` changes its counter, the counter in `ComponentB` does not automatically change.',
                        'Custom Hooks share the implementation of stateful logic, not a single shared state instance. To share the same state between components, developers can use Context or lift the state to a common parent component.'
                    ]
                }
            }, {
                title: 'B. Custom Hooks can return different data types', definition: 'A Custom Hook can return:', example: {codeExamples: [
                    {description: 'A single value', code: `return count;`}, 
                    {description: 'An array', code: `return [count, increment];`}, 
                    {description: 'An object', code: `return { count, increment, decrement };`}, 
                    {description: 'A function', code: `return handleChange;`}
                ], explanation: 'The return type depends on the requirements of the application.'}
            }, {
                title: 'C. Custom Hooks are not React components', table: {
                    th: ['React Components', 'Custom Hooks'], td: [
                        ['Usually begin with uppercase letters.', 'Begin with `use` followed by an uppercase letter.'],
                        ['Return JSX or another renderable React result.', 'Return values, objects, arrays, or functions.'],
                        ['Responsible for describing the UI.', 'Responsible for reusable logic.'],
                        ['Used through JSX.', 'Called inside components or other Custom Hooks.']
                    ]
                }
            }
        ]
    }, {
        title: 'React Custom Hooks Cheat Sheet', definition: 'Quick reference for commonly used Custom Hook patterns:', table: {
            th: ['Custom Hook', 'Purpose', 'Common built-in Hook'], td: [
                ['`useCounter()`', 'Manage counter values.', '`useState()`'],
                ['`useToggle()`', 'Toggle Boolean values.', '`useState()`'],
                ['`useFormInput()`', 'Manage form input.', '`useState()`'],
                ['`useDocumentTitle()`', 'Update browser tab title.', '`useEffect()`'],
                ['`useWindowWidth()`', 'Track browser width.', '`useState()`, `useEffect()`'],
                ['`useLocalStorage()`', 'Synchronize state with browser storage.', '`useState()`, `useEffect()`'],
                ['`useFetch()`', 'Manage asynchronous data fetching.', '`useState()`, `useEffect()`'],
                ['`useOnlineStatus()`', 'Track network connectivity.', '`useState()`, `useEffect()`']
            ], explanation: 'These are illustrative Custom Hook names, not built-in React APIs.'
        }
    }, keyTakeways(['A React Custom Hook is a reusable JavaScript function.',
        'Its name must start with `use`.',
        'It allows developers to reuse stateful logic across functional components.',
        'Custom Hooks can use built-in Hooks such as `useState()` and `useEffect()`.',
        'Custom Hooks can accept parameters.',
        'Custom Hooks can return values, arrays, objects, and functions.',
        'Each call to a Custom Hook has its own independent state.',
        'Hooks must follow the Rules of Hooks.',
        'Custom Hooks improve code organization, readability, and maintainability.',
        'Custom Hooks separate reusable application logic from user interface components.'
    ]), links([
        '[Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks?utm_source=chatgpt.com) – Explains Custom Hooks, their creation, usage, and advantages.',
        '[Rules of Hooks](https://react.dev/reference/rules/rules-of-hooks?utm_source=chatgpt.com) – Explains the rules and restrictions when calling Hooks.',
        '[Built-in React Hooks](https://react.dev/reference/react/hooks?utm_source=chatgpt.com) – Lists React\'s built-in Hooks and their purposes.',
        '[Rules of React](https://react.dev/reference/rules?utm_source=chatgpt.com) – Explains important principles for writing React components and Hooks.'
    ])
]
/*
Research note: This guide follows the current official React documentation. The examples use JavaScript JSX syntax.
**Recommended next study topic:** React Context API vs. Custom Hooks. This comparison will help clarify the difference between reusing application logic and sharing state across multiple components.
*/