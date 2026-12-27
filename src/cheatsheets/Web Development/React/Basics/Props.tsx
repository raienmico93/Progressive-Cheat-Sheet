import { useState } from "react";
import { type Components } from "../../../../components/Documentation"
import { keyTakeways, links } from "../../../../components/Reusable";

export const ReactProps: Components[] = [{
    title: 'What are React Props?', definitions: [
        '**Props**, short for *properties*, are read-only data passed from one React component to another, usually from a parent component to a child component.',
        'Props allow components to communicate and share information. They make components reusable because the same component can display different content depending on the values it receives.',
        'For example, a parent component can pass a student\'s name, age, and course to a child component. The child component receives those values through props and displays them.',
        <>Main purposes of Props:<ul>
            <li>Pass data between components.</li>
            <li>Share information from parent components to child components.</li>
            <li>Make components reusable and customizable.</li>
            <li>Pass functions as callback props.</li>
            <li>Pass objects, arrays, strings, numbers, and Boolean values.</li>
            <li>Pass JSX content through the `children` prop.</li>
        </ul></>,
        'According to the official React documentation, props are the information passed to a JSX component, and they can contain different JavaScript values.'
    ], example: {
        syntax: {description: 'React props are passed to a component using JSX attributes.', codeSyntax: `<ChildComponent propName="value" />`},
        codeExample: {description: 'The child component receives the props through its function parameter', code: `function Student(props) {
    return <h1>Hello, {props.name}!</h1>;
}

function App() {
    return <Student name="Raien" />;
}

export default App;`, explanations: [
            '`Student` is the child component.',
            '`App` is the parent component.',
            '`name="Raien"` passes a prop named `name` with the value `Raien`.',
            '`props` receives the passed information.',
            '`props.name` accesses the value of the `name` property.',
            'React displays the resulting heading.'
        ]}, outputExample: {outputHTML: <h1>Hello, Raien!</h1>}
    }
}, {
    title: 'Components of React Props', definitions: [
        '**Parent Component** - Component that sends information to another component. ',
        '**Child Component ** - Component that receives information through props.',
        '**Props Object** - Object containing the properties passed to a component.',
        '**Prop Name** - Name used to identify a particular property.',
        '**Prop Value** - Information assigned to a prop.',
        '**JSX Attribute** - Syntax used to pass props to a component.',
        '**Destructuring** - JavaScript syntax used to extract properties from an object.',
        '**`children`** - Special prop that receives content placed between a component\'s opening and closing tags.'
    ], example: {
        description: 'Parent-to-child data flow',
        outputExamples: [{outputCode: `**Parent Component: App**
           |
           v
      \`name="Raien"\`
           |
           v
      Passes props
           |
           v
**Child Component: Student**
           |
           v
      \`props.name\``}, {outputCode: `Hello, Raien!`}],
        explanation: 'The parent component provides the data, the child component receives it through props, and React renders the result on the screen.'
    }
}, {
    title: 'Types of React Props', lists: [{
        title: 'A. String Props', definition: 'String props are used to pass text or character-based information from a parent component to a child component.', example: {
            syntax: {codeSyntax: `<ChildComponent name="value" />`},
            codeExample: {code: `function Student(props) {
    return <h2>Student Name: {props.name}</h2>;
}

function App() {
    return <Student name="Maria" />;
}

export default App;`, explanations: [
                '`name` is the prop name.',
                '`"Maria"` is the string value.',
                '`props.name` retrieves the string passed by the parent component.',
                'The child component displays the student\'s name.'
            ]}, outputExample: {outputHTML: <h2>Student Name: Maria</h2>}
        }
    }, {
        title: 'B. Number Props', definition: 'Number props are used to pass numerical values, such as age, quantity, price, or scores.', example: {
            syntax: {codeSyntax: `<ChildComponent age={20} />`},
            codeExample: {code: `function Student(props) {
    return <h2>Age: {props.age}</h2>;
}

function App() {
    return <Student age={20} />;
}

export default App;`, explanations: [
                '`age` is the prop name.',
                '`{20}` passes a JavaScript number.',
                'Curly braces allow JavaScript expressions and values to be used in JSX.',
                '`props.age` retrieves the number.'
            ]}, outputExample: {outputHTML: <h2>Age: 20</h2>}
        }
    }, {
        title: 'C. Boolean Props', definition: 'Boolean props are used to pass either `true` or `false` values to determine a component\'s behavior or displayed content.', example: {
            syntax: {codeSyntax: `<ChildComponent isActive={true} />`},
            codeExample: {code: `function Student(props) {
    return (
        <h2>
            {props.isActive ? "Active Student" : "Inactive Student"}
        </h2>
    );
}

function App() {
    return <Student isActive={true} />;
}

export default App;`, explanations: [
                '`isActive` is the prop name.',
                '`{true}` passes a Boolean value.',
                'The ternary operator checks whether the value is true or false.',
                'Since the value is `true`, React displays `Active Student`.'
            ]}, outputExample: {outputHTML: <h2>Active Student</h2>}
        }
    }, {
        title: 'D. Multiple Props', definition: 'Multiple props allow a parent component to pass several pieces of information to a child component at the same time.', example: {
            syntax: {codeSyntax: `<ChildComponent
    prop1="value1"
    prop2="value2"
    prop3={value3}
/>`},
            codeExample: {code: `function Student(props) {
    return (
        <div>
            <h2>Name: {props.name}</h2>
            <h2>Age: {props.age}</h2>
            <h2>Course: {props.course}</h2>
        </div>
    );
}

function App() {
    return (
        <Student
            name="John"
            age={20}
            course="BSIT"
        />
    );
}

export default App;`, explanations: [
                '`name`, `age`, and `course` are three different props.',
                'The parent component passes all three values.',
                'The child component retrieves each value using `props.propertyName`.',
                'Each prop is displayed separately.'
            ]}, outputExample: {outputHTML: <><h2>Name: Raien</h2><h2>Age: 20</h2><h2>Course: BSIT</h2></>}
        }
    }, {
        title: 'E. Props Destructuring', definition: 'Destructuring is a JavaScript feature that extracts individual properties from an object. In React, it allows developers to access props directly without repeatedly writing `props.propertyName`.', 
        examples: [{
            syntax: {codeSyntax: `function ChildComponent({ prop1, prop2 }) {
    return (
        <h2>{prop1} {prop2}</h2>
    );
}`},
            codeExample: {code: `function Student({ name, course }) {
    return (
        <div>
            <h2>Name: {name}</h2>
            <h2>Course: {course}</h2>
        </div>
    );
}

function App() {
    return (\n        <Student\n            name="Maria"\n            course="BSIT"\n        />\n    );
}

export default App;`, explanations: [
                '`{ name, course }` extracts the two properties from the props object.',
                '`name` directly accesses the student\'s name.',
                '`course` directly accesses the student\'s course.',
                'Destructuring makes the code shorter and easier to read.'
            ]}, outputExample: {outputHTML: <><h2>Name: Maria</h2><h2>Course: BSIT</h2></>}
        }, {
            codeExamples: [
                {description: 'Without destructuring', code: `function Student(props) {\n    return <h2>{props.name}</h2>;\n}`},
                {description: 'With destructuring', code: `function Student({ name }) {\n    return <h2>{name}</h2>;\n}`}
            ], explanation: 'Both produce the same output.'
        }]
    }, {
        title: 'F. Default Props', definition: 'Default props provide a fallback value when a parent component does not supply a particular prop or supplies `undefined`.', example: {
            syntax: {codeSyntax: `function ChildComponent({ propName = "default value" }) {\n    return <h2>{propName}</h2>;\n}`},
            codeExample: {code: `function Student({ name = "Unknown Student" }) {\n    return <h2>Name: {name}</h2>;\n}\n
function App() {\n    return <Student />;\n}\n\nexport default App;`, explanations: [
                '`name = "Unknown Student"` defines the default value.',
                'The parent component does not provide a `name` prop.',
                'React uses the default value when the component receives `undefined` for `name`.'
            ]}, outputExample: {outputHTML: <h2>Name: Unknown Student</h2>}, explanation: '**Important:** A default value does not replace `null`. If the parent passes `name={null}`, the value remains `null`.'
        }
    }, {
        title: 'G. Object Props', definition: 'Object props allow developers to pass multiple related pieces of information as a single JavaScript object.', example: {
            syntax: {codeSyntax: `<ChildComponent user={{ name: "John", age: 20 }} />`},
            codeExample: {code: `function Student({ student }) {
    return (
        <div>
            <h2>Name: {student.name}</h2>
            <h2>Age: {student.age}</h2>
        </div>
    );
}

function App() {
    const studentInfo = { name: "John", age: 20 };

    return <Student student={studentInfo} />;
}

export default App;`, explanations: [
                '`studentInfo` is a JavaScript object.',
                'It contains the `name` and `age` properties.',
                '`student={studentInfo}` passes the object to the child component.',
                '`student.name` and `student.age` access the object\'s properties.'
            ]}, outputExample: {outputHTML: <><h2>Name: Raien</h2><h2>Age: 20</h2></>}
        }
    }, {
        title: 'H. Array Props', definition: 'Array props allow developers to pass a collection of values from a parent component to a child component.', example: {
            syntax: {codeSyntax: `<ChildComponent items={["item1", "item2", "item3"]} />`},
            codeExample: {code: `function Subjects({ subjects }) {
    return (
        <ul>
            {subjects.map((subject, index) => (
                <li key={index}>{subject}</li>
            ))}
        </ul>
    );
}

function App() {
    const subjectList = ["Programming", "Database", "Networking"];

    return <Subjects subjects={subjectList} />;
}

export default App;`, explanations: [
                '`subjectList` stores an array of subjects.',
                '`subjects={subjectList}` passes the array to the child component.',
                '`map()` iterates through the array.',
                'Each subject is displayed as an individual list item.',
                '`key={index}` provides a key for each rendered list item. For real applications, stable unique IDs are generally preferable.'
            ]}, outputExample: {outputHTML: <><li>Programming</li><li>Database</li><li>Networking</li></>}
        }
    }, {
        title: 'I. Children Props', definitions: [
            'The `children` prop is a special React prop that receives content placed between the opening and closing tags of a component.',
            'It is commonly used to create reusable layouts, cards, containers, and wrapper components.'
        ], example: {
            syntax: {codeSyntax: `<ParentComponent>\n    Content goes here\n</ParentComponent>`},
            codeExample: {code: `function Card({ children }) {
    return (
        <div>
            <h2>Student Information</h2>
            {children}
        </div>
    );
}

function App() {
    return (
        <Card>
            <p>Name: John</p>
            <p>Course: BSIT</p>
        </Card>
    );
}

export default App;`, explanations: [
                '`Card` is the parent wrapper component.',
                '`children` receives the nested JSX content.',
                '`{children}` displays the content inside the card.',
                'The parent component can accept different content without changing the `Card` component itself.'
            ]}, outputExample: {outputHTML: <><h2>Student Information</h2><p>Name: John</p><p>Course: BSIT</p></>}
        }
    }, {
        title: 'J. Function Props', definitions: [
            'Function props allow a parent component to pass a function to a child component. The child can call that function to communicate an event or action back to the parent.',
            'This is also known as a callback prop.'
        ], example: {
            syntax: {codeSyntax: `<ChildComponent onAction={functionName} />`},
            codeExample: {code: `function Button({ onClick }) {
    return (\n        <button onClick={onClick}>\n            Click Me\n        </button>\n    );
}\n
function App() {
    function showMessage() {
        alert("Button clicked!");
    }\n
    return <Button onClick={showMessage} />;
}\n
export default App;`, explanations: [
                '`showMessage()` is defined in the parent component.', '`onClick={showMessage}` passes the function to the child.', 'The child receives it through `{ onClick }`.',
                'Clicking the button invokes the function.', 'The parent function displays the alert message.'
            ]}, outputExample: {outputHTML: <button onClick={() => alert("Button clicked!")}></button>}, 
            explanation: '**Important:** Pass the function reference as `onClick={showMessage}`, not `onClick={showMessage()}`, when you want it to execute only after the click.'
        }
    }, {
        title: 'K. Spread Props', definition: 'Spread props allow developers to pass multiple properties from an existing object to another component using the JavaScript spread syntax (`...`).', example: {
            syntax: {codeSyntax: `<ChildComponent {...propsObject} />`},
            codeExample: {code: `function Student({ name, age, course }) {
    return (
        <div>\n            <h2>{name}</h2>\n            <p>Age: {age}</p>\n            <p>Course: {course}</p>\n        </div>
    );
}\n
function App() {
    const studentInfo = {\n        name: "Maria",\n        age: 21,\n        course: "BSIT"\n    };\n
    return <Student {...studentInfo} />;
}

export default App;`, explanations: [
                '`studentInfo` contains three properties.',
                '`{...studentInfo}` spreads those properties into individual props.',
                'The child receives `name`, `age`, and `course`.',
                'The child component displays the values.'
            ]}, outputExample: {outputHTML: <><h2>Maria</h2><p>Age: 21</p><p>Course: BSIT</p></>},
            explanation: '**Note:** Use spread props when appropriate. Explicitly listing props can make component relationships easier to understand.'
        }
    }, ]
}, {
    title: 'React Props Syntax Cheat Sheet', table: {
        th: ['Type / Method', 'Syntax', 'Purpose'], td: [
            ['String', '`name="John"`', 'Pass text'],
            ['Number', '`age={20}`', 'Pass numbers'],
            ['Boolean', '`active={true}`', 'Pass true/false'],
            ['Multiple', '`name="John" age={20}`', 'Pass several values'],
            ['Destructuring', '`function User({name})`', 'Extract props'],
            ['Default', '`function User({name="Guest"})`', 'Set fallback value'],
            ['Object', '`user={userInfo}`', 'Pass an object'],
            ['Array', '`items={itemList}`', 'Pass an array'],
            ['Children', '`<Card>Content</Card>`', 'Pass nested JSX'],
            ['Function', '`onClick={handleClick}`', 'Pass a callback'],
            ['Spread', '`<User {...userInfo} />`', 'Forward object properties']
        ]
    }
}, {
    title: 'Complete React Props Example', definition: '**Scenario:** Create a simple student information system that displays student details using reusable React components.', 
    lists: [{
        header: 'Step 1: Create the child component', example: {
            description: '`Student.jsx`', codeExample: {code: `function Student({ name, age, course, year }) {
    return (
        <div>
            <h2>Student Information</h2>\n\n            <p>Name: {name}</p>\n            <p>Age: {age}</p>\n            <p>Course: {course}</p>\n            <p>Year Level: {year}</p>
        </div>
    );
}\n
export default Student;`, explanations: [
    '`Student` is the child component.',
    '`{ name, age, course, year }` receives four props.',
    'Each prop is displayed inside a paragraph element.',
    '`export default Student` allows the component to be imported into another file.'
]}}, 
    }, {
        header: 'Step 2: Create the parent component', example: {description: '`App.jsx`', codeExample: {code: `import Student from "./Student";\n
function App() {
    return (
        <div>
            <Student\n                name="John"\n                age={20}\n                course="BSIT"\n                year="2nd Year"\n            />\n
            <Student\n                name="Maria"\n                age={21}\n                course="BSCS"\n                year="3rd Year"\n            />
        </div>
    );
}

export default App;`, explanations: [
    '`App` is the parent component.',
    '`import Student from "./Student"` imports the child component.',
    'The first `Student` receives John\'s information.',
    'The second `Student` receives Maria\'s information.',
    'The same component is reused with different prop values.'
]}}, 
    }, {
        header: 'Step 3: Expected output', example: {description: '', outputExample: {outputHTML: <><h2>Student Information</h2>
<p>Name: John</p><p>Age: 20</p><p>Course: BSIT</p><p>Year Level: 2nd Year</p>
<p>Name: Maria</p><p>Age: 21</p><p>Course: BSCS</p><p>Year Level: 3rd Year</p>
        </>, explanations: [
            'The application displays two students using only one reusable `Student` component.',
            'The parent component supplies different information through props, while the child component determines how that information is displayed.',
            'This demonstrates one of the most important advantages of React props: **component reusability**.'
        ]}}, 
    }]
}, {
    title: 'Important Rules and Characteristics of React Props', lists: [{
        title: 'A. Props are Read-Only', definition: 'Props cannot be directly modified by the child component.', example: {
            codeExamples: [
                {description: 'Incorrect', code: `function Student({ name }) {
    name = "Maria";

    return <h2>{name}</h2>;
}`, explanation: 'Although JavaScript allows local variable reassignment in some situations, modifying the received prop is not the correct React practice.'},
                {description: 'Correct', code: `function Student({ name }) {
    return <h2>{name}</h2>;
}`, explanation: 'The child component should treat props as read-only. If information needs to change, the parent should provide new props, or the component should use state when managing its own changing data.'}
            ]
        }
    }, {
        title: 'B. Props Follow One-Way Data Flow', definition: 'Data normally flows from parent components to child components.', example: {
            outputExample: {outputCode: `Parent Component\n       |\n       | Passes props\n       v\nChild Component`, 
                explanation: 'A child receives information from its parent. To communicate an event back to the parent, a child can call a function passed through props.'},
        }
    }, {
        title: 'C. Props Make Components Reusable', definition: 'A component can be used multiple times with different prop values.', example: {
            codeExample: {code: `<Student name="John" />\n<Student name="Maria" />\n<Student name="Peter" />`, explanation: ''},
            outputExample: {outputHTML: <><h2>John</h2><h2>Maria</h2><h2>Peter</h2></>},
            explanation: 'The same `Student` component displays different names without requiring separate components for each student.'
        }
    }]
}, {
    title: 'Differences Between React Props and React State', definition: 'Props and State are both important concepts in React, but they serve different purposes.', table: {
        th: ['React Props', 'React State'], td: [
            ['Used to pass information between components.', "Used to manage a component's changing data."],
            ['Usually passed from parent to child.', 'Managed by the component itself.'],
            ["Read-only from the receiving component's perspective.", 'Updated using state setter functions.'],
            ['Changes when the parent provides new values.', 'Changes when the state setter is called.'],
            ['Helps make components reusable.', 'Helps make components interactive.']
        ]
    }, lists: [{examples: [{
        description: 'Props',
        codeExample: {code: `function Student({ name }) {\n    return <h2>{name}</h2>;\n}\n
function App() {\n    return <Student name="John" />;\n}`},
        outputExample: {outputHTML: <h2>John</h2>}
    }, {
        description: 'State',
        codeExample: {code: `import { useState } from "react";\n\nfunction Counter() {
    const [count, setCount] = useState(0);\n
    return (
        <div>
            <h2>{count}</h2>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}

export default Counter;`},
        outputExample: {outputHTML: <Counter/>}, explanations: [
            'Props receive information from another component.',
            'State stores information that can change over time.',
            '`useState(0)` initializes the counter to zero.',
            '`setCount()` updates the counter.',
            'React renders the updated value.'
        ]
    }]}]
}, keyTakeways([
    'Props stands for properties.',
    'Props allow components to communicate and share information.',
    'Props are normally passed from parent components to child components.',
    'Props are received through a component\'s function parameter.',
    'Props can contain strings, numbers, Boolean values, objects, arrays, functions, and JSX.',
    'Destructuring makes accessing props easier.',
    'Default values provide fallback values for missing or undefined props.',
    'The `children` prop receives nested JSX content.',
    'Spread syntax allows multiple properties to be passed from an object.',
    'Props are read-only and should not be directly modified.',
    'Props support component reusability.',
    'Callback props allow child components to communicate events to parent components.'
]), links([
    'Passing Props to a Component – React Documentation - https://react.dev/learn/passing-props-to-a-component?utm_source=chatgpt.com) — Covers passing props, destructuring, default values, spread syntax, and children.',
    'React Component Reference - https://react.dev/reference/react/Component?utm_source=chatgpt.com) — Explains component properties, including `this.props` in class components.',
    'Components and Props – Legacy React Documentation - https://legacy.reactjs.org/docs/components-and-props.html?utm_source=chatgpt.com) — Provides additional foundational explanations of components and props.'
])]
/*
Research note: Examples use modern React function components and JSX syntax. Class components are also supported, but function components are recommended for new React development.
**Recommended next study topic:** React State (`useState`) — its definitions, syntax, components, examples, outputs, and explanations. Understanding State alongside Props will help clarify how React applications pass information and manage changing data.
*/

function Counter() {
    const [count, setCount] = useState(0);
    return <div>
        <h2>{count}</h2>
        <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
}