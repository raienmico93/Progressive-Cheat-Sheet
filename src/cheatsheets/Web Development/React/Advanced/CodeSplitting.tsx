import { type Components } from "../../../../components/Documentation"

export const ReactCodeSplitting: Components[] = [
    {
        title: "React Code Splitting",
        definitions: [
            "React Code Splitting is a performance optimization technique that splits a React application's JavaScript bundle into smaller chunks, loading them asynchronously when needed to reduce initial load time.",
            "React Code Splitting leverages the JavaScript dynamic import() function and React.lazy, allowing components to be loaded on demand. It defers loading of non-critical parts of the application until they are required, typically at route transitions or user interactions, thereby reducing the size of the main bundle. This technique is supported by modern bundlers like Webpack, Vite, and Rollup, which automatically create separate chunks for dynamically imported modules.",
            "Instead of loading all the code for your app at once, you break it into smaller pieces and load each piece only when the user actually needs it. For example, a settings page might only load when the user clicks 'Settings', making the initial app load much faster."
        ]
    },
    {
        title: "Dynamic Imports and React.lazy",
        definitions: [
            "Dynamic import() and React.lazy are the foundational mechanisms for code splitting in React. They allow components to be loaded asynchronously, splitting them into separate bundles.",
            "The dynamic import() function, part of ES2020, returns a promise for a module namespace object, enabling on-demand loading. React.lazy is a function that takes a factory returning a dynamic import() promise and returns a special component that suspends rendering until the module is resolved. The component is then rendered once the promise resolves. React.lazy must be used within a Suspense boundary.",
            "Instead of writing 'import MyComponent from './MyComponent'' at the top of your file, you can use a special trick to load that component only when you actually need it. React.lazy helps you do that easily and automatically shows a loading state while fetching."
        ],
        lists: [
            {
                title: "Dynamic import() Syntax",
                definitions: [
                    "The dynamic import() function loads a JavaScript module asynchronously and returns a Promise that resolves to the module's exports.",
                    "import(moduleSpecifier) returns a Promise for the module namespace object, which contains all exports. It is a function-like syntax that can appear anywhere, unlike static import statements which must be at top level. It is a key enabler for code splitting as bundlers can create separate chunks for dynamically imported modules.",
                    "It's like saying 'fetch this file later, when I need it' instead of loading everything at the start."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic dynamic import of a module and using its exports.",
                            code: `
// 1. Call import() with the module path. It returns a Promise.
// 2. Use .then() to access the module namespace object.
import('./mathUtils')
  .then(module => {
    // Access default or named exports
    console.log(module.default(2, 3)); // if default export function
    console.log(module.add(2, 3));     // if named export
  })
  .catch(error => {
    console.error('Failed to load module:', error);
  });
                            `,
                            explanations: [
                                "The import() call is placed anywhere in the code, not necessarily at the top.",
                                "The promise resolves to the module object, which contains all exports (default and named).",
                                "The .catch() handles network errors or module parsing failures.",
                                "Bundlers like Webpack detect this dynamic import and create a separate chunk for './mathUtils'."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Loading a utility module on a button click to perform an operation.",
                        codeExamples: [
                            {
                                description: "HTML button and script to dynamically load a math module.",
                                code: `
<!-- index.html -->
<button id="calculateBtn">Calculate</button>
<script type="module">
  document.getElementById('calculateBtn').addEventListener('click', async () => {
    try {
      const mathModule = await import('./mathUtils.js');
      const result = mathModule.multiply(5, 6);
      console.log('Result:', result);
      // Display result in DOM
      document.body.innerHTML += '<p>Result: ' + result + '</p>';
    } catch (error) {
      console.error('Error loading module:', error);
    }
  });
</script>
                                `,
                                explanations: [
                                    "The button click triggers the dynamic import.",
                                    "The async/await syntax makes the promise handling cleaner.",
                                    "mathUtils.js is a separate file that will be fetched only when the button is clicked.",
                                    "If the import fails (e.g., network error), the catch block handles it."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `(When button clicked, and mathUtils.js exports a multiply function)
Result: 30
<p>Result: 30</p>`,
                            explanations: [
                                "The output shows the result of multiply(5,6).",
                                "The DOM is updated with a paragraph element containing the result.",
                                "If the module had failed to load, an error message would be logged to the console instead."
                            ]
                        },
                        explanations: [
                            "This example demonstrates real-world usage: only loading code when a user interacts.",
                            "The module is split into a separate chunk by the bundler, not included in the initial bundle.",
                            "The use of async/await is equivalent to .then() but more readable."
                        ]
                    }
                ],
                commonCases: [
                    "Lazy loading of utility libraries when a specific feature is used (e.g., a date formatting library when a date picker is opened).",
                    "Loading polyfills only for browsers that need them.",
                    "Code splitting for route components in SPA frameworks."
                ]
            },
            {
                title: "React.lazy",
                definitions: [
                    "React.lazy is a function that enables lazy loading of React components by wrapping a dynamic import() call.",
                    "React.lazy takes a function that returns a promise from import() and returns a new component that, when rendered, suspends and triggers the loading of the module. The component is then rendered once the promise resolves. It must be used inside a Suspense boundary.",
                    "It's a helper that tells React, 'When this component is about to be shown, go fetch its code first, and while you're fetching, show a loading message.'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic usage of React.lazy to create a lazy component.",
                            code: `
import React from 'react';
// Define a lazy component using React.lazy and dynamic import.
const LazyComponent = React.lazy(() => import('./LazyComponent'));

function App() {
  return (
    <div>
      {/* The lazy component will load when rendered */}
      <LazyComponent />
    </div>
  );
}
                            `,
                            explanations: [
                                "React.lazy is called with a function that returns the import() promise.",
                                "The resulting LazyComponent can be used like any other component.",
                                "When App renders, React will attempt to render LazyComponent, but since it's not loaded yet, it will suspend.",
                                "A parent Suspense boundary is required to catch the suspension and show a fallback."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Creating a lazy component that displays a greeting.",
                        codeExamples: [
                            {
                                description: "LazyComponent.js exports a default component.",
                                code: `
// LazyComponent.js
import React from 'react';

export default function LazyComponent() {
  return <h1>Hello from Lazy Component!</h1>;
}
                                `,
                                explanations: [
                                    "This is a simple React component with a default export.",
                                    "It will be placed in a separate chunk by the bundler because it's dynamically imported."
                                ]
                            },
                            {
                                description: "App.js uses React.lazy and Suspense.",
                                code: `
// App.js
import React, { Suspense } from 'react';
const LazyComponent = React.lazy(() => import('./LazyComponent'));

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <LazyComponent />
      </Suspense>
    </div>
  );
}

export default App;
                                `,
                                explanations: [
                                    "The Suspense component wraps the lazy component to provide a fallback UI.",
                                    "While the chunk is loading, the fallback will be displayed.",
                                    "Once loaded, LazyComponent renders its content."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `(Initially) <div>Loading...</div>
(After chunk loads) <div><h1>Hello from Lazy Component!</h1></div>`,
                            explanations: [
                                "The fallback is shown first because the lazy component's code is still loading.",
                                "After the network request completes and the component module is evaluated, the actual component replaces the fallback.",
                                "This improves perceived performance by showing immediate feedback."
                            ]
                        },
                        explanations: [
                            "This pattern is ideal for components that are not needed on initial render.",
                            "The bundler will create a separate JS file for LazyComponent.js.",
                            "The loading state is handled by Suspense, so we don't need to manage loading state manually."
                        ]
                    }
                ],
                commonCases: [
                    "Lazy loading modals, drawers, or other components that appear only after user interaction.",
                    "Splitting large dashboard widgets that are below the fold.",
                    "Deferring heavy components like charts or editors until needed."
                ]
            },
            {
                title: "Handling Named Exports",
                definitions: [
                    "React.lazy expects a default export, so components exported as named exports need an intermediate module that re-exports them as default.",
                    "Since React.lazy's factory must resolve to a module with a default export containing the component, named exports can be converted by creating a new module that imports the named export and re-exports it as default. This is a common pattern to integrate with existing codebases using named exports.",
                    "If your component is not the default export of its file, you have to create a small bridge file that says: 'take this named component and treat it as the default one for lazy loading.'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Creating an intermediate module for a named export.",
                            code: `
// MyComponent.js (original file with named export)
export function MyComponent() {
  return <div>My Component</div>;
}

// MyComponent.lazy.js (intermediate module)
export { MyComponent as default } from './MyComponent';
                            `,
                            explanations: [
                                "The original file exports MyComponent as a named export.",
                                "The intermediate file re-exports the same component as default.",
                                "React.lazy can then import from './MyComponent.lazy' instead of './MyComponent'."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Lazy loading a component that uses named exports.",
                        codeExamples: [
                            {
                                description: "Original component with named export.",
                                code: `
// UserProfile.js
export function UserProfile({ userId }) {
  // fetch user data...
  return <div>Profile of {userId}</div>;
}
                                `,
                                explanations: ["This component is exported as a named function."]
                            },
                            {
                                description: "Intermediate module for lazy loading.",
                                code: `
// UserProfile.lazy.js
export { UserProfile as default } from './UserProfile';
                                `,
                                explanations: ["Re-exports the named export as default."]
                            },
                            {
                                description: "Using React.lazy with the intermediate module.",
                                code: `
// App.js
import React, { Suspense } from 'react';
const LazyUserProfile = React.lazy(() => import('./UserProfile.lazy'));

function App() {
  return (
    <Suspense fallback={<div>Loading profile...</div>}>
      <LazyUserProfile userId="123" />
    </Suspense>
  );
}
                                `,
                                explanations: [
                                    "React.lazy imports the intermediate file.",
                                    "The component receives props as usual.",
                                    "Suspense shows fallback until loaded."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `(While loading) <div>Loading profile...</div>
(After load) <div>Profile of 123</div>`,
                            explanations: [
                                "The fallback is displayed first.",
                                "After the chunk loads, the actual component renders with the userId prop.",
                                "The intermediate module is minimal and does not affect the chunk size significantly."
                            ]
                        },
                        explanations: [
                            "This pattern is essential when existing code uses named exports.",
                            "It avoids changing the original export style, which might break other imports.",
                            "The intermediate file can be automatically generated by some tools."
                        ]
                    }
                ],
                commonCases: [
                    "Large codebases that consistently use named exports for components.",
                    "When migrating a component to lazy loading without refactoring its exports.",
                    "Using third-party component libraries that export components as named exports."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Forgetting to wrap a React.lazy component in a Suspense boundary.",
                        codeExamples: [
                            {
                                description: "Incorrect code (no Suspense boundary).",
                                code: `
import React from 'react';
const LazyComponent = React.lazy(() => import('./LazyComponent'));

function App() {
  return (
    <div>
      <LazyComponent />
    </div>
  );
}
                                `,
                                explanations: [
                                    "React.lazy suspends rendering while loading, but without a Suspense boundary, the suspension propagates to the root and React throws an error.",
                                    "The app will crash or show a blank screen."
                                ]
                            },
                            {
                                description: "Corrected code (with Suspense boundary).",
                                code: `
import React, { Suspense } from 'react';
const LazyComponent = React.lazy(() => import('./LazyComponent'));

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <LazyComponent />
      </Suspense>
    </div>
  );
}
                                `,
                                explanations: [
                                    "The Suspense boundary catches the suspension and renders the fallback until the lazy component is ready.",
                                    "Always ensure every lazy component is inside a Suspense boundary."
                                ]
                            }
                        ],
                        explanations: [
                            "This error commonly occurs when developers first use React.lazy without understanding Suspense.",
                            "The fix is to wrap the lazy component (or the part of the tree containing it) in a Suspense component with a fallback prop."
                        ]
                    },
                    {
                        description: "Using React.lazy with a named export directly.",
                        codeExamples: [
                            {
                                description: "Incorrect code (named export without conversion).",
                                code: `
// SomeComponent.js
export function SomeComponent() { return <div>Some</div>; }

// App.js
const LazySome = React.lazy(() => import('./SomeComponent'));
                                `,
                                explanations: [
                                    "React.lazy expects the module to have a default export, but SomeComponent is a named export.",
                                    "The import() resolves to a module object where default is undefined, leading to an error when React tries to render."
                                ]
                            },
                            {
                                description: "Corrected code (using intermediate module).",
                                code: `
// SomeComponent.lazy.js
export { SomeComponent as default } from './SomeComponent';

// App.js
const LazySome = React.lazy(() => import('./SomeComponent.lazy'));
                                `,
                                explanations: [
                                    "Create an intermediate file that re-exports the named export as default.",
                                    "Then use that intermediate file in React.lazy."
                                ]
                            }
                        ],
                        explanations: [
                            "This is a common mistake when mixing named exports with lazy loading.",
                            "The solution is the re-export pattern or converting the original export to default if feasible."
                        ]
                    },
                    {
                        description: "Defining the lazy component inside the render function, causing it to be recreated on every render.",
                        codeExamples: [
                            {
                                description: "Incorrect code (inside component function).",
                                code: `
function App() {
  const LazyComponent = React.lazy(() => import('./LazyComponent'));
  return <LazyComponent />;
}
                                `,
                                explanations: [
                                    "Defining the lazy component inside the App function creates a new component type on every render.",
                                    "This causes React to unmount and remount the subtree, losing state and defeating optimizations."
                                ]
                            },
                            {
                                description: "Corrected code (module scope).",
                                code: `
const LazyComponent = React.lazy(() => import('./LazyComponent'));

function App() {
  return <LazyComponent />;
}
                                `,
                                explanations: [
                                    "Define the lazy component at module scope so it is created once.",
                                    "This ensures stable identity across renders, allowing React to reuse the component instance."
                                ]
                            }
                        ],
                        explanations: [
                            "The factory function passed to React.lazy should be defined outside any component to avoid re-evaluation.",
                            "This is a performance and correctness issue."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "React Official Docs - Code Splitting - https://reactjs.org/docs/code-splitting.html",
                    "React Official Docs - React.lazy - https://reactjs.org/docs/react-api.html#reactlazy",
                    "MDN Web Docs - import() - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import",
                    "Webpack Documentation - Code Splitting - https://webpack.js.org/guides/code-splitting/",
                    "Vite Documentation - Code Splitting - https://vitejs.dev/guide/features.html#code-splitting",
                    "@loadable/component - https://loadable-components.com/docs/component-splitting/",
                    "React Suspense Documentation - https://reactjs.org/docs/concurrent-mode-suspense.html"
                ]
            }
        ]
    },
    {
        title: "Suspense and Fallback UI",
        definitions: [
            "Suspense is a React component that lets you specify a fallback UI while waiting for lazy components (or other asynchronous data) to load.",
            "Suspense is a mechanism in React that catches promises thrown during rendering and displays a fallback component until the promise resolves. In the context of code splitting, Suspense works with React.lazy to show a loading indicator while the lazy component's chunk is being fetched. It can be nested to handle different loading states granularly.",
            "Think of Suspense as a 'loading zone' around a part of your app. While the code for that part is still downloading, you see a spinner or message; once it's ready, the actual content appears automatically."
        ],
        lists: [
            {
                title: "Suspense Component",
                definitions: [
                    "The Suspense component is the boundary that defines what fallback UI to show while lazy components are loading.",
                    "Suspense takes a fallback prop (a React element) and children. If any child component suspends (e.g., a React.lazy component waiting for its module), Suspense renders the fallback instead of the suspended subtree until the suspension resolves.",
                    "It's like a placeholder area: you put a loading message inside, and React swaps it out with the real content when it's ready."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic Suspense usage with a lazy component.",
                            code: `
import React, { Suspense } from 'react';
const LazyComponent = React.lazy(() => import('./LazyComponent'));

function App() {
  return (
    <div>
      <h1>My App</h1>
      <Suspense fallback={<div>Loading component...</div>}>
        <LazyComponent />
      </Suspense>
    </div>
  );
}
                            `,
                            explanations: [
                                "Suspense wraps the lazy component.",
                                "The fallback prop is any React element (e.g., a spinner).",
                                "While LazyComponent's chunk is loading, the fallback is displayed.",
                                "Once loaded, the fallback is replaced by LazyComponent."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using a custom spinner as fallback.",
                        codeExamples: [
                            {
                                description: "Spinner component and App with Suspense.",
                                code: `
// Spinner.js
export default function Spinner() {
  return <div className="spinner">Loading...</div>;
}

// App.js
import React, { Suspense } from 'react';
import Spinner from './Spinner';
const LazyChart = React.lazy(() => import('./Chart'));

function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>
      <Suspense fallback={<Spinner />}>
        <LazyChart />
      </Suspense>
    </div>
  );
}
                                `,
                                explanations: [
                                    "A custom Spinner component is used as fallback.",
                                    "The LazyChart is loaded on demand.",
                                    "While loading, the spinner appears."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `(While chart chunk loads)
<div>
  <h2>Dashboard</h2>
  <div class="spinner">Loading...</div>
</div>

(After load)
<div>
  <h2>Dashboard</h2>
  <div>... chart rendered ...</div>
</div>`,
                            explanations: [
                                "The spinner is shown first.",
                                "After the chart module is loaded, the chart component replaces the spinner.",
                                "The rest of the dashboard (h2) remains unchanged."
                            ]
                        },
                        explanations: [
                            "This pattern ensures that the user sees immediate feedback while the heavy chart component is fetched.",
                            "The fallback can be as simple or as elaborate as needed."
                        ]
                    }
                ],
                commonCases: [
                    "Displaying a loading spinner for lazy-loaded components.",
                    "Showing a skeleton screen for sections of a page that load asynchronously.",
                    "Wrapping route components in a Suspense boundary for route-level loading states."
                ]
            },
            {
                title: "Nested Suspense Boundaries",
                definitions: [
                    "Nested Suspense boundaries allow different parts of the UI to have separate loading states and to appear as they become ready.",
                    "Multiple Suspense components can be nested, each with its own fallback. When a child suspends, the nearest Suspense boundary above it catches the suspension and shows its fallback, while other parts of the tree continue to render. This enables progressive loading.",
                    "You can have a big loading area for the whole page, but inside that, smaller areas that load independently and show their own mini-spinners."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Nested Suspense boundaries for two lazy components.",
                            code: `
import React, { Suspense } from 'react';
const LazyHeader = React.lazy(() => import('./Header'));
const LazyContent = React.lazy(() => import('./Content'));

function App() {
  return (
    <Suspense fallback={<div>Loading page...</div>}>
      <div>
        <Suspense fallback={<div>Loading header...</div>}>
          <LazyHeader />
        </Suspense>
        <Suspense fallback={<div>Loading content...</div>}>
          <LazyContent />
        </Suspense>
      </div>
    </Suspense>
  );
}
                            `,
                            explanations: [
                                "The outer Suspense provides a fallback for the entire page if any child suspends.",
                                "Inner Suspense boundaries provide specific fallbacks for each lazy component.",
                                "When LazyHeader suspends, only the header area shows 'Loading header...' while the rest may already be rendered.",
                                "If both suspend, the outer boundary's fallback would take over only if there were no inner boundaries catching them."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Progressive loading of multiple sections.",
                        codeExamples: [
                            {
                                description: "Three lazy components with nested suspense.",
                                code: `
import React, { Suspense } from 'react';
const LazyNav = React.lazy(() => import('./Nav'));
const LazySidebar = React.lazy(() => import('./Sidebar'));
const LazyMain = React.lazy(() => import('./Main'));

function Layout() {
  return (
    <Suspense fallback={<div>Loading layout...</div>}>
      <div className="layout">
        <Suspense fallback={<div>Loading nav...</div>}>
          <LazyNav />
        </Suspense>
        <div className="content">
          <Suspense fallback={<div>Loading sidebar...</div>}>
            <LazySidebar />
          </Suspense>
          <Suspense fallback={<div>Loading main content...</div>}>
            <LazyMain />
          </Suspense>
        </div>
      </div>
    </Suspense>
  );
}
                                `,
                                explanations: [
                                    "Each major section (nav, sidebar, main) has its own Suspense boundary.",
                                    "The outer boundary provides a fallback for the entire layout if any child suspends before inner boundaries are mounted.",
                                    "As each chunk loads, its fallback is replaced independently."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `(Initially, before any chunk loads)
<div>Loading layout...</div>

(After nav loads)
<div class="layout">
  <nav>...</nav>
  <div class="content">
    <div>Loading sidebar...</div>
    <div>Loading main content...</div>
  </div>
</div>

(After sidebar loads)
... sidebar replaces its fallback ...

(After main loads)
... main replaces its fallback ...`,
                            explanations: [
                                "The outer fallback shows until at least one child is ready to render something.",
                                "Once the layout's outer boundary sees that some children have loaded, it may still show the outer fallback until all immediate children are ready? Actually, React Suspense will show the outer fallback if any child suspends without an inner boundary catching it. Since each lazy component has its own inner boundary, the outer boundary's fallback may never appear after initial mount.",
                                "The example simplifies: inner boundaries catch their own suspensions, so the outer fallback only appears if no inner boundary is mounted yet."
                            ]
                        },
                        explanations: [
                            "This approach gives users immediate feedback per section, improving perceived performance.",
                            "It avoids a single loading spinner for the entire page, which can feel slower."
                        ]
                    }
                ],
                commonCases: [
                    "Dashboards with widgets that load independently.",
                    "Pages with header, sidebar, and main content that can be lazy-loaded separately.",
                    "E-commerce product pages where reviews, recommendations, and main product info load independently."
                ]
            },
            {
                title: "Error Boundaries with Lazy Components",
                definitions: [
                    "Error boundaries are React components that catch JavaScript errors in their child component tree, allowing graceful recovery.",
                    "An error boundary is a class component that defines componentDidCatch and/or static getDerivedStateFromError. When a lazy component's chunk fails to load (network error, 404, etc.), the dynamic import promise rejects, causing an error that can be caught by an error boundary. Without an error boundary, the entire app may unmount.",
                    "Error boundaries act like a safety net: if something goes wrong while loading a lazy component, instead of the whole app crashing, you can show a friendly error message and a retry button."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "A basic error boundary class component.",
                            code: `
import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error loading component:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <div>Something went wrong. <button onClick={() => this.setState({ hasError: false })}>Retry</button></div>;
    }
    return this.props.children;
  }
}
                            `,
                            explanations: [
                                "The error boundary catches errors in its children.",
                                "getDerivedStateFromError updates state to show fallback UI.",
                                "componentDidCatch logs the error.",
                                "The retry button resets state to attempt re-render."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Integrating error boundary with lazy component and Suspense.",
                        codeExamples: [
                            {
                                description: "App with error boundary, suspense, and lazy component.",
                                code: `
import React, { Suspense } from 'react';
import ErrorBoundary from './ErrorBoundary';
const LazyComponent = React.lazy(() => import('./LazyComponent'));

function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<div>Loading...</div>}>
        <LazyComponent />
      </Suspense>
    </ErrorBoundary>
  );
}
                                `,
                                explanations: [
                                    "The ErrorBoundary wraps the Suspense and lazy component.",
                                    "If the lazy component's chunk fails to load, the error propagates to the ErrorBoundary.",
                                    "The error boundary shows a fallback error UI instead of crashing the app."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `(If chunk fails to load)
<div>Something went wrong. <button>Retry</button></div>`,
                            explanations: [
                                "The fallback from the error boundary replaces the Suspense fallback.",
                                "The user sees an error message and can attempt to retry.",
                                "Without the error boundary, the whole app would unmount."
                            ]
                        },
                        explanations: [
                            "Combining error boundaries with Suspense is a robust pattern for production apps.",
                            "It ensures that even if loading fails, the user experience is not catastrophic."
                        ]
                    }
                ],
                commonCases: [
                    "Handling network failures when a user is offline and a lazy chunk is requested.",
                    "Displaying a 'Failed to load component' message with a retry button.",
                    "Logging chunk load errors to an error tracking service (e.g., Sentry)."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Not providing a fallback prop to Suspense.",
                        codeExamples: [
                            {
                                description: "Incorrect code (missing fallback).",
                                code: `
<Suspense>
  <LazyComponent />
</Suspense>
                                `,
                                explanations: [
                                    "Suspense requires a fallback prop; omitting it will result in a runtime error.",
                                    "React will warn: 'Suspense must have a fallback prop'."
                                ]
                            },
                            {
                                description: "Corrected code (with fallback).",
                                code: `
<Suspense fallback={<div>Loading...</div>}>
  <LazyComponent />
</Suspense>
                                `,
                                explanations: [
                                    "Always provide a fallback, even if it's just null or an empty string (though a visible indicator is better)."
                                ]
                            }
                        ],
                        explanations: [
                            "This is a simple mistake that can be caught during development with React warnings."
                        ]
                    },
                    {
                        description: "Placing Suspense boundary inside a component that itself suspends without being inside another Suspense.",
                        codeExamples: [
                            {
                                description: "Incorrect code (Suspense inside a lazy component).",
                                code: `
// LazyParent.js
import React, { Suspense } from 'react';
const LazyChild = React.lazy(() => import('./LazyChild'));

export default function LazyParent() {
  return (
    <Suspense fallback={<div>Loading child...</div>}>
      <LazyChild />
    </Suspense>
  );
}

// App.js
const LazyParent = React.lazy(() => import('./LazyParent'));

function App() {
  return <LazyParent />; // No outer Suspense!
}
                                `,
                                explanations: [
                                    "The App renders LazyParent without a Suspense boundary.",
                                    "When LazyParent suspends (its own chunk is loading), there is no boundary above it to catch the suspension.",
                                    "This will cause an error because the nearest Suspense boundary is inside LazyParent, which hasn't been mounted yet."
                                ]
                            },
                            {
                                description: "Corrected code (wrap LazyParent in Suspense in App).",
                                code: `
// App.js
import React, { Suspense } from 'react';
const LazyParent = React.lazy(() => import('./LazyParent'));

function App() {
  return (
    <Suspense fallback={<div>Loading parent...</div>}>
      <LazyParent />
    </Suspense>
  );
}
                                `,
                                explanations: [
                                    "Now when LazyParent suspends, the Suspense in App catches it and shows the fallback.",
                                    "The inner Suspense inside LazyParent will handle its own child's loading."
                                ]
                            }
                        ],
                        explanations: [
                            "This is a common mistake when nesting lazy components. Always ensure every lazy component has a Suspense boundary above it, not necessarily immediately but somewhere in the ancestor chain."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "React Official Docs - Suspense - https://reactjs.org/docs/react-api.html#suspense",
                    "React Official Docs - Error Boundaries - https://reactjs.org/docs/error-boundaries.html",
                    "React Official Docs - Code Splitting with Suspense - https://reactjs.org/docs/code-splitting.html#suspense",
                    "MDN Web Docs - import() - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import",
                    "React Suspense for Data Fetching (Experimental) - https://reactjs.org/docs/concurrent-mode-suspense.html"
                ]
            }
        ]
    },
    {
        title: "Route-Based Code Splitting",
        definitions: [
            "Route-based code splitting is a pattern where each route's component is lazy-loaded, so that only the code for the current page is downloaded.",
            "In single-page applications (SPAs) using routers like React Router, each route typically maps to a component. By applying React.lazy to route components, the application automatically splits code per route. When a user navigates to a route, the corresponding chunk is fetched. This is one of the most effective and common code splitting strategies.",
            "Imagine a multi-page app where each page is a separate file. Instead of downloading all pages at once, you download only the page you're visiting, and when you click a link to another page, that page's file is fetched on the fly."
        ],
        lists: [
            {
                title: "React Router with React.lazy",
                definitions: [
                    "React Router can be combined with React.lazy to lazy-load route components, enabling automatic code splitting at the route level.",
                    "In React Router v5 and v6, route elements can be components defined with React.lazy. The router renders the lazy component inside a Suspense boundary (provided by the developer) to handle loading states. This pattern ensures that only the components for the currently active route are downloaded.",
                    "You set up your routes like normal, but instead of importing the page components directly at the top, you use React.lazy to load them when the route is visited."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Lazy loading route components with React Router v6.",
                            code: `
import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));
const Contact = React.lazy(() => import('./pages/Contact'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading page...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
                            `,
                            explanations: [
                                "Each page component is defined with React.lazy.",
                                "A single Suspense boundary wraps the entire Routes component, so any route transition shows the same fallback.",
                                "When the user navigates to '/about', the About component's chunk is fetched and then rendered.",
                                "The BrowserRouter handles client-side navigation."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Complete example with three lazy routes and error boundary.",
                        codeExamples: [
                            {
                                description: "Home page component.",
                                code: `
// pages/Home.js
import React from 'react';
export default function Home() {
  return <h1>Home Page</h1>;
}
                                `,
                                explanations: ["Simple home page."]
                            },
                            {
                                description: "About page component.",
                                code: `
// pages/About.js
import React from 'react';
export default function About() {
  return <h1>About Page</h1>;
}
                                `,
                                explanations: ["Simple about page."]
                            },
                            {
                                description: "App with routing and lazy loading.",
                                code: `
// App.js
import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ErrorBoundary from './ErrorBoundary';

const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Suspense fallback={<div>Loading page...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
export default App;
                                `,
                                explanations: [
                                    "ErrorBoundary catches any errors from chunk loading.",
                                    "Suspense provides loading fallback.",
                                    "Routes define the mapping.",
                                    "The entire app is wrapped in BrowserRouter."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `(Initial load at '/') 
<div>Loading page...</div>  (while Home chunk loads)
Then: <h1>Home Page</h1>

(When navigating to '/about')
<div>Loading page...</div>  (while About chunk loads)
Then: <h1>About Page</h1>

(If About chunk fails)
<div>Something went wrong. <button>Retry</button></div>`,
                            explanations: [
                                "The fallback is shown during the first load of each page chunk.",
                                "Subsequent visits to the same route may not show the fallback if the chunk is already cached.",
                                "Errors are handled by the error boundary."
                            ]
                        },
                        explanations: [
                            "This is the most common way to implement code splitting in React SPAs.",
                            "It ensures that the initial download only contains the code for the landing page.",
                            "The user experience is smooth with loading indicators and error handling."
                        ]
                    }
                ],
                commonCases: [
                    "Multi-page applications with distinct routes (e.g., marketing site, blog, admin dashboard).",
                    "Large enterprise apps where each module is a separate route.",
                    "E-commerce sites with product listing, details, cart, and checkout as separate routes."
                ]
            },
            {
                title: "Preloading Routes",
                definitions: [
                    "Preloading routes is an advanced technique to load route chunks in advance, before the user navigates to them, to reduce perceived latency.",
                    "Preloading can be implemented by calling the dynamic import() for a route component before it is needed (e.g., on link hover or after initial render). This causes the chunk to be fetched and cached, so when the user navigates, the component is ready instantly. This can be done manually or with libraries that provide preload functions.",
                    "It's like warming up the car engine before you get in, so when you're ready to drive, it starts immediately."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Manual preloading on mouse enter for a link.",
                            code: `
import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));

// Function to preload the About chunk
const preloadAbout = () => {
  import('./pages/About'); // Just call import, no need to use the result
};

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about" onMouseEnter={preloadAbout}>About</Link>
      </nav>
      <Suspense fallback={<div>Loading page...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
                            `,
                            explanations: [
                                "The preloadAbout function triggers the dynamic import for the About chunk.",
                                "It is called on mouse enter (hover) over the About link.",
                                "By the time the user clicks, the chunk is likely already loaded, making navigation instant.",
                                "The import() call returns a promise, but we ignore it; the bundler still fetches the chunk."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Preloading with a custom hook that runs after initial render.",
                        codeExamples: [
                            {
                                description: "Custom hook to preload a lazy component after mount.",
                                code: `
import { useEffect } from 'react';

function usePreload(importFn) {
  useEffect(() => {
    importFn();
  }, [importFn]);
}

// Usage
function App() {
  usePreload(() => import('./pages/About'));
  // ... rest of app
}
                                `,
                                explanations: [
                                    "The hook triggers the dynamic import after the component mounts.",
                                    "This preloads the About chunk in the background.",
                                    "Useful for preloading secondary pages after the main content has loaded."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `(After initial render, the About chunk is being fetched in the background. No visual change.)`,
                            explanations: [
                                "The preloading is invisible but reduces subsequent navigation delay.",
                                "Network tab would show a request for the About chunk."
                            ]
                        },
                        explanations: [
                            "This technique is effective for preloading pages that are commonly visited next.",
                            "It should be used with caution to avoid unnecessary data usage."
                        ]
                    }
                ],
                commonCases: [
                    "Preloading the next likely page in a wizard or checkout flow.",
                    "Prefetching linked pages on hover in navigation menus.",
                    "Using service workers to precache critical routes for offline support."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Placing Suspense boundary inside the Routes but not wrapping all routes, causing some routes to suspend without fallback.",
                        codeExamples: [
                            {
                                description: "Incorrect code (Suspense inside individual Route element).",
                                code: `
<Routes>
  <Route path="/" element={
    <Suspense fallback={<div>Loading...</div>}>
      <Home />
    </Suspense>
  } />
  <Route path="/about" element={<About />} /> {/* No Suspense here */}
</Routes>
                                `,
                                explanations: [
                                    "If About is lazy and has no Suspense above it, navigating to /about will cause a suspension without a fallback, leading to an error.",
                                    "The Suspense boundary must be above all lazy routes, not per route unless each route is explicitly wrapped."
                                ]
                            },
                            {
                                description: "Corrected code (Suspense above Routes).",
                                code: `
<Suspense fallback={<div>Loading...</div>}>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
  </Routes>
</Suspense>
                                `,
                                explanations: [
                                    "A single Suspense boundary wraps the entire Routes, so any lazy route component will suspend and show the fallback.",
                                    "This is simpler and less error-prone."
                                ]
                            }
                        ],
                        explanations: [
                            "Always ensure Suspense is an ancestor of all lazy route components."
                        ]
                    },
                    {
                        description: "Using dynamic import with a variable that changes at runtime, causing bundler to not split correctly.",
                        codeExamples: [
                            {
                                description: "Incorrect code (dynamic path).",
                                code: `
function loadPage(pageName) {
  return React.lazy(() => import(\`./pages/\${pageName}\`));
}
                                `,
                                explanations: [
                                    "The bundler cannot statically analyze the template literal to determine which files to include in separate chunks.",
                                    "It may either fail to split or create a single chunk containing all possible pages, defeating the purpose."
                                ]
                            },
                            {
                                description: "Corrected code (static imports for known pages).",
                                code: `
const Home = React.lazy(() => import('./pages/Home'));
const About = React.lazy(() => import('./pages/About'));
// Map route names to lazy components
const pages = { Home, About };
function loadPage(pageName) {
  return pages[pageName] || Home;
}
                                `,
                                explanations: [
                                    "Explicitly define lazy components for each known page.",
                                    "The bundler sees static import paths and creates separate chunks.",
                                    "A mapping object can be used to select the component based on a string."
                                ]
                            }
                        ],
                        explanations: [
                            "Bundlers rely on static analysis of import() calls; dynamic paths that are not statically analyzable will break code splitting.",
                            "Always use literal strings or variables that are statically known."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "React Router Official Docs - Code Splitting - https://reactrouter.com/en/main/guides/code-splitting",
                    "React Official Docs - Code Splitting - https://reactjs.org/docs/code-splitting.html#route-based-code-splitting",
                    "Webpack Documentation - Code Splitting - https://webpack.js.org/guides/code-splitting/",
                    "MDN Web Docs - import() - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import",
                    "Vite Documentation - Code Splitting - https://vitejs.dev/guide/features.html#code-splitting"
                ]
            }
        ]
    }
]