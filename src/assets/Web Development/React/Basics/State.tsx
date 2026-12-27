import { type Components } from "../../../../components/Documentation"

export const ReactState: Components[] = [
    {
                    title: "What is React State?",
                    definitions: [
                        <span><strong>State</strong> is a built-in React object used to store and manage data that can change over time within a component.</span>,
                        <span>When state changes, React <strong>automatically re-renders the component</strong> to reflect the updated data in the UI.</span>,
                        <span>In modern React, state is commonly handled using the useState Hook in functional components.</span>,
                        <span>State is local to a <strong>component</strong> (unless lifted/shared)</span>
                    ],
                }, {
                    title: "Key Characteristics of State",
                    definitions: [
                        `Managed inside a component`, 
                        `Can change over time`, 
                        `Triggers re-render when updated`, 
                        `Cannot be modified directly`
                    ],
                }, {
                    title: "Basic Example (useState)",
                    example: {
                        codeExample: {
                            code: `import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}`
                        },
                        explanations: [
                            `useState(0) → initializes state with 0`,
                            `count → current value`,
                            `setCount → function to update it`,
                            `setCount(count + 1) updates state. React re-renders UI with new value`
                        ],
                    }
                }, {
                    title: "Key Rules of State",
                    lists: [
                        {
                        title: `1. State Updates are Asynchronous`,
                        example: {
                            isTwoCols: true,
                            codeExamples: [
                                {
                                    description: 'Invalid: Direct Mutation',
                                    code: `setCount(count + 1);\nsetCount(count + 1);`,
                                    explanation: `❌ Might not increment twice`
                                }, {
                                    description: 'Valid: Using Setter Arrow Function',
                                    code: `setCount(prev => prev + 1);\nsetCount(prev => prev + 1);`,
                                    explanation: `✔ Guarantees correct updates`
                                }
                            ],
                            explanation: `This ensures correct updates, especially with rapid or multiple updates.`
                        }
                    }, {
                        title: `2. Never Mutate State Directly`,
                        examples: [
                            {
                                isTwoCols: true,
                                codeExamples: [
                                    {
                                        description: 'Invalid',
                                        code: `count = count + 1;`,
                                    }, {
                                        description: 'Valid',
                                        code: `setCount(count + 1);`,
                                    }
                                ]
                            }, {
                                isTwoCols: true,
                                codeExamples: [
                                    {
                                        description: 'Invalid',
                                        code: `user.name = "John";`,
                                    }, {
                                        description: 'Valid',
                                        code: `setUser({ ...user, name: "John" });`,
                                    }
                                ]
                            }
                        ]
                    }, {
                        title: `State Causes Re-render`,
                        definition: `React updates UI automatically`,
                        example: {codeExample: {code: `setCount(5);`}}
                    }
                    ]
                }, {
                    title: "Updating Different Types of State",
                    lists: [
                    {
                        title: 'Numbers',
                        example: {
                            codeExample: {
                                code: `const [count, setCount] = useState(0);

return (
  <div>
    <p>Count: {count}</p>
    <button onClick={() => setCount(count + 1)}>
      Increment
    </button>
  </div>
);`
                            }
                        }
                    }, {
                        title: 'Strings',
                        example: {
                            codeExample: {
                                code: `const [name, setName] = useState("Guest");

return (
  <>
    <p>Hello, {name}</p>
    <button onClick={() => setName("Alex")}>
      Change Name
    </button>
  </>
);`
                            }
                        }
                    }, {
                        title: 'Objects',
                        definition: `Spread operator (...) keeps existing values. Only the updated property is changed.`,
                        example: {
                            codeExample: {
                                code: `const [user, setUser] = useState({ name: "Sam", age: 20 });

return (
  <>
    <p>{user.name} - {user.age}</p>
    <button onClick={() => setUser({ ...user, age: user.age + 1 })}>
      Increase Age
    </button>
  </>
);
`
                            }
                        }
                    }, {
                        title: 'Arrays',
                        definition: `Arrays in state must be updated immutably. Avoid modifying arrays directly with push().`,
                        example: {
                            codeExample: {
                                code: `const [todos, setTodos] = useState([]);

return (
  <ul>
    {todos.map((todo, index) => <li key={index}>{todo}</li>)}
    <button onClick={() => setTodos([...todos, "New Task"])}>Add</button>
  </ul>
);
`
                            }
                        }
                    }
                ]
                }, {
                    title: "Multiple State Variables",
                    definition: `Keeps logic simple and readable`,
                    example: {
                        codeExample: {
                            code: `const [name, setName] = useState("");\nconst [age, setAge] = useState(0);`
                        }
                    }
                }, {
                    title: "Derived State (Avoid Storing If You Can)",
                    definition: `Don’t store what you can compute`,
                    example: {
                        codeExamples: [
                            {
                                description: `❌ Bad:`,
                                code: `const [fullName, setFullName] = useState("");`
                            }, {
                                description: `✅ Better:`,
                                code: `const fullName = firstName + " " + lastName;`
                            }
                        ]
                    }
                }, {
                    title: "Lifting State Up",
                    definition: `Move state to the closest common parent component when multiple components need it.. `,
                    example: {
                        codeExample: {
                            code: `function Parent() {
  const [value, setValue] = useState("");

  return <Child value={value} setValue={setValue} />;
}`
                        },explanation: `Used when multiple components need to share the same state.`
                    }
                }, {
                    title: "Controlled Components",
                    definition: `Form inputs whose value is controlled by React state. `,
                    example: {
                        codeExample: {
                            code: `function Parent() {
  const [text, setText] = useState("");

return (
  <>
    <input 
      value={text} 
      onChange={e => setText(e.target.value)} 
    />
    <p>{text}</p>
  </>
)
}`
                        },
                        explanation: `React becomes the single source of truth for form data.`
                    }
                }, {
                    title: "Lazy Initialization",
                    definition: `Runs only once (on initial render)`,
                    example: {
                        codeExample: {
                            code: `const [value, setValue] = useState(() => {
  return expensiveCalculation();
});`
                        }
                    }
                }, {
                    title: "Conditional State Updates",
                    definition: `Update state only if a condition is met. Prevents unnecessary or invalid updates. `,
                    example: {
                        codeExample: {
                            code: `if (count < 10) setCount(count + 1);`
                        }
                    }
                }, {
                    title: `Common Mistakes`,
                    definitions: [
                        `Modifying state directly`,
                        `Forgetting to import useState`,
                        `Expecting state to update immediately`
                    ]
                }, {
                    title: "State vs Props",
                    table: {
                        equalWidth: true,
                        th: ['Feature', 'State', 'Props'],
                        td: [
                            ['Owned by', 'Passed to component', 'Managed inside component (Parent)'],
                            ['Mutable','Immutable (Read-only)', 'Mutable (Can be updated)'],
                            ['Usage','Used for data flow', 'Used for interactivity']
                        ]
                    }
                }
]