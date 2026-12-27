import { type Components } from "../../../../components/Documentation"
import { useEffect, useState } from "react";
import { TDESCEOhtmlE } from "./UseState";
import { keyTakeways, links } from "../../../../components/Reusable";

function Counter1() {
    const [count, setCount] = useState(0);
    useEffect(() => console.log("Component rendered"));
    return <div>
        <h2>Count: {count}</h2>
        <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
}

function Counter2() {
    const [count, setCount] = useState(0);

    useEffect(() => console.log("Effect executed"), []);

    return <div>
        <h2>Count: {count}</h2>
        <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
}

function Counter3() {
    const [count, setCount] = useState(0);
    useEffect(() => console.log("Count changed:", count), [count]);
    return <div>
        <h2>Count: {count}</h2>
        <button onClick={() => setCount(count + 1)}>
            Increase
        </button>
    </div>
}

function Counter4() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => setCount(previousCount => previousCount + 1), 1000);
        return () => clearInterval(timer);
    }, []);

    return <h2>Count: {count}</h2>
}

function Change() {
    const [name, setName] = useState('John');
    const [age, setAge] = useState(20);

    useEffect(() => console.log(`Name: ${name}, Age: ${age}`), [name, age]);

    return <div>
        <h2>Name: {name}</h2>
        <h2>Age: {age}</h2>
        <button onClick={() => setName('Peter')}>Change Name</button>
        <button onClick={() => setAge(age + 1)}>Increase Age</button>
    </div>
}


export const ReactUseEffect: Components[] = [
    {
        title: 'What is React useEffect?', definitions: [
            '`useEffect` is a React Hook that allows developers to synchronize a functional component with an external system. It is commonly used to perform side effects such as fetching data, setting timers, subscribing to events, and interacting with browser APIs.',
            'A *side effect* is an operation that interacts with something outside the normal React rendering process.',
            <>Examples of side effects include:<ul>
                <li>Fetching data from an API.</li>
                <li>Updating the browser document title.</li>
                <li>Setting up timers and intervals.</li>
                <li>Adding event listeners.</li>
                <li>Connecting to external services.</li>
                <li>Synchronizing with third-party libraries.</li>
            </ul></>
        ], example: {
            description: 'The `useEffect` Hook is imported from the React library.', 
            syntax: {description: 'Basic import syntax', codeSyntax: `import { useEffect } from 'react';`},
            codeExample: {code: `import { useEffect } from 'react';\n
function App() {
    useEffect(() => {\n        console.log("Component rendered");\n    }, []);\n
    return <h1>Hello React!</h1>;
}\n
export default App;`},
            outputExamples: [
                {outputHTML: <h1>Hello React!</h1>}, {description: 'Browser console', outputCode: `Component rendered`, explanations: [
                    '`useEffect` is imported from React.',
                    'The `useEffect()` Hook receives a function.',
                    'The function contains the side effect, which is `console.log()`.',
                    'The empty dependency array `[]` tells React to run the Effect after the component\'s initial commit, without rerunning it for later updates.',
                    'The component displays `Hello React!`.'
                ]}
            ], explanation: 'The official React documentation defines `useEffect` as a Hook for synchronizing a component with an external system.'
        }
    }, {
        title: 'Basic Syntax of useEffect', examples: [{
            syntax: {description: 'General syntax', codeSyntax: `useEffect(() => {
    // Side effect code\n
    return () => {
        // Cleanup code (optional)
    };\n
}, [dependencies]);`, explanations: [
    '**`useEffect`** - React Hook used to perform side effects.  ',
    '**`()`** - Contains the arguments passed to the Hook.',
    '**`() => {}`** - Setup function containing the side effect.',
    '**`return`** - Optionally returns a cleanup function.    ',
    '**`[]`** - Dependency array containing values that the Effect depends on.',
    '**`dependencies`** - Props, state, or other reactive values used by the Effect.'
]},
        }, {
            description: '**Two main arguments** The syntax has two main arguments:', syntaxes: [
                {description: 'Setup function: Contains the code that React executes when the Effect runs.', codeSyntax: `useEffect(() => {\n    console.log("Effect executed");\n});`},
                {description: 'Dependency array : Specifies the reactive values that determine when the Effect should run again.', 
                    codeSyntax: `useEffect(() => {\n    console.log("Effect executed");\n}, []);`, explanation: 'The dependency array is optional, but its presence changes the execution behavior.'},
            ]
        }]
    }, {
        title: 'Three Types of useEffect Syntax', definition: 'React `useEffect` has three common dependency configurations.', lists: [TDESCEOhtmlE(
            'A. useEffect without a dependency array', 'Runs the Effect after every committed render of the component.',
            `useEffect(() => {\n    // Side effect code\n});`, `import { useEffect, useState } from 'react';\n
function App() {
    const [count, setCount] = useState(0);\n
    useEffect(() => {
        console.log("Component rendered");
    });\n
    return (
        <div>
            <h2>Count: {count}</h2>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}\n\nexport default App;`, [
    '- `useState(0)` initializes the count to zero.',
    '- `useEffect()` has no dependency array.',
    '- When the component initially renders, the Effect runs.',
    '- When the button is clicked, `setCount()` updates the state.',
    '- React renders the component again, so the Effect runs again.'
], <Counter1/>, `**Key point:** Without a dependency array, the Effect runs after every commit, not just the initial render.`
        ), TDESCEOhtmlE(
            'B. useEffect with an empty dependency array `[]`', 'Runs the Effect after the component\'s initial commit. It does not rerun because of subsequent changes to state or props.',
            `useEffect(() => {\n    // Side effect code\n}, []);`, `import { useEffect, useState } from 'react';\n
function App() {
    const [count, setCount] = useState(0);\n
    useEffect(() => {
        console.log("Effect executed");
    }, []);\n
    return (
        <div>
            <h2>Count: {count}</h2>\n
            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}\n
export default App;`, [
    'The component initially renders with a count of zero.',
    'The Effect runs after the initial commit.',
    'Clicking the button changes the count to one.',
    'The component renders again.',
    'The Effect does not rerun because the dependency array is empty.'
], <Counter2/>, `**Key point:** An empty dependency array means the Effect does not depend on changing reactive values. In development Strict Mode, React may perform an additional setup-and-cleanup cycle.`
        ), TDESCEOhtmlE(
            'C. useEffect with dependencies', 'Runs the Effect after the initial commit and whenever one or more specified dependencies change.',
            `useEffect(() => {\n    // Side effect code\n}, [dependency1, dependency2]);`, `import { useEffect, useState } from 'react';\n
function App() {
    const [count, setCount] = useState(0);\n
    useEffect(() => {
        console.log("Count changed:", count);
    }, [count]);\n
    return (
        <div>
            <h2>Count: {count}</h2>\n
            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}\n
export default App;`, [
    '`[count]` identifies the state variable that the Effect depends on.',
    'The Effect initially executes with `count = 0`.',
    'When the count changes to one, the Effect executes again.',
    'When the count changes to two, the Effect executes again.',
    'If the count remains unchanged, the Effect does not rerun because of that dependency.'
], <Counter3/>, `**Key point:** The Effect reruns when the specified dependency changes.`
        )]
    }, {
        title: 'Cleanup Function in useEffect', definitions: [
            'A cleanup function is a function returned by the Effect\'s setup function. It is used to undo or stop an operation that was started by the Effect.',
            <>Cleanup is important when working with:<ul>
                <li>Timers and intervals.</li>
                <li>Event listeners.</li>
                <li>Network connections.</li>
                <li>Subscriptions.</li>
                <li>External resources.</li>
            </ul></>
        ], example: {
            syntax: {codeSyntax: `useEffect(() => {
    // Setup code\n
    return () => {\n        // Cleanup code\n    };\n
}, [dependencies]);`},
            description: 'Using setInterval() with useEffect', 
            codeExample: {code: `import { useEffect, useState } from 'react';

function App() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCount(previousCount => previousCount + 1);
        }, 1000);

        return () => {
            clearInterval(timer);
        };
    }, []);

    return (
        <h2>Count: {count}</h2>
    );
}

export default App;`, explanations: [
                '`useState(0)` initializes the counter to zero.',
                '`useEffect()` creates an interval using `setInterval()`.',
                'The interval executes every 1,000 milliseconds (one second).',
                '`setCount()` increases the counter by one.',
                '`clearInterval(timer)` stops the interval when the component is removed.',
                'The empty dependency array prevents the interval from being recreated on every render.'
            ]}, outputExample: {outputHTML: <Counter4/>},
            explanation: '**Important:** React also runs cleanup before rerunning an Effect whose dependencies have changed. Cleanup is not limited to component removal.'
        }
    }, {
        title: 'Common Examples of React useEffect', lists: [{
            title: '1. Changing the Browser Document Title', definition: 'The `useEffect` Hook can synchronize the browser tab title with a component\'s state.', example: {
                codeExample: {code: `import { useEffect, useState } from 'react';

function App() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        document.title = \`Count: \${count}\`;
    }, [count]);

    return (
        <div>
            <h2>Count: {count}</h2>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}

export default App;`, explanations: [
                    '`document.title` changes the browser tab title.',
                    '`[count]` makes the Effect run when the count changes.',
                    'Every click updates the count and synchronizes the browser title.'
                ]}, outputExample: {outputCode: ``}
            }
        }, {
            title: '2. Fetching Data Using useEffect', definition: '`useEffect` can be used to retrieve information from an external API when a component is displayed or when its dependencies change.', example: {
                codeExample: {code: `import { useEffect, useState } from 'react';\n
function App() {
    const [users, setUsers] = useState([]);\n
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(data => setUsers(data));
    }, []);\n
    return (
        <div>
            <h2>User List</h2>\n
            {users.map(user => (
                <p key={user.id}>
                    {user.name}
                </p>
            ))}
        </div>
    );
}

export default App;`, explanations: [
                    '`useState([])` initializes an empty array for the users.',
                    '`useEffect()` runs after the initial commit.',
                    '`fetch()` sends a request to the API.',
                    '`response.json()` converts the response into JavaScript data.',
                    '`setUsers(data)` stores the retrieved users in state.',
                    '`map()` displays each user\'s name.',
                    '`key={user.id}` gives each rendered list item a stable key.'
                ]}, outputExample: {outputCode: `User List\n\nLeanne Graham\nErvin Howell\nClementine Bauch\nPatricia Lebsack\nChelsey Dietrich`},
                explanation: '**Important:** This is a simplified example. A production implementation should also handle loading states, errors, and cleanup or stale responses when necessary. React recommends considering framework-based data-fetching mechanisms for applications that support them.'
            },
        }, {
            title: '3. Adding an Event Listener', definition: '`useEffect` can register an event listener on an external browser object, such as `window`.', example: {
                codeExample: {code: `import { useEffect } from 'react';\n
function App() {
    useEffect(() => {
        function handleResize() {
            console.log("Window resized!");
        }\n
        window.addEventListener('resize', handleResize);\n
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);\n
    return <h2>Resize your browser window.</h2>
}

export default App;`, explanations: [
                    '`addEventListener()` registers a resize event listener.',
                    '`handleResize()` executes when the browser window is resized.',
                    '`removeEventListener()` removes the listener during cleanup.',
                    'means the Effect does not rerun because of changes to component state or props.'
                ]}, outputExamples: [
                    {description: 'Output on the webpage', outputHTML: <h2>Resize your browser window.</h2>},
                    {description: 'Output in the browser console after resizing', outputCode: `Window resized!`}
                ],
                explanation: 'This prevents an unnecessary accumulation of event listeners.'
            }
        }, {
            title: '4. Using Multiple Dependencies', definition: 'An Effect can depend on multiple state variables or props. It runs again when any specified dependency changes.', example: {
                codeExample: {code: `import { useEffect, useState } from 'react';

function App() {
    const [name, setName] = useState('John');
    const [age, setAge] = useState(20);

    useEffect(() => {
        console.log(
            \`Name: \${name}, Age: \${age}\`
        );
    }, [name, age]);

    return (
        <div>
            <h2>Name: {name}</h2>
            <h2>Age: {age}</h2>

            <button onClick={() => setName('Peter')}>
                Change Name
            </button>

            <button onClick={() => setAge(age + 1)}>
                Increase Age
            </button>
        </div>
    );
}

export default App;`, explanations: [
                    '`name` stores the user\'s name.',
                    '`age` stores the user\'s age.',
                    '`[name, age]` specifies both dependencies.',
                    'Changing either variable triggers the Effect after the resulting commit.'
                ]}, outputExample: {outputHTML: <Change/>}
            }
        }]
    }, {
        title: 'Difference Between the Three useEffect Configurations', definition: 'This is one of the most important concepts to understand when studying React\'s `useEffect`.', 
        tables: [{
            th: ['Configuration', 'When does the Effect run?'], td: [
                ['`useEffect(() => {})`', 'After every commit.'],
                ['`useEffect(() => {}, [])`', 'After the initial commit; no dependency-triggered reruns.'],
                ['`useEffect(() => {}, [count])`', 'After the initial commit and when `count` changes.']
            ]
        }, {
            equalWidth: true, rowHeaders: true, caption: 'Visual comparison', td: [
                ['No dependency array',    'Render 1', 'Render 2', 'Render 3', 'Render 4'],
                ['Empty dependency array', 'Initial',  'Render 2', 'Render 3', 'Render 4'],
                ['With dependencies',      'Initial',  'Changed',  'Same',     'Changed']
            ], explanations: [
                '**No dependency array**: Effect runs after every committed render.',
                '**Empty dependency array**: Effect runs after the initial commit only.',
                '**With dependencies**: Effect runs after the initial commit and when dependencies change.'
            ]
        }]
    }, {
        title: 'Important Rules When Using useEffect', definition: 'React has several rules that developers should follow.', lists: [{
            header: 'Rule 1: Call useEffect at the top level of a component.', example: {codeExamples: [
                {description: 'Correct', code: `function App() {
    useEffect(() => {
        console.log("Hello");
    }, []);\n
    return <h1>Hello React</h1>;
}`},
                {description: 'Incorrect', code: `function App() {
    if (true) {
        useEffect(() => {
            console.log("Hello");
        }, []);
    }\n
    return <h1>Hello React</h1>;
}`}
            ], explanation: 'Hooks must not be called inside conditions, loops, or nested functions.'}
        }, {
            header: 'Rule 2: Include all required reactive dependencies.', example: {codeExamples: [
                {description: 'Correct', code: `useEffect(() => {\n    console.log(count);\n}, [count]);`},
                {description: 'Incorrect', code: `useEffect(() => {\n    console.log(count);\n}, []);`}
            ], explanation: 'If the Effect uses a reactive value such as `count`, it must normally be included in the dependency array.'}
        }, {
            header: 'Rule 3: Return a cleanup function when necessary.', example: {codeExample: {code: `useEffect(() => {
    const timer = setInterval(() => {
        console.log("Running...");
    }, 1000);

    return () => {
        clearInterval(timer);
    };
}, []);`}, 
            explanation: 'Explanation: Cleanup prevents the timer from continuing after the component no longer needs it.'}
        }, {
            header: 'Rule 4: Do not use useEffect unnecessarily.', definitions: [
                'Not every operation requires an Effect.',
                'For example, calculating a value from existing state can be done directly during rendering.'
            ], example: {codeExample: {code: `const total = price * quantity;`}, explanation: 'You do not need `useEffect` just to calculate `total`.'}
        }, {
            header: 'Rule 5: Understand React Strict Mode.', definitions: [
                'In development, React Strict Mode may execute an additional setup-and-cleanup cycle to help identify incorrect Effect behavior.',
                'This does not mean that production always runs the Effect twice.'
            ]
        }]
    }, {
        title: 'Common Problems When Using useEffect', lists: [{
            title: 'A. Infinite Rendering Loop', definition: 'An infinite rendering loop happens when an Effect repeatedly updates a state variable that causes the Effect to run again.', 
            example: {description: 'Example of problematic code', codeExample: {code: `import { useEffect, useState } from 'react';

function App() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        setCount(count + 1);
    }, [count]);

    return <h2>Count: {count}</h2>;
}`}, 
            outputExample: {outputCode: `Count: 0\nCount: 1\nCount: 2\nCount: 3`, explanation: <>The component keeps rendering because:<ol>
                <li>The Effect runs.</li><li>`setCount()` changes the count.</li><li>React renders the component again.</li><li>The `count` dependency changes.</li><li>The Effect runs again.</li>
            </ol></>},
            explanation: '**Solution:** Avoid updating a dependency unnecessarily inside its own Effect. Use an event handler or another appropriate state-management approach when possible.'}
        }, {
            title: 'Forgetting the Dependency Array', example: {
                codeExamples: [
                    {description: '**Problem:** The Effect executes after every committed render.', code: `useEffect(() => {\n    console.log("Hello");\n});`},
                    {description: '**Solution:** Specify the appropriate dependencies.', code: `useEffect(() => {\n    console.log("Hello");\n}, []);`},
                ]
            }
        }, {
            title: 'C. Forgetting the Cleanup Function', example: {
                codeExamples: [
                    {description: '**Problem:** The interval continues running even after the component is removed.', code: `useEffect(() => {
    const timer = setInterval(() => {
        console.log("Running...");
    }, 1000);
}, []);`},
                    {description: '**Solution:**', code: `useEffect(() => {
    const timer = setInterval(() => {
        console.log("Running...");
    }, 1000);

    return () => clearInterval(timer);
}, []);`},
                ]
            }
        }]
    }, {
        title: 'Difference Between useEffect and useState', definition: 'These two Hooks are frequently used together, but they have different purposes.',examples: [
            {description: 'useState example', codeExample: {
                code: `const [name, setName] = useState('John');`}, 
                explanation: 'Purpose: Stores the name and provides a function to update it.'},
            {description: 'useEffect example', codeExample: {
                code: `useEffect(() => {\n    document.title = name;\n}, [name]);`}, 
                explanation: 'Purpose: Synchronizes the browser tab title whenever the name changes.'},
        ], table: {
            th: ['React Hook', 'Main purpose'], td: [
                ['`useState()`', 'Stores and updates component state. It manages data.'],
                ['`useEffect()`', 'Synchronizes a component with external systems. It synchronizes external systems with React data.'],
            ]
        }
    }, {
        title: 'Quick React useEffect Cheat Sheet', table: {
            th: ['Syntax', 'Description'], td: [
                ['`useEffect(() => {})`', 'Runs after every commit.'],
                ['`useEffect(() => {}, [])`', 'Runs after initial commit.'],
                ['`useEffect(() => {}, [count])`', 'Runs initially and when count changes.'],
                ['`useEffect(() => { return () => {}; }, [])`', 'Effect with cleanup.'],
                ['`setInterval()`', 'Executes a function repeatedly at a specified interval.'],
                ['`clearInterval()`', 'Stops an interval.'],
                ['`fetch()`', 'Retrieves data from an external resource.'],
                ['`addEventListener()`', 'Registers an event listener.'],
                ['`removeEventListener()`', 'Removes an event listener.'],
                ['`document.title`', 'Changes the browser tab title.']
            ]
        }
    }, keyTakeways([
        '`useEffect` is a React Hook used for synchronizing components with external systems.',
        'It is imported using `import { useEffect } from \'react\';`.',
        'Its basic syntax is `useEffect(setup, dependencies?)`.',
        'The setup function contains the side effect.',
        'The dependency array determines when the Effect needs to run again.',
        'Without a dependency array, the Effect runs after every commit.',
        'With an empty dependency array, the Effect does not rerun due to subsequent dependency changes.',
        'With specified dependencies, the Effect reruns when those dependencies change.',
        'A cleanup function stops or reverses operations performed by the setup function.',
        'Common applications include API fetching, timers, event listeners, and browser document manipulation.',
        'Hooks must be called at the top level of React components or custom Hooks.',
        'Not every calculation or state update requires `useEffect`.'
    ]), links([
        'React Official Documentation – useEffect - https://react.dev/reference/react/useEffect?utm_source=chatgpt.com — Main reference for definitions, syntax, dependencies, cleanup, and examples.',
        'React Official Documentation – Built-in Hooks - https://react.dev/reference/react/hooks?utm_source=chatgpt.com — Explains React Hooks and their purposes.',
        'React 18 – useEffect Documentation - https://18.react.dev/reference/react/useEffect?utm_source=chatgpt.com — Reference for React 18 projects.',
        'W3Schools – React useEffect Hook - https://www.w3schools.com/react/ref_hook_useeffect.asp?utm_source=chatgpt.com — Additional beginner-friendly examples.'
    ])
]
/*
Documentation note: The examples use modern React functional components and Hooks. Effect timing and development behavior can vary depending on React configuration and Strict Mode.
**Suggested next study topic:** React `useState` Hook. Understanding `useState` alongside `useEffect` is essential because many practical React applications use both Hooks together to manage data and synchronize external operations.
*/