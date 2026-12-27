import { type Components } from "../../../../components/Documentation"
import { keyTakeways, links } from "../../../../components/Reusable"

export const ReactLists: Components[] = [{
    title: 'What are React Lists?', definitions: [
        '**React Lists** are collections of similar elements or components displayed in a React application\'s user interface.',
        'They allow developers to display multiple pieces of data dynamically instead of manually writing individual HTML or JSX elements.',
        'React commonly uses JavaScript array methods, particularly `map()` and `filter()`, to create and display lists.',
        <>Examples of React Lists:<ul>
            <li>A list of student names.</li>
            <li>A list of products in an online store.</li>
            <li>A list of users in an application.</li>
            <li>A list of tasks in a to-do application.</li>
            <li>A list of comments or messages.</li>
        </ul></>,
        '**Purpose:** React Lists make it easier to display, organize, and manage multiple data items dynamically.'
    ]
}, {
    title: 'What are React Keys?', definitions: [
        '**React Keys** are special attributes assigned to elements or components rendered from a list. They help React identify which items have been added, removed, or changed.',
        'Keys allow React to keep track of individual elements when a list is updated or reordered.',
        '**Purpose:** Keys help React identify elements correctly and efficiently update the user interface when list data changes.',
        'According to the official React documentation, keys should be unique among their sibling elements and should remain stable between renders.'
    ]
}, {
    title: 'Basic React Lists Syntax using the `map()` Method', definitions: [
        'The JavaScript `map()` method creates a new array by applying a function to every element of an existing array.',
        'It is commonly used in React to convert array data into JSX elements.'
    ], example: {
        syntax: {codeSyntax: `arrayName.map((item) => {
    return (
        <element>
            {item}
        </element>
    );
});`, explanations: [
            '**`arrayName`** - Name of the array containing the data.', '**`map()`** - JavaScript method that processes each array element.',
            '**`item`** - Represents the current element being processed.', '**`=>`** - Arrow function that defines the operation.',
            '**`return`** - Returns the JSX element.', '**`<element>`** - JSX element to be generated for each item.',
            '**`{item}`** - Displays the current item\'s value inside JSX.'
        ]}, codeExample: {code: `function App() {
    const fruits = ["Apple", "Banana", "Mango"];\n
    return (
        <ul>
            {fruits.map((fruit) => (
                <li>{fruit}</li>
            ))}
        </ul>
    );
}\n
export default App;`, explanations: [
    '`fruits` is an array containing three fruit names.', '`map()` processes each fruit in the array.', '`fruit` represents the current fruit being processed.',
    '`<li>` creates a list item for every fruit.', '`<ul>` groups all generated list items into an unordered list.'
]}, 
        outputExample: {outputHTML: <ul><li>Apple</li><li>Banana</li><li>Mango</li></ul>},
        explanation: '**Important:** This example demonstrates list rendering, but it is missing React keys. A warning will appear in the browser console because each list item should have a unique `key` attribute.'
    }
}, {
    title: 'React Lists with Keys using the `key` Attribute', definition: 'The `key` attribute identifies each element in a list so React can distinguish one element from another.', example: {
        syntax: {codeSyntax: `arrayName.map((item) => (\n    <element key={item.id}>\n        {item.name}\n    </element>\n));`, explanations: [
            '**`arrayName`** - Array containing the data.', '**`map()`** - Generates JSX elements from the array.', '**`item`** - Current array element.',
            '**`key`** - Special React attribute used to identify the element.', '**`item.id`** - Unique identifier assigned to the current item.', '**`item.name`** - Data displayed inside the element.'
        ]}, codeExample: {code: `function App() {
    const fruits = [\n        { id: 1, name: "Apple" },\n        { id: 2, name: "Banana" },\n        { id: 3, name: "Mango" }\n    ];\n
    return (
        <ul>
            {fruits.map((fruit) => (\n                <li key={fruit.id}>\n                    {fruit.name}\n                </li>\n            ))}
        </ul>
    );
}\n
export default App;`, explanations: [
            'The `fruits` array contains objects.',
            'Each object has an `id` and a `name`.',
            '`map()` processes each object.',
            '`key={fruit.id}` assigns a unique key to each list item.',
            '`{fruit.name}` displays the fruit name.'
        ]}, 
        outputExample: {outputHTML: <ul><li>Apple</li><li>Banana</li><li>Mango</li></ul>}, explanations: [
            'React uses the IDs to identify individual list items when the list changes.',
            'Unlike ordinary HTML attributes, `key` is a special React attribute and is not automatically passed as a prop to the component.'
        ]
    }
}, {
    title: 'Common React List Methods and Syntaxes', lists: [{
        title: 'A. `map()` – Display All Items', definition: 'Creates a new array by transforming every element in the original array.', example: {
            syntax: {codeSyntax: `array.map((item) => (\n    <li key={item.id}>{item.name}</li>\n));`}, 
            codeExample: {code: `const students = ["John", "Mary", "Peter"];

function App() {
    return (
        <ul>
            {students.map((student, index) => (
                <li key={index}>{student}</li>
            ))}
        </ul>
    );
}`}, 
            outputExample: {outputHTML: <><li>John</li><li>Mary</li><li>Peter</li></>}, explanations: [
                'The `map()` method generates one list item for each student.',
                'Note: An array index can work as a key for a static list that never changes order or has items inserted or deleted. For dynamic lists, use stable IDs instead.'
            ]
        }
    }, {
        title: 'B. `filter()` – Display Selected Items', definition: 'The JavaScript `filter()` method creates a new array containing only elements that satisfy a specified condition.', example: {
            syntax: {codeSyntax: `array.filter((item) => condition);`}, 
            codeExample: {code: `function App() {
    const students = [
        { id: 1, name: "John", grade: 90 },
        { id: 2, name: "Mary", grade: 85 },
        { id: 3, name: "Peter", grade: 75 }
    ];

    const passedStudents = students.filter(
        (student) => student.grade >= 80
    );

    return (
        <ul>
            {passedStudents.map((student) => (
                <li key={student.id}>
                    {student.name}
                </li>
            ))}
        </ul>
    );
}

export default App;`, explanations: [
                'The `students` array contains three students and their grades.',
                '`filter()` checks whether each student\'s grade is at least 80.',
                'John and Mary satisfy the condition.',
                'Peter is excluded because his grade is below 80.',
                '`map()` displays the remaining students.',
                '`key={student.id}` uniquely identifies each displayed student.'
            ]}, outputExample: {outputHTML: <ul><li>John</li><li>Mary</li></ul>}
        }
    }, {
        title: 'C. `map()` with Arrow Function and Explicit Return', definition: 'An arrow function can use an explicit `return` statement to return JSX elements when its body uses curly braces.', 
        examples: [{
            syntax: {codeSyntax: `array.map((item) => {
    return (
        <li key={item.id}>
            {item.name}
        </li>
    );
});`}, 
            codeExample: {code: `function App() {
    const colors = ["Red", "Blue", "Green"];

    return (
        <ul>
            {colors.map((color, index) => {
                return (\n                    <li key={index}>\n                        {color}\n                    </li>\n                );
            })}
        </ul>
    );
}`, explanations: [
                '`{}` defines the arrow function\'s block body.',
                '`return` sends the JSX element back from the function.',
                'Each color becomes an individual list item.'
            ]}, outputExample: {outputHTML: <ul><li>Red</li><li>Blue</li><li>Green</li></ul>}
        }, {
            description: 'Important difference', codeExamples: [
                {description: 'Implicit return', code: `items.map(item => (\n    <li key={item.id}>{item.name}</li>\n));`},
                {description: 'Explicit return', code: `items.map(item => {\n    return <li key={item.id}>{item.name}</li>;\n});`}
            ], explanation: 'Both syntaxes produce the same result.'
        }]
    }, {
        title: 'D. `key` with Database IDs', definition: 'Uses a unique identifier from a database or data source as the key for each list element.', example: {
            syntax: {codeSyntax: `<li key={item.id}>\n    {item.name}\n</li>`}, 
            codeExample: {code: `const products = [
    { id: 101, name: "Laptop" },
    { id: 102, name: "Keyboard" },
    { id: 103, name: "Mouse" }
];

function App() {
    return (
        <ul>
            {products.map((product) => (
                <li key={product.id}>
                    {product.name}
                </li>
            ))}
        </ul>
    );
}`}, 
            outputExample: {outputHTML: <ul><li>Laptop</li><li>Keyboard</li><li>Mouse</li></ul>}, explanations: [
                'Each product has a unique ID. React uses that ID as the key to distinguish each product from the others.',
                'This is the recommended approach when working with database records.'
            ]
        }
    }, {
        title: 'E. Rendering a Separate List Component', definition: 'A list can be organized into reusable React components to make code easier to maintain and understand.', example: {
            syntax: {codeSyntax: `function Item({ data }) {\n    return <li>{data.name}</li>;\n}\n
function App() {
    return (
        <ul>\n            {items.map(item => (\n                <Item key={item.id} data={item} />\n            ))}\n        </ul>
    );
}`}, 
            codeExample: {code: `function Student({ name }) {
    return <li>{name}</li>;
}

function App() {
    const students = [
        { id: 1, name: "John" },
        { id: 2, name: "Mary" },
        { id: 3, name: "Peter" }
    ];

    return (
        <ul>
            {students.map((student) => (
                <Student
                    key={student.id}
                    name={student.name}
                />
            ))}
        </ul>
    );
}

export default App;`, explanations: [
                '`Student` is a reusable component.',
                '`name` is a prop passed to the Student component.',
                '`map()` creates a Student component for every student.',
                '`key={student.id}` gives each component a unique identity.',
                'The Student component displays the name.'
            ]}, outputExample: {outputHTML: <ul><li>John</li><li>Mary</li><li>Peter</li></ul>},
            explanation: 'Notice that `key` and `name` have different purposes: `key` is for React\'s internal identification, while `name` is passed to the component as a prop.'
        }
    }, {
        title: 'F. Rendering Multiple Elements with `Fragment`', definitions: [
            'A React Fragment groups multiple elements without adding an unnecessary HTML element to the DOM.',
            'When rendering multiple elements per list item, use the explicit `Fragment` component if you need to assign a key.'
        ], example: {
            syntax: {codeSyntax: `import { Fragment } from "react";

array.map((item) => (
    <Fragment key={item.id}>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
    </Fragment>
));`}, 
            codeExample: {code: `import { Fragment } from "react";

function App() {
    const students = [
        { id: 1, name: "John", course: "BSIT" },
        { id: 2, name: "Mary", course: "BSCS" }
    ];

    return (
        <div>
            {students.map((student) => (
                <Fragment key={student.id}>
                    <h3>{student.name}</h3>
                    <p>{student.course}</p>
                </Fragment>
            ))}
        </div>
    );
}

export default App;`, explanations: [
                '`Fragment` groups the heading and paragraph.', '`key={student.id}` identifies each group.', 'The heading displays the student\'s name.',
                'The paragraph displays the student\'s course.', 'The Fragment does not create an additional HTML wrapper element.'
            ]}, outputExample: {outputHTML: <><div><h3>John</h3><p>BSIT</p></div><div><h3>Mary</h3><p>BSCS</p></div></>}
        }
    }]
}, {
    title: 'Rules and Best Practices for React Keys', definition: 'React keys must follow certain rules to ensure correct list rendering.', table: {
        th: ['Rule', 'Explanation'], td: [
            ['Unique among siblings', 'Each item in the same list should have a distinct key.'],
            ['Stable', 'A key should remain the same between renders for the same item.'],
            ['Use database IDs', 'Database IDs are usually suitable because they identify individual records.'],
            ['Avoid random keys', 'Do not use `Math.random()` to generate keys while rendering.'],
            ['Avoid array indexes for dynamic lists', 'Index keys can cause incorrect item identity when items are inserted, deleted, or reordered.'],
            ['Keys are not props', 'React does not automatically pass the key to the component.']
        ]
    }, lists: [{examples: [{
        description: 'Correct Use of Keys', codeExample: {code: `const fruits = [
    { id: 1, name: "Apple" },
    { id: 2, name: "Banana" },
    { id: 3, name: "Mango" }
];

function App() {
    return (
        <ul>
            {fruits.map((fruit) => (
                <li key={fruit.id}>
                    {fruit.name}
                </li>
            ))}
        </ul>
    );
}`},
        outputExample: {outputHTML: <ul><li>Apple</li><li>Banana</li><li>Mango</li></ul>},
        explanation: 'Each fruit has a unique and stable ID. React can identify each item correctly.'
    }, {
        description: 'Incorrect Use of Keys', codeExample: {code: `function App() {
    const fruits = ["Apple", "Banana", "Mango"];

    return (
        <ul>
            {fruits.map((fruit) => (
                <li key={Math.random()}>
                    {fruit}
                </li>
            ))}
        </ul>
    );
}`},
        outputExample: {outputHTML: <ul><li>Apple</li><li>Banana</li><li>Mango</li></ul>}, explanations: [
            'Although the displayed output appears correct, `Math.random()` generates new keys every time the component renders.',
            'This causes React to treat the list items as new elements, potentially recreating components and losing their internal state.',
            '**Correction:** Use stable identifiers instead of randomly generated keys.'
        ]
    }, {
        description: 'Missing Key', codeExample: {code: `function App() {
    const fruits = ["Apple", "Banana", "Mango"];

    return (
        <ul>
            {fruits.map((fruit) => (
                <li>{fruit}</li>
            ))}
        </ul>
    );
}`},
        outputExamples: [
            {outputHTML: <ul><li>Apple</li><li>Banana</li><li>Mango</li></ul>},
            {outputCode: `Warning: Each child in a list\nshould have a unique "key" prop.`}
        ], explanation: 'React can still display the list, but it warns that each list item needs a unique key.'
    }]}]
}, {
    title: 'React Lists and Keys Syntax Summary', definition: 'This table serves as a quick reference when developing React applications.', table: {
        th: ['Method / Attribute', 'Syntax', 'Purpose'], td: [
            ['`map()`', '`array.map(item => ...)`', 'Display all array items'],
            ['`filter()`', '`array.filter(item => condition)`', 'Select specific items'],
            ['`key`', '`key={item.id}`', 'Identify list elements'],
            ['`item.id`', '`item.id`', "Access an item's unique ID"],
            ['`item.name`', '`item.name`', "Access an item's name"],
            ['`index`', '`(item, index)`', "Access the item's array position"],
            ['`Fragment`', '`<Fragment key={item.id}>`', 'Group multiple elements without an extra DOM wrapper'],
            ['`return`', '`return <li>...</li>`', 'Return JSX from an arrow function'],
            ['Arrow function', '`(item) => (...)`', 'Define the operation for each item']
        ]
    }
}, {
    title: 'Complete React Lists and Keys Example', definition: '**Scenario:** Create a student list that displays each student\'s name, course, and year level.', 
    lists: [{
        header: 'Step 1: Create the data', example: {codeExample: {code: `const students = [
    { id: 1, name: "John",  course: "BSIT", year: 1 },
    { id: 2, name: "Mary",  course: "BSCS", year: 2 },
    { id: 3, name: "Peter", course: "BSIT", year: 3 }
];`}}
    }, {
        header: 'Step 2: Create the React component', example: {codeExample: {code: `function App() {
    return (
        <div>
            <h1>Student Information</h1>\n
            <ul>
                {students.map((student) => (
                    <li key={student.id}>
                        <h3>{student.name}</h3>
                        <p>Course: {student.course}</p>
                        <p>Year: {student.year}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}\n\nexport default App;`}, explanations: [
    'The `students` array stores three student objects.',
    'Each object contains an ID, name, course, and year.',
    'The `App()` function defines the main React component.',
    '`map()` iterates through the student objects.',
    '`key={student.id}` assigns a unique key to each student.',
    '`{student.name}` displays the student\'s name.',
    '`{student.course}` displays the student\'s course.',
    '`{student.year}` displays the student\'s year level.',
    '`export default App` allows the component to be imported into another file.'
]}
    }, {
        header: 'Step 3: Expected output', example: {outputExample: {outputHTML: <><h1>Student Information</h1>
        <ul>
            {[ { id: 1, name: "John",  course: "BSIT", year: 1 }, 
               { id: 2, name: "Mary",  course: "BSCS", year: 2 }, 
               { id: 3, name: "Peter", course: "BSIT", year: 3 }].map((student) => (
                <li key={student.id}>
                    <h3>{student.name}</h3>
                    <p>Course: {student.course}</p>
                    <p>Year: {student.year}</p>
                </li>
            ))}
        </ul></>}, explanation: '**Result:** React dynamically generates three student information entries using one reusable list-rendering structure.'}
    }]
}, {
    title: 'Differences Between React Lists and React Keys', table: {
        th: ['React Lists', 'React Keys'], td: [
            ['Determine what items should be displayed.', 'Help React identify which displayed item is which.'],
            ['Collections of elements or components.', 'Special attributes assigned to list elements.'], 
            ['Used to display multiple items.', 'Used to identify individual items.'],
            ['Commonly implemented using `map()`.', 'Commonly implemented using `key={item.id}`.'],
            ['Displays data dynamically.', 'Helps React track changes in the list.'],
            ['Example: List of students.', 'Example: Unique ID of each student.']
        ]
    }
}, keyTakeways([
    'React Lists display multiple elements or components from an array.',
    'The `map()` method converts array elements into JSX elements.',
    'The `filter()` method selects elements that satisfy a condition.',
    'React Keys identify individual elements in a list.',
    'The `key` attribute should have a unique value among sibling elements.',
    'Database IDs are generally the best choice for keys.',
    'Avoid using randomly generated keys.',
    'Avoid array indexes as keys when working with dynamic lists.',
    'Keys are not automatically passed as component props.',
    'Fragments allow multiple elements to be grouped without adding an extra DOM element.'
]), links([
    'React – Rendering Lists - https://react.dev/learn/rendering-lists?utm_source=chatgpt.com — Covers `map()`, `filter()`, keys, and list rendering.',
    'React – Describing the UI - https://react.dev/learn/describing-the-ui?utm_source=chatgpt.com — Explains how React components and lists describe user interfaces.',
    'React – Quick Start - https://react.dev/learn?utm_source=chatgpt.com — Introduces components, JSX, and rendering lists.',
    'React – Preserving and Resetting State - https://react.dev/learn/preserving-and-resetting-state?utm_source=chatgpt.com — Explains how keys affect component identity and state.',
])]
/*
Documentation reference: React's official documentation, react.dev.
**Suggested next study topic:** React Conditional Rendering — including definitions, syntax, components, examples, expected outputs, and explanations. This complements React Lists and Keys because it teaches how to display elements depending on specific conditions.
*/