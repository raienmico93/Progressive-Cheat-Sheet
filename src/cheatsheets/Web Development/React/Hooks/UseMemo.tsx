import { type Components } from "../../../../components/Documentation"

export const ReactUseMemo: Components[] = [
  {
    title: "React useMemo",
    definitions: [
      "useMemo is a React Hook that memoizes the result of a computation, returning a cached value and only recalculating it when its dependencies change. This optimizes performance by avoiding expensive recalculations on every render.",
      "useMemo is a built-in React Hook that accepts a function (the computation) and a dependency array. It returns the memoized result of that function. React stores the result and returns it on subsequent renders as long as the dependencies remain the same (using Object.is comparison). If any dependency changes, the function is re-executed and the new result is cached.",
      "Imagine you have to do a complex math problem every time your component updates. useMemo lets you remember the answer from last time if the inputs haven't changed. If the inputs are the same, you just reuse the old answer without doing the math again. That saves time."
    ],
    lists: [
      // ---------------------------------------
      // CORE CONCEPT 1: Basic useMemo Hook
      // ---------------------------------------
      {
        title: "Basic useMemo Hook",
        definitions: [
          "The basic usage of useMemo to memoize a computed value that should only be recalculated when its dependencies change.",
          "useMemo(fn, deps) returns the result of fn. It stores the result and returns the same value on subsequent renders if deps are unchanged (using Object.is). If deps change, fn is called again and the new result is cached.",
          "You write `const memoizedValue = useMemo(() => computeValue(a, b), [a, b]);`. This means: 'Remember the result of computeValue(a, b). Only recompute when a or b changes. Otherwise give me the same result as last time.'"
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Basic useMemo syntax",
                  code: `import React, { useMemo } from 'react';

function Component({ a, b }) {
  const result = useMemo(() => {
    console.log('Computing result...');
    return a * b;
  }, [a, b]);

  return <div>{result}</div>;
}`,
                  explanations: [
                    "Import useMemo from React.",
                    "Define a memoized value with a function that computes a * b.",
                    "Dependency array [a, b] controls when the computation re-runs.",
                    "On first render, the function executes and logs.",
                    "On subsequent renders, if a or b haven't changed, the cached result is returned without logging."
                  ]
                },
                {
                  description: "useMemo with empty dependency array",
                  code: `const initialValue = useMemo(() => expensiveInit(), []);`,
                  explanations: [
                    "The function runs only once on mount.",
                    "Subsequent renders return the same value.",
                    "Similar to lazy initialization in useState, but for any value."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Memoizing a filtered list based on a query",
                codeExample: {
                  code: `import React, { useState, useMemo } from 'react';

function UserList({ users }) {
  const [query, setQuery] = useState('');

  const filteredUsers = useMemo(() => {
    console.log('Filtering users...');
    return users.filter(user =>
      user.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [users, query]);

  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} />
      <ul>
        {filteredUsers.map(user => <li key={user.id}>{user.name}</li>)}
      </ul>
    </div>
  );
}`,
                  explanations: [
                    "filteredUsers is memoized based on users and query.",
                    "The filtering function runs only when users array or query changes.",
                    "When typing in input, query changes, so useMemo recomputes.",
                    "If users prop is stable and query unchanged, the cached list is reused, avoiding re-filtering on every render (e.g., if parent re-renders).",
                    "Console log appears only when deps change."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <input value="">
  <ul>
    <li>Alice</li>
    <li>Bob</li>
  </ul>
</div>`,
                  explanations: [
                    "Initial render: logs 'Filtering users...' once.",
                    "Typing in input updates query, causing re-filter and log.",
                    "Other unrelated renders do not re-filter."
                  ]
                }
              },
              {
                description: "Memoizing an expensive calculation",
                codeExample: {
                  code: `import React, { useState, useMemo } from 'react';

function ExpensiveCalc() {
  const [number, setNumber] = useState(1);
  const [otherState, setOtherState] = useState('');

  const factorial = useMemo(() => {
    console.log('Calculating factorial...');
    const calcFactorial = (n) => {
      let result = 1;
      for (let i = 1; i <= n; i++) result *= i;
      return result;
    };
    return calcFactorial(number);
  }, [number]);

  return (
    <div>
      <p>Factorial of {number}: {factorial}</p>
      <input
        type="number"
        value={number}
        onChange={e => setNumber(parseInt(e.target.value) || 1)}
      />
      <input value={otherState} onChange={e => setOtherState(e.target.value)} />
    </div>
  );
}`,
                  explanations: [
                    "Factorial calculation is expensive for large numbers.",
                    "useMemo caches result based on number.",
                    "When otherState changes, component re-renders but factorial is not recalculated.",
                    "Console log only when number changes."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <p>Factorial of 1: 1</p>
  <input type="number" value="1">
  <input value="">
</div>`,
                  explanations: [
                    "On mount, logs 'Calculating factorial...'.",
                    "Typing in second input updates otherState, re-renders, but no log because factorial memoized.",
                    "Changing number input triggers recalculation and log."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Filtering or sorting a large list based on search criteria.",
              "Computing derived data (e.g., totals, averages) from large datasets.",
              "Formatting dates or strings that are expensive but depend on few inputs.",
              "Generating complex objects (e.g., charts data) that should be stable.",
              "Avoiding re-render of memoized child components that receive an object/array prop."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Omitting the dependency array, causing recalculation every render",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const value = useMemo(() => compute(a, b)); // No deps array`,
                    explanation: "Without a dependency array, useMemo recalculates on every render, providing no performance benefit."
                  },
                  {
                    description: 'Correct',
                    code: `const value = useMemo(() => compute(a, b), [a, b]);`,
                    explanation: "Provide the dependency array to control when to recalculate."
                  }
                ]
              },
              {
                description: "Missing dependencies causing stale value",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const [count, setCount] = useState(0);
const double = useMemo(() => count * 2, []); // count missing`,
                    explanation: "The memoized double will always be 0, even after count changes, because the dependency array is empty and doesn't include count."
                  },
                  {
                    description: 'Correct',
                    code: `const double = useMemo(() => count * 2, [count]);`,
                    explanation: "Include count in dependencies to recalculate when it changes."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useMemo - https://react.dev/reference/react/useMemo",
              "React: Skipping Recalculating with useMemo - https://react.dev/learn/skipping-recalculating-with-usememo",
              "React: useMemo vs useCallback - https://react.dev/reference/react/useMemo#usememo-vs-usecallback"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 2: Memoizing Values (useMemo vs useCallback)
      // ---------------------------------------
      {
        title: "Memoizing Values (useMemo vs useCallback)",
        definitions: [
          "useMemo memoizes a computed value, while useCallback memoizes a function reference. They are similar but used in different contexts to optimize performance.",
          "useMemo returns the result of a function, caching it to avoid recomputation. useCallback returns the function itself, caching it to maintain referential equality. useCallback(fn, deps) is equivalent to useMemo(() => fn, deps).",
          "If you need to remember a number or object, use useMemo. If you need to remember a function so you can pass it around without it being recreated, use useCallback. They're like two different storage boxes: one for values, one for functions."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "useMemo for value",
                  code: `const memoizedValue = useMemo(() => computeValue(a, b), [a, b]);`,
                  explanations: [
                    "Returns the computed value.",
                    "The function is called during render."
                  ]
                },
                {
                  description: "useCallback for function",
                  code: `const memoizedFn = useCallback(() => {
  // function body
}, [deps]);`,
                  explanations: [
                    "Returns the function itself.",
                    "The function is not called until invoked later."
                  ]
                },
                {
                  description: "useMemo returning a function (equivalent to useCallback)",
                  code: `const memoizedFn = useMemo(() => () => {
  // function body
}, [deps]);`,
                  explanations: [
                    "This returns a function but is less clear.",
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
                description: "Using useMemo for derived data",
                codeExample: {
                  code: `const sortedList = useMemo(() => {
  return items.sort((a, b) => a.value - b.value);
}, [items]);`,
                  explanations: [
                    "Caches sorted array.",
                    "Recomputes only when items changes."
                  ]
                },
                outputExample: {
                  outputHTML: `N/A (no UI)`,
                  explanations: ["The sortedList is used elsewhere."]
                }
              },
              {
                description: "Using useCallback for event handler",
                codeExample: {
                  code: `const handleClick = useCallback(() => {
  console.log('clicked');
}, []);`,
                  explanations: [
                    "Returns stable function.",
                    "Pass to memoized child."
                  ]
                },
                outputExample: {
                  outputHTML: `N/A (no UI)`,
                  explanations: ["Function passed to child."]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Use useMemo for filtering, sorting, or computing totals from arrays.",
              "Use useCallback for event handlers passed to memoized components.",
              "When the result is a value (number, string, object, array), use useMemo.",
              "When the result is a function to be passed down, use useCallback."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Using useMemo for functions instead of useCallback",
                codeExamples: [
                  {
                    description: 'Incorrect (stylistically)',
                    code: `const handleClick = useMemo(() => () => {
  console.log('clicked');
}, []);`,
                    explanation: "Works but less clear. Use useCallback."
                  },
                  {
                    description: 'Correct',
                    code: `const handleClick = useCallback(() => {
  console.log('clicked');
}, []);`,
                    explanation: "Clearer for functions."
                  }
                ]
              },
              {
                description: "Using useCallback for a value, causing type mismatch",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const sum = useCallback(() => a + b, [a, b]); // sum is a function, not a number`,
                    explanation: "If you expected sum to be a number, you'll get a function instead, leading to errors when rendering."
                  },
                  {
                    description: 'Correct',
                    code: `const sum = useMemo(() => a + b, [a, b]);`,
                    explanation: "Use useMemo for values."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useMemo - https://react.dev/reference/react/useMemo",
              "React Official Documentation - useCallback - https://react.dev/reference/react/useCallback",
              "React: useMemo vs useCallback - https://react.dev/reference/react/useMemo#usememo-vs-usecallback"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 3: Dependency Array in useMemo
      // ---------------------------------------
      {
        title: "Dependency Array in useMemo",
        definitions: [
          "The dependency array is the second argument to useMemo that determines when the memoized value should be recomputed. The value is recalculated only when any dependency changes between renders.",
          "The dependency array is an array of values that the computation function depends on. React compares each element of this array between renders using Object.is. If any element has changed, the memoized value is invalidated and the function is re-executed. An empty array means the value is computed once and never changes.",
          "Think of the dependency array as a list of ingredients. If any ingredient changes, you need to recook the dish. If all ingredients stay the same, you can just serve the leftover dish. The list tells React when to redo the calculation."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Dependency array with multiple values",
                  code: `const result = useMemo(() => compute(a, b, c), [a, b, c]);`,
                  explanations: [
                    "The function depends on a, b, and c.",
                    "If any of these change, the result is recalculated."
                  ]
                },
                {
                  description: "Using functional updates to avoid dependencies (not directly applicable for useMemo)",
                  code: `// Unlike useCallback, useMemo usually needs the actual values in deps.
// Example: const doubled = useMemo(() => count * 2, [count]);`,
                  explanations: [
                    "For useMemo, you typically include the values directly because the calculation uses them."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Effect of object dependency on memoization",
                codeExample: {
                  code: `import React, { useState, useMemo } from 'react';

function Component() {
  const [config, setConfig] = useState({ threshold: 10 });

  const processed = useMemo(() => {
    console.log('Processing...');
    return config.threshold * 2;
  }, [config]); // config object changes reference on setConfig

  return <div>{processed}</div>;
}`,
                  explanations: [
                    "Even if config contents are same, a new object reference will cause recalculation.",
                    "If setConfig creates a new object, processed recalculates.",
                    "To avoid, use primitive dependency or memoize config."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>20</div>`,
                  explanations: [
                    "Initial render logs 'Processing...'.",
                    "If config changes to a new object with same threshold, still logs again."
                  ]
                }
              },
              {
                description: "Using useMemo with stable context value",
                codeExample: {
                  code: `import React, { useContext, useMemo } from 'react';
const ThemeContext = React.createContext('light');

function ThemedComponent() {
  const theme = useContext(ThemeContext);
  const styles = useMemo(() => ({
    background: theme === 'dark' ? '#333' : '#fff',
    color: theme === 'dark' ? '#fff' : '#000'
  }), [theme]);

  return <div style={styles}>Themed</div>;
}`,
                  explanations: [
                    "styles object is memoized based on theme.",
                    "When theme changes, styles recalculates.",
                    "If parent re-renders without theme change, styles remains same reference."
                  ]
                },
                outputExample: {
                  outputHTML: `<div style="background: rgb(255,255,255); color: rgb(0,0,0);">Themed</div>`,
                  explanations: [
                    "On theme change, the div's style changes accordingly.",
                    "The memoization ensures the style object is stable unless theme changes."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Including a user ID in a data transformation so it recomputes when user changes.",
              "Depending on a filter value that changes the derived list.",
              "Using context values (like locale) that affect formatted strings.",
              "Avoiding stale results in calculations based on props/state.",
              "Optimizing by keeping dependencies minimal."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Missing dependency causing stale value",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const [count, setCount] = useState(0);
const double = useMemo(() => count * 2, []); // count missing`,
                    explanation: "double will always be 0, even when count changes, because the function captured initial count and never re-runs."
                  },
                  {
                    description: 'Correct',
                    code: `const double = useMemo(() => count * 2, [count]);`,
                    explanation: "Include count."
                  }
                ]
              },
              {
                description: "Including unstable dependency causing frequent recalculation",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const [data, setData] = useState({ items: [] });
const processed = useMemo(() => process(data), [data]); // data is new object every render`,
                    explanation: "If setData creates a new object each time, processed recalculates even if items are same."
                  },
                  {
                    description: 'Correct',
                    code: `const processed = useMemo(() => process(data.items), [data.items]); // depend on items directly`,
                    explanation: "Use primitive or stable array reference."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useMemo - https://react.dev/reference/react/useMemo",
              "React: Specifying Reactive Dependencies - https://react.dev/learn/synchronizing-with-effects#specifying-reactive-dependencies",
              "ESLint Plugin React Hooks - https://www.npmjs.com/package/eslint-plugin-react-hooks"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 4: useMemo for Expensive Calculations
      // ---------------------------------------
      {
        title: "useMemo for Expensive Calculations",
        definitions: [
          "Using useMemo to cache the results of computationally expensive operations, such as large loops, complex algorithms, or heavy data transformations, so they are not re-run on every render.",
          "When a component re-renders, any function that computes a value is executed again. If that function is expensive (e.g., sorting thousands of items, calculating factorial, parsing large JSON), useMemo can cache the result and only recompute when inputs change, improving performance.",
          "If you have a task that takes a long time, like sorting a huge list or doing complex math, useMemo remembers the answer from the last time. If the inputs haven't changed, it just gives you the old answer instantly instead of doing the work again."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Memoizing an expensive sort",
                  code: `const sortedData = useMemo(() => {
  console.log('Sorting large array...');
  return largeArray.sort((a, b) => a.value - b.value);
}, [largeArray]);`,
                  explanations: [
                    "The sort operation is expensive for large arrays.",
                    "useMemo ensures it only runs when largeArray changes.",
                    "On other re-renders, cached sortedData is used."
                  ]
                },
                {
                  description: "Memoizing a complex calculation",
                  code: `const result = useMemo(() => {
  // complex algorithm using a, b, c
  return heavyCalculation(a, b, c);
}, [a, b, c]);`,
                  explanations: [
                    "heavyCalculation is called only when a, b, or c changes."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Filtering and sorting a large list",
                codeExample: {
                  code: `import React, { useState, useMemo } from 'react';

function DataTable({ data }) {
  const [sortAsc, setSortAsc] = useState(true);
  const [query, setQuery] = useState('');

  const filteredAndSorted = useMemo(() => {
    console.log('Processing data...');
    const filtered = data.filter(item =>
      item.name.toLowerCase().includes(query.toLowerCase())
    );
    return filtered.sort((a, b) =>
      sortAsc ? a.age - b.age : b.age - a.age
    );
  }, [data, query, sortAsc]);

  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} />
      <button onClick={() => setSortAsc(!sortAsc)}>Toggle Sort</button>
      <ul>
        {filteredAndSorted.map(item => <li key={item.id}>{item.name}</li>)}
      </ul>
    </div>
  );
}`,
                  explanations: [
                    "The combined filter and sort may be expensive for large data.",
                    "useMemo caches the result based on data, query, and sortAsc.",
                    "When any of these change, the processing runs; otherwise, cached list is used.",
                    "Console log appears only when recalculating."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <input value="">
  <button>Toggle Sort</button>
  <ul>
    <li>Alice</li>
    <li>Bob</li>
  </ul>
</div>`,
                  explanations: [
                    "Initial render logs 'Processing data...'.",
                    "Typing in input updates query, causing recalc.",
                    "Clicking toggle sort also triggers recalc.",
                    "Other unrelated re-renders (e.g., parent state) do not recalc."
                  ]
                }
              },
              {
                description: "Fibonacci calculation memoized",
                codeExample: {
                  code: `import React, { useState, useMemo } from 'react';

function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

function FibonacciCalc() {
  const [n, setN] = useState(10);
  const [other, setOther] = useState('');

  const fib = useMemo(() => {
    console.log('Calculating Fibonacci...');
    return fibonacci(n);
  }, [n]);

  return (
    <div>
      <p>Fib({n}) = {fib}</p>
      <input type="number" value={n} onChange={e => setN(parseInt(e.target.value) || 0)} />
      <input value={other} onChange={e => setOther(e.target.value)} />
    </div>
  );
}`,
                  explanations: [
                    "fibonacci is expensive for larger n due to recursion.",
                    "useMemo caches result based on n.",
                    "Typing in other input does not recalculate Fibonacci.",
                    "Only changing n triggers recalculation."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <p>Fib(10) = 55</p>
  <input type="number" value="10">
  <input value="">
</div>`,
                  explanations: [
                    "On mount, logs 'Calculating Fibonacci...'.",
                    "Typing in second input updates other, re-renders, but no log because fib memoized.",
                    "Changing n input triggers recalc and log."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Sorting or filtering large tables or lists.",
              "Calculating derived aggregates (sum, average, min/max).",
              "Parsing large JSON strings or data transformations.",
              "Generating complex visualizations or chart data.",
              "Any CPU-intensive calculation that depends on a few inputs and occurs in a component that re-renders often."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Performing side effects inside useMemo",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `useMemo(() => {
  console.log('side effect'); // side effect
  return compute();
}, [deps]);`,
                    explanation: "Side effects during render can cause unpredictable behavior. Use useEffect for side effects."
                  },
                  {
                    description: 'Correct',
                    code: `useEffect(() => {
  console.log('side effect');
}, [deps]);
const result = useMemo(() => compute(), [deps]);`,
                    explanation: "Separate side effects into useEffect, pure computation in useMemo."
                  }
                ]
              },
              {
                description: "Using useMemo for simple calculation causing overhead",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const sum = useMemo(() => a + b, [a, b]); // trivial addition`,
                    explanation: "The overhead of useMemo is not justified for such a simple operation; just compute directly."
                  },
                  {
                    description: 'Correct',
                    code: `const sum = a + b;`,
                    explanation: "Compute directly without memoization."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useMemo - https://react.dev/reference/react/useMemo",
              "React: Skipping Recalculating with useMemo - https://react.dev/learn/skipping-recalculating-with-usememo",
              "MDN: Performance profiling - https://developer.mozilla.org/en-US/docs/Web/API/Performance"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 5: useMemo for Referential Stability
      // ---------------------------------------
      {
        title: "useMemo for Referential Stability",
        definitions: [
          "Using useMemo to maintain a stable reference for objects or arrays that are passed as props to memoized child components, preventing unnecessary re-renders.",
          "When a parent component re-renders, any object or array created inline will have a new reference. If that object/array is passed as a prop to a child wrapped in React.memo, the child will re-render because the prop reference changed. useMemo can cache the object/array, returning the same reference unless its dependencies change, thereby preventing child re-renders.",
          "If you give your child a toy, and every time you re-render you hand them a new but identical toy, they'll react to the new toy. But if you keep the same toy unless it's actually different, the child won't notice. useMemo helps you keep the same 'toy' (object/array) unless something important changes."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Memoizing an object prop for a memoized child",
                  code: `const config = useMemo(() => ({
  color: theme.color,
  fontSize: theme.fontSize
}), [theme.color, theme.fontSize]);

<MemoizedChild config={config} />`,
                  explanations: [
                    "The config object is memoized.",
                    "It only changes when theme.color or theme.fontSize change.",
                    "If parent re-renders for other reasons, config reference remains same, so MemoizedChild does not re-render."
                  ]
                },
                {
                  description: "Memoizing an array for a list component",
                  code: `const items = useMemo(() => rawItems.filter(item => item.active), [rawItems]);`,
                  explanations: [
                    "The filtered array is memoized.",
                    "If rawItems hasn't changed, items reference remains stable.",
                    "Passing items to a memoized list prevents re-render of the entire list."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Stable style object for memoized component",
                codeExample: {
                  code: `import React, { useState, useMemo, memo } from 'react';

const MemoizedBox = memo(({ style, children }) => {
  console.log('MemoizedBox rendered');
  return <div style={style}>{children}</div>;
});

function Parent() {
  const [theme, setTheme] = useState('light');
  const [other, setOther] = useState('');

  const boxStyle = useMemo(() => ({
    background: theme === 'dark' ? '#333' : '#fff',
    color: theme === 'dark' ? '#fff' : '#000',
    padding: 10
  }), [theme]);

  return (
    <div>
      <MemoizedBox style={boxStyle}>Box</MemoizedBox>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>Toggle Theme</button>
      <input value={other} onChange={e => setOther(e.target.value)} />
    </div>
  );
}`,
                  explanations: [
                    "boxStyle is memoized based on theme.",
                    "When theme changes, boxStyle updates, causing MemoizedBox to re-render.",
                    "When other changes, Parent re-renders but boxStyle is same, so MemoizedBox does not re-render.",
                    "Console log confirms."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <div style="background: rgb(255, 255, 255); color: rgb(0, 0, 0); padding: 10px;">Box</div>
  <button>Toggle Theme</button>
  <input value="">
</div>`,
                  explanations: [
                    "Initial: MemoizedBox logs once.",
                    "Typing in input: Parent re-renders, but MemoizedBox does not log because boxStyle unchanged.",
                    "Clicking toggle changes theme, boxStyle changes, MemoizedBox re-renders and logs."
                  ]
                }
              },
              {
                description: "Memoizing array for a memoized list",
                codeExample: {
                  code: `import React, { useState, useMemo, memo } from 'react';

const MemoizedList = memo(({ items }) => {
  console.log('List rendered');
  return <ul>{items.map((item, i) => <li key={i}>{item}</li>)}</ul>;
});

function App() {
  const [filter, setFilter] = useState('');
  const [allItems] = useState(['apple', 'banana', 'cherry']);

  const filteredItems = useMemo(() =>
    allItems.filter(item => item.includes(filter.toLowerCase())),
    [allItems, filter]
  );

  return (
    <div>
      <input value={filter} onChange={e => setFilter(e.target.value)} />
      <MemoizedList items={filteredItems} />
    </div>
  );
}`,
                  explanations: [
                    "filteredItems is memoized based on allItems and filter.",
                    "When filter changes, filteredItems reference changes, MemoizedList re-renders.",
                    "If parent re-renders for other reasons (not here), MemoizedList would not re-render if items stable.",
                    "Demonstrates referential stability of array."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <input value="">
  <ul>
    <li>apple</li>
    <li>banana</li>
    <li>cherry</li>
  </ul>
</div>`,
                  explanations: [
                    "Initial render logs 'List rendered'.",
                    "Typing in filter updates query, filteredItems changes, list re-renders.",
                    "If there were other state updates, list would not re-render when filter unchanged."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Passing a style or configuration object to memoized UI components.",
              "Providing a filtered/sorted array to a large memoized list.",
              "Ensuring stable props for third-party memoized components.",
              "Avoiding re-renders of charts or data tables when unrelated state changes.",
              "Maintaining stable references for object/array dependencies in useEffect or useCallback."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Forgetting to memoize child component, so useMemo on object doesn't help",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `// Child not wrapped in memo
const Child = ({ data }) => <div>{data}</div>;
// Parent uses useMemo for data, but Child re-renders anyway because no memo.`,
                    explanation: "Referential stability only matters if the child is memoized; otherwise, child re-renders on every parent render regardless."
                  },
                  {
                    description: 'Correct',
                    code: `const Child = memo(({ data }) => <div>{data}</div>);`,
                    explanation: "Wrap child with memo to benefit from stable references."
                  }
                ]
              },
              {
                description: "Mutating the memoized object causing unexpected behavior",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const config = useMemo(() => ({ color: 'red' }), []);
config.color = 'blue'; // mutating`,
                    explanation: "Mutating the memoized object changes the cached reference, leading to inconsistent state and hard-to-track bugs."
                  },
                  {
                    description: 'Correct',
                    code: `const config = useMemo(() => ({ color: 'red' }), []);
// If you need to change, create a new object or use state.`,
                    explanation: "Treat memoized objects as immutable."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useMemo - https://react.dev/reference/react/useMemo",
              "React: Preventing Re-renders with React.memo - https://react.dev/learn/preventing-rerenders-with-reactmemo",
              "React: useMemo for stable references - https://react.dev/learn/skipping-recalculating-with-usememo#how-to-tell-if-a-calculation-is-expensive"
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
          "This section covers typical mistakes developers make with useMemo and provides guidelines for effective usage without over-optimizing or causing bugs.",
          "useMemo can be misused, leading to stale values, unnecessary recalculation, or code complexity. Best practices include accurate dependency arrays, not overusing the hook, and measuring performance to ensure benefits.",
          "useMemo is like a power tool: very useful when used correctly, but if you misuse it (forget dependencies, use it for trivial things), you can cause bugs or make your code more complicated. This section gives tips to avoid those problems."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Correct usage",
                  code: `const processed = useMemo(() => expensiveProcess(items), [items]);`,
                  explanations: [
                    "The computation is genuinely expensive.",
                    "Dependencies accurate.",
                    "Value used in render or passed to memoized child."
                  ]
                },
                {
                  description: "Incorrect overuse",
                  code: `const value = useMemo(() => a + b, [a, b]); // simple addition`,
                  explanations: [
                    "Overhead of useMemo not justified.",
                    "Better to compute directly."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Using useMemo unnecessarily",
                codeExample: {
                  code: `function SimpleComponent() {
  const sum = useMemo(() => 1 + 2, []);
  return <div>{sum}</div>;
}`,
                  explanations: [
                    "1 + 2 is trivial; useMemo adds no benefit.",
                    "Just write const sum = 1 + 2;"
                  ]
                },
                outputExample: {
                  outputHTML: `<div>3</div>`,
                  explanations: ["No performance improvement."]
                }
              },
              {
                description: "Correct use for referential stability with memoized child",
                codeExample: {
                  code: `const MemoChild = memo(({ data }) => <div>{data}</div>);
function Parent() {
  const data = useMemo(() => ({ value: 'important' }), []);
  return <MemoChild data={data} />;
}`,
                  explanations: [
                    "data is stable, so MemoChild won't re-render unless data changes (never in this case).",
                    "Without useMemo, data would be new object each render, causing MemoChild to re-render every time."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>important</div>`,
                  explanations: ["MemoChild only renders once."]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Avoiding stale data in derived calculations.",
              "Preventing unnecessary re-renders in large applications.",
              "When to skip useMemo: simple calculations, components that rarely re-render.",
              "When to use: expensive computations, stable references for memoized children."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Stale value due to missing dependency",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const [count, setCount] = useState(0);
const double = useMemo(() => count * 2, []); // count missing`,
                    explanation: "double will always be 0, never updates."
                  },
                  {
                    description: 'Correct',
                    code: `const double = useMemo(() => count * 2, [count]);`,
                    explanation: "Include count."
                  }
                ]
              },
              {
                description: "Using useMemo for side effects",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `useMemo(() => {
  document.title = 'New Title'; // side effect
  return compute();
}, [deps]);`,
                    explanation: "Side effects during render are bad; use useEffect."
                  },
                  {
                    description: 'Correct',
                    code: `const result = useMemo(() => compute(), [deps]);
useEffect(() => {
  document.title = 'New Title';
}, [deps]);`,
                    explanation: "Separate side effects into useEffect."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useMemo - https://react.dev/reference/react/useMemo",
              "React: Skipping Recalculating with useMemo - https://react.dev/learn/skipping-recalculating-with-usememo",
              "React: You Might Not Need an Effect - https://react.dev/learn/you-might-not-need-an-effect"
            ]
          }
        ]
      }
    ]
  }
]/*[
    {
        title: 'What is useMemo?', definitions: [
            `useMemo is a React Hook that caches (memoizes) the result of a calculation between re-renders. `,
            `It prevents expensive re-computations and preserves referential equality (keeping object/array references pointing to the exact same memory location across renders).`
        ], example: {
            syntax: {
                codeSyntax: `const memoizedValue = useMemo(() => {\n    return calculateValue(a, b);\n}, [a, b]);`, explanations: [
                    <><strong>Calculate Function (`{`() => ...`}`)</strong>: A pure function with no arguments that returns the value you want to cache.</>,
                    <><strong>Dependencies Array (`[a, b]`)</strong>: The list of reactive values (props, state, or variables derived inside the component body). React re-runs the calculation **only** when at least one dependency changes.</>,
                    <><strong>Return Value</strong>: On initial render, `useMemo` returns the result of the function. On subsequent renders, it returns either the cached value (if dependencies haven't changed) or the newly computed result.</>
                ]
            }
        }
    }, {
        title: 'Core Use Cases & Code Examples', lists: [
            {
                title: 'Scenario 1: Skipping Expensive Calculations', 
                definition: 'When a parent component re-renders due to unrelated state changes (like a theme toggle or timer), all code in the component body runs again by default.', example: {
                    codeExample: {
                        code: `import React, { useState, useMemo } from 'react';

function ProductList({ products, category }) {
    const [isDarkMode, setIsDarkMode] = useState(false);
  
    // ❌ WITHOUT useMemo: Runs on EVERY render (even when dark mode toggles)
    // const visibleProducts = filterAndSortProducts(products, category);
  
    // ✅ WITH useMemo: Runs ONLY when 'products' or 'category' changes
    const visibleProducts = useMemo(() => {
        console.log('Filtering items...'); // Useful for verifying render performance
        return products.filter((p) => p.category === category);
    }, [products, category]);
  
    return (
        <div className={isDarkMode ? 'dark' : 'light'}>
            <button onClick={() => setIsDarkMode(!isDarkMode)}>
                Toggle Theme
            </button>
      
            <ul>
                {visibleProducts.map((p) => (
                    <li key={p.id}>{p.name}</li>
                ))}
            </ul>
        </div>
    );
}`
                    },
                    explanations: [
                        <><strong>The Problem</strong>: Toggling `isDarkMode` triggers a re-render. Without `useMemo`, `products.filter(...)` executes again even though `products` and `category` haven't changed. If the list has 10,000 items, the UI will stutter.</>,
                        <><strong>The Solution</strong>: By wrapping the filter logic in `useMemo` with `[products, category]` as dependencies, React stores the filtered array in memory. When `isDarkMode` updates, React skips the filter calculation and returns the cached array instantly.</>
                    ]
                }
            }, {
                title: 'Scenario 2: Preserving Referential Equality for `React.memo`', 
                definitions: [
                    `In JavaScript, two distinct object literals are never equal (\`{} !== {}\`) because they point to different memory addresses. `,
                    `Passing an unmemoized object or array to a child component causes that child to re-render, even if the child is wrapped in \`React.memo\`.`
                ], example: {
                    codeExample: {
                        code: `import React, { useState, useMemo } from 'react';

// Child component wrapped in React.memo to skip redundant re-renders
const Chart = React.memo(function Chart({ config }) {
    console.log('Chart rendered!');
    return <div className="chart-box">{config.title}</div>;
});

function Dashboard() {
    const [count, setCount] = useState(0);
  
    // ❌ WITHOUT useMemo: Creates a new object reference in memory every render
    // const chartConfig = { title: 'Monthly Sales', limit: 100 };
  
    // ✅ WITH useMemo: Retains the EXACT SAME memory reference between renders
    const chartConfig = useMemo(() => {
      return { title: 'Monthly Sales', limit: 100 };
    }, []); // Empty array = created once on mount, reference never changes
  
    return (
        <div>
            <button onClick={() => setCount((c) => c + 1)}>
                Clicks: {count}
            </button>
      
            {/* Chart only stays silent if 'config' reference is stable /}
            <Chart config={chartConfig} />
        </div>
    );
}`
                    },
                    explanations: [
                        <><strong>The Problem</strong>: When `count` increments, `Dashboard` re-renders. Without `useMemo`, `chartConfig` gets re-declared with a brand new memory reference. 
`React.memo` compares old vs. new props (`oldConfig === newConfig`), evaluates it as `false`, and re-renders `Chart`.</>,
                        <><strong>The Solution</strong>: `useMemo` guarantees that `chartConfig` points to the exact same reference across re-renders. `React.memo` checks the prop, sees `oldConfig === newConfig` is `true`, and skips rendering `Chart`.</>
                    ]
                }
            }, {
                title: 'Scenario 3: Stabilizing `useEffect` Dependencies', 
                definition: 'Declaring objects inside your component and passing them directly into `useEffect`\'s dependency array causes infinite loops or unintended effect triggers.', example: {
                    codeExample: {
                        code: `import React, { useState, useEffect, useMemo } from 'react';

function UserProfile({ userId }) {
    const [user, setUser] = useState(null);
  
    // ✅ Memoize the options object so its reference stays stable
    const queryParams = useMemo(() => {
        return { id: userId, includeDetails: true };
    }, [userId]);
  
    useEffect(() => {
        // Fetch data using the query parameters
        fetchUser(queryParams).then((data) => setUser(data));
    }, [queryParams]); // Safe to include queryParams because it's memoized
  
    return <div>{user ? user.name : 'Loading...'}</div>;
}`
                    },
                    explanations: [
                        <><strong>The Problem</strong>: Without `useMemo`, `queryParams` would be re-created as a new object on every render. 
Because `useEffect` relies on shallow equality to check its dependencies, it would detect a "new" `queryParams` object on every render, trigger `fetchUser`, call `setUser`, trigger another render, and create an infinite loop.</>,
                        <><strong>The Solution</strong>: `useMemo` keeps `queryParams` identical until `userId` changes, ensuring `useEffect` only runs when necessary.</>
                    ]
                }
            }, 
        ]
    }, {
        title: '`useMemo` vs `useCallback`', definition: 'Both hooks memoize values based on a dependency array, but they differ in what they cache:', example: {
            codeExamples: [
                {description: 'useMemo caches the RESULT of executing a function', code: "const memoizedValue = useMemo(() => computeValue(a), [a]);"},
                {description: 'useCallback caches the FUNCTION DEFINITION itself', code: "const memoizedCallback = useCallback(() => doSomething(a), [a]);"},
                {description: 'Under the hood, useCallback is syntactic sugar for useMemo', code: "// useMemo(() => fn, [deps]) === useCallback(fn, [deps])"}
            ],
            explanations: [
                <>Use <strong>useMemo</strong> when you want to cache a **calculated value** (number, string, filtered array, object).</>,
                <>Use <strong>useCallback</strong>: when you want to pass a **stable function handler** down to child components.</>
            ]
        }
    }, 
]

/*
## 2. When to Use vs. When NOT to Use

| Scenario | Use `useMemo`? | Why? |
| --- | --- | --- |
| **Transforming/sorting thousands of items** | ✅ Yes | Prevents UI lag when unrelated state changes trigger re-renders. |
| **Passing object/array props to `React.memo` children** | ✅ Yes | Preserves referential equality so child components skip unnecessary renders. |
| **Dependencies inside `useEffect**` | ✅ Yes | Prevents infinite loops caused by recreated object or array references. |
| **Simple operations (`.filter()`, `.map()` on small lists)** | ❌ No | Comparison overhead + memory usage costs more than recalculating. |
| **Primitive values (strings, numbers, booleans)** | ❌ No | JavaScript compares primitives by value (`"a" === "a"`), so references don't break. |
| **Caching functions** | ❌ No | Use `useCallback` instead (syntactic sugar for caching functions). |

---

## 5. Common Pitfalls to Avoid

> **1. Forgetting the dependency array**
> If you omit the dependency array entirely (`useMemo(() => fn)`), the calculation will re-run on **every single render**, rendering `useMemo` completely useless.

> **2. Over-memoizing basic operations**
> Writing `const double = useMemo(() => count * 2, [count])` adds unnecessary overhead. The cost of setting up the hook memory and running dependency checks is significantly higher than basic math or shallow array manipulations.

> **3. Expecting `useMemo` to act as semantic guarantee**
> React reserves the right to "forget" memoized values in future releases to free memory for off-screen components. Write your code so that it works **without** `useMemo` first, then add `useMemo` to optimize performance.
*/