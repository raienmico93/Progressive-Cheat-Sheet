import { type Components } from "../../../../components/Documentation"

export const ReactUseContext: Components[] = [
  {
    title: "React useContext",
    definitions: [
      "useContext is a React Hook that allows functional components to consume a context value, enabling access to shared data without passing props down manually at every level (prop drilling).",
      "useContext is a built-in React Hook that accepts a context object (created by React.createContext) and returns the current context value for that context. When the context value updates, the component using useContext re-renders with the new value. It is part of the Context API for managing global or shared state.",
      "Imagine you have a theme (like dark mode or light mode) that many components need to know about. Instead of passing the theme down as props through every component, you create a 'context' box that holds the theme, and any component can 'look inside' that box using useContext to get the current theme. It's like a global variable that React knows how to update efficiently."
    ],
    lists: [
      // ---------------------------------------
      // CORE CONCEPT 1: Basic useContext Hook
      // ---------------------------------------
      {
        title: "Basic useContext Hook",
        definitions: [
          "The basic usage of useContext to read a context value inside a functional component, replacing the older Context.Consumer pattern.",
          "useContext is called with a context object (the result of React.createContext). It returns the current value for that context. The hook causes the component to re-render whenever the context value changes, as determined by the nearest Provider above.",
          "You write `const theme = useContext(ThemeContext);` inside your component. This gives you the current theme value from the nearest ThemeContext.Provider. If the theme changes, your component automatically updates."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Basic useContext syntax",
                  code: `import React, { useContext } from 'react';

const MyContext = React.createContext(defaultValue);

function MyComponent() {
  const value = useContext(MyContext);
  return <div>{value}</div>;
}`,
                  explanations: [
                    "Import useContext from 'react'.",
                    "Assume MyContext is created with createContext.",
                    "Call useContext(MyContext) inside the component to get the current value.",
                    "The returned `value` can be used in JSX or logic.",
                    "If a Provider above supplies a different value, that value is used; otherwise, defaultValue."
                  ]
                },
                {
                  description: "Using useContext with a theme context",
                  code: `import React, { useContext } from 'react';

// Assume ThemeContext was created earlier
const theme = useContext(ThemeContext);

return <div style={{ background: theme.background, color: theme.text }}>Hello</div>;`,
                  explanations: [
                    "The ThemeContext is a context object.",
                    "useContext returns the current theme object.",
                    "The theme properties are used for styling.",
                    "If the theme changes, the component re-renders with new styles."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Consuming a theme context in a component",
                codeExample: {
                  code: `import React, { createContext, useContext } from 'react';

// Create a context with a default theme
const ThemeContext = createContext({ background: 'white', text: 'black' });

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return (
    <button style={{ background: theme.background, color: theme.text }}>
      Themed Button
    </button>
  );
}

function App() {
  const darkTheme = { background: 'black', text: 'white' };
  return (
    <ThemeContext.Provider value={darkTheme}>
      <ThemedButton />
    </ThemeContext.Provider>
  );
}`,
                  explanations: [
                    "Create ThemeContext with a default light theme.",
                    "ThemedButton uses useContext to get the current theme.",
                    "In App, a Provider supplies a dark theme.",
                    "ThemedButton will render with black background and white text because the Provider value overrides the default.",
                    "If no Provider existed, it would use the default light theme."
                  ]
                },
                outputExample: {
                  outputHTML: `<button style="background: black; color: white;">Themed Button</button>`,
                  explanations: [
                    "The Provider supplies the dark theme, so the button styles reflect that.",
                    "The component re-renders if the theme value changes."
                  ]
                }
              },
              {
                description: "Using useContext with multiple consumers",
                codeExample: {
                  code: `import React, { createContext, useContext } from 'react';

const UserContext = createContext(null);

function UserProfile() {
  const user = useContext(UserContext);
  if (!user) return <div>Not logged in</div>;
  return <div>Welcome, {user.name}!</div>;
}

function App() {
  const user = { name: 'Alice' };
  return (
    <UserContext.Provider value={user}>
      <UserProfile />
    </UserContext.Provider>
  );
}`,
                  explanations: [
                    "Create UserContext with default null.",
                    "UserProfile consumes the context; if user is null, shows 'Not logged in'.",
                    "App provides a user object.",
                    "UserProfile renders the user's name."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>Welcome, Alice!</div>`,
                  explanations: [
                    "The Provider supplies the user object.",
                    "UserProfile reads it and displays the name."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Reading the current theme (dark/light) in a component.",
              "Accessing the authenticated user object in a navigation bar.",
              "Getting the current locale for i18n in a text component.",
              "Reading application configuration settings (e.g., API base URL) from a context.",
              "Consuming a feature flag value to conditionally render UI."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Forgetting to wrap component with Provider",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const theme = useContext(ThemeContext); // no Provider in tree
// theme will be the default value (undefined if not set), causing errors when accessing properties`,
                    explanation: "If no Provider is present, the context returns the default value passed to createContext. If that default is undefined, trying to access theme.background will throw an error."
                  },
                  {
                    description: 'Correct',
                    code: `// Ensure a Provider is above the component
<ThemeContext.Provider value={myTheme}>
  <MyComponent />
</ThemeContext.Provider>`,
                    explanation: "Wrap the component tree with a Provider to supply a value."
                  }
                ]
              },
              {
                description: "Passing a Provider instead of a context object to useContext",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const value = useContext(MyContext.Provider); // wrong
// TypeError: Cannot read properties of undefined`,
                    explanation: "useContext expects the context object (MyContext), not the Provider component. Passing .Provider will not work."
                  },
                  {
                    description: 'Correct',
                    code: `const value = useContext(MyContext);`,
                    explanation: "Pass the context object itself."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useContext - https://react.dev/reference/react/useContext",
              "React: Passing Data Deeply with Context - https://react.dev/learn/passing-data-deeply-with-context",
              "React: createContext - https://react.dev/reference/react/createContext"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 2: Creating and Providing Context
      // ---------------------------------------
      {
        title: "Creating and Providing Context",
        definitions: [
          "Creating and providing context involves using React.createContext to define a context object with a default value, and then using the Context.Provider component to supply a value to all descendant components.",
          "React.createContext(defaultValue) returns a context object with a Provider and a Consumer. The Provider accepts a `value` prop and makes it available to all descendants that consume the context. The value can be any JavaScript value (object, string, function, etc.). The default value is used when a component consumes the context without a Provider above.",
          "You first create a 'context box' using createContext, which is like a container for shared data. Then, you wrap the part of your app that needs the data with a Provider, telling React what value to put in the box. All components inside can then read that value using useContext."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Creating a context with default value",
                  code: `import React from 'react';

// Create a context with a default value
const MyContext = React.createContext('default value');

export default MyContext;`,
                  explanations: [
                    "Import React (or use named import).",
                    "Call createContext with a default value.",
                    "The returned object is the context, which can be exported and reused."
                  ]
                },
                {
                  description: "Providing a value using Provider",
                  code: `import MyContext from './MyContext';

function App() {
  const value = 'Hello from Provider';
  return (
    <MyContext.Provider value={value}>
      {/* children can consume MyContext */}
    </MyContext.Provider>
  );
}`,
                  explanations: [
                    "Wrap the component tree with MyContext.Provider.",
                    "The `value` prop provides the data to all descendants.",
                    "Any component inside can use useContext(MyContext) to get the value."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Creating and providing a theme context",
                codeExample: {
                  code: `import React, { createContext, useContext } from 'react';

// 1. Create context with a default theme
const ThemeContext = createContext({ background: 'white', text: 'black' });

// 2. Component that consumes the theme
function ThemedBox() {
  const theme = useContext(ThemeContext);
  return <div style={{ background: theme.background, color: theme.text }}>Box</div>;
}

// 3. App provides a dark theme
function App() {
  const darkTheme = { background: 'black', text: 'white' };
  return (
    <ThemeContext.Provider value={darkTheme}>
      <ThemedBox />
    </ThemeContext.Provider>
  );
}`,
                  explanations: [
                    "createContext creates a context with default light theme.",
                    "ThemedBox consumes the theme via useContext.",
                    "App wraps ThemedBox with Provider and supplies a dark theme.",
                    "ThemedBox will render with black background and white text."
                  ]
                },
                outputExample: {
                  outputHTML: `<div style="background: black; color: white;">Box</div>`,
                  explanations: [
                    "The Provider value overrides the default.",
                    "ThemedBox re-renders when the value changes."
                  ]
                }
              },
              {
                description: "Providing a user object context",
                codeExample: {
                  code: `import React, { createContext, useContext } from 'react';

const UserContext = createContext(null);

function UserGreeting() {
  const user = useContext(UserContext);
  return user ? <h1>Hello, {user.name}</h1> : <h1>Please log in</h1>;
}

function App() {
  const user = { name: 'Alice', age: 30 };
  return (
    <UserContext.Provider value={user}>
      <UserGreeting />
    </UserContext.Provider>
  );
}`,
                  explanations: [
                    "UserContext default is null.",
                    "UserGreeting consumes the user; if null, shows login message.",
                    "App provides a user object.",
                    "UserGreeting renders 'Hello, Alice'."
                  ]
                },
                outputExample: {
                  outputHTML: `<h1>Hello, Alice</h1>`,
                  explanations: [
                    "The Provider supplies the user, so the greeting shows the name."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Defining a theme context for light/dark mode.",
              "Creating a user authentication context to store current user.",
              "Setting up a locale context for internationalization.",
              "Providing a configuration context (e.g., API endpoints).",
              "Creating a cart context for e-commerce applications."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Providing an object literal directly causing re-render every time",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `function App() {
  return (
    <MyContext.Provider value={{ data: 'some value' }}>
      {/* children */}
    </MyContext.Provider>
  );
}`,
                    explanation: "Every time App re-renders, a new object is created for value, causing all consumers to re-render even if the data is the same. This can lead to performance issues."
                  },
                  {
                    description: 'Correct',
                    code: `const contextValue = useMemo(() => ({ data: 'some value' }), []);
<MyContext.Provider value={contextValue}>...</MyContext.Provider>`,
                    explanation: "Memoize the value to keep a stable reference unless dependencies change."
                  }
                ]
              },
              {
                description: "Forgetting to provide a value to Provider",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `<MyContext.Provider>
  {/* children */}
</MyContext.Provider>`,
                    explanation: "The value prop is omitted; it defaults to the createContext default value. If you intended to supply a specific value, this is a bug."
                  },
                  {
                    description: 'Correct',
                    code: `<MyContext.Provider value={myValue}>
  {/* children */}
</MyContext.Provider>`,
                    explanation: "Always include the value prop."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - createContext - https://react.dev/reference/react/createContext",
              "React: Context - https://react.dev/learn/passing-data-deeply-with-context",
              "React: Context Provider - https://react.dev/reference/react/createContext#provider"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 3: Consuming Multiple Contexts
      // ---------------------------------------
      {
        title: "Consuming Multiple Contexts",
        definitions: [
          "Consuming multiple contexts means using the useContext hook multiple times in a single component to read values from different context objects, each providing distinct pieces of shared data.",
          "A component can call useContext for several different contexts. Each call is independent and returns the value from the corresponding nearest Provider. The component will re-render if any of the consumed context values change.",
          "If your component needs both the current theme and the current user, you can use useContext twice: once for ThemeContext and once for UserContext. It's like reading from two different boxes; you can use both values together."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Consuming two contexts in one component",
                  code: `import React, { useContext } from 'react';

const theme = useContext(ThemeContext);
const user = useContext(UserContext);

// Use both values in the component`,
                  explanations: [
                    "Call useContext for each context you want to consume.",
                    "The results are stored in separate variables.",
                    "They can be used together in JSX or logic.",
                    "If either context value changes, the component re-renders."
                  ]
                },
                {
                  description: "Example with three contexts",
                  code: `const theme = useContext(ThemeContext);
const user = useContext(UserContext);
const locale = useContext(LocaleContext);

// Combine them to render a localized greeting with user's name and theme styles`,
                  explanations: [
                    "Multiple contexts can be consumed.",
                    "Each useContext returns the value from the matching Provider.",
                    "The component becomes reactive to any of these contexts."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Component using theme and user contexts",
                codeExample: {
                  code: `import React, { createContext, useContext } from 'react';

const ThemeContext = createContext('light');
const UserContext = createContext(null);

function UserCard() {
  const theme = useContext(ThemeContext);
  const user = useContext(UserContext);

  return (
    <div style={{ background: theme === 'dark' ? '#333' : '#fff', color: theme === 'dark' ? '#fff' : '#000' }}>
      {user ? <span>User: {user.name}</span> : <span>Guest</span>}
    </div>
  );
}

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <UserContext.Provider value={{ name: 'Alice' }}>
        <UserCard />
      </UserContext.Provider>
    </ThemeContext.Provider>
  );
}`,
                  explanations: [
                    "ThemeContext provides a string 'dark'.",
                    "UserContext provides an object with name.",
                    "UserCard consumes both contexts using useContext.",
                    "It renders a dark background and 'User: Alice'."
                  ]
                },
                outputExample: {
                  outputHTML: `<div style="background: rgb(51, 51, 51); color: rgb(255, 255, 255);"><span>User: Alice</span></div>`,
                  explanations: [
                    "The theme is 'dark' so background is #333 and text is white.",
                    "The user is provided, so it shows User: Alice."
                  ]
                }
              },
              {
                description: "Component using locale and theme",
                codeExample: {
                  code: `import React, { createContext, useContext } from 'react';

const LocaleContext = createContext('en');
const ThemeContext = createContext('light');

function Greeting() {
  const locale = useContext(LocaleContext);
  const theme = useContext(ThemeContext);
  const message = locale === 'en' ? 'Hello' : 'Bonjour';
  const style = { color: theme === 'dark' ? 'white' : 'black', background: theme === 'dark' ? '#222' : '#f0f0f0' };

  return <div style={style}>{message}</div>;
}

function App() {
  return (
    <LocaleContext.Provider value="fr">
      <ThemeContext.Provider value="dark">
        <Greeting />
      </ThemeContext.Provider>
    </LocaleContext.Provider>
  );
}`,
                  explanations: [
                    "Two contexts: Locale and Theme.",
                    "Greeting consumes both.",
                    "Locale 'fr' gives 'Bonjour', theme 'dark' gives dark styling."
                  ]
                },
                outputExample: {
                  outputHTML: `<div style="color: white; background: rgb(34, 34, 34);">Bonjour</div>`,
                  explanations: [
                    "The message is 'Bonjour' because locale is 'fr'.",
                    "The style is dark because theme is 'dark'."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "A navbar that needs both user info and theme.",
              "A product card that requires locale for text and cart context for actions.",
              "A dashboard widget that uses theme and feature flags.",
              "A form that uses validation rules from a config context and current language.",
              "Any component that composes multiple independent global states."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Mixing up context variables",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const value1 = useContext(ContextA);
const value2 = useContext(ContextA); // Should be ContextB`,
                    explanation: "Using the same context twice will return the same value; you won't get the second context's value. This is a logical error."
                  },
                  {
                    description: 'Correct',
                    code: `const value1 = useContext(ContextA);
const value2 = useContext(ContextB);`,
                    explanation: "Use different context objects for different data."
                  }
                ]
              },
              {
                description: "Missing a Provider for one context causing undefined",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const theme = useContext(ThemeContext);
const user = useContext(UserContext); // No UserContext.Provider above
// user will be the default value (null or undefined), causing errors if accessed.`,
                    explanation: "If a Provider is missing, the default value is used. If that is null and you try to access properties, it will throw."
                  },
                  {
                    description: 'Correct',
                    code: `// Ensure all necessary Providers are present
<UserContext.Provider value={someUser}>
  <Component />
</UserContext.Provider>`,
                    explanation: "Wrap with Providers for all contexts the component consumes."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useContext - https://react.dev/reference/react/useContext",
              "React: Scaling Up with Reducer and Context - https://react.dev/learn/scaling-up-with-reducer-and-context"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 4: Updating Context Value
      // ---------------------------------------
      {
        title: "Updating Context Value",
        definitions: [
          "Updating context value refers to the pattern where the Provider's value is derived from React state (e.g., useState) and includes a setter function or dispatch, allowing consumers to modify the shared value and trigger re-renders.",
          "The Provider's value can be an object containing both the current state and functions to update it, typically from useState or useReducer. When a consumer calls the updater function, the state changes, the Provider re-renders, and all consumers get the new value. The value object should be memoized (using useMemo) to avoid unnecessary re-renders.",
          "If you want a theme toggle button to change the theme for the whole app, you put the theme state and a toggle function in a context. The Provider passes both down. Any component can use useContext to get the theme and the toggle function, and when toggle is called, the theme changes everywhere."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Provider with state and setter in context value",
                  code: `import React, { useState, createContext, useContext, useMemo } from 'react';

const ThemeContext = createContext({ theme: 'light', toggleTheme: () => {} });

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  const value = useMemo(() => ({ theme, toggleTheme }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// Usage in a component:
function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return <button onClick={toggleTheme}>Current: {theme}</button>;
}`,
                  explanations: [
                    "Create context with default object including a no-op toggle.",
                    "ThemeProvider manages theme state.",
                    "toggleTheme function updates state.",
                    "Memoize the value object to keep stable reference unless theme changes.",
                    "Consumers can destructure theme and toggleTheme from context."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Theme toggle with context",
                codeExample: {
                  code: `import React, { useState, createContext, useContext, useMemo } from 'react';

const ThemeContext = createContext({ theme: 'light', toggleTheme: () => {} });

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  const value = useMemo(() => ({ theme, toggleTheme }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

function ThemedApp() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <div style={{ background: theme === 'light' ? '#fff' : '#000', color: theme === 'light' ? '#000' : '#fff', padding: 20 }}>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <ThemedApp />
    </ThemeProvider>
  );
}`,
                  explanations: [
                    "ThemeProvider manages the theme state.",
                    "toggleTheme toggles between light and dark.",
                    "value memoized based on theme.",
                    "ThemedApp consumes theme and toggleTheme.",
                    "Clicking button calls toggleTheme, which updates state, causes re-render, and new theme is applied."
                  ]
                },
                outputExample: {
                  outputHTML: `<div style="background: rgb(255, 255, 255); color: rgb(0, 0, 0); padding: 20px;">
  <p>Current theme: light</p>
  <button>Toggle Theme</button>
</div>`,
                  explanations: [
                    "Initial render shows light theme.",
                    "After clicking toggle, the background changes to black and text to white, and text updates to 'dark'."
                  ]
                }
              },
              {
                description: "Cart context with add item function",
                codeExample: {
                  code: `import React, { useState, createContext, useContext, useMemo, useCallback } from 'react';

const CartContext = createContext({ items: [], addItem: () => {} });

function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const addItem = useCallback((item) => {
    setItems(prev => [...prev, item]);
  }, []);
  const value = useMemo(() => ({ items, addItem }), [items, addItem]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

function Product({ product }) {
  const { addItem } = useContext(CartContext);
  return <button onClick={() => addItem(product)}>Add to Cart</button>;
}

function Cart() {
  const { items } = useContext(CartContext);
  return <ul>{items.map((item, i) => <li key={i}>{item.name}</li>)}</ul>;
}`,
                  explanations: [
                    "CartProvider manages items array.",
                    "addItem is memoized with useCallback.",
                    "value memoized on items and addItem.",
                    "Product component uses addItem from context.",
                    "Cart component displays items from context."
                  ]
                },
                outputExample: {
                  outputHTML: `<button>Add to Cart</button>
<ul></ul>`,
                  explanations: [
                    "Initially cart is empty.",
                    "Clicking 'Add to Cart' adds the product, and the Cart list updates."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Theme toggling (light/dark mode) across an app.",
              "User authentication: login, logout, user profile updates.",
              "Shopping cart: adding, removing, updating quantities.",
              "Notification system: pushing and clearing notifications.",
              "Language/locale switching."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Not memoizing the context value causing unnecessary re-renders",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `function Provider({ children }) {
  const [state, setState] = useState(0);
  return <MyContext.Provider value={{ state, setState }}>{children}</MyContext.Provider>;
}`,
                    explanation: "The value object is a new object on every Provider render, causing all consumers to re-render even if state didn't change (e.g., due to parent re-render)."
                  },
                  {
                    description: 'Correct',
                    code: `const value = useMemo(() => ({ state, setState }), [state]);
return <MyContext.Provider value={value}>{children}</MyContext.Provider>;`,
                    explanation: "Memoize the value to keep it stable unless state changes."
                  }
                ]
              },
              {
                description: "Forgetting to include updater in default context causing undefined in consumers",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const MyContext = createContext({ data: null }); // no updater
// Consumer: const { data, updateData } = useContext(MyContext); updateData is undefined`,
                    explanation: "If a consumer expects an updater but the context default doesn't include it, it will be undefined and cause a runtime error when called."
                  },
                  {
                    description: 'Correct',
                    code: `const MyContext = createContext({ data: null, updateData: () => {} });`,
                    explanation: "Provide a no-op function as default to avoid undefined errors."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useContext - https://react.dev/reference/react/useContext",
              "React: Scaling Up with Reducer and Context - https://react.dev/learn/scaling-up-with-reducer-and-context"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 5: useContext with useReducer
      // ---------------------------------------
      {
        title: "useContext with useReducer",
        definitions: [
          "Combining useContext and useReducer to manage complex global state with a reducer function, providing a Redux-like pattern within React without external libraries.",
          "useReducer returns a state and a dispatch function. These are passed down via context, allowing any component to dispatch actions to update state. The reducer function specifies how state transitions occur. useContext is used to consume the state and dispatch.",
          "Imagine your app has many ways to update a list of items (add, remove, update). Instead of many setState functions, you write one 'reducer' function that handles all cases. You put the state and dispatch in context, and components use useContext to get dispatch and call it with an action type."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Setting up context with useReducer",
                  code: `import React, { useReducer, createContext, useContext, useMemo } from 'react';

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

const CounterContext = createContext();

function CounterProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <CounterContext.Provider value={value}>{children}</CounterContext.Provider>;
}

function Counter() {
  const { state, dispatch } = useContext(CounterContext);
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
    </div>
  );
}`,
                  explanations: [
                    "Define reducer and initial state.",
                    "Create a context.",
                    "Provider uses useReducer to get state and dispatch.",
                    "Memoize the value object (dispatch is stable, but state changes).",
                    "Counter consumes context, uses state.count and dispatches actions."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Todo list with useReducer and context",
                codeExample: {
                  code: `import React, { useReducer, createContext, useContext, useMemo, useState } from 'react';

const TodoContext = createContext();

const initialState = { todos: [] };

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TODO':
      return { todos: [...state.todos, { id: Date.now(), text: action.payload }] };
    case 'REMOVE_TODO':
      return { todos: state.todos.filter(todo => todo.id !== action.payload) };
    default:
      return state;
  }
}

function TodoProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

function TodoApp() {
  const { state, dispatch } = useContext(TodoContext);
  const [input, setInput] = useState('');

  const addTodo = () => {
    if (input.trim()) {
      dispatch({ type: 'ADD_TODO', payload: input });
      setInput('');
    }
  };

  return (
    <div>
      <input value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={addTodo}>Add</button>
      <ul>
        {state.todos.map(todo => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => dispatch({ type: 'REMOVE_TODO', payload: todo.id })}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}`,
                  explanations: [
                    "Reducer handles ADD_TODO and REMOVE_TODO.",
                    "Provider uses useReducer and memoizes value.",
                    "TodoApp consumes context, uses local state for input, dispatches actions.",
                    "Add button dispatches ADD_TODO with payload.",
                    "Delete button dispatches REMOVE_TODO with id."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <input value="">
  <button>Add</button>
  <ul>
    <li>Buy milk <button>Delete</button></li>
  </ul>
</div>`,
                  explanations: [
                    "Initially list empty.",
                    "After typing 'Buy milk' and clicking Add, the todo appears.",
                    "Clicking Delete removes the todo."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Managing a shopping cart with add, remove, update quantity actions.",
              "Handling complex form state with multiple fields and validation actions.",
              "Implementing a theme with multiple options and transitions.",
              "Building a notification system with add, remove, clear actions.",
              "Creating a global app state similar to Redux but using built-in hooks."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Reducer mutates state directly",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `function reducer(state, action) {
  if (action.type === 'ADD') {
    state.items.push(action.item);
    return state;
  }
  return state;
}`,
                    explanation: "Mutating the state object and returning the same reference will not trigger re-renders because React may bail out if Object.is sees the same state."
                  },
                  {
                    description: 'Correct',
                    code: `function reducer(state, action) {
  if (action.type === 'ADD') {
    return { ...state, items: [...state.items, action.item] };
  }
  return state;
}`,
                    explanation: "Return a new object with new array to ensure re-render."
                  }
                ]
              },
              {
                description: "Missing default case in reducer",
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
                    explanation: "Always include a default case returning the current state."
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
      // CORE CONCEPT 6: Performance Considerations and Context Splitting
      // ---------------------------------------
      {
        title: "Performance Considerations and Context Splitting",
        definitions: [
          "Performance considerations with useContext involve minimizing unnecessary re-renders of consumers when context values change, and context splitting is a technique where multiple contexts are created for different slices of state to isolate re-renders.",
          "When a context value changes, all components that consume that context (via useContext or Consumer) re-render, even if they only use a part of the value that didn't change. To optimize, split the context into smaller, independent contexts (e.g., one for state, one for dispatch, or separate domains). Also memoize provider values to avoid reference changes.",
          "If you have one big context with both theme and user, and only the user changes, all components reading the theme also re-render unnecessarily. Instead, you can have a ThemeContext and a UserContext separately. Then, when user changes, only components using UserContext re-render. That's context splitting."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Splitting state and dispatch contexts",
                  code: `const StateContext = createContext();
const DispatchContext = createContext();

function Provider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </StateContext.Provider>
  );
}

// Component that only dispatches
function IncrementButton() {
  const dispatch = useContext(DispatchContext);
  return <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>;
}

// Component that reads state
function CountDisplay() {
  const state = useContext(StateContext);
  return <div>{state.count}</div>;
}`,
                  explanations: [
                    "Two contexts: StateContext and DispatchContext.",
                    "Provider supplies state and dispatch separately.",
                    "IncrementButton consumes only DispatchContext; it will not re-render when state changes.",
                    "CountDisplay consumes StateContext and re-renders when state changes.",
                    "This optimizes performance by isolating re-renders."
                  ]
                },
                {
                  description: "Splitting by domain (theme vs user)",
                  code: `const ThemeContext = createContext();
const UserContext = createContext();

function AppProviders({ children }) {
  const themeState = useState('light');
  const userState = useState(null);
  return (
    <ThemeContext.Provider value={themeState}>
      <UserContext.Provider value={userState}>
        {children}
      </UserContext.Provider>
    </ThemeContext.Provider>
  );
}`,
                  explanations: [
                    "Separate contexts for theme and user.",
                    "Each context manages its own state.",
                    "A component that only needs theme will not re-render when user changes, and vice versa."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Performance-optimized counter with split contexts",
                codeExample: {
                  code: `import React, { useReducer, createContext, useContext, useMemo } from 'react';

const CountStateContext = createContext();
const CountDispatchContext = createContext();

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

function CountProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <CountStateContext.Provider value={state}>
      <CountDispatchContext.Provider value={dispatch}>
        {children}
      </CountDispatchContext.Provider>
    </CountStateContext.Provider>
  );
}

function CounterDisplay() {
  const state = useContext(CountStateContext);
  console.log('CounterDisplay rendered');
  return <div>Count: {state.count}</div>;
}

function IncrementButton() {
  const dispatch = useContext(CountDispatchContext);
  console.log('IncrementButton rendered');
  return <button onClick={() => dispatch({ type: 'INCREMENT' })}>Increment</button>;
}

function App() {
  return (
    <CountProvider>
      <CounterDisplay />
      <IncrementButton />
    </CountProvider>
  );
}`,
                  explanations: [
                    "State and dispatch are in separate contexts.",
                    "CounterDisplay consumes only state context, so it re-renders when count changes.",
                    "IncrementButton consumes only dispatch context, so it does NOT re-render when count changes (only once on mount).",
                    "Console logs demonstrate render behavior."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>Count: 0</div>
<button>Increment</button>`,
                  explanations: [
                    "On initial render, both components mount and log.",
                    "Clicking Increment dispatches action, count changes, CounterDisplay re-renders and logs, but IncrementButton does not log again because its context value (dispatch) is stable."
                  ]
                }
              },
              {
                description: "Separating theme and user contexts",
                codeExample: {
                  code: `import React, { createContext, useContext, useState, useMemo } from 'react';

const ThemeContext = createContext();
const UserContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const value = useMemo(() => ({ theme, setTheme }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const value = useMemo(() => ({ user, setUser }), [user]);
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

function ThemedHeader() {
  const { theme } = useContext(ThemeContext);
  console.log('ThemedHeader rendered');
  return <h1 style={{ color: theme === 'dark' ? 'white' : 'black' }}>Header</h1>;
}

function UserProfile() {
  const { user } = useContext(UserContext);
  console.log('UserProfile rendered');
  return <div>{user ? user.name : 'Guest'}</div>;
}

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <ThemedHeader />
        <UserProfile />
      </UserProvider>
    </ThemeProvider>
  );
}`,
                  explanations: [
                    "Two separate providers for theme and user.",
                    "ThemedHeader only consumes ThemeContext; it re-renders only when theme changes.",
                    "UserProfile only consumes UserContext; it re-renders only when user changes.",
                    "This prevents cross-re-rendering."
                  ]
                },
                outputExample: {
                  outputHTML: `<h1 style="color: black;">Header</h1>
<div>Guest</div>`,
                  explanations: [
                    "When theme changes, only ThemedHeader logs re-render.",
                    "When user changes, only UserProfile re-renders.",
                    "Performance is optimized."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Large applications with many global state slices (theme, auth, cart, UI state).",
              "Components that only need to dispatch actions but not read state (e.g., buttons).",
              "High-frequency updates to one part of state that should not affect other parts.",
              "Progressive web apps where performance is critical.",
              "Design systems where theme changes should not re-render all components, only theme-dependent ones."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Putting all state in one context causing widespread re-renders",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const AppContext = createContext();
function AppProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState(null);
  const value = useMemo(() => ({ theme, setTheme, user, setUser }), [theme, user]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
// Any change to theme or user re-renders all consumers, even if they only need one.`,
                    explanation: "All consumers of AppContext re-render whenever any part of the value changes, causing performance issues."
                  },
                  {
                    description: 'Correct',
                    code: `// Split into ThemeContext and UserContext as shown earlier.`,
                    explanation: "Separate contexts allow components to subscribe to only what they need."
                  }
                ]
              },
              {
                description: "Forgetting to memoize provider values in split contexts",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `<ThemeContext.Provider value={{ theme, setTheme }}>`,
                    explanation: "New object created every render of the Provider, causing all consumers to re-render on every Provider render."
                  },
                  {
                    description: 'Correct',
                    code: `const value = useMemo(() => ({ theme, setTheme }), [theme]);
<ThemeContext.Provider value={value}>`,
                    explanation: "Memoize to keep stable unless theme changes."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useContext - https://react.dev/reference/react/useContext",
              "React: Passing Data Deeply with Context - https://react.dev/learn/passing-data-deeply-with-context",
              "React: How to Avoid Passing Callbacks Down - https://react.dev/learn/passing-data-deeply-with-context#context-alternatives"
            ]
          }
        ]
      }
    ]
  }
]/*[
    {
        title: "What is useContext?", definitions: [
            <>useContext is a React Hook that lets you <strong>access data from a shared context without passing props manually through every component (prop drilling).</strong></>,
            `Its primary purpose is to eliminate prop drilling the annoying process of passing props through intermediate components that don't actually need them, just to reach a deeply nested child.`
        ],
    }, {
        title: "The Problem It Solves (Prop Drilling)",
        examples: [
            {
                description: 'Without useContext',
                codeExample: {
                    code: `<App>
    <Parent user={user}>
        <Child user={user}>
            <GrandChild user={user} />
        </Child>
    </Parent>
</App>`
                }, explanation: `Passing props through many layers is messy`
            }, {
                description: `With useContext`,
                codeExample: { code: `<GrandChild /> // directly accesses user` }
            }
        ]
    }, {
        title: "Basic Workflow", lists: [
            {
                title: `1. Create Context`, definition: `Creates a global container for data.`,
                example: {codeExample: {code: `import { createContext } from "react";\n\nconst UserContext = createContext();`},}
            }, {
                title: `2. Provide Context`, definition: `Wrap components that need access`,
                example: {
                    codeExample: {
                        code: `function App() {\n    const user = "John";\n
    return (\n        <UserContext.Provider value={user}>\n            <Child />\n        </UserContext.Provider>\n    );\n}`
                    }, explanation: `value is what you want to share`
                }
            }, {
                title: `3. Consume Context (useContext)`, definition: `Directly accesses context value. No props needed`,
                example: {
                    codeExample: {
                        code: `import { useContext } from "react";\n
function Child() {\n    const user = useContext(UserContext);\n\n    return <h1>{user}</h1>;\n}`
                    }
                }
            }
        ]
    }, {
        title: "Full Example (Simple)",
        example: {
            codeExample: {
                code: `import { createContext, useContext } from "react";\n\nconst ThemeContext = createContext();\n
function App() {
    return (\n        <ThemeContext.Provider value="dark">\n            <Navbar />\n        </ThemeContext.Provider>\n    );
}\n
function Navbar() {\n    return <Profile />;\n}\n
function Profile() {\n    const theme = useContext(ThemeContext);\n\n    return <div>Theme: {theme}</div>;\n}`
            }, outputExample: {outputHTML: `Theme: dark`}
        }
    }, {
        title: "Core Concepts",
        lists: [
            {
                title: `1. Context = Global State (Scoped)`,
                definitions: [`Not truly global like Redux`,`Only available inside Provider`]
            }, {
                title: `2. Provider Controls Scope`,
                example: {
                    codeExample: {
                        code: `<ThemeContext.Provider value="dark">
    <ComponentA />  // has access
</ThemeContext.Provider>

<ComponentB />    // NO access`
                    }
                }
            }, {
                title: `3. Default Value`,
                definition: `Used when no Provider is found`,
                example: {
                    codeExample: {code: `const MyContext = createContext("default");`}
                }
            }
        ]
    }, {
        title: "Advanced Patterns",
        lists: [
        {
            title: `1. Context with State`,
            examples: [
                {
                    codeExample: {
                        code: `const CounterContext = createContext();

function App() {
  const [count, setCount] = useState(0);

  return (
    <CounterContext.Provider value={{ count, setCount }}>
      <Counter />
    </CounterContext.Provider>
  );
}`
                    }
                }, {
                    description: `Consume using useContext`,
                    codeExample: {
                        code: `function Counter() {
  const { count, setCount } = useContext(CounterContext);

  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
}`
                        }
                    }
                ]
            }, {
                title: `2. Multiple Values in Context`,
                example: {
                    codeExample: {code: `value={{user, isLoggedIn, login, logout }}`}
                }
            }, {
                title: `3. Custom Hook (Best Practice)`,
                example: {
                    codeExamples: [
                        {code: `const useUser = () => useContext(UserContext);`},
                        {
                            description: `Use It`,
                            code: `const user = useUser();`
                        }
                    ]
                }
            }, {
                title: `4. Multiple Contexts`,
                example: {
                    codeExample: {
                        code: `const theme = useContext(ThemeContext);\nconst user = useContext(UserContext);`
                    }
                }
            }
        ]
    }
]


## The 3-Step Context Lifecycle

Think of Context like a radio station:

1. **`createContext`**: Create the radio channel.
2. **`<Context.Provider>`**: Broadcast the signal down the component tree.
3. **`useContext`**: Tune in and listen to the broadcast from any child component.

---

## Pattern 1: Basic Implementation

Here is a straightforward example sharing user authentication status across components.

### Code

```jsx
import React, { createContext, useContext, useState } from 'react';

// Step 1: Create the Context
const UserContext = createContext(null);

export default function App() {
  const [user, setUser] = useState({ name: 'Alex', role: 'Admin' });

  return (
    // Step 2: Provide the context value to the component tree
    <UserContext.Provider value={{ user, setUser }}>
      <Navbar />
      <MainContent />
    </UserContext.Provider>
  );
}

function Navbar() {
  return (
    <nav>
      <h2>Dashboard</h2>
      <UserProfile />
    </nav>
  );
}

function UserProfile() {
  // Step 3: Consume the context value
  const { user } = useContext(UserContext);

  return (
    <div>
      <p>Logged in as: <strong>{user.name}</strong> ({user.role})</p>
    </div>
  );
}

```

### Detailed Explanation

* **`createContext(null)`**: Initializes a new context object. The argument (`null`) is the **default value**, which is only used if a component tries to consume the context without being wrapped inside a `<UserContext.Provider>`.
* **`<UserContext.Provider setUser user, value="{{" }}>`**: Wraps the parent component tree. Any child component inside this tree—no matter how deep—can access whatever is passed into `value`.
* **`Navbar` component**: Notice that `Navbar` accepts no props and doesn't use `user` itself. It simply acts as a passthrough, completely free of prop-drilling.
* **`const { user } = useContext(UserContext)`**: Inside `UserProfile`, we pass the `UserContext` object to `useContext`. React looks up the component tree, finds the nearest `UserContext.Provider`, and extracts its current `value`.

---

## Pattern 2: Custom Provider & Hook (Production Standard)

In real-world applications, exposing `createContext` directly can lead to duplicated code and missing error checks. Wrapping context into a **Custom Provider** and a **Custom Hook** is the industry standard.

### Code

```jsx
// ThemeContext.jsx
import React, { createContext, useContext, useState } from 'react';

// 1. Create Context
const ThemeContext = createContext(undefined);

// 2. Create Custom Provider
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Create Custom Hook with safety guard
export function useTheme() {
  const context = useContext(ThemeContext);
  
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  
  return context;
}

```

```jsx
// Usage in App.jsx
import React from 'react';
import { ThemeProvider, useTheme } from './ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <Header />
    </ThemeProvider>
  );
}

function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header style={{ background: theme === 'dark' ? '#333' : '#fff', color: theme === 'dark' ? '#fff' : '#000' }}>
      <h1>My Application</h1>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
    </header>
  );
}

```

### Detailed Explanation

1. **Encapsulated State (`ThemeProvider`)**: Holds the local `theme` state and the update function `toggleTheme`. This keeps state-management logic inside the context file rather than cluttering `App.jsx`.
2. **`children` Prop**: Allows `<ThemeProvider>` to wrap any arbitrary layout or child components seamlessly.
3. **Safety Guard in `useTheme**`:
* If a developer calls `useTheme()` inside a component that isn't wrapped by `<ThemeProvider>`, `useContext` returns `undefined` (the default value passed to `createContext`).
* The `if (context === undefined)` check catches this immediately at runtime with a clear error message instead of failing silently or throwing a vague `Cannot read properties of undefined` error later.


4. **Cleaner Component Imports**: Components only need to import `useTheme` rather than both `useContext` and `ThemeContext`.

---

## Cheat Sheet Summary

| Feature | Method / Syntax | Primary Purpose |
| --- | --- | --- |
| **Creation** | `const MyContext = createContext(defaultValue)` | Defines the context container. |
| **Broadcasting** | `<MyContext.Provider value="{data}">` | Exposes `data` to all nested components. |
| **Consumption** | `const data = useContext(MyContext)` | Reads the context value inside a functional component. |
| **Custom Hook** | `function useMyContext() { return useContext(...) }` | Encapsulates logic and adds error handling. |

---

## Critical Rules & Performance Considerations

> **Re-render Warning:** When a Context `value` updates, **every single component that calls `useContext` for that context will re-render**, regardless of whether it actually uses the specific property that changed.

### 1. Memoize Context Values

If your context `value` is an object, re-creating that object on every render causes all consumers to re-render needlessly. Use `useMemo` to stabilize it:

```jsx
// Bad: Object literal recreated on EVERY render of Provider
<MyContext.Provider value={{ user, settings }}>

// Good: Memoized object only changes when dependencies change
const value = useMemo(() => ({ user, settings }), [user, settings]);
<MyContext.Provider value={value}>

```

### 2. Split Contexts by Responsibility

Don't throw your entire application state into a single monolithic context. Split fast-changing data from slow-changing data:

* **`AuthContext`**: Changes rarely (on login/logout).
* **`ThemeContext`**: Changes rarely.
* **`NotificationContext`**: Changes frequently (toasts, alerts).

### 3. Don't Overuse Context

Context is meant for **global or section-wide state** (themes, auth state, language preferences). For passing data to immediate children, standard props are cleaner, faster, and easier to track.
*/