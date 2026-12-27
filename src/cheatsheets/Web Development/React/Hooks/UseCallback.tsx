import { type Components } from "../../../../components/Documentation"

export const ReactUseCallback: Components[] = [
  {
    title: "React useCallback",
    definitions: [
      "useCallback is a React Hook that returns a memoized version of a callback function. It helps optimize performance by preventing unnecessary re-creation of functions on every render, especially when those functions are passed as props to child components that rely on reference equality to avoid re-rendering.",
      "useCallback is a built-in React Hook that accepts a function and an array of dependencies. It returns a memoized version of the callback that only changes if one of the dependencies has changed. This is useful when passing callbacks to optimized child components that use React.memo or shouldComponentUpdate, as it ensures referential equality across renders unless dependencies change.",
      "Imagine you have a function inside your component that you pass down to a child. By default, every time your component renders, that function gets recreated, even if it does the same thing. This can cause the child to re-render unnecessarily. useCallback remembers the function and gives you the same one back unless something important (a dependency) changes."
    ],
    lists: [
      // ---------------------------------------
      // CORE CONCEPT 1: Basic useCallback Hook
      // ---------------------------------------
      {
        title: "Basic useCallback Hook",
        definitions: [
          "The basic usage of useCallback to create a memoized callback function that is stable across renders unless its dependencies change.",
          "useCallback(fn, deps) returns a memoized version of fn. It takes two arguments: the callback function and an array of dependencies. React stores the function and returns the same reference on subsequent renders as long as the dependencies are the same (using Object.is comparison). If a dependency changes, a new function is returned.",
          "You write `const memoizedCallback = useCallback(() => { doSomething(); }, [dependency]);`. This tells React: 'Remember this function. Only give me a new one if `dependency` changes.' Otherwise, keep giving me the same function from last time."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Basic useCallback syntax",
                  code: `import React, { useCallback } from 'react';

function Parent() {
  const handleClick = useCallback(() => {
    console.log('Button clicked');
  }, []); // Empty deps: callback never changes

  return <Child onClick={handleClick} />;
}`,
                  explanations: [
                    "Import useCallback from React.",
                    "Define a callback function inside useCallback.",
                    "The second argument is an empty array, meaning the function is created once and never changes.",
                    "The returned function `handleClick` is stable across renders.",
                    "Pass it to Child component; if Child is memoized, it won't re-render due to this prop."
                  ]
                },
                {
                  description: "useCallback with dependencies",
                  code: `const [count, setCount] = useState(0);
const increment = useCallback(() => {
  setCount(prev => prev + 1);
}, []); // No deps, safe because setCount is stable

const logCount = useCallback(() => {
  console.log(count);
}, [count]); // Depends on count, recreated when count changes`,
                  explanations: [
                    "`increment` uses functional update so it doesn't need count in deps; it's stable.",
                    "`logCount` uses count directly, so count is a dependency; the callback changes when count changes.",
                    "This ensures logCount always has the latest count."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Stable callback for a memoized child button",
                codeExample: {
                  code: `import React, { useState, useCallback, memo } from 'react';

const MemoizedButton = memo(({ onClick, label }) => {
  console.log('MemoizedButton rendered');
  return <button onClick={onClick}>{label}</button>;
});

function Parent() {
  const [count, setCount] = useState(0);
  const [otherState, setOtherState] = useState('');

  // Without useCallback, this function would be new on every Parent render
  const handleClick = useCallback(() => {
    setCount(prev => prev + 1);
  }, []); // Stable because setCount is stable

  return (
    <div>
      <p>Count: {count}</p>
      <MemoizedButton onClick={handleClick} label="Increment" />
      <input value={otherState} onChange={e => setOtherState(e.target.value)} />
    </div>
  );
}`,
                  explanations: [
                    "MemoizedButton is wrapped in React.memo, so it only re-renders if its props change.",
                    "handleClick is memoized with useCallback and empty deps, so its reference never changes.",
                    "When Parent re-renders due to typing in input (otherState), handleClick remains the same, so MemoizedButton does not re-render.",
                    "Without useCallback, handleClick would be a new function, causing MemoizedButton to re-render on every Parent render."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <p>Count: 0</p>
  <button>Increment</button>
  <input value="">
</div>`,
                  explanations: [
                    "Initial render: MemoizedButton logs 'rendered' once.",
                    "Typing in input updates otherState and re-renders Parent, but MemoizedButton does not log again because onClick prop unchanged.",
                    "Clicking Increment updates count, re-renders Parent, but MemoizedButton still does not re-render because onClick unchanged.",
                    "The console log only appears on initial mount."
                  ]
                }
              },
              {
                description: "Callback with dependency recreated when count changes",
                codeExample: {
                  code: `import React, { useState, useCallback } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  const logCount = useCallback(() => {
    console.log('Current count:', count);
  }, [count]); // Recreated when count changes

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(prev => prev + 1)}>Increment</button>
      <button onClick={logCount}>Log Count</button>
    </div>
  );
}`,
                  explanations: [
                    "logCount depends on count, so useCallback recreates the function whenever count changes.",
                    "When count is updated, the new logCount has the latest count in its closure.",
                    "The 'Log Count' button always uses the current logCount, so it logs the correct count.",
                    "If we had used empty deps, logCount would always log the initial count (0)."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <p>Count: 0</p>
  <button>Increment</button>
  <button>Log Count</button>
</div>`,
                  explanations: [
                    "Clicking 'Log Count' logs the current count.",
                    "If count is 0, it logs 0; after increment to 1, clicking logs 1.",
                    "This ensures the callback always has fresh data."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Passing event handlers to memoized list items or buttons.",
              "Providing stable callbacks to third-party components that use shallow prop comparison.",
              "Using callbacks in useEffect dependency arrays to avoid effect re-runs.",
              "Preventing unnecessary re-renders of expensive child components.",
              "When a function is used in multiple places and should remain referentially equal across renders."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Omitting the dependency array leading to function recreated every render",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const handleClick = useCallback(() => {
  console.log('Clicked');
}); // No deps array -> function recreated every render`,
                    explanation: "Without a dependency array, useCallback behaves like a normal function definition: it returns a new function on every render, defeating the purpose."
                  },
                  {
                    description: 'Correct',
                    code: `const handleClick = useCallback(() => {
  console.log('Clicked');
}, []);`,
                    explanation: "Provide an empty array if no dependencies, or list all dependencies."
                  }
                ]
              },
              {
                description: "Missing dependencies causing stale closure",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const [count, setCount] = useState(0);
const logCount = useCallback(() => {
  console.log(count);
}, []); // Missing count in deps -> stale count`,
                    explanation: "The callback captures the initial count (0) and will always log 0, even after count changes, because the function is not recreated."
                  },
                  {
                    description: 'Correct',
                    code: `const logCount = useCallback(() => {
  console.log(count);
}, [count]);`,
                    explanation: "Include count in deps so the function updates when count changes."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useCallback - https://react.dev/reference/react/useCallback",
              "React: Passing Functions to Components - https://react.dev/learn/passing-functions-to-components",
              "React: useMemo vs useCallback - https://react.dev/reference/react/useCallback#usecallback-vs-usememo"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 2: Memoizing Callback Functions
      // ---------------------------------------
      {
        title: "Memoizing Callback Functions",
        definitions: [
          "Memoizing callbacks is the practice of using useCallback to cache function definitions so that the same function reference is returned between renders unless dependencies change, preventing unnecessary re-creations.",
          "Memoization in the context of useCallback means storing the function object internally in React's hook state and returning it on subsequent renders if the dependency array hasn't changed (using Object.is). This avoids allocating a new function object each render, which can reduce memory churn and, more importantly, maintain referential equality for child components.",
          "Think of memoization as a sticky note. You write a function on a sticky note and stick it on your desk. Next time you need the same function, you just look at the sticky note instead of writing a new one. You only rewrite it if something important (a dependency) changes."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Basic memoization pattern",
                  code: `const memoizedFn = useCallback((arg) => {
  // function body
}, [dep1, dep2]);`,
                  explanations: [
                    "Pass the function as first argument.",
                    "List all dependencies that affect the function's closure.",
                    "The returned memoizedFn will remain the same between renders if deps are unchanged."
                  ]
                },
                {
                  description: "Using useCallback with named function",
                  code: `function handleEvent(event) {
  // logic
}
const memoizedHandleEvent = useCallback(handleEvent, [dependency]);`,
                  explanations: [
                    "You can pass a named function instead of an inline arrow function.",
                    "Still need to provide a dependency array.",
                    "The function reference is memoized."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Memoizing a function that depends on props",
                codeExample: {
                  code: `import React, { useCallback, memo } from 'react';

const MemoizedChild = memo(({ onAction }) => {
  console.log('Child rendered');
  return <button onClick={() => onAction('clicked')}>Click me</button>;
});

function Parent({ userId }) {
  const handleAction = useCallback((action) => {
    console.log(\`User \${userId} performed \${action}\`);
  }, [userId]); // Recreate only when userId changes

  return <MemoizedChild onAction={handleAction} />;
}`,
                  explanations: [
                    "handleAction depends on userId prop.",
                    "If userId changes, handleAction is recreated and passed to MemoizedChild, causing it to re-render.",
                    "If userId remains the same, handleAction is stable, and MemoizedChild does not re-render when Parent re-renders for other reasons.",
                    "This is a common pattern to avoid unnecessary child re-renders."
                  ]
                },
                outputExample: {
                  outputHTML: `<button>Click me</button>`,
                  explanations: [
                    "On initial mount, 'Child rendered' logged.",
                    "If parent re-renders with same userId, no new log.",
                    "If userId changes, new log appears."
                  ]
                }
              },
              {
                description: "Memoizing a callback used in useEffect",
                codeExample: {
                  code: `import React, { useState, useCallback, useEffect } from 'react';

function SearchComponent() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const fetchResults = useCallback(async () => {
    const response = await fetch(\`/api/search?q=\${query}\`);
    const data = await response.json();
    setResults(data);
  }, [query]); // Recreated when query changes

  useEffect(() => {
    fetchResults();
  }, [fetchResults]); // Effect runs when fetchResults changes

  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} />
      <ul>
        {results.map(r => <li key={r.id}>{r.name}</li>)}
      </ul>
    </div>
  );
}`,
                  explanations: [
                    "fetchResults is memoized with query as dependency.",
                    "When query changes, fetchResults is recreated, and the effect runs because fetchResults is a dependency.",
                    "This pattern ensures the effect runs only when the query changes, not on every render.",
                    "Without useCallback, fetchResults would be new every render, causing the effect to run every render (potentially infinite loop if it sets state)."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <input value="">
  <ul></ul>
</div>`,
                  explanations: [
                    "Initially list empty.",
                    "Typing in input updates query, triggers new fetchResults and effect, eventually updating results list."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Stabilizing event handlers for memoized list items in a virtualized list.",
              "Preventing infinite loops in effects that depend on callbacks.",
              "Passing stable callbacks to expensive child components that use React.memo.",
              "Using callbacks as dependencies in useMemo or other hooks.",
              "Optimizing performance in large forms where callbacks are passed to many inputs."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Stale closure due to missing dependency",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const [count, setCount] = useState(0);
const logCount = useCallback(() => {
  console.log(count);
}, []); // count missing`,
                    explanation: "The function captures count from initial render and never updates, causing stale data."
                  },
                  {
                    description: 'Correct',
                    code: `const logCount = useCallback(() => {
  console.log(count);
}, [count]);`,
                    explanation: "Include count in dependencies."
                  }
                ]
              },
              {
                description: "Including unstable object/function dependencies causing callback to change every render",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const handleClick = useCallback(() => {
  onClick();
}, [onClick]); // If onClick is not memoized, it changes every render`,
                    explanation: "If the parent passes a new onClick function each render, the dependency array sees a new reference, so handleClick is recreated every render."
                  },
                  {
                    description: 'Correct',
                    code: `// Parent should memoize onClick with useCallback, or you can omit it if not needed.
// Or use a ref to hold latest onClick, but that's an advanced pattern.`,
                    explanation: "Ensure dependencies are stable by memoizing them upstream or restructuring."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useCallback - https://react.dev/reference/react/useCallback",
              "React: When to useMemo and useCallback - https://react.dev/learn/you-might-not-need-an-effect#memoizing-functions",
              "React: Passing Functions to Components - https://react.dev/learn/passing-functions-to-components"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 3: Dependency Array in useCallback
      // ---------------------------------------
      {
        title: "Dependency Array in useCallback",
        definitions: [
          "The dependency array is the second argument to useCallback that specifies which values the memoized function depends on. The function is recreated only when any of these dependencies change between renders.",
          "The dependency array is an array of values that the callback closure captures. React compares each element of this array between renders using Object.is. If any element has changed, the memoized callback is invalidated and a new function is created. An empty array means the callback is created once and never changes.",
          "Think of the dependency array as a list of ingredients for your function. If any ingredient changes, you need to make a new function. If all ingredients stay the same, you can keep using the old function. It’s like a recipe: the list tells React when to redo the function."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Callback with multiple dependencies",
                  code: `const [a, setA] = useState(0);
const [b, setB] = useState(0);

const sum = useCallback(() => a + b, [a, b]);`,
                  explanations: [
                    "The callback depends on both a and b.",
                    "Whenever either a or b changes, the function is recreated.",
                    "This ensures the function always computes the correct sum."
                  ]
                },
                {
                  description: "Using functional update to avoid state dependency",
                  code: `const increment = useCallback(() => {
  setCount(prev => prev + 1);
}, []); // No count dependency because setCount is stable and we use functional update`,
                  explanations: [
                    "The callback doesn't directly use count, only setCount.",
                    "Using functional update eliminates the need to include count in deps.",
                    "The function remains stable even as count changes."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Effect of object dependency on callback stability",
                codeExample: {
                  code: `import React, { useState, useCallback } from 'react';

function Component() {
  const [config, setConfig] = useState({ threshold: 10 });

  const process = useCallback(() => {
    console.log('Threshold:', config.threshold);
  }, [config]); // config is object, changes reference on setConfig

  return (
    <div>
      <button onClick={() => setConfig({ threshold: 20 })}>Change Config</button>
      <button onClick={() => setConfig(prev => ({ ...prev }))}>New Object</button>
    </div>
  );
}`,
                  explanations: [
                    "Even if config object contents don't change semantically, creating a new object with same values will change its reference.",
                    "If setConfig is called with a new object, process callback is recreated.",
                    "To avoid this, you could memoize config with useMemo or use primitive threshold directly."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <button>Change Config</button>
  <button>New Object</button>
</div>`,
                  explanations: [
                    "Clicking either button changes config reference, causing process callback to be recreated.",
                    "This may be desired if threshold changes, but 'New Object' with same threshold still recreates due to new reference."
                  ]
                }
              },
              {
                description: "Using callback with context value",
                codeExample: {
                  code: `import React, { useContext, useCallback } from 'react';
const ThemeContext = React.createContext('light');

function ThemedButton() {
  const theme = useContext(ThemeContext);

  const handleClick = useCallback(() => {
    console.log('Button clicked in', theme, 'theme');
  }, [theme]); // Include theme in deps

  return <button onClick={handleClick}>Click me</button>;
}`,
                  explanations: [
                    "The callback uses theme from context.",
                    "Including theme ensures the callback is recreated when theme changes, so it logs the correct theme."
                  ]
                },
                outputExample: {
                  outputHTML: `<button>Click me</button>`,
                  explanations: [
                    "Clicking logs current theme.",
                    "If theme changes, the callback updates and logs new theme on next click."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Including a user ID in a fetch callback so it uses the latest ID.",
              "Depending on a filter value that changes the callback's behavior.",
              "Using context values (like locale) that affect the callback's logic.",
              "Avoiding stale state in callbacks that are used in effects or event handlers.",
              "Optimizing by using functional updates to keep deps minimal."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Missing dependencies causing stale closure",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const [user, setUser] = useState(null);
const showUser = useCallback(() => {
  console.log(user.name);
}, []); // user missing`,
                    explanation: "The function always logs the initial user (null), even after user is set, because the closure is stale."
                  },
                  {
                    description: 'Correct',
                    code: `const showUser = useCallback(() => {
  console.log(user.name);
}, [user]);`,
                    explanation: "Include user in deps so function updates."
                  }
                ]
              },
              {
                description: "Including a dependency that changes every render causing constant re-creation",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const [count, setCount] = useState(0);
const handleClick = useCallback(() => {
  setCount(count + 1);
}, [count, setCount]); // setCount stable, but count changes every update`,
                    explanation: "Although setCount is stable, including it is unnecessary but harmless. However, including count causes the callback to change on every count change, which may be intended, but if the callback is passed to a memoized child, it will cause re-render each time count changes. Could be optimized with functional update."
                  },
                  {
                    description: 'Correct',
                    code: `const handleClick = useCallback(() => {
  setCount(prev => prev + 1);
}, []);`,
                    explanation: "Use functional update to avoid count dependency, making the callback stable."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useCallback - https://react.dev/reference/react/useCallback",
              "React: Specifying Reactive Dependencies - https://react.dev/learn/synchronizing-with-effects#specifying-reactive-dependencies",
              "ESLint Plugin React Hooks - https://www.npmjs.com/package/eslint-plugin-react-hooks"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 4: useCallback with React.memo
      // ---------------------------------------
      {
        title: "useCallback with React.memo",
        definitions: [
          "Combining useCallback and React.memo to optimize re-renders: React.memo prevents a component from re-rendering if its props are shallowly equal, and useCallback ensures that function props maintain referential equality when dependencies are unchanged.",
          "React.memo is a higher-order component that memoizes a component, re-rendering it only when its props change (using shallow comparison). For function props to remain equal between renders, they must be referentially stable. useCallback provides this stability by returning the same function reference unless its dependencies change. Together, they prevent unnecessary child re-renders.",
          "If you have a child component that only re-renders when its props change, you can wrap it with React.memo. But if a prop is a function, that function is new every parent render unless you use useCallback. So useCallback 'freezes' the function, and React.memo then sees the same prop and skips re-rendering the child."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Basic pattern with React.memo and useCallback",
                  code: `import React, { useState, useCallback, memo } from 'react';

const MemoizedButton = memo(({ onClick, children }) => {
  console.log('Button rendered');
  return <button onClick={onClick}>{children}</button>;
});

function Parent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  const increment = useCallback(() => {
    setCount(prev => prev + 1);
  }, []); // stable

  return (
    <div>
      <p>Count: {count}</p>
      <MemoizedButton onClick={increment}>Increment</MemoizedButton>
      <input value={text} onChange={e => setText(e.target.value)} />
    </div>
  );
}`,
                  explanations: [
                    "MemoizedButton is wrapped in React.memo.",
                    "increment is memoized with useCallback and empty deps, so its reference never changes.",
                    "When Parent re-renders due to text input change, increment remains same, so MemoizedButton does not re-render (no new log).",
                    "This demonstrates how the two hooks work together."
                  ]
                },
                {
                  description: "Using useCallback with dependency and React.memo",
                  code: `const handleSubmit = useCallback(() => {
  submitForm(formData);
}, [formData]);

<MemoizedSubmitButton onSubmit={handleSubmit} />`,
                  explanations: [
                    "handleSubmit depends on formData; it changes when formData changes.",
                    "If formData is stable across renders (e.g., memoized), then handleSubmit remains stable, and MemoizedSubmitButton won't re-render unnecessarily."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Optimized list of buttons",
                codeExample: {
                  code: `import React, { useState, useCallback, memo } from 'react';

const ListItem = memo(({ item, onRemove }) => {
  console.log('ListItem rendered', item.id);
  return (
    <li>
      {item.name}
      <button onClick={() => onRemove(item.id)}>Remove</button>
    </li>
  );
});

function List() {
  const [items, setItems] = useState([
    { id: 1, name: 'Apple' },
    { id: 2, name: 'Banana' },
    { id: 3, name: 'Cherry' }
  ]);
  const [filter, setFilter] = useState('');

  const handleRemove = useCallback((id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  }, []); // stable

  const filteredItems = items.filter(item =>
    item.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <input value={filter} onChange={e => setFilter(e.target.value)} placeholder="Filter" />
      <ul>
        {filteredItems.map(item => (
          <ListItem key={item.id} item={item} onRemove={handleRemove} />
        ))}
      </ul>
    </div>
  );
}`,
                  explanations: [
                    "ListItem is memoized; it re-renders only if item object or onRemove function changes.",
                    "handleRemove is stable because it uses setItems (stable) and no deps.",
                    "When filter changes, List re-renders, filteredItems may change, but item objects for existing items are same references (since we don't recreate them), and onRemove is same, so those ListItems do not re-render.",
                    "Only if an item is removed or added do the relevant ListItems re-render.",
                    "This significantly reduces re-renders in large lists."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <input placeholder="Filter" value="">
  <ul>
    <li>Apple <button>Remove</button></li>
    <li>Banana <button>Remove</button></li>
    <li>Cherry <button>Remove</button></li>
  </ul>
</div>`,
                  explanations: [
                    "On initial render, all three ListItems log.",
                    "Typing in filter input updates filter state, causing List to re-render, but ListItems do not log again because props unchanged.",
                    "Clicking Remove on an item removes it; remaining items still don't re-render (only the removed one disappears)."
                  ]
                }
              },
              {
                description: "Parent with frequent state updates but stable callback",
                codeExample: {
                  code: `import React, { useState, useCallback, memo } from 'react';

const ExpensiveChild = memo(({ onAction }) => {
  console.log('ExpensiveChild rendered');
  // Simulate expensive render
  for (let i = 0; i < 1000000; i++) {}
  return <button onClick={() => onAction('action')}>Action</button>;
});

function Parent() {
  const [tick, setTick] = useState(0);
  const [other, setOther] = useState('');

  const stableAction = useCallback((msg) => {
    console.log(msg);
  }, []); // stable

  return (
    <div>
      <p>Tick: {tick}</p>
      <button onClick={() => setTick(prev => prev + 1)}>Update Tick</button>
      <input value={other} onChange={e => setOther(e.target.value)} />
      <ExpensiveChild onAction={stableAction} />
    </div>
  );
}`,
                  explanations: [
                    "ExpensiveChild is memoized and does heavy work on render.",
                    "stableAction is memoized, so its reference never changes.",
                    "When tick updates, Parent re-renders, but ExpensiveChild does not re-render because its only prop (onAction) is unchanged.",
                    "This avoids the expensive render on every tick update.",
                    "Without useCallback, ExpensiveChild would re-render every tick, causing lag."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <p>Tick: 0</p>
  <button>Update Tick</button>
  <input value="">
  <button>Action</button>
</div>`,
                  explanations: [
                    "Initial render: ExpensiveChild logs once.",
                    "Clicking 'Update Tick' updates tick, Parent re-renders, but ExpensiveChild does not log again.",
                    "Typing in input similarly does not cause ExpensiveChild re-render."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Optimizing a large table where each row has action buttons.",
              "Preventing re-render of expensive chart or visualization components when unrelated state changes.",
              "Infinite scrolling lists where each item has stable callbacks.",
              "Toolbar buttons that trigger actions but shouldn't re-render on every keystroke in a search field.",
              "Components using third-party libraries that rely on prop stability."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Forgetting to wrap child with React.memo, so useCallback provides no re-render benefit",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `// Child not memoized
const Child = ({ onClick }) => <button onClick={onClick}>Click</button>;
// Parent uses useCallback but Child still re-renders on every parent render because no memo.`,
                    explanation: "useCallback only stabilizes function reference, but without React.memo, the child component will re-render regardless of prop changes."
                  },
                  {
                    description: 'Correct',
                    code: `const Child = memo(({ onClick }) => <button onClick={onClick}>Click</button>);
// Now useCallback helps prevent re-renders.`,
                    explanation: "Wrap child with memo to take advantage of stable props."
                  }
                ]
              },
              {
                description: "Other props not stable, causing child to re-render anyway",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const MemoizedChild = memo(({ data, onAction }) => { ... });
// Parent passes new data object every render, so even if onAction stable, data changes -> child re-renders.`,
                    explanation: "React.memo checks all props; if any prop changes (new reference), the child re-renders."
                  },
                  {
                    description: 'Correct',
                    code: `// Memoize data with useMemo, or pass primitive values instead of object.`,
                    explanation: "Ensure all props are referentially stable to fully prevent re-renders."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - React.memo - https://react.dev/reference/react/memo",
              "React Official Documentation - useCallback - https://react.dev/reference/react/useCallback",
              "React: Preventing Re-renders with React.memo - https://react.dev/learn/preventing-rerenders-with-reactmemo"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 5: useCallback vs useMemo
      // ---------------------------------------
      {
        title: "useCallback vs useMemo",
        definitions: [
          "useCallback and useMemo are both memoization hooks, but useCallback memoizes a function reference, while useMemo memoizes the result of a function. They are often interchangeable for functions but serve different purposes.",
          "useCallback(fn, deps) is equivalent to useMemo(() => fn, deps). It returns the memoized function itself. useMemo returns the computed value from a function, and if the function returns a function, then useMemo can also be used to memoize functions, but useCallback is more explicit and readable for this purpose.",
          "useCallback is for remembering a function so you can pass it around. useMemo is for remembering a value so you don't have to recalculate it. If you have a function that you don't want to recreate, useCallback. If you have an expensive calculation that you don't want to redo, useMemo."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "useCallback for function",
                  code: `const memoizedFn = useCallback(() => {
  // function body
}, [deps]);`,
                  explanations: [
                    "Returns the function itself, memoized.",
                    "Used when you need a stable function reference."
                  ]
                },
                {
                  description: "useMemo for value",
                  code: `const memoizedValue = useMemo(() => {
  return expensiveComputation(a, b);
}, [a, b]);`,
                  explanations: [
                    "Calls the function and caches the result.",
                    "Used when you want to avoid recalculating a value."
                  ]
                },
                {
                  description: "useMemo for function (equivalent to useCallback)",
                  code: `const memoizedFn = useMemo(() => () => {
  // function body
}, [deps]);`,
                  explanations: [
                    "This returns a function, but it's less clear than useCallback.",
                    "Prefer useCallback for functions."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Using useCallback for stable callback",
                codeExample: {
                  code: `const handleClick = useCallback(() => {
  console.log('clicked');
}, []);`,
                  explanations: [
                    "Returns a stable function.",
                    "Pass to memoized child."
                  ]
                },
                outputExample: {
                  outputHTML: `N/A (no UI)`,
                  explanations: ["This is just a code snippet; no output."]
                }
              },
              {
                description: "Using useMemo for expensive calculation",
                codeExample: {
                  code: `const [a, b] = [10, 20];
const sum = useMemo(() => {
  console.log('Calculating sum');
  return a + b;
}, [a, b]);`,
                  explanations: [
                    "Caches the sum; recomputes only when a or b changes.",
                    "The console log runs only when deps change."
                  ]
                },
                outputExample: {
                  outputHTML: `N/A (no UI)`,
                  explanations: ["Logs 'Calculating sum' on initial and when a/b change."]
                }
              },
              {
                description: "Using useMemo to memoize a function (not recommended)",
                codeExample: {
                  code: `const handleClick = useMemo(() => () => {
  console.log('clicked');
}, []);`,
                  explanations: [
                    "This returns a stable function, but useCallback is clearer.",
                    "Prefer useCallback for functions."
                  ]
                },
                outputExample: {
                  outputHTML: `N/A (no UI)`,
                  explanations: ["Works but not idiomatic."]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Use useCallback when passing event handlers to memoized children.",
              "Use useMemo when computing derived data like filtered lists, formatted strings, or expensive calculations.",
              "When a function both computes and returns a value, useMemo may be used if the function is invoked immediately, but if you need to pass the function itself, useCallback."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Using useMemo to memoize a function leading to less readable code",
                codeExamples: [
                  {
                    description: 'Incorrect (stylistically)',
                    code: `const handleClick = useMemo(() => () => {
  console.log('clicked');
}, []);`,
                    explanation: "Works but is less clear. Use useCallback for functions."
                  },
                  {
                    description: 'Correct',
                    code: `const handleClick = useCallback(() => {
  console.log('clicked');
}, []);`,
                    explanation: "Clearer and idiomatic."
                  }
                ]
              },
              {
                description: "Using useCallback for a value, causing a function to be returned instead of value",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const sum = useCallback(() => a + b, [a, b]); // sum is a function, not a number`,
                    explanation: "If you intended to cache the sum value, useCallback returns a function, so sum would be a function that needs to be called, not the sum itself."
                  },
                  {
                    description: 'Correct',
                    code: `const sum = useMemo(() => a + b, [a, b]);`,
                    explanation: "Use useMemo to cache the computed value."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useCallback - https://react.dev/reference/react/useCallback",
              "React Official Documentation - useMemo - https://react.dev/reference/react/useMemo",
              "React: useCallback vs useMemo - https://react.dev/reference/react/useCallback#usecallback-vs-usememo"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 6: Common Pitfalls and Best Practices
      // ---------------------------------------
      {
        title: "Common Pitfalls and Best Practices",
        definitions: [
          "This section covers common mistakes developers make with useCallback and provides guidance on how to use it effectively without over-optimizing or causing bugs.",
          "useCallback can be misused, leading to stale closures, unnecessary re-renders, or code complexity. Best practices include accurate dependency arrays, not overusing the hook, and combining it with React.memo appropriately.",
          "Learning to use useCallback is like learning to use a power tool. It's very useful when used correctly, but if you use it wrongly (like forgetting dependencies), you might end up with bugs. This section gives you tips to avoid those mistakes."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Correct dependency array",
                  code: `const handleEvent = useCallback((arg) => {
  console.log(count, arg);
}, [count]);`,
                  explanations: [
                    "count is included because it's used inside.",
                    "If count changes, function recreated."
                  ]
                },
                {
                  description: "Using functional update to avoid dependency",
                  code: `const increment = useCallback(() => {
  setCount(prev => prev + 1);
}, []);`,
                  explanations: [
                    "No count dependency because we use functional update.",
                    "Stable function."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Overusing useCallback unnecessarily",
                codeExample: {
                  code: `function SimpleComponent() {
  const handleClick = useCallback(() => {
    console.log('click');
  }, []); // No memoized child, not needed
  return <button onClick={handleClick}>Click</button>;
}`,
                  explanations: [
                    "This useCallback provides no benefit because the button is not memoized and the function is not used in other hooks.",
                    "It adds unnecessary complexity."
                  ]
                },
                outputExample: {
                  outputHTML: `<button>Click</button>`,
                  explanations: ["No performance gain."]
                }
              },
              {
                description: "Correct use with memoized child",
                codeExample: {
                  code: `const MemoizedButton = memo(({ onClick }) => <button onClick={onClick}>Click</button>);

function Parent() {
  const [count, setCount] = useState(0);
  const handleClick = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);
  return <MemoizedButton onClick={handleClick} />;
}`,
                  explanations: [
                    "Now useCallback helps prevent re-render of MemoizedButton."
                  ]
                },
                outputExample: {
                  outputHTML: `<button>Click</button>`,
                  explanations: ["MemoizedButton only re-renders when onClick changes, which is never."]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Avoiding stale closures in callbacks used in timers or intervals.",
              "Preventing re-render of list items with action buttons.",
              "Stabilizing callbacks for third-party components that rely on reference equality.",
              "When using callbacks in useEffect dependencies to avoid effect loops.",
              "Any scenario where a function identity matters for performance."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Stale closure due to missing dependency",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const [count, setCount] = useState(0);
const log = useCallback(() => console.log(count), []); // count missing`,
                    explanation: "log always prints initial count."
                  },
                  {
                    description: 'Correct',
                    code: `const log = useCallback(() => console.log(count), [count]);`,
                    explanation: "Include count."
                  }
                ]
              },
              {
                description: "Using useCallback everywhere leading to code bloat",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `// Every function wrapped with useCallback even if not needed
const handleA = useCallback(() => {}, []);
const handleB = useCallback(() => {}, []);`,
                    explanation: "Overuse adds noise and may not improve performance."
                  },
                  {
                    description: 'Correct',
                    code: `// Only use when there's a memoized child or hook dependency`,
                    explanation: "Be selective."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useCallback - https://react.dev/reference/react/useCallback",
              "React: You Might Not Need an Effect - https://react.dev/learn/you-might-not-need-an-effect",
              "React: Passing Functions to Components - https://react.dev/learn/passing-functions-to-components"
            ]
          }
        ]
      }
    ]
  }
]/*[
    {
        title: 'What is useCallback?', definitions: [
            `useCallback is a React Hook that caches (memoizes) a function definition between re-renders.`,
            `Crucial Distinction: useCallback does not stop a function from running.`,
            `It prevents React from instantiating a new function reference in memory on every render, preserving identity equality (===).`
        ], example: {
            syntax: {
                codeSyntax: `const cachedFn = useCallback(fn, dependencies);`,
                explanations: [
                    <><strong>fn</strong> (Function): The function definition you want to cache across renders.</>,
                    <><strong>dependencies</strong> (Array): Reactive values (props, state, variables declared in body) referenced inside `fn`.</>,
                    'Returns: On initial render, returns `fn`. On subsequent renders, returns the **same** function reference if `dependencies` haven\'t changed, or a **new** function reference if any dependency changed.'
                ]
            }
        }
    }, {
        title: 'Key Use Cases & Examples', lists: [
            {
                title: 'Example 1: Preventing Unnecessary Child Re-renders (`React.memo`)', definitions: [
                    `Without \`useCallback\`, every time a parent component re-renders, it creates a brand-new function instance.`,
                    `If passed as a prop, child components wrapped in \`React.memo\` will re-render anyway because \`fnOld !== fnNew\`.`
                ], example: {
                    codeExample: {
                        code: `import React, { useState, useCallback } from 'react';\n
// Memoized child component
const FilterButton = React.memo(({ onClick, label }) => {
    console.log(\`Rendered button: $\{label}\`);
    return <button onClick={onClick}>{label}</button>;
});\n
export function ProductList() {
    const [count, setCount] = useState(0);
    const [theme, setTheme] = useState('light');
  
    // Caching the handler so its memory reference remains stable
    const handleFilter = useCallback(() => {\n        console.log('Filtering items...');\n    }, []); // Empty deps: reference NEVER changes after mount\n
    return (
        <div className={theme}>
            <button onClick={() => setCount(c => c + 1)}>
                Re-render Parent (Count: {count})
            </button>
            <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
                Toggle Theme
            </button>
      
            {/* FilterButton only stays memoized if handleFilter maintains reference /}
            <FilterButton onClick={handleFilter} label="Apply Filter" />
        </div>
    );
}`
                    },
                    explanations: [
                        <><strong>React.memo(FilterButton)</strong>: Directs React to shallowly compare incoming props and skip rendering `FilterButton` if props haven't changed.</>,
                        <><strong>useCallback({`() => { ... }, []`})</strong>: Creates `handleFilter` once during mount. Because the dependency array `[]` is empty, React returns the exact same function reference on every re-render.</>,
                        <><strong>Parent re-renders (`count` or `theme` changes)</strong>: `handleFilter` maintains reference equality (`oldHandleFilter === newHandleFilter`).</>,
                        <><strong>Result</strong>: `FilterButton` skips re-rendering entirely when `count` or `theme` changes.</>,
                    ]
                }
            }, {
                title: 'Example 2: Preventing Infinite Loops in `useEffect`', definitions: [
                    'If a function defined in a component body is added to a `useEffect` dependency array, omitting `useCallback` will cause an infinite render loop.',
                ], example: {
                    codeExample: {
                        code: `import React, { useState, useEffect, useCallback } from 'react';

export function UserProfile({ userId }) {
    const [user, setUser] = useState(null);
  
    // 1. Wrap the async function with useCallback
    const fetchUserData = useCallback(async () => {
        const response = await fetch(\`https://api.example.com/users/$\{userId}\`);
        const data = await response.json();
        setUser(data);
    }, [userId]); // Only recreated when \`userId\` changes
  
    // 2. Safely list fetchUserData in useEffect dependencies
    useEffect(() => {
        fetchUserData();
    }, [fetchUserData]);
  
    return <div>{user ? \`Name: $\{user.name}\` : 'Loading...'}</div>;
}`
                    },
                    explanations: [
                        <><strong>fetchUserData = useCallback(..., [userId])</strong>: The function is memoized and only recreated when `userId` changes.</>,
                        <><strong>useEffect(..., [fetchUserData])</strong>: `fetchUserData` is listed as a dependency of `useEffect`.</>,
                        <><strong>Flow</strong>: <ul>
                            <li><strong>Initial render</strong>: {'`fetchUserData` is created -> `useEffect` runs -> data fetched.'}</li>
                            <li><strong>Component re-renders (for unrelated state)</strong>: {'`fetchUserData` keeps its existing reference -> `useEffect` skips execution.'}</li>
                            <li><strong>`userId` prop changes</strong>: {'`useCallback` creates a new function reference $\rightarrow$ `useEffect` detects the change and fetches fresh data.'}</li>
                        </ul></>,
                    ]
                }
            }, {
                title: 'Example 3: Updating State Without Recreating Callbacks', definitions: [
                    `If your callback needs current state to compute next state, passing that state into the dependency array forces the callback to recreate often.`,
                    `You can avoid this using a **functional state update**.`
                ], example: {
                    codeExample: {
                        code: `import React, { useState, useCallback } from 'react';

export function TodoTracker() {
    const [todos, setTodos] = useState([]);
  
    // ❌ Suboptimal: Needs \`todos\` in deps -> recreated whenever todos array changes
    // const addTodo = useCallback((text) => {
    //     setTodos([...todos, text]);
    // }, [todos]);
  
    // ✅ Optimized: Uses functional update -> empty deps -> reference stays identical
    const addTodo = useCallback((text) => {
        setTodos((prevTodos) => [...prevTodos, text]);
    }, []);
  
    return <TodoInput onAdd={addTodo} />;
}`
                    },
                    explanations: [
                        <><strong>setTodos(prevTodos &gt; ...)</strong>: React provides the current state (`prevTodos`) directly inside the updater function.</>,
                        <><strong>`[]` Dependency Array</strong>: Because we no longer read `todos` directly inside `addTodo`, we don't list it in dependencies.</>,
                        <><strong>Result</strong>: `addTodo` maintains a stable reference across the entire lifecycle of the component.</>
                    ]
                }
            }, 
        ]
    }
]


## When to Use vs. Skip

| Scenario | Use `useCallback`? | Why? |
| --- | --- | --- |
| Passing functions to `React.memo` children | **Yes** | Keeps props strictly equal, preserving child memoization. |
| Function is a dependency in `useEffect` or `useMemo` | **Yes** | Prevents infinite loops and unintended trigger cycles. |
| Creating a custom hook that returns functions | **Yes** | Allows consumers of your hook to use those functions in their own dependency arrays safely. |
| Standard JSX elements (`<button onClick={...}>`) | **No** | Native DOM elements don't care about reference equality; `useCallback` adds overhead without benefit. |
| Functions with no dependent memoization downstream | **No** | Garbage collection for non-memoized inline functions is faster than allocating React hooks. |

---

## Summary Checklist

* `useCallback(fn, deps)` is identical to `useMemo(() => fn, deps)`.
* Always include every state variable, prop, or reactive value used inside the function in the dependency array.
* Don't wrap every function in `useCallback` by default — only use it when reference stability actively solves a performance issue or loop bug.
*/