import { type Components } from "../../../../components/Documentation"

import { useState } from 'react';
import { keyTakeways, links } from "../../../../components/Reusable";

function Counter() {
    const [count, setCount] = useState(0);
    return <div>
        <h1>Counter: {count}</h1>
        <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
}

function Greeting() {
    const [name, setName] = useState('John');
    return <div>
        <h1>Hello, {name}!</h1>
        <button onClick={() => setName('Michael')}>Change Name</button>
    </div>
}

function Toggle() {
    const [isVisible, setIsVisible] = useState(false);
    return <div>
        <button onClick={() => setIsVisible(!isVisible)}>Toggle Message</button>
        {isVisible && <h2>Hello, React!</h2>}
    </div>
}

function NameInput() {
    const [name, setName] = useState('');
    return <div>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name"/>
        <h2>Your name is: {name}</h2>
    </div>
}

function UserProfile() {
    const [user, setUser] = useState({ name: 'John', age: 20 });
    return <div>
        <h2>Name: {user.name}</h2>
        <h2>Age: {user.age}</h2>
        <button onClick={() => setUser({ ...user, age: 21})}>Update Age</button>
    </div>
}


function FruitList() {
    const [fruits, setFruits] = useState(['Apple', 'Banana']);
    function addFruit() { setFruits([...fruits, 'Orange']); }
    return <div>
        <h2>Fruit List</h2>
        <ul>{fruits.map((fruit, index) => <li key={index}>{fruit}</li>)}</ul>
        <button onClick={addFruit}>Add Fruit</button>
    </div>
}

function Counter2() {
    const [count, setCount] = useState(0);
    function increase() {setCount(prevCount => prevCount + 1);}
    return <div>
        <h2>Count: {count}</h2>
        <button onClick={increase}>Increase</button>
        <button onClick={() => { increase(); increase(); increase();}}>
            Increase by 3
        </button>
    </div>
}

function Student() {
    const [age, setAge] = useState(20);
    const [isStudent, setIsStudent] = useState(true);

    return <div>
        <h2>Name: John</h2>
        <h2>Age: {age}</h2>
        <h2>Student: {isStudent ? 'Yes' : 'No'}</h2>
        <button onClick={() => setAge(age + 1)}>Increase Age</button>
        <button onClick={() => setIsStudent(!isStudent)}>Change Student Status</button>
    </div>
}

function Counter3() {
    const [count, setCount] = useState(0);
    return <div>
        <h2>Count: {count}</h2>
        <button onClick={() => setCount(count + 1)}>Increase</button>
        <button onClick={() => setCount(0)}>Reset</button>
    </div>
}

export const TDESCEOhtmlE = ( t: string, d: string | string[],  s: string, c: string, ex1: string[], o: React.ReactNode, ex2?: string) => {
    return {
        title: t, ...( typeof d == "object" ? { definitions: d } : { definition: d }), example: {
            syntax: {codeSyntax: s},
            codeExample: {code: c, explanations: ex1}, 
            outputExample: {outputHTML: o},
            ... (ex2 && { explanation: ex2 })
        }
    }
}

export const ReactUseState: Components[] = [
    {
        title: 'What is React useState?', definitions: [
            '`useState` is a built-in React Hook that allows a functional component to store, manage, and update information called *state*.',
            '`useState` is a React Hook that enables a component to remember information between renders. When its state is updated, React schedules a re-render so the component can display the updated information.',
            <>Purpose of useState: The `useState` Hook is commonly used to:<ul>
                <li>Store numbers, strings, and Boolean values.</li>
                <li>Track button clicks.</li>
                <li>Manage form input values.</li>
                <li>Show or hide elements.</li>
                <li>Store arrays and objects.</li>
                <li>Update information displayed on a webpage.</li>
            </ul></>,
            <>Example applications:<ul>
                <li><b>Counter</b> - Number of button clicks </li>
                <li><b>Login form</b> - Username and password fields</li>
                <li><b>To-do list</b> - List of tasks</li>
                <li><b>Dark mode</b> - Light or dark theme</li>
                <li><b>Toggle button</b> - Open or closed status</li>
                <li><b>Shopping cart</b> - Number of selected items</li>
            </ul></>,
            'According to the official React documentation, `useState` is a State Hook that declares a state variable in a component.'
        ], example: {
            syntax: {codeSyntax: `const [state, setState] = useState(initialState);`, explanations: [
                '**`const`** - Declares a constant variable binding.',
                '**`[ ]`** - Array destructuring syntax used to obtain the two values returned by `useState`.',
                '**`state`** - State variable that stores the current value.',
                '**`setState`** - Setter function used to update the state.    ',
                '**`useState`** - React Hook used to declare a state variable. ',
                '**`initialState`** - Initial value assigned to the state variable.',
                '**`( )`** - Contains the argument passed to the Hook.',
                '**`;`** - Ends the JavaScript statement.'
            ]}, codeExample: {code: `const [count, setCount] = useState(0);`, explanation: '**`0`** - Initial value in this example.'}
        }, lists: [{
            header: 'Understanding the two returned values', example: {
                codeExamples: [
                    {description: '`useState()` returns exactly two values (Initial value)', code: `0`, explanation: 'State variable: `count`. Stores and provides the current state value.'},
                    {description: 'Setter function: `setCount` (Second value)', code: `setCount(1);`, explanation: 'Updates the state and causes React to render the component again when the state changes.'}
                ], explanation: '**Important:** The names `count` and `setCount` are not required names. Developers can choose different names, but the convention is to use `[stateName, setStateName]`.'
            }
        }]
    }, {
        title: 'How React useState Works', example: {
            description: 'The `useState` Hook follows a simple process', codeExamples: [
                {description: 'Declare a state variable', code: `const [count, setCount] = useState(0);`},
                {description: 'Display the current state', code: `<h1>{count}</h1>`},
                {description: 'User performs an action', code: `<button onClick={handleClick}>\n    Add\n</button>`},
                {description: 'Update the state', code: `setCount(count + 1);`},
                {description: 'React re-renders the component', explanations: [
                    `The updated value appears on the screen.`,
                    `React remembers the state between renders. When the setter function receives a new value, React schedules an update and renders the component with the new state.`
                ]}
            ]
        }
    }, {
        title: 'Examples of React useState', lists: [TDESCEOhtmlE(
            '1. useState with a Number (Counter)', 'A number state stores numerical information that can be increased, decreased, or changed.',
            `const [count, setCount] = useState(0);`, `import { useState } from 'react';\n
function Counter() {\n
    const [count, setCount] = useState(0);\n
    return (
        <div>
            <h1>Counter: {count}</h1>\n
            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}\n
export default Counter;`, [
    '`useState(0)` initializes the counter to zero.',
    '`count` stores the current counter value.',
    '`setCount()` updates the counter.',
    '`count + 1` adds one to the current value.',
    '`onClick` executes the update when the button is clicked.',
    'React re-renders the component to display the updated number.'
], <Counter/>, 'Interactive demonstration. The initial example output after three clicks is 3.'
        ), TDESCEOhtmlE(
            '2. useState with a String', 'A string state stores text information, such as names, messages, titles, and descriptions.',
            `const [name, setName] = useState('John');`, `import { useState } from 'react';\n
function Greeting() {
    const [name, setName] = useState('John');\n
    return (
        <div>
            <h1>Hello, {name}!</h1>\n
            <button onClick={() => setName('Michael')}>
                Change Name
            </button>
        </div>
    );
}\n
export default Greeting;`, [
    '`useState(\'John\')` assigns John as the initial state.',
    '`name` stores the current name.',
    '`setName(\'Michael\')` changes the state to Michael.',
    '`{name}` displays the current state inside JSX.'
], <Greeting/>, 'The example demonstrates how `useState` can change text displayed on a webpage.'
        ), TDESCEOhtmlE(
            '3. useState with a Boolean (Show and Hide)', 'A Boolean state stores either `true` or `false`. It is commonly used to control whether an element is displayed or hidden.',
            `const [isVisible, setIsVisible] = useState(false);`, `import { useState } from 'react';\n
function Toggle() {
    const [isVisible, setIsVisible] = useState(false);\n
    return (
        <div>
            <button onClick={() => setIsVisible(!isVisible)}>
                Toggle Message
            </button>\n
            {isVisible && <h2>Hello, React!</h2>}
        </div>
    );
}\n
export default Toggle;`, [
    '`useState(false)` initially sets the visibility to false.',
    '`isVisible` stores the Boolean value.',
    '`!isVisible` reverses the current Boolean value.',
    '`setIsVisible()` updates the state.',
    '`&&` conditionally displays the message when `isVisible` is true.'
], <Toggle/>, 'This example demonstrates how React can show and hide webpage elements using Boolean state.'
        ), TDESCEOhtmlE(
            '4. useState with an Input Field', 'A string state can store information entered by a user through an HTML input element. This is commonly called a **controlled input** because React state controls the input\'s displayed value.',
            `const [name, setName] = useState('');\n
<input
    value={name}
    onChange={(e) => setName(e.target.value)}
/>`, `import { useState } from 'react';\n
function NameInput() {\n
    const [name, setName] = useState('');\n
    return (
        <div>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
            />\n
            <h2>Your name is: {name}</h2>
        </div>
    );
}\n
export default NameInput;`, [
    '`useState(\'\')` initializes the input with an empty string.',
    '`value={name}` connects the input value to the state.',
    '`onChange` detects changes in the input.',
    '`e.target.value` retrieves the text entered by the user.',
    '`setName()` updates the state.',
    '`{name}` displays the updated text.'
], <NameInput/>, 'Every time the user types, React updates the state and displays the latest value.'
        ), TDESCEOhtmlE(
            '5. useState with an Object', 'An object state stores multiple related values in one state variable using key-value pairs.',
            `const [user, setUser] = useState({\n    name: 'John',\n    age: 20\n});`, `import { useState } from 'react';\n
function UserProfile() {\n
    const [user, setUser] = useState({
        name: 'John',
        age: 20
    });\n
    return (
        <div>
            <h2>Name: {user.name}</h2>
            <h2>Age: {user.age}</h2>\n
            <button onClick={() =>
                setUser({
                    ...user,
                    age: 21
                })
            }>
                Update Age
            </button>
        </div>
    );
}\n
export default UserProfile;`, [
    '`user` stores an object containing `name` and `age`.',
    '`user.name` accesses the name property.',
    '`user.age` accesses the age property.',
    '`setUser()` updates the object state.',
    '`...user` is the spread operator. It copies the existing object properties.',
    '`age: 21` replaces the previous age value.'
], <UserProfile/>, '**Important:** React state should not be directly mutated. Instead, create a new object using the spread operator and pass it to the setter function.'
        ), TDESCEOhtmlE(
            '6. useState with an Array', 'An array state stores multiple values in a single state variable. It is commonly used for lists, tasks, products, and other collections.',
            `const [items, setItems] = useState([]);`, `import { useState } from 'react';\n
function FruitList() {\n
    const [fruits, setFruits] = useState([
        'Apple',
        'Banana'
    ]);\n
    function addFruit() {
        setFruits([...fruits, 'Orange']);
    }\n
    return (
        <div>
            <h2>Fruit List</h2>

            <ul>
                {fruits.map((fruit, index) => (
                    <li key={index}>{fruit}</li>
                ))}
            </ul>

            <button onClick={addFruit}>
                Add Fruit
            </button>
        </div>
    );
}\n
export default FruitList;`, [
    '`fruits` stores an array of fruit names.',
    '`setFruits()` updates the array.',
    '`...fruits` copies the existing array elements.',
    '`\'Orange\'` adds another element.',
    '`map()` loops through the array to display each fruit.',
    '`key={index}` provides a key for each displayed list item.'
], <FruitList/>, 'The spread operator ensures that the existing array is not directly modified.'
        ), TDESCEOhtmlE(
            '7. useState with a Functional Updater', 'A functional updater is a way of updating state using its previous value. Instead of passing the new value directly, you pass a function that calculates the next state.',
            `setCount(previousCount => previousCount + 1);`, `import { useState } from 'react';\n
function Counter() {\n
    const [count, setCount] = useState(0);\n
    function increase() {
        setCount(prevCount => prevCount + 1);
    }\n
    return (
        <div>
            <h2>Count: {count}</h2>\n
            <button onClick={increase}>
                Increase
            </button>\n
            <button onClick={() => {
                increase();
                increase();
                increase();
            }}>
                Increase by 3
            </button>
        </div>
    );
}\n
export default Counter;`, [
    '`prevCount` represents the pending previous state.',
    '`prevCount + 1` calculates the next state.',
    '`setCount()` schedules the state update.',
    'Calling `increase()` three times queues three updates.'
], <Counter2/>, '**When should you use a functional updater?** Use it when the next state depends on the previous state, especially when multiple updates are queued together.'
        ), TDESCEOhtmlE(
            '8. useState with Multiple State Variables', 'React allows a component to declare multiple state variables by calling `useState()` more than once. Each state variable has its own setter function.',
            `const [name, setName] = useState('John');\n\nconst [age, setAge] = useState(20);\n\nconst [isStudent, setIsStudent] = useState(true);`, 
            `import { useState } from 'react';\n
function Student() {
    const [name, setName] = useState('John');
    const [age, setAge] = useState(20);
    const [isStudent, setIsStudent] = useState(true);\n
    return (
        <div>
            <h2>Name: {name}</h2>
            <h2>Age: {age}</h2>
            <h2>Student: {isStudent ? 'Yes' : 'No'}</h2>

            <button onClick={() => setAge(age + 1)}>
                Increase Age
            </button>

            <button onClick={() => setIsStudent(!isStudent)}>
                Change Student Status
            </button>
        </div>
    );
}\n
export default Student;`, [
    '`name` stores a string.',
    '`age` stores a number.',
    '`isStudent` stores a Boolean.',
    'Each state variable has an independent setter function.',
    'Updating one state variable does not require replacing the others.'
], <Student/>
        ), TDESCEOhtmlE(
            '9. useState with a Reset Function', 'A reset function restores a state variable to its original or designated initial value.',
            `setCount(0);`, `import { useState } from 'react';\n
function Counter() {
    const [count, setCount] = useState(0);\n
    return (
        <div>
            <h2>Count: {count}</h2>\n
            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>\n
            <button onClick={() => setCount(0)}>
                Reset
            </button>
        </div>
    );
}\n
export default Counter;`, [
    'The `setCount(0)` statement changes the current state back to zero, regardless of its previous value.',
], <Counter3/>
        )]
    }, {
        title: 'Different Initial State Data Types', definition: 'The `useState()` Hook can store different JavaScript data types.', table: {
            th: ['Data type', 'Syntax', 'Example initial value'], td: [
                ['Number', '`useState(0)`', '`0`'], ['String', "`useState('')`", "`''`"],
                ['Boolean', '`useState(false)`', '`false`'], ['Array', '`useState([])`', '`[]`'],
                ['Object', '`useState({})`', '`{}`'], ['Null', '`useState(null)`', '`null`'],
                ['Undefined', '`useState(undefined)`', '`undefined`']
            ]
        }, example: {
            codeExample: {code: `const [count, setCount] = useState(0);\n
const [name, setName] = useState('');\n
const [isOpen, setIsOpen] = useState(false);\n
const [fruits, setFruits] = useState([]);\n
const [user, setUser] = useState({});\n
const [selectedUser, setSelectedUser] = useState(null);`},
            explanation: 'The initial value determines the initial state and, in JavaScript projects using TypeScript, usually helps React\'s type definitions infer the state type.'
        }
    }, {
        title: 'Different Ways to Update useState', definition: 'There are two common ways to update state.', examples: [{
            description: 'A. Direct Value Update',
            syntax: {codeSyntax: `setCount(count + 1);`},
            codeExample: {code: `const [count, setCount] = useState(0);\n\nsetCount(5);`},
            outputExample: {description: 'Expected new state', outputHTML: `5`},
            explanation: 'A new value is passed directly to the setter function.'
        }, {
            description: 'B. Functional Update',
            syntax: {codeSyntax: `setCount(prevCount => prevCount + 1);`},
            codeExample: {code: `const [count, setCount] = useState(0);\n\nsetCount(prevCount => prevCount + 5);`},
            outputExample: {description: 'Expected new state', outputHTML: `5`},
            explanation: 'The setter receives a function that calculates the next value using the previous state.'
        }], table: {
            caption: 'Comparison', th: ['Direct update', 'Functional update'], td: [
                ['`setCount(count + 1)`', '`setCount(prev => prev + 1)`'],
                ["Uses the current render's state value.", 'Uses the pending previous state.'],
                ['Suitable for straightforward assignments.', 'Useful when the next state depends on the previous state.']
            ], explanation: 'Both approaches are valid. Choose the one that fits the update logic.'
        }
    }, {
        title: 'Lazy Initialization in useState', definitions: [
            'Lazy initialization allows React to calculate the initial state by passing a function instead of passing the calculated value directly.',
            'This is useful when creating the initial state requires an expensive calculation.'
        ], example: {
            syntax: {codeSyntax: `const [state, setState] = useState(() => initialValue);`}, 
            codeExample: {code: `import { useState } from 'react';\n
function TodoList() {
    const [todos, setTodos] = useState(() => {
        return ['Study React', 'Practice JavaScript'];
    });

    return (
        <div>
            <h2>My Tasks</h2>

            {todos.map((todo, index) => (
                <p key={index}>{todo}</p>
            ))}
        </div>
    );
}\n
export default TodoList;`, explanations: [
    '`useState()` receives an initializer function.',
    'React calls that function to obtain the initial state.',
    'React saves the resulting value for subsequent renders.',
    'The initializer is not called again on ordinary re-renders.'
]},
            outputExample: {outputCode: ``},
            explanation: 'In development Strict Mode, React may call initializer functions twice to help detect unintended side effects. Initializer functions should therefore be pure.'
        }
    }, {
        title: 'Rules of Using the useState Hook', definition: 'React Hooks have specific rules that developers must follow.', examples: [{
            description: 'Rule 1: Call useState at the top level of a component.', codeExamples: [
                {description: 'Correct', code: `function App() {
    const [count, setCount] = useState(0);

    return <h1>{count}</h1>;
}`},
                {description: 'Incorrect', code: `function App() {
    if (true) {
        const [count, setCount] = useState(0);
    }

    return <h1>Hello</h1>;
}`},
            ], explanation: 'Do not call Hooks inside conditions, loops, or nested functions. Call them at the top level of React components or custom Hooks.'
        }, {
            description: 'Rule 2: Do not call Hooks outside React components or custom Hooks.', codeExample: {description: 'Correct', code: `const [count, setCount] = useState(0);

function App() {
    return <h1>Hello</h1>;
}`},
            explanation: 'A Hook must be called from a valid React component or custom Hook.'
        }, {
            description: 'Rule 3: Do not modify state directly.', codeExamples: [
                {description: 'Correct', code: `setCount(count + 1);`},
                {description: 'Incorrect', code: `count = count + 1;`},
            ], explanation: 'Use the setter function to inform React about a state update.'
        }, {
            description: 'Rule 4: Do not expect state to change immediately in the current executing code.', codeExamples: [
                {code: `function handleClick() {
    setCount(count + 1);

    console.log(count);
}`},
                {description: 'If the current count is `0`, the console can still display', code: `0`, explanation: 'The updated state will be available during the next render.'},
            ], explanation: 'The setter schedules an update; it does not change the state variable in the already-running function.'
        }]
    }, {
        title: 'React useState Cheat Sheet', definition: 'This table summarizes the most important syntax patterns.', table: {
            th: ['Operation', 'Syntax'], td: [
                ['Import useState', "`import { useState } from 'react';`"], ['Declare state', '`const [count, setCount] = useState(0);`'], ['Number state', '`useState(0)`'],
                ['String state', "`useState('')`"], ['Boolean state', '`useState(false)`'], ['Array state', '`useState([])`'],
                ['Object state', '`useState({})`'], ['Update state', '`setCount(5)`'], ['Increment state', '`setCount(count + 1)`'],
                ['Decrement state', '`setCount(count - 1)`'], ['Functional update', '`setCount(prev => prev + 1)`'], ['Reset state', '`setCount(0)`'],
                ['Update object', '`setUser({...user, age: 21})`'], ['Update array', "`setItems([...items, 'New item'])`"], ['Access object property', '`user.name`'],
                ['Access array element', '`items[0]`'], ['Controlled input', '`value={name}`'], ['Handle input change', '`onChange={e => setName(e.target.value)}`']
            ]
        }
    }, {
        title: 'Common Errors When Using useState', example: {description: 'Important distinction', codeExamples: [
            {description: 'Incorrect', code: `<button onClick={setCount(count + 1)}>\n    Increase\n</button>`},
            {description: 'Correct', code: `<button onClick={() => setCount(count + 1)}>\n    Increase\n</button>`}
        ], explanation: 'The incorrect version calls the setter while rendering instead of waiting for a click. The correct version passes a function that React executes when the button is clicked.'}, table: {
            th: ['Error', 'Incorrect code', 'Correct code'], td: [
                ['Directly modifying state', '`count++`', '`setCount(count + 1)`'],
                ['Forgetting the import', '`useState(0)` without importing', "`import { useState } from 'react'`"],
                ['Calling Hook inside a condition', '`if (true) useState(0)`', 'Declare at component top level'],
                ['Mutating an object', '`user.age = 21`', '`setUser({...user, age: 21})`'],
                ['Mutating an array', "`items.push('Apple')`", "`setItems([...items, 'Apple'])`"],
                ['Incorrect event handler', '`onClick={setCount(count + 1)}`', '`onClick={() => setCount(count + 1)}`']
            ]
        }
    }, keyTakeways([
        '`useState` is a built-in React Hook.',
        'It allows functional components to remember information between renders.',
        'It returns two values: the current state and its setter function.',
        'Its basic syntax is `const [state, setState] = useState(initialState)`.',
        'State can store numbers, strings, Booleans, arrays, objects, and other JavaScript values.',
        'The setter function updates state and schedules a re-render.',
        'The functional updater is useful when the next value depends on the previous value.',
        'The spread operator is commonly used when updating objects and arrays.',
        'Hooks must be called at the top level of React components or custom Hooks.',
        'State should never be directly mutated.'
    ]), links([
        '[React – useState API Reference](https://react.dev/reference/react/useState?utm_source=chatgpt.com) — Official syntax, parameters, return values, examples, and troubleshooting.',
        '[React – State: A Component\'s Memory](https://react.dev/learn/state-a-components-memory?utm_source=chatgpt.com) — Explains how React stores state between renders.',
        '[React – Built-in Hooks](https://react.dev/reference/react/hooks?utm_source=chatgpt.com) — Overview of React\'s built-in Hooks.',
        '[React – Quick Start](https://react.dev/learn?utm_source=chatgpt.com) — Introduction to state and updating the screen.',
        '[React – Components and Hooks Must Be Pure](https://react.dev/reference/rules/components-and-hooks-must-be-pure?utm_source=chatgpt.com) — Explains state immutability and React rules.'
    ])
]
/*
Documentation basis: Official React documentation, react.dev. Examples use modern React functional components and JSX.

**Suggested next study topic:** React `useEffect()` Hook, including definitions, syntax, dependency arrays, lifecycle behavior, examples, outputs, and explanations.
*/