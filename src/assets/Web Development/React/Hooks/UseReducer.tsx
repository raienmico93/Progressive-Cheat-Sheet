import { type Components } from "../../../../components/Documentation"

/*import { useReducer } from 'react';

interface State { age: number; }

type Action =  | { type: 'INCREMENT_AGE' }  | { type: 'DECREMENT_AGE' };

function Age({ ageNumber = 20 }: {ageNumber?: number}) {
    const initialState: State = { age: ageNumber };

    function reducer(state: State, action: Action): State {
        switch (action.type) {
            case 'INCREMENT_AGE': return { age: state.age + 1 };
            case 'DECREMENT_AGE': return { age: state.age - 1 };
            default:         throw new Error('Unknown action.');
        }
    }

    const [state, dispatch] = useReducer(reducer, initialState);
  
    const handleIncrement = () => dispatch({ type: 'INCREMENT_AGE' });
    const handleDecrement = () => dispatch({ type: 'DECREMENT_AGE' });
  
    return (<>
        <button onClick={handleIncrement}>Increment age</button>
        <button onClick={handleDecrement}>Decrement age</button>
        <p>Hello! You are {state.age}.</p>
    </>);
}*/

export const ReactUseReducer: Components[] = [
  {
    title: "React useReducer",
    definitions: [
      "useReducer is a React Hook that manages state transitions through a reducer function, returning the current state and a dispatch function to trigger updates.",
      "useReducer is an alternative to useState for complex state logic. It accepts a reducer function of signature (state, action) => newState and an initial state, returning an array [state, dispatch]. The reducer is a pure function that determines state transitions based on action objects. dispatch is a stable function that schedules an update and triggers a re-render.",
      "Imagine you have a component with many ways to change its data (add, remove, update). Instead of writing many setState calls, you write one function (the reducer) that takes the current state and an action, and returns the new state. Then you use a special dispatch function to send actions. It’s like a traffic controller for state changes."
    ],
    lists: [
      // ---------------------------------------
      // CORE CONCEPT 1: Basic useReducer Hook
      // ---------------------------------------
      {
        title: "Basic useReducer Hook",
        definitions: [
          "The basic usage of useReducer to set up state management with a reducer function, initial state, and a dispatch function.",
          "useReducer(reducer, initialState) returns [state, dispatch]. The reducer is a pure function (state, action) => newState. initialState is the initial state value. dispatch is a function that accepts an action object and calls the reducer with current state and that action, updating state and triggering a re-render.",
          "You write `const [state, dispatch] = useReducer(reducer, initialState);`. Then, to change state, you call `dispatch({ type: 'SOME_ACTION' })` and the reducer decides how to update state based on that action type."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Basic useReducer declaration",
                  code: `import React, { useReducer } from 'react';

const initialState = { count: 0 };

function reducer(state, action) {
    switch (action.type) {
        case 'INCREMENT':
            return { count: state.count + 1 };
        case 'DECREMENT':
            return { count: state.count - 1 };
        default:
            return state;
    }
}

function Counter() {
    const [state, dispatch] = useReducer(reducer, initialState);
    return (
        <div>
            <p>Count: {state.count}</p>
            <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
            <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
        </div>
    );
}`,
                  explanations: [
                    "Import useReducer from React.",
                    "Define initial state object.",
                    "Define reducer function that handles action types.",
                    "Call useReducer(reducer, initialState) to get [state, dispatch].",
                    "Use state.count to display count.",
                    "Buttons dispatch actions to update count."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Simple counter with useReducer",
                codeExample: {
                  code: `import React, { useReducer } from 'react';

const initialState = { count: 0 };

function reducer(state, action) {
    switch (action.type) {
        case 'INCREMENT':
            return { count: state.count + 1 };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
}

function Counter() {
    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <div>
            <p>Count: {state.count}</p>
            <button onClick={() => dispatch({ type: 'INCREMENT' })}>Increment</button>
            <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
        </div>
    );
}`,
                  explanations: [
                    "Reducer handles INCREMENT and RESET actions.",
                    "Counter uses useReducer with the reducer and initial state.",
                    "Clicking Increment dispatches INCREMENT action, increasing count.",
                    "Clicking Reset dispatches RESET, returning to initial state.",
                    "The component re-renders with new state after each dispatch."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
    <p>Count: 0</p>
    <button>Increment</button>
    <button>Reset</button>
</div>`,
                  explanations: [
                    "Initial count is 0.",
                    "Clicking Increment updates count to 1, then 2, etc.",
                    "Clicking Reset sets count back to 0.",
                    "State changes are reflected in the displayed count."
                  ]
                }
              },
              {
                description: "useReducer with primitive state (boolean toggle)",
                codeExample: {
                  code: `import React, { useReducer } from 'react';

function reducer(state, action) {
    switch (action.type) {
        case 'TOGGLE':
            return !state;
        default:
            return state;
    }
}

function Toggle() {
    const [isOn, dispatch] = useReducer(reducer, false);
    return (
        <button onClick={() => dispatch({ type: 'TOGGLE' })}>
            {isOn ? 'ON' : 'OFF'}
        </button>
    );
}`,
                  explanations: [
                    "Reducer toggles boolean state.",
                    "Initial state is false.",
                    "Clicking button dispatches TOGGLE action.",
                    "State flips between true and false, re-rendering the button text."
                  ]
                },
                outputExample: {
                  outputHTML: `<button>OFF</button>`,
                  explanations: [
                    "Initially shows OFF.",
                    "After click, shows ON.",
                    "Subsequent clicks alternate."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "A counter with increment, decrement, and reset actions.",
              "A toggle switch or theme switcher with discrete states.",
              "Any component where state changes follow a set of defined actions.",
              "Starting point for more complex state management before adding useReducer to context."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Reducer does not return a new state (mutates)",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `function reducer(state, action) {
  if (action.type === 'INCREMENT') {
    state.count += 1; // mutation
    return state;
  }
  return state;
}`,
                    explanation: "Mutating the existing state object and returning the same reference will not trigger a re-render because React uses Object.is to compare previous and next state. The component may not update."
                  },
                  {
                    description: 'Correct',
                    code: `function reducer(state, action) {
  if (action.type === 'INCREMENT') {
    return { ...state, count: state.count + 1 };
  }
  return state;
}`,
                    explanation: "Return a new object with updated property to ensure React sees a different reference and re-renders."
                  }
                ]
              },
              {
                description: "Forgetting default case in reducer",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    // no default
  }
}`,
                    explanation: "If an unknown action is dispatched, the reducer returns undefined, causing state to become undefined and likely crashing the app."
                  },
                  {
                    description: 'Correct',
                    code: `function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    default:
      return state;
  }
}`,
                    explanation: "Always include a default case that returns the current state."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useReducer - https://react.dev/reference/react/useReducer",
              "React: Extracting State Logic into a Reducer - https://react.dev/learn/extracting-state-logic-into-a-reducer",
              "MDN: Array.prototype.reduce (for reducer concept) - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 2: Reducer Function and Actions
      // ---------------------------------------
      {
        title: "Reducer Function and Actions",
        definitions: [
          "The reducer function is a pure function that determines how state changes in response to actions. Actions are objects that describe what happened, typically with a 'type' string and optional payload.",
          "A reducer has the signature (state, action) => newState. It must be pure: no side effects, no mutation of arguments, and deterministic. Actions are plain objects with a `type` property (string constant) and optionally other data (payload). The reducer uses conditional logic (usually switch) to return the next state based on action.type.",
          "Think of the reducer as a recipe book: you give it the current state and an action (like 'ADD_ITEM' with the item details), and it looks up the recipe for that action type and returns the new state. The action is just a note telling the reducer what to do."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Standard reducer function with actions",
                  code: `function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [...state.todos, action.payload]
      };
    case 'REMOVE_TODO':
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload.id)
      };
    default:
      return state;
  }
}

// Action examples:
dispatch({ type: 'ADD_TODO', payload: { id: 1, text: 'Buy milk' } });
dispatch({ type: 'REMOVE_TODO', payload: { id: 1 } });`,
                  explanations: [
                    "The reducer handles ADD_TODO and REMOVE_TODO.",
                    "ADD_TODO spreads state, appends new todo from action.payload.",
                    "REMOVE_TODO filters out todo with matching id.",
                    "Default returns state for unknown actions.",
                    "Actions are dispatched with type and payload."
                  ]
                },
                {
                  description: "Using action type constants",
                  code: `const ADD_TODO = 'ADD_TODO';
const REMOVE_TODO = 'REMOVE_TODO';

function reducer(state, action) {
  switch (action.type) {
    case ADD_TODO:
      // ...
    case REMOVE_TODO:
      // ...
    default:
      return state;
  }
}`,
                  explanations: [
                    "Define constants for action types to avoid typos.",
                    "Using constants makes refactoring easier and improves IDE support.",
                    "The reducer compares action.type to these constants."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Todo list reducer with add/remove/toggle",
                codeExample: {
                  code: `import React, { useReducer } from 'react';

const initialState = { todos: [] };

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TODO':
      return { todos: [...state.todos, { id: Date.now(), text: action.payload, completed: false }] };
    case 'TOGGLE_TODO':
      return {
        todos: state.todos.map(todo =>
          todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
        )
      };
    case 'REMOVE_TODO':
      return { todos: state.todos.filter(todo => todo.id !== action.payload) };
    default:
      return state;
  }
}

function TodoApp() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [input, setInput] = React.useState('');

  const handleAdd = () => {
    if (input.trim()) {
      dispatch({ type: 'ADD_TODO', payload: input });
      setInput('');
    }
  };

  return (
    <div>
      <input value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={handleAdd}>Add</button>
      <ul>
        {state.todos.map(todo => (
          <li key={todo.id}>
            <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
              {todo.text}
            </span>
            <button onClick={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}>Toggle</button>
            <button onClick={() => dispatch({ type: 'REMOVE_TODO', payload: todo.id })}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}`,
                  explanations: [
                    "Reducer handles three actions: ADD, TOGGLE, REMOVE.",
                    "ADD creates a new todo with unique id and completed:false.",
                    "TOGGLE flips completed status for matching id.",
                    "REMOVE filters out matching id.",
                    "Component uses useState for input, useReducer for todos.",
                    "Buttons dispatch respective actions."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <input value="">
  <button>Add</button>
  <ul>
    <li>
      <span style="text-decoration: none;">Buy milk</span>
      <button>Toggle</button>
      <button>Remove</button>
    </li>
  </ul>
</div>`,
                  explanations: [
                    "After typing 'Buy milk' and clicking Add, the todo appears.",
                    "Clicking Toggle strikes through the text (completed true).",
                    "Clicking Remove deletes the todo."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Managing a todo list with add, toggle, delete actions.",
              "Handling form state with validation and multiple fields.",
              "Cart operations: add item, remove item, update quantity.",
              "UI state: open/close modal, set active tab, notifications.",
              "Any component with multiple state transitions that benefit from centralized logic."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Mutating nested objects/arrays in reducer",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `function reducer(state, action) {
  if (action.type === 'ADD_ITEM') {
    state.items.push(action.item);
    return state;
  }
  return state;
}`,
                    explanation: "Mutates the existing array and returns same reference, causing React to skip re-render."
                  },
                  {
                    description: 'Correct',
                    code: `function reducer(state, action) {
  if (action.type === 'ADD_ITEM') {
    return { ...state, items: [...state.items, action.item] };
  }
  return state;
}`,
                    explanation: "Creates a new state object and new array."
                  }
                ]
              },
              {
                description: "Dispatching actions with incorrect type strings",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `dispatch({ type: 'increment' }); // lowercase 'i' but reducer expects 'INCREMENT'`,
                    explanation: "The reducer's switch does not match the type, falls to default, and returns state unchanged. No error is thrown, so debugging can be difficult."
                  },
                  {
                    description: 'Correct',
                    code: `dispatch({ type: 'INCREMENT' });`,
                    explanation: "Ensure action type strings exactly match those in reducer, or use constants."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useReducer - https://react.dev/reference/react/useReducer",
              "Redux: Reducers - https://redux.js.org/tutorials/fundamentals/part-3-state-actions-reducers",
              "MDN: Array.prototype.map/filter for immutable updates - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 3: Lazy Initialization with useReducer
      // ---------------------------------------
      {
        title: "Lazy Initialization with useReducer",
        definitions: [
          "Lazy initialization in useReducer allows the initial state to be computed by a function that is called only once during the first render, similar to lazy initialization in useState.",
          "Instead of passing the initial state directly, you pass a third argument to useReducer: an init function. This function receives the initialArg (second argument) and returns the initial state. React calls init only on the first render, making it useful for expensive computations or when the initial state depends on props.",
          "If you need to compute the starting state from a prop or do a heavy calculation, you can give useReducer a function that does that calculation. React will run it only once when the component first appears, not on every re-render."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "useReducer with lazy init function",
                  code: `function init(initialCount) {
  return { count: initialCount };
}

function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'RESET':
      return init(action.payload);
    default:
      return state;
  }
}

function Counter({ initialCount }) {
  const [state, dispatch] = useReducer(reducer, initialCount, init);
  // ...
}`,
                  explanations: [
                    "Define an init function that takes initialCount and returns initial state.",
                    "Pass initialCount as second arg and init as third arg to useReducer.",
                    "On first render, init(initialCount) is called to set state.",
                    "For RESET action, reducer calls init(action.payload) to reset to a new initial state.",
                    "This allows the same init logic to be reused for resetting."
                  ]
                },
                {
                  description: "Lazy initialization reading from localStorage",
                  code: `function init() {
  const saved = localStorage.getItem('todos');
  return saved ? JSON.parse(saved) : [];
}

const [todos, dispatch] = useReducer(reducer, undefined, init);`,
                  explanations: [
                    "init function reads from localStorage and returns initial state.",
                    "The second argument can be undefined if init doesn't need it.",
                    "This runs only once on mount."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Lazy initial state from a prop with reset capability",
                codeExample: {
                  code: `import React, { useReducer } from 'react';

function initFromProp(initialValue) {
  return { value: initialValue };
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET':
      return { value: action.payload };
    case 'RESET':
      return initFromProp(action.payload);
    default:
      return state;
  }
}

function EditableValue({ initialValue }) {
  const [state, dispatch] = useReducer(reducer, initialValue, initFromProp);
  return (
    <div>
      <p>Value: {state.value}</p>
      <input
        value={state.value}
        onChange={e => dispatch({ type: 'SET', payload: e.target.value })}
      />
      <button onClick={() => dispatch({ type: 'RESET', payload: initialValue })}>
        Reset
      </button>
    </div>
  );
}`,
                  explanations: [
                    "initFromProp creates initial state from prop.",
                    "useReducer uses initialValue as second arg and initFromProp as third.",
                    "Initial state is computed once on mount.",
                    "Reset action uses the same init function to reset to original initialValue.",
                    "Input updates state via SET action."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <p>Value: Hello</p>
  <input value="Hello">
  <button>Reset</button>
</div>`,
                  explanations: [
                    "If initialValue prop is 'Hello', the state initializes to { value: 'Hello' }.",
                    "Typing in input updates value via dispatch.",
                    "Clicking Reset resets to the original initialValue."
                  ]
                }
              },
              {
                description: "Expensive initial computation optimized",
                codeExample: {
                  code: `function init(seed) {
  console.log('Running expensive init...');
  let result = [];
  for (let i = 0; i < 1000000; i++) {
    result.push(i);
  }
  return { data: result };
}

function reducer(state, action) {
  return state;
}

function ExpensiveComponent() {
  const [state] = useReducer(reducer, 0, init);
  return <div>Initialized {state.data.length} items</div>;
}`,
                  explanations: [
                    "init function simulates expensive computation.",
                    "Passed as third argument to useReducer.",
                    "Runs only once on mount.",
                    "Without lazy init, this computation would run on every render (if placed directly)."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>Initialized 1000000 items</div>`,
                  explanations: [
                    "Console logs 'Running expensive init...' only once.",
                    "The component displays the number of items."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Initializing state from localStorage with JSON parsing.",
              "Computing initial state that requires expensive calculations (e.g., generating a large dataset).",
              "Deriving initial state from props that should be used only once.",
              "Resetting state to a default value using an action that calls the init function.",
              "When the initial state is the result of a function that should not run on every render."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Passing init function as second argument instead of third",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const [state, dispatch] = useReducer(reducer, init);`,
                    explanation: "This treats `init` as the initial state itself, not as a lazy initializer. The reducer will receive the function as state, causing bugs."
                  },
                  {
                    description: 'Correct',
                    code: `const [state, dispatch] = useReducer(reducer, undefined, init);`,
                    explanation: "Pass initialArg (undefined) as second, init as third."
                  }
                ]
              },
              {
                description: "Expecting init to run on every render",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `function Component({ value }) {
  const [state, dispatch] = useReducer(reducer, value, init);
  // If value prop changes, state does NOT reinitialize automatically.
}`,
                    explanation: "The init function only runs on first render. Changes to the prop used as initialArg will not update state automatically."
                  },
                  {
                    description: 'Correct',
                    code: `// Use useEffect to update state when prop changes, or use a key prop to remount.
useEffect(() => {
  dispatch({ type: 'SET', payload: value });
}, [value]);`,
                    explanation: "Use effect to sync prop changes if needed."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useReducer Lazy Initialization - https://react.dev/reference/react/useReducer#lazy-initialization",
              "React: useReducer - https://react.dev/reference/react/useReducer"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 4: State and Dispatch Usage
      // ---------------------------------------
      {
        title: "State and Dispatch Usage",
        definitions: [
          "Using the state and dispatch returned by useReducer to read data and update it in a component. Dispatch is stable and can be passed down without causing unnecessary re-renders.",
          "The state value is the current state from the reducer. The dispatch function is stable and can be used anywhere in the component, including event handlers and effects. Dispatch accepts an action object and triggers the reducer. Because dispatch is stable, it does not need to be memoized or included in dependency arrays.",
          "You get two things from useReducer: the current state (like a snapshot) and a dispatch function (like a messenger). You read the state to display things, and call dispatch with an action to change the state. Dispatch is the same function every render, so you can safely pass it to children."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Using state and dispatch in a component",
                  code: `const [state, dispatch] = useReducer(reducer, initialState);

// Display state
return <div>{state.count}</div>;

// Update state in event handler
<button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>`,
                  explanations: [
                    "state is used in JSX to show data.",
                    "dispatch is called in event handlers with an action object.",
                    "No need to wrap dispatch in useCallback."
                  ]
                },
                {
                  description: "Passing dispatch to child component via props",
                  code: `function Child({ dispatch }) {
  return <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>;
}

function Parent() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <p>Count: {state.count}</p>
      <Child dispatch={dispatch} />
    </div>
  );
}`,
                  explanations: [
                    "dispatch is passed as a prop to Child.",
                    "Child uses dispatch to send actions.",
                    "Because dispatch is stable, Child will not re-render unnecessarily if Parent re-renders (unless props change)."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Using dispatch in multiple child components",
                codeExample: {
                  code: `import React, { useReducer } from 'react';

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    default:
      return state;
  }
}

function CounterDisplay({ state }) {
  return <p>Count: {state.count}</p>;
}

function IncrementButton({ dispatch }) {
  return <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>;
}

function DecrementButton({ dispatch }) {
  return <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>;
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <CounterDisplay state={state} />
      <IncrementButton dispatch={dispatch} />
      <DecrementButton dispatch={dispatch} />
    </div>
  );
}`,
                  explanations: [
                    "State is passed to CounterDisplay.",
                    "Dispatch is passed to buttons.",
                    "Buttons are simple and receive dispatch without memoization.",
                    "When dispatch is called, state updates and CounterDisplay re-renders; buttons do not re-render because dispatch is stable."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <p>Count: 0</p>
  <button>+</button>
  <button>-</button>
</div>`,
                  explanations: [
                    "Initial count is 0.",
                    "Clicking + increments, clicking - decrements.",
                    "Only CounterDisplay re-renders when count changes."
                  ]
                }
              },
              {
                description: "Using state in an effect after dispatch",
                codeExample: {
                  code: `import React, { useReducer, useEffect } from 'react';

function App() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  useEffect(() => {
    document.title = \`Count: \${state.count}\`;
  }, [state.count]);

  return (
    <button onClick={() => dispatch({ type: 'INCREMENT' })}>
      Increment (current: {state.count})
    </button>
  );
}`,
                  explanations: [
                    "Effect depends on state.count and updates document title.",
                    "After dispatch, state changes, effect runs with new count.",
                    "State is used in render and effect.",
                    "Dispatch triggers re-render, then effect runs after commit."
                  ]
                },
                outputExample: {
                  outputHTML: `<button>Increment (current: 0)</button>`,
                  explanations: [
                    "Initially title is 'Count: 0'.",
                    "After clicking, count becomes 1, title updates to 'Count: 1'."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Passing dispatch to toolbar buttons, while state is displayed in a main area.",
              "Using state in effects to sync with external systems (e.g., localStorage).",
              "Combining state and dispatch in a single component for a form with complex logic.",
              "Separating container and presentational components: container holds state and dispatch, presentational receives props.",
              "Using dispatch in async callbacks after an API response."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Calling dispatch during render (causing infinite loop)",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `function Component() {
  const [state, dispatch] = useReducer(reducer, initialState);
  dispatch({ type: 'INCREMENT' }); // called during render
  return <div>{state.count}</div>;
}`,
                    explanation: "Dispatch during render causes an immediate state update, leading to re-render, which calls dispatch again, creating an infinite loop."
                  },
                  {
                    description: 'Correct',
                    code: `function Component() {
  const [state, dispatch] = useReducer(reducer, initialState);
  // Only dispatch in event handlers or effects
  return <button onClick={() => dispatch({ type: 'INCREMENT' })}>Increment</button>;
}`,
                    explanation: "Dispatch in event handler is safe."
                  }
                ]
              },
              {
                description: "Expecting dispatch to immediately update state for next line",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `dispatch({ type: 'INCREMENT' });
console.log(state.count); // logs old value, not updated`,
                    explanation: "State updates are asynchronous; the new state is not available until next render."
                  },
                  {
                    description: 'Correct',
                    code: `// Use the action to compute next value if needed immediately
const nextCount = state.count + 1;
dispatch({ type: 'INCREMENT' });
console.log(nextCount);`,
                    explanation: "Compute the next value manually or use useEffect to react to state changes."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useReducer - https://react.dev/reference/react/useReducer",
              "React: Extracting State Logic into a Reducer - https://react.dev/learn/extracting-state-logic-into-a-reducer",
              "React: Passing Data Deeply with Context - https://react.dev/learn/passing-data-deeply-with-context"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 5: useReducer with Context (Global State)
      // ---------------------------------------
      {
        title: "useReducer with Context (Global State)",
        definitions: [
          "Combining useReducer and useContext to manage global state: useReducer provides state and dispatch, which are passed down via context to any component in the tree, avoiding prop drilling.",
          "A context is created to hold state and dispatch. A provider component uses useReducer to get [state, dispatch] and provides them via context value. Consumers use useContext to access state and dispatch. The provider value is memoized to prevent unnecessary re-renders.",
          "Instead of passing state and dispatch down through many components, you put them in a context at the top. Then any component, no matter how deep, can use useContext to read the state or dispatch actions. It's like a global store for your app, but with React's built-in tools."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Setting up context with useReducer",
                  code: `import React, { useReducer, createContext, useContext, useMemo } from 'react';

const StateContext = createContext();
const DispatchContext = createContext();

function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    default:
      return state;
  }
}

const initialState = { count: 0 };

function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </StateContext.Provider>
  );
}

function useAppState() {
  return useContext(StateContext);
}

function useAppDispatch() {
  return useContext(DispatchContext);
}

// Usage in a component:
function Counter() {
  const state = useAppState();
  const dispatch = useAppDispatch();
  return (
    <div>
      <p>{state.count}</p>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
    </div>
  );
}`,
                  explanations: [
                    "Create separate contexts for state and dispatch.",
                    "Provider uses useReducer and provides state and dispatch via separate Providers.",
                    "Custom hooks useAppState and useAppDispatch encapsulate useContext.",
                    "Counter uses both hooks to read state and dispatch actions.",
                    "Because state and dispatch are in separate contexts, components that only need dispatch won't re-render when state changes."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Global counter with context and useReducer",
                codeExample: {
                  code: `import React, { useReducer, createContext, useContext, useMemo } from 'react';

const StateContext = createContext();
const DispatchContext = createContext();

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    default:
      return state;
  }
}

function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </StateContext.Provider>
  );
}

function useAppState() {
  return useContext(StateContext);
}

function useAppDispatch() {
  return useContext(DispatchContext);
}

function CounterDisplay() {
  const state = useAppState();
  console.log('CounterDisplay rendered');
  return <div>Count: {state.count}</div>;
}

function CounterButtons() {
  const dispatch = useAppDispatch();
  console.log('CounterButtons rendered');
  return (
    <div>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <CounterDisplay />
      <CounterButtons />
    </AppProvider>
  );
}`,
                  explanations: [
                    "Two contexts: StateContext and DispatchContext.",
                    "AppProvider uses useReducer and provides them separately.",
                    "CounterDisplay uses state; re-renders when count changes.",
                    "CounterButtons uses dispatch only; does NOT re-render on state change because dispatch is stable and in a separate context.",
                    "Console logs demonstrate re-render behavior."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>Count: 0</div>
<div>
  <button>+</button>
  <button>-</button>
</div>`,
                  explanations: [
                    "On initial mount, both components log.",
                    "When + is clicked, state changes, CounterDisplay re-renders and logs again, but CounterButtons does not log because dispatch didn't change.",
                    "This is an optimized pattern."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Global theme management with toggle action.",
              "Authentication state (user, login, logout).",
              "Shopping cart state accessible from any page.",
              "Notification system with add/remove actions.",
              "App-wide settings or preferences."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Using a single context with object value not memoized",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}`,
                    explanation: "The value object is a new reference on every render of AppProvider, causing all consumers to re-render even if state and dispatch haven't changed."
                  },
                  {
                    description: 'Correct',
                    code: `const value = useMemo(() => ({ state, dispatch }), [state]);
return <AppContext.Provider value={value}>{children}</AppContext.Provider>;`,
                    explanation: "Memoize the value object to keep it stable unless state changes."
                  }
                ]
              },
              {
                description: "Not separating contexts leading to all consumers re-rendering on any state change",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `// Single context for both state and dispatch
const AppContext = createContext();
function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}
// Any component that calls useContext(AppContext) re-renders when state changes, even if only using dispatch.`,
                    explanation: "Components that only need dispatch will re-render unnecessarily because the context value changes."
                  },
                  {
                    description: 'Correct',
                    code: `// Separate contexts for state and dispatch
const StateContext = createContext();
const DispatchContext = createContext();
// Provide separately as shown above.`,
                    explanation: "Separating contexts allows dispatch-only components to avoid re-renders."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useReducer - https://react.dev/reference/react/useReducer",
              "React: Scaling Up with Reducer and Context - https://react.dev/learn/scaling-up-with-reducer-and-context",
              "React: useContext - https://react.dev/reference/react/useContext"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 6: Comparing useReducer vs useState
      // ---------------------------------------
      {
        title: "Comparing useReducer vs useState",
        definitions: [
          "Comparison between useReducer and useState to help decide which hook to use for state management in a functional component.",
          "useState is simpler and suitable for independent, simple state values. useReducer is preferable when state logic is complex, involves multiple sub-values that update together, or when the next state depends on previous state in non-trivial ways. useReducer also centralizes transition logic and provides a dispatch function.",
          "useState is like having a light switch for each thing you want to control. useReducer is like having a control panel with many buttons that all go through one central brain. Use the light switch for simple on/off; use the control panel when many things change together or the logic is complicated."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "useState example (simple counter)",
                  code: `const [count, setCount] = useState(0);
const increment = () => setCount(count + 1);`,
                  explanations: [
                    "Simple state with a setter.",
                    "Good for independent values.",
                    "May cause stale closures if multiple updates in one handler."
                  ]
                },
                {
                  description: "useReducer example (counter with multiple actions)",
                  code: `const [state, dispatch] = useReducer(reducer, { count: 0 });
const increment = () => dispatch({ type: 'INCREMENT' });`,
                  explanations: [
                    "State and dispatch from reducer.",
                    "Reducer handles action types.",
                    "Better for multiple related actions or complex transitions."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "When to use useState: simple form input",
                codeExample: {
                  code: `import React, { useState } from 'react';

function SimpleForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <div>
      <input value={name} onChange={e => setName(e.target.value)} />
      <input value={email} onChange={e => setEmail(e.target.value)} />
    </div>
  );
}`,
                  explanations: [
                    "Two independent state fields.",
                    "useState is simple and readable.",
                    "No need for reducer."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <input value="">
  <input value="">
</div>`,
                  explanations: [
                    "Each input manages its own state.",
                    "Updates are straightforward."
                  ]
                }
              },
              {
                description: "When to use useReducer: multi-step form or complex object",
                codeExample: {
                  code: `import React, { useReducer } from 'react';

const initialState = { step: 1, name: '', email: '', isValid: false };

function reducer(state, action) {
  switch (action.type) {
    case 'NEXT_STEP':
      return { ...state, step: state.step + 1 };
    case 'SET_NAME':
      return { ...state, name: action.payload, isValid: action.payload.length > 0 && state.email.includes('@') };
    case 'SET_EMAIL':
      return { ...state, email: action.payload, isValid: state.name.length > 0 && action.payload.includes('@') };
    default:
      return state;
  }
}

function MultiStepForm() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div>
      <p>Step: {state.step}</p>
      <input value={state.name} onChange={e => dispatch({ type: 'SET_NAME', payload: e.target.value })} />
      <input value={state.email} onChange={e => dispatch({ type: 'SET_EMAIL', payload: e.target.value })} />
      <button onClick={() => dispatch({ type: 'NEXT_STEP' })} disabled={!state.isValid}>Next</button>
    </div>
  );
}`,
                  explanations: [
                    "State object has multiple fields that affect each other (name and email validity).",
                    "Reducer centralizes update logic and validation.",
                    "useState would require multiple setState calls and possibly useEffect to keep isValid in sync, which is messier."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <p>Step: 1</p>
  <input value="">
  <input value="">
  <button disabled>Next</button>
</div>`,
                  explanations: [
                    "The Next button is disabled until name and email are valid.",
                    "Reducer updates isValid based on both fields.",
                    "This logic is centralized and easier to test."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Forms with multiple interdependent fields (validation, steps).",
              "Data grids with sorting, filtering, pagination (multiple related state values).",
              "Shopping cart with items, quantities, totals (complex calculations).",
              "Any component where state transitions follow a finite set of actions.",
              "When you need to pass dispatch to many children without prop drilling (combine with context)."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Using useReducer for trivial state causing unnecessary boilerplate",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const [state, dispatch] = useReducer(reducer, { visible: false });
// where reducer just toggles boolean`,
                    explanation: "For a simple boolean toggle, useState is shorter and clearer.",
                  },
                  {
                    description: 'Correct',
                    code: `const [visible, setVisible] = useState(false);
const toggle = () => setVisible(v => !v);`,
                    explanation: "Use useState for simple independent state."
                  }
                ]
              },
              {
                description: "Using useState for complex interdependent state leading to scattered logic and stale closures",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [isValid, setIsValid] = useState(false);
// Need to keep isValid in sync using useEffect or manual updates in each handler`,
                    explanation: "This can lead to bugs and excessive renders. useReducer would centralize logic."
                  },
                  {
                    description: 'Correct',
                    code: `// Use useReducer with a single state object and reducer handling SET_NAME, SET_EMAIL, updating isValid.`,
                    explanation: "Reducer keeps related state transitions together."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useReducer vs useState - https://react.dev/learn/extracting-state-logic-into-a-reducer#comparing-usestate-and-usereducer",
              "React: Choosing the State Structure - https://react.dev/learn/choosing-the-state-structure",
              "React: useState - https://react.dev/reference/react/useState"
            ]
          }
        ]
      }
  ]}
]

/*[
    {
        title: 'What is useReducer?', definitions: [
            `useReducer is a React Hook designed for managing complex state logic in functional components.`,
            `If your component's state resembles a multi-step form, a nested object, or if the next state depends on multiple previous state values, useReducer is usually cleaner and more predictable than useState.`
        ], example: {
            syntax: {
                codeSyntax: `const [state, dispatch] = useReducer(reducer, initialState);`,
                explanations: [
                    <><strong>state</strong>(Any) - The current reactive state value.</>,
                    <><strong>dispatch</strong>(Function) - The function you call from event handlers to trigger a state update.</>,
                    <><strong>reducer</strong>(Function) - A custom function that takes `(state, action)` and returns the new state.</>,
                    <><strong>initialState</strong>(Any) - The starting state value (usually an object).</>,
                ]
            }
        }
    }, {
        title: 'The 4 Core Building Blocks', lists: [
            {
                title: '1. Initial State (`initialState`)', definitions: [
                    `The baseline data structure your component starts with.`,
                    `Centralizing state in one object prevents scattered, out-of-sync \`useState\` hooks.`
                ], example: {
                    codeExample: {code: `const initialState = {\n    count: 0,\n    step: 1,\n    error: null\n};`}
                }
            }, {
                title: '2. Action (`action`)', definitions: [
                    `A plain JavaScript object describing **what happened** in the UI. By convention, it contains a \`type\` string (an event name) and an optional \`payload\` (extra data needed to perform the update).`,
                ], example: {
                    codeExample: {
                        description: 'Examples of action objects',
                        code: `const incrementAction = { type: 'INCREMENT' };\nconst setStepAction = { type: 'SET_STEP', payload: 5 };`
                    }
                }
            }, {
                title: '3. Reducer Function (`reducer`)', definitions: [
                    'A **pure function** that receives the current `state` and the incoming `action`, evaluates the action type, and returns a **brand-new state object**.',
                ], example: {
                    codeExample: {
                        code: `function counterReducer(state, action) {
    switch (action.type) {
        case 'INCREMENT':
            // Always spread existing state to preserve unedited properties
            return { ...state, count: state.count + state.step };

        case 'DECREMENT':
            return { ...state, count: state.count - state.step };
    
        case 'SET_STEP':
            return { ...state, step: action.payload };
    
        case 'RESET':
            return initialState;
    
        default:
            // Throwing an error catches typos in action names quickly
            throw new Error(\`Unhandled action type: $\{action.type}\`);
    }
}`
                    },
                    explanation: <><strong>Crucial Rule:</strong><ul><li>Reducers must be <strong>pure functions</strong>.</li>
                    <li>Never mutate state directly (`state.count++` is forbidden).</li>
                    <li>Never place side effects (API calls, timers, `console.log`) inside the reducer.</li></ul></>
                }
            }, {
                title: '4. Dispatching Actions (`dispatch`)', definition: 'Called inside your UI handlers to fire off an event. Calling `dispatch` tells React to run your reducer with the action you passed.', example: {
                    codeExample: {
                        description: 'Inside a React component event handler',
                        code: `<button onClick={() => dispatch({ type: 'INCREMENT' })}>\n    Add\n</button>\n
<button onClick={() => dispatch({ type: 'SET_STEP', payload: 10 })}>\n    Set Step to 10\n</button>`
                    }
                }
            }
        ]
    }, {
        title: '',
        exampleForm: {
            inputsForms: [
                {label: 'Age', valueNumber: 20}
            ],
            example: (e) => ({
                codeExample: {
                    code: `import { useReducer } from 'react';

let initialState = { age: ${String(e[0].valueNumber)} };

function reducer(state, action) {
    switch(action.type) {
        case "INCREMENT_AGE":
            return { age: state.age + 1 };
        case "DECREMENT_AGE":
            return { age: state.age - 1 };
        default:
            throw Error('Unknown action.');
    }
}

function Age() {
    const [state, dispatch] = useReducer(reducer, initialState);

    const handleIncrement = () => dispatch({ type: 'INCREMENT_AGE' })
    const handleDecrement = () => dispatch({ type: 'DECREMENT_AGE' })
  
    return (
        <>
            <button onClick={handleIncrement}>Increment age</button>
            <button onClick={handleDecrement}>Decrement age</button>
            <p>Hello! You are {state.age}.</p>
        </>
    );
}`
                },
                outputExample: {outputHTML: <Age ageNumber={e[0].valueNumber}/>}
            })
        }
    } /*{
        title: 'Complete Working Example: Form with Async States', 
        definition: 'Here is how all 4 pieces fit together in a real-world scenario (handling form inputs, submission loading, and error handling).'
    }
]


import React, { useReducer } from 'react';

// 1. DEFINE INITIAL STATE
const initialState = {
    username: '',
    email: '',
    status: 'idle', // 'idle' | 'submitting' | 'success' | 'error'
    errorMessage: null,
};

// 2. DEFINE REDUCER
function formReducer(state, action) {
    switch (action.type) {
        case 'FIELD_CHANGE':
            return {
                ...state,
                [action.field]: action.value,
            };
        case 'SUBMIT_START':
            return {
                ...state,
                status: 'submitting',
                errorMessage: null,
            };
        case 'SUBMIT_SUCCESS':
            return {
                ...initialState, // Resets inputs
                status: 'success',
            };
        case 'SUBMIT_ERROR':
            return {
                ...state,
                status: 'error',
                errorMessage: action.payload,
            };
        default:
            return state;
    }
}

// 3. COMPONENT IMPLEMENTATION
export function SignupForm() {
    const [state, dispatch] = useReducer(formReducer, initialState);
  
    const handleSubmit = async (e) => {
        e.preventDefault();
        dispatch({ type: 'SUBMIT_START' });
    
        try {
            // Simulate API call
            await new Promise((resolve, reject) =>
                setTimeout(state.username ? resolve : reject, 1000)
            );
            dispatch({ type: 'SUBMIT_SUCCESS' });
        } catch (err) {
            dispatch({
                type: 'SUBMIT_ERROR',
                payload: 'Username is required to sign up!',
            });
        }
    };

    const handleChange = (e) => {
        dispatch({
            type: 'FIELD_CHANGE',
            field: e.target.name, // Dynamic field selection
            value: e.target.value,
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Sign Up</h2>
      
            <input type="text" name="username" placeholder="Username"
                   value={state.username} onChange={handleChange}/>
      
            <input type="email" name="email" placeholder="Email"
                   value={state.email} onChange={handleChange}/>
      
            <button type="submit" disabled={state.status === 'submitting'}>
                {state.status === 'submitting' ? 'Saving...' : 'Submit'}
            </button>
      
            {state.status === 'error' && (<p style={{ color: 'red' }}>{state.errorMessage}</p>)}
            {state.status === 'success' && (<p style={{ color: 'green' }}>Account created successfully!</p>)}
        </form>
    );
}


## 📊 `useState` vs `useReducer`

| Decision Factor | `useState` | `useReducer` |
| --- | --- | --- |
| **Data Types** | Primitives (strings, numbers, booleans) | Objects, arrays, deeply nested structures |
| **Logic Complexity** | Simple toggle, counter, or single field updates | Related states (e.g., `isLoading`, `data`, `error` updating together) |
| **Code Location** | Inline inside the component render body | Extracted outside the component (isolated, reusable, exportable) |
| **Testing** | Harder to test state updates independently | Reducer can be unit-tested as a pure function without rendering React |

---

## 💡 Pro Tips & Performance Hints

1. **Lazy Initialization:** If initializing state involves heavy computation (e.g., reading from `localStorage`), pass a 3rd function argument to delay execution until initial render:
```javascript
const [state, dispatch] = useReducer(reducer, initialArg, (arg) => {
  return { count: arg + expensiveCalculation() };
});

```


2. **Stable `dispatch` Reference:** React guarantees that `dispatch` function identity stays stable across re-renders. You can pass `dispatch` down to child components safely without causing extra re-renders or requiring `useCallback`.
3. **Use String Constants or Action Enums:** For large codebases, store action types in objects to prevent typo bugs:
```javascript
const ACTIONS = {
  SET_TEXT: 'SET_TEXT',
  SUBMIT: 'SUBMIT',
};

*/