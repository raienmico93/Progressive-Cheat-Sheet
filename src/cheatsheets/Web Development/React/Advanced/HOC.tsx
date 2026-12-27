import { type Components } from "../../../../components/Documentation"

export const ReactHOC: Components[] = [
    {
        title: "React Higher-Order Components (HOCs)",
        definitions: [
            "Core Definition: A Higher-Order Component (HOC) is a function that accepts a React component and returns a new React component enhanced with additional behavior, data, rendering logic, or cross-cutting functionality.",
            "Technical Definition: In React, a HOC is a function with the conceptual signature (Component) => EnhancedComponent. It composes a wrapper component around an input component without directly modifying the original component.",
            "Beginner-Friendly Explanation: A HOC is like a JavaScript function that takes an existing React component, adds a useful feature around it, and gives you back a new component."
        ],
        lists: [
            {
                title: "1. HOC Fundamentals and the Basic Transformation Pattern",
                definitions: [
                    "Core Definition: The fundamental HOC pattern transforms one component into another enhanced component.",
                    "Technical Definition: A HOC is a pure or near-pure higher-order function whose input is a React component type and whose output is a new component type that usually renders the original component within a wrapper.",
                    "Beginner-Friendly Explanation: You give the HOC a component, the HOC wraps it with extra behavior, and you receive a new component."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Minimal HOC syntax.",
                                    code: `// Define a HOC that accepts a component.
// WrappedComponent is the component being enhanced.
function withFeature(WrappedComponent) {
    // Return a new React component.
    return function EnhancedComponent(props) {
        // Render the wrapped component.
        return <WrappedComponent {...props} />;
    };
}

// Define the original component.
function Greeting({ name }) {
    // Render the original UI.
    return <h1>Hello, {name}!</h1>;
}

// Apply the HOC.
const EnhancedGreeting = withFeature(Greeting);

// Render the enhanced component.
export default function App() {
    return <EnhancedGreeting name="Alex" />;
}`,
                                    explanations: [
                                        "withFeature receives Greeting as its WrappedComponent argument.",
                                        "The HOC returns EnhancedComponent, which is a new React component.",
                                        "The new component receives props.",
                                        "The props are forwarded to the wrapped component using JSX spread syntax.",
                                        "EnhancedGreeting is the enhanced component actually used by the application.",
                                        "The original Greeting component is not modified."
                                    ]
                                },
                                {
                                    description: "HOC syntax with injected behavior.",
                                    code: `// Define a HOC that injects an additional prop.
function withGreeting(WrappedComponent) {
    // Return a new component.
    return function EnhancedComponent(props) {
        // Add a new prop named greeting.
        const greeting = "Welcome";

        // Pass the original props plus the injected prop.
        return (
            <WrappedComponent
                {...props}
                greeting={greeting}
            />
        );
    };
}

// Define a component that consumes the injected prop.
function UserCard({ name, greeting }) {
    // Display both values.
    return (
        <div>
            <h2>{greeting}</h2>
            <p>User: {name}</p>
        </div>
    );
}

// Create the enhanced component.
const EnhancedUserCard = withGreeting(UserCard);

// Render it.
export default function App() {
    return <EnhancedUserCard name="Maria" />;
}`,
                                    explanations: [
                                        "The HOC creates the greeting value.",
                                        "The original name prop remains available.",
                                        "The greeting prop is injected into UserCard.",
                                        "The wrapped component therefore receives both original and injected data."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Basic HOC that logs rendering.",
                                codeExample: {
                                    code: `import React from "react";

// Define the reusable logging HOC.
function withRenderLogger(WrappedComponent) {
    // Return a new component.
    return function EnhancedComponent(props) {
        // Log whenever the enhanced component renders.
        console.log("Rendering:", WrappedComponent.name);

        // Render the original component with all props.
        return <WrappedComponent {...props} />;
    };
}

// Create a normal React component.
function Profile({ username }) {
    // Render the profile.
    return <h2>Profile: {username}</h2>;
}

// Enhance the component.
const LoggedProfile = withRenderLogger(Profile);

// Export the application.
export default function App() {
    // Render the enhanced component.
    return <LoggedProfile username="alice" />;
}`,
                                    explanations: [
                                        "The HOC receives Profile.",
                                        "The HOC creates LoggedProfile.",
                                        "When LoggedProfile renders, the wrapper logs the wrapped component name.",
                                        "The username prop is forwarded unchanged.",
                                        "Profile produces the visible UI."
                                    ]
                                },
                                outputExamples: [
                                    {description: 'HTML', outputHTML: <><h2>Profile: alice</h2></>, explanation: 'The visible browser output is Profile: alice'},
                                    {description: 'Console', outputCode: 'Rendering: Profile',      explanation: 'The console also receives the message Rendering: Profile.'}
                                ],
                            },
                            {
                                description: "HOC that adds a reusable label.",
                                codeExample: {
                                    code: `import React from "react";

// Define a HOC that injects a label.
function withLabel(WrappedComponent) {
    // Return the enhanced component.
    return function EnhancedComponent(props) {
        // Define reusable label data.
        const label = "Account";

        // Forward original props and inject label.
        return <WrappedComponent {...props} label={label}/>;
    };
}

// Define the wrapped component.
function Panel({ label, title }) {
    // Render the injected and original properties.
    return (
        <section>
            <strong>{label}</strong>
            <h2>{title}</h2>
        </section>
    );
}

// Create the enhanced component.
const AccountPanel = withLabel(Panel);

// Render the application.
export default function App() {
    return <AccountPanel title="Settings"/>;
}`,
                                    explanations: [
                                        "withLabel injects label=\"Account\".",
                                        "title originates from the parent component.",
                                        "Both values are available to Panel.",
                                        "The wrapper is reusable with any compatible component."
                                    ]
                                },
                                outputExample: {
                                    outputHTML: (
                                        <>
                                            <section>
                                                <strong>Account</strong>
                                                <h2>Settings</h2>
                                            </section>
                                        </>
                                    ),
                                    explanations: [
                                        "The injected label appears above the title.",
                                        "The original Panel implementation remains separate from the enhancement."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To add application-wide analytics logging around selected components.",
                            "To protect pages by checking authorization before rendering the wrapped component.",
                            "To add loading indicators to data-driven components.",
                            "To integrate older library APIs that expose HOC-based abstractions."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to return the wrapped component.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `function withFeature(WrappedComponent) {
    return function EnhancedComponent(props) {
        // No return statement.
        <WrappedComponent {...props} />;
    };
}`,
                                        explanation: "The wrapper returns undefined because JSX is created but never returned."
                                    },
                                    {
                                        description: "Correct",
                                        code: `function withFeature(WrappedComponent) {
    return function EnhancedComponent(props) {
        // Return the JSX element.
        return <WrappedComponent {...props} />;
    };
}`,
                                        explanation: "The return statement gives React the element that should be rendered."
                                    }
                                ]
                            },
                            {
                                description: "Creating a HOC inside render.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `function App() {
    // A new component type is created on every render.
    const Enhanced = withFeature(Profile);

    return <Enhanced />;
}`,
                                        explanation: "The component identity changes on every render. This can cause React to discard and recreate state because state is associated with component identity and position in the tree. :contentReference[oaicite:1]{index=1}"
                                    },
                                    {
                                        description: "Correct",
                                        code: `// Create the enhanced component once at module scope.
const Enhanced = withFeature(Profile);

function App() {
    // Reuse the same component type.
    return <Enhanced />;
}`,
                                        explanation: "The enhanced component retains a stable identity across App renders."
                                    }
                                ]
                            },
                            {
                                description: "Mutating the wrapped component.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `function withLogging(WrappedComponent) {
    // Directly modify the original component.
    WrappedComponent.prototype.render = function () {
        console.log("logged");
        return null;
    };

    return WrappedComponent;
}`,
                                        explanation: "Mutating the input component breaks composability, changes the original component, and can cause different HOCs to interfere with one another."
                                    },
                                    {
                                        description: "Correct",
                                        code: `function withLogging(WrappedComponent) {
    // Create a new wrapper instead of modifying the input.
    return function EnhancedComponent(props) {
        console.log("logged");

        return <WrappedComponent {...props} />;
    };
}`,
                                        explanation: "The original component remains unchanged and reusable."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "React - Legacy APIs - https://react.dev/reference/react/legacy",
                            "React - Preserving and Resetting State - https://react.dev/learn/preserving-and-resetting-state",
                            "React - Passing Props to a Component - https://react.dev/learn/passing-props-to-a-component"
                        ]
                    }
                ]
            },

            {
                title: "2. Prop Forwarding, Injected Props, and Prop Collision Management",
                definitions: [
                    "Core Definition: Prop forwarding is the practice of passing unrelated incoming props from the HOC wrapper to the wrapped component while adding or consuming only the props required by the HOC.",
                    "Technical Definition: A HOC commonly destructures HOC-specific configuration from its received props and forwards the remaining values to the wrapped component, often using JSX spread syntax.",
                    "Beginner-Friendly Explanation: The HOC should keep the props it needs and pass the rest to the original component."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Forward all props.",
                                    code: `function withFeature(WrappedComponent) {
    return function EnhancedComponent(props) {
        return (
            <WrappedComponent
                {...props}
            />
        );
    };
}`,
                                    explanations: [
                                        "props contains all incoming properties.",
                                        "The spread operator creates JSX attributes from those properties.",
                                        "The wrapped component receives the forwarded values."
                                    ]
                                },
                                {
                                    description: "Separate HOC-only props from pass-through props.",
                                    code: `function withLoading(WrappedComponent) {
    return function EnhancedComponent({
        loading,
        ...passThroughProps
    }) {
        if (loading) {
            return <p>Loading...</p>;
        }

        return (
            <WrappedComponent
                {...passThroughProps}
            />
        );
    };
}`,
                                    explanations: [
                                        "loading is consumed by the HOC.",
                                        "The rest operator stores unrelated props in passThroughProps.",
                                        "Only passThroughProps are sent to the wrapped component.",
                                        "This prevents loading from accidentally being sent to unrelated child elements."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "A loading HOC with safe prop filtering.",
                                codeExample: {
                                    code: `import React from "react";

// Define the HOC.
function withLoading(WrappedComponent) {
    // Return the enhanced component.
    return function EnhancedComponent({
        loading,
        ...passThroughProps
    }) {
        // Show a loading indicator when necessary.
        if (loading) {
            return <p>Loading...</p>;
        }

        // Forward only unrelated props.
        return (
            <WrappedComponent
                {...passThroughProps}
            />
        );
    };
}

// Define the wrapped component.
function UserList({ title }) {
    // Render the title.
    return <h2>{title}</h2>;
}

// Create the enhanced component.
const LoadingUserList = withLoading(UserList);

// Render the enhanced component.
export default function App() {
    return (
        <LoadingUserList
            loading={false}
            title="Users"
        />
    );
}`,
                                    explanations: [
                                        "loading belongs to the HOC and is therefore destructured.",
                                        "title is retained inside passThroughProps.",
                                        "title is forwarded to UserList.",
                                        "The HOC decides what to render before the wrapped component is rendered."
                                    ]
                                },
                                outputExample: {
                                    outputHTML: (
                                        <>
                                            <h2>Users</h2>
                                        </>
                                    ),
                                    explanations: [
                                        "Because loading is false, the wrapped component is rendered.",
                                        "The title prop reaches UserList and is displayed."
                                    ]
                                }
                            },
                            {
                                description: "Demonstrating prop collision.",
                                codeExample: {
                                    code: `import React from "react";

// Define a HOC that injects a role.
function withRole(WrappedComponent) {
    return function EnhancedComponent(props) {
        // Inject the role after spreading props.
        return (
            <WrappedComponent
                {...props}
                role="admin"
            />
        );
    };
}

// Define the wrapped component.
function Account({ role }) {
    return <p>Role: {role}</p>;
}

// Enhance the component.
const EnhancedAccount = withRole(Account);

// Render the component.
export default function App() {
    return (
        <EnhancedAccount
            role="user"
        />
    );
}`,
                                    explanations: [
                                        "The incoming role is initially user.",
                                        "The subsequent role=\"admin\" attribute overwrites the incoming value.",
                                        "The wrapped component therefore receives admin.",
                                        "Spread order is significant."
                                    ]
                                },
                                outputExample: {
                                    outputHTML: (
                                        <>
                                            <p>Role: admin</p>
                                        </>
                                    ),
                                    explanations: [
                                        "The HOC's injected role wins because it appears after {...props}."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To pass route or query data while keeping ordinary component props intact.",
                            "To inject authentication information while preserving UI configuration props.",
                            "To add loading flags to reusable data-display components.",
                            "To add localization or feature configuration without rewriting the wrapped component."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Dropping unrelated props.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `function withFeature(WrappedComponent) {
    return function EnhancedComponent({ theme }) {
        return <WrappedComponent />;
    };
}`,
                                        explanation: "All props except theme are lost because they are not forwarded."
                                    },
                                    {
                                        description: "Correct",
                                        code: `function withFeature(WrappedComponent) {
    return function EnhancedComponent({
        theme,
        ...rest
    }) {
        return (
            <WrappedComponent
                {...rest}
            />
        );
    };
}`,
                                        explanation: "The HOC consumes theme and forwards the remaining props."
                                    }
                                ]
                            },
                            {
                                description: "Overwriting user props accidentally.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `function withRole(WrappedComponent) {
    return function EnhancedComponent(props) {
        return (
            <WrappedComponent
                role="admin"
                {...props}
            />
        );
    };
}`,
                                        explanation: "Because {...props} comes after role=\"admin\", an incoming role can overwrite the HOC's value."
                                    },
                                    {
                                        description: "Correct",
                                        code: `function withRole(WrappedComponent) {
    return function EnhancedComponent(props) {
        return (
            <WrappedComponent
                {...props}
                role="admin"
            />
        );
    };
}`,
                                        explanation: "The injected value is intentionally applied after the spread, making the precedence explicit."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "React - Passing Props to a Component - https://react.dev/learn/passing-props-to-a-component",
                            "React - Legacy Higher-Order Components Pattern - https://legacy.reactjs.org/docs/higher-order-components.html"
                        ]
                    }
                ]
            },

            {
                title: "3. HOC Composition and Combining Multiple Enhancements",
                definitions: [
                    "Core Definition: HOC composition is the process of applying multiple HOCs to a component so that each enhancement contributes an independent concern.",
                    "Technical Definition: Multiple HOCs form a composition chain in which the output component of one HOC becomes the input component of another.",
                    "Beginner-Friendly Explanation: Several enhancement functions can be layered around the same component, like multiple wrappers around one object."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Nested composition.",
                                    code: `const EnhancedComponent =
    withAuth(
        withLoading(
            withLogging(
                MyComponent
            )
        )
    );`,
                                    explanations: [
                                        "MyComponent is first passed to withLogging.",
                                        "The result is passed to withLoading.",
                                        "The next result is passed to withAuth.",
                                        "The outermost component is the final EnhancedComponent."
                                    ]
                                },
                                {
                                    description: "Reusable compose helper.",
                                    code: `function compose(...hocs) {
    return function applyHOCs(Component) {
        return hocs.reduceRight(
            (WrappedComponent, hoc) =>
                hoc(WrappedComponent),
            Component
        );
    }
}

// Use the composition helper.
const enhance = compose(
    withAuth,
    withLoading,
    withLogging
);

// Apply all HOCs.
const EnhancedComponent =
    enhance(MyComponent);`,
                                    explanations: [
                                        "compose accepts a variable number of HOCs.",
                                        "reduceRight applies them from right to left.",
                                        "The original component becomes the starting value.",
                                        "Each HOC receives the output of the HOC immediately inside it.",
                                        "The final value is the fully enhanced component."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Compose logging, loading, and authorization.",
                                codeExample: {
                                    code: `import React from "react";

// Add logging behavior.
function withLogging(WrappedComponent) {
    return function LoggingComponent(props) {
        console.log("Render started");

        return (
            <WrappedComponent
                {...props}
            />
        );
    };
}

// Add loading behavior.
function withLoading(WrappedComponent) {
    return function LoadingComponent({
        loading,
        ...props
    }) {
        if (loading) {
            return <p>Loading...</p>;
        }

        return (
            <WrappedComponent
                {...props}
            />
        );
    };
}

// Add authorization behavior.
function withAuth(WrappedComponent) {
    return function AuthComponent({
        isAuthenticated,
        ...props
    }) {
        if (!isAuthenticated) {
            return <p>Access denied.</p>;
        }

        return (
            <WrappedComponent
                {...props}
            />
        );
    };
}

// Define the base component.
function Dashboard({ title }) {
    return <h1>{title}</h1>;
}

// Compose the HOCs.
const EnhancedDashboard =
    withAuth(
        withLoading(
            withLogging(
                Dashboard
            )
        )
    );

// Render the application.
export default function App() {
    return (
        <EnhancedDashboard
            isAuthenticated={true}
            loading={false}
            title="Dashboard"
        />
    );
}`,
                                    explanations: [
                                        "withLogging surrounds Dashboard first.",
                                        "withLoading surrounds the logging-enhanced component.",
                                        "withAuth becomes the outermost wrapper.",
                                        "The authentication check occurs before the loading check.",
                                        "The loading check occurs before Dashboard renders.",
                                        "The final title reaches Dashboard through the wrapper chain."
                                    ]
                                },
                                outputExample: {
                                    outputHTML: (
                                        <>
                                            <h1>Dashboard</h1>
                                        </>
                                    ),
                                    explanations: [
                                        "Authentication is true, so access is allowed.",
                                        "Loading is false, so rendering continues.",
                                        "Dashboard receives title=\"Dashboard\" and renders the heading.",
                                        "The console also logs Render started."
                                    ]
                                }
                            },
                            {
                                description: "Simple compose helper.",
                                codeExample: {
                                    code: `import React from "react";

// Create a generic compose helper.
function compose(...hocs) {
    return function applyHOCs(Component) {
        return hocs.reduceRight(
            (Wrapped, hoc) =>
                hoc(Wrapped),
            Component
        );
    };
}

// Define a HOC that adds a prefix.
function withPrefix(WrappedComponent) {
    return function Enhanced(props) {
        return (
            <WrappedComponent
                {...props}
                prefix="INFO:"
            />
        );
    };
}

// Define a HOC that adds a suffix.
function withSuffix(WrappedComponent) {
    return function Enhanced(props) {
        return (
            <WrappedComponent
                {...props}
                suffix="!"
            />
        );
    };
}

// Define the base component.
function Message({
    prefix,
    suffix,
    text
}) {
    return (
        <p>
            {prefix} {text}{suffix}
        </p>
    );
}

// Compose both enhancements.
const enhance = compose(
    withPrefix,
    withSuffix
);

// Create the final component.
const EnhancedMessage =
    enhance(Message);

// Render the result.
export default function App() {
    return (
        <EnhancedMessage
            text="Hello"
        />
    );
}`,
                                    explanations: [
                                        "withSuffix is applied first because reduceRight processes from right to left.",
                                        "withPrefix is applied outside the suffix wrapper.",
                                        "Both injected props eventually reach Message.",
                                        "The original component stays unaware of the composition mechanism."
                                    ]
                                },
                                outputExample: {
                                    outputHTML: (
                                        <>
                                            <p>INFO: Hello!</p>
                                        </>
                                    ),
                                    explanations: [
                                        "The prefix is injected by withPrefix.",
                                        "The suffix is injected by withSuffix.",
                                        "Message combines the two values around Hello."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To combine authentication, authorization, analytics, and feature-flag concerns around legacy screens.",
                            "To apply multiple library-provided enhancements to a component.",
                            "To separate data acquisition, error handling, and presentation concerns."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Wrong composition order.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `const Enhanced =
    withAuth(
        withLoading(Dashboard)
    );

// Loading is checked before authentication.`,
                                        explanation: "The ordering may expose a loading state to unauthenticated users when the intended policy is to deny access first."
                                    },
                                    {
                                        description: "Correct",
                                        code: `const Enhanced =
    withAuth(
        withLoading(Dashboard)
    );

// Use this order when authentication
// must be checked before rendering loading UI.`,
                                        explanation: "The desired order is intentional and should match the application's security and UX requirements."
                                    }
                                ]
                            },
                            {
                                description: "Forgetting the final component in composition.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `const enhance = compose(
    withLogging,
    withLoading
);

// No base component is supplied.
const Enhanced = enhance();`,
                                        explanation: "The HOC chain receives undefined instead of a component."
                                    },
                                    {
                                        description: "Correct",
                                        code: `const enhance = compose(
    withLogging,
    withLoading
);

const Enhanced = enhance(Dashboard);`,
                                        explanation: "Dashboard is supplied as the initial component."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "React - Legacy Higher-Order Components - https://legacy.reactjs.org/docs/higher-order-components.html",
                            "React - Component Composition Patterns - https://react.dev/learn/passing-props-to-a-component",
                            "React - Custom Hooks - https://react.dev/learn/reusing-logic-with-custom-hooks"
                        ]
                    }
                ]
            },

            {
                title: "4. Non-Mutation, Component Identity, and Static Properties",
                definitions: [
                    "Core Definition: A robust HOC preserves the original component as a reusable unit and creates a separate wrapper rather than mutating the component passed into it.",
                    "Technical Definition: Because React associates state with component identity and position in the rendered tree, dynamically creating different component types can reset or recreate state. HOCs also do not automatically copy arbitrary static properties from the wrapped component.",
                    "Beginner-Friendly Explanation: Don't change the original component while wrapping it, and don't keep generating a brand-new wrapped component during every render."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Correct non-mutating HOC.",
                                    code: `function withTracking(WrappedComponent) {
    // Return a new wrapper.
    return function TrackedComponent(props) {
        // Perform tracking logic.
        console.log(
            "Tracked:",
            WrappedComponent.name
        );

        // Render the unchanged component.
        return (
            <WrappedComponent
                {...props}
            />
        );
    };
}`,
                                    explanations: [
                                        "The wrapped component is only referenced.",
                                        "No prototype or render method is modified.",
                                        "A new component handles the extra behavior.",
                                        "The original component remains independently usable."
                                    ]
                                },
                                {
                                    description: "Stable enhancement outside render.",
                                    code: `function Profile({ name }) {
    return <h2>{name}</h2>;
}

// Stable component identity.
const EnhancedProfile =
    withTracking(Profile);

function App() {
    return (
        <EnhancedProfile
            name="Sam"
        />
    );
}`,
                                    explanations: [
                                        "The HOC is executed once at module evaluation time.",
                                        "EnhancedProfile keeps a stable identity.",
                                        "App can re-render without creating a different component type."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Illustrating why creating a HOC during render is problematic.",
                                codeExample: {
                                    code: `import React, { useState } from "react";

// Simple counter component.
function Counter() {
    const [count, setCount] = useState(0);

    return (
        <button
            onClick={() =>
                setCount(count + 1)
            }
        >
            Count: {count}
        </button>
    );
}

// Simple identity-preserving HOC.
function withWrapper(WrappedComponent) {
    return function Enhanced(props) {
        return (
            <div>
                <WrappedComponent
                    {...props}
                />
            </div>
        );
    };
}

// App recreates the enhanced type.
export default function App() {
    // This runs during rendering.
    const EnhancedCounter =
        withWrapper(Counter);

    return (
        <EnhancedCounter />
    );
}`,
                                    explanations: [
                                        "Every App render executes withWrapper again.",
                                        "A new EnhancedCounter component type is created.",
                                        "React can interpret the new component type as a different component identity.",
                                        "State preservation therefore becomes unreliable.",
                                        "This pattern should be avoided."
                                    ]
                                },
                                outputExample: {
                                    outputHTML: (
                                        <>
                                            <div>
                                                <button>Count: 0</button>
                                            </div>
                                        </>
                                    ),
                                    explanations: [
                                        "The example initially renders a counter.",
                                        "The important behavior is not the initial HTML but the component identity problem across re-renders."
                                    ]
                                }
                            },
                            {
                                description: "Static property loss concept.",
                                codeExample: {
                                    code: `import React from "react";

// Base component.
function ProductCard() {
    return <h2>Product</h2>;
}

// Attach a custom static property.
ProductCard.category = "catalog";

// Generic HOC.
function withLogging(WrappedComponent) {
    return function Enhanced(props) {
        console.log("render");
        return (
            <WrappedComponent
                {...props}
            />
        );
    };
}

// Create the enhanced component.
const EnhancedProduct =
    withLogging(ProductCard);

// Static property is not automatically copied.
console.log(
    "Original:",
    ProductCard.category
);

console.log(
    "Enhanced:",
    EnhancedProduct.category
);

export default function App() {
    return <EnhancedProduct />;
}`,
                                    explanations: [
                                        "ProductCard.category exists on the original component function.",
                                        "withLogging returns a different function object.",
                                        "The new function does not automatically inherit the custom category property.",
                                        "The wrapper therefore has undefined for that custom static property."
                                    ]
                                },
                                outputExample: {
                                    outputHTML: (
                                        <>
                                            <h2>Product</h2>
                                        </>
                                    ),
                                    explanations: [
                                        "The UI still renders normally.",
                                        "The console demonstrates the difference between original and enhanced static properties."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To maintain stable local state in components wrapped by legacy enhancement systems.",
                            "To preserve reusable base components while adding analytics or authorization layers.",
                            "To support libraries that depend on component-level static metadata."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Mutating the wrapped component.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `function enhance(Component) {
    Component.extra = true;
    return Component;
}`,
                                        explanation: "The original component is modified directly, violating the compositional nature of a good HOC."
                                    },
                                    {
                                        description: "Correct",
                                        code: `function enhance(Component) {
    function Enhanced(props) {
        return <Component {...props} />;
    }

    // Return a separate component.
    return Enhanced;
}`,
                                        explanation: "The input component remains unchanged."
                                    }
                                ]
                            },
                            {
                                description: "Building the enhanced component inside a component render.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `function App() {
    const Enhanced = withFeature(Profile);

    return <Enhanced />;
}`,
                                        explanation: "The HOC is re-executed during rendering and can produce a new component identity."
                                    },
                                    {
                                        description: "Correct",
                                        code: `const Enhanced = withFeature(Profile);

function App() {
    return <Enhanced />;
}`,
                                        explanation: "The enhanced component is created once and reused."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "React - Preserving and Resetting State - https://react.dev/learn/preserving-and-resetting-state",
                            "React - Legacy Higher-Order Components - https://legacy.reactjs.org/docs/higher-order-components.html",
                            "React - Legacy APIs - https://react.dev/reference/react/legacy"
                        ]
                    }
                ]
            },

            {
                title: "5. Refs, forwardRef, and React 19 Considerations",
                definitions: [
                    "Core Definition: Ref forwarding in an HOC means deliberately passing a ref through the wrapper so the consuming code can access the intended underlying element or component.",
                    "Technical Definition: Historically, refs were handled specially and were not forwarded merely by spreading props; React's forwardRef API provided the mechanism for forwarding refs through component boundaries. React 19 changes the model by allowing ref to be received as a prop, and the current documentation marks forwardRef as deprecated for future use. :contentReference[oaicite:4]{index=4}",
                    "Beginner-Friendly Explanation: A ref is not automatically carried through a HOC just because normal props are forwarded; modern React 19 allows ref to be handled like a prop, while older code may use forwardRef."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Legacy/common forwardRef HOC pattern.",
                                    code: `import React from "react";

// Define a HOC using forwardRef.
function withInputFocus(WrappedComponent) {
    return React.forwardRef(
        function EnhancedComponent(props, ref) {
            return (
                <WrappedComponent
                    {...props}
                    ref={ref}
                />
            );
        }
    );
}

// Define a component that receives the ref.
const Input = React.forwardRef(
    function Input(props, ref) {
        return (
            <input
                {...props}
                ref={ref}
            />
        );
    }
);

// Create the enhanced component.
const EnhancedInput =
    withInputFocus(Input);`,
                                    explanations: [
                                        "forwardRef creates a component capable of receiving a ref argument in the legacy/common pattern.",
                                        "The HOC forwards the ref to WrappedComponent.",
                                        "The input component then places the ref on the DOM input.",
                                        "Current React documentation marks forwardRef as deprecated in React 19, so this pattern is especially relevant to legacy code. :contentReference[oaicite:7]{index=7}"
                                    ]
                                },
                                {
                                    description: "React 19 ref-as-prop direction.",
                                    code: `function Input({ ref, placeholder }) {
    // React 19 can pass ref as a prop.
    return (
        <input
            ref={ref}
            placeholder={placeholder}
        />
    );
}

function withInputFocus(WrappedComponent) {
    return function EnhancedComponent(props) {
        // Forward the props, including ref.
        return (
            <WrappedComponent
                {...props}
            />
        );
    };
}`,
                                    explanations: [
                                        "In the React 19 model, ref can be received as a prop.",
                                        "The HOC can forward it as part of the props object.",
                                        "This avoids requiring forwardRef for new code using the React 19 model. :contentReference[oaicite:8]{index=8}"
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "React 19-style ref passing through a HOC.",
                                codeExample: {
                                    code: `import React, { useRef } from "react";

// Define an input that receives ref as a prop.
function TextInput({ ref, label }) {
    return (
        <label>
            {label}
            <input
                ref={ref}
            />
        </label>
    );
}

// Define a pass-through HOC.
function withInputWrapper(WrappedComponent) {
    return function EnhancedComponent(props) {
        return (
            <WrappedComponent
                {...props}
            />
        );
    };
}

// Enhance the input.
const EnhancedTextInput =
    withInputWrapper(TextInput);

// Create the application.
export default function App() {
    // Create a ref for the input element.
    const inputRef = useRef(null);

    // Focus the input through the ref.
    function focusInput() {
        inputRef.current?.focus();
    }

    return (
        <>
            <EnhancedTextInput
                ref={inputRef}
                label="Name: "
            />

            <button
                onClick={focusInput}
            >
                Focus input
            </button>
        </>
    );
}`,
                                    explanations: [
                                        "inputRef stores a reference to the DOM input.",
                                        "The ref is passed to EnhancedTextInput.",
                                        "The HOC forwards it through the wrapped component.",
                                        "TextInput attaches the ref to the actual input element.",
                                        "Clicking the button invokes focus() on the referenced input.",
                                        "This reflects the React 19 ref-as-prop model. :contentReference[oaicite:9]{index=9}"
                                    ]
                                },
                                outputExample: {
                                    outputHTML: (
                                        <>
                                            <label>
                                                Name: <input />
                                            </label>
                                            <button>Focus input</button>
                                        </>
                                    ),
                                    explanations: [
                                        "The page initially shows an input and a Focus input button.",
                                        "The imperative effect is that pressing the button moves focus to the input."
                                    ]
                                }
                            },
                            {
                                description: "Legacy forwardRef pattern for maintenance.",
                                codeExample: {
                                    code: `import React, { useRef } from "react";

// Create a ref-forwarding component.
const SearchInput = React.forwardRef(
    function SearchInput(
        { placeholder },
        ref
    ) {
        return (
            <input
                ref={ref}
                placeholder={placeholder}
            />
        );
    }
);

// HOC that also forwards the ref.
const withSearch = (WrappedComponent) =>
    React.forwardRef(
        function EnhancedSearch(
            props,
            ref
        ) {
            return (
                <WrappedComponent
                    {...props}
                    ref={ref}
                />
            );
        }
    );

// Create the enhanced component.
const EnhancedSearchInput =
    withSearch(SearchInput);

// Render it.
export default function App() {
    const searchRef =
        useRef(null);

    return (
        <EnhancedSearchInput
            ref={searchRef}
            placeholder="Search"
        />
    );
}`,
                                    explanations: [
                                        "This demonstrates the legacy/common forwardRef technique.",
                                        "The wrapper receives a ref and explicitly passes it to the wrapped component.",
                                        "The pattern remains important when reading or maintaining older React applications.",
                                        "For newly written React 19 code, consult the current ref-as-prop guidance because forwardRef is being deprecated. :contentReference[oaicite:10]{index=10}"
                                    ]
                                },
                                outputExample: {
                                    outputHTML: (
                                        <>
                                            <input placeholder="Search" />
                                        </>
                                    ),
                                    explanations: [
                                        "The visible output is a search input.",
                                        "The ref is not visible in HTML but enables imperative access to the DOM node."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To focus an input through an HOC-wrapped form field.",
                            "To expose imperative browser APIs through a component wrapper.",
                            "To maintain older libraries that depend on forwardRef.",
                            "To migrate HOC-heavy components toward React 19 ref-as-prop semantics."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Assuming ref is automatically forwarded through a historical function HOC.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `function withWrapper(WrappedComponent) {
    return function Enhanced(props) {
        return (
            <WrappedComponent
                {...props}
            />
        );
    };
}`,
                                        explanation: "In older React patterns, simply forwarding props did not make refs behave like ordinary props."
                                    },
                                    {
                                        description: "Correct for legacy code",
                                        code: `const withWrapper =
    (WrappedComponent) =>
        React.forwardRef(
            function Enhanced(props, ref) {
                return (
                    <WrappedComponent
                        {...props}
                        ref={ref}
                    />
                );
            }
        );`,
                                        explanation: "The wrapper explicitly forwards the ref in the established forwardRef pattern."
                                    }
                                ]
                            },
                            {
                                description: "Reading a ref before the DOM node exists.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `function App() {
    const inputRef = useRef(null);

    console.log(inputRef.current.value);

    return <input ref={inputRef} />;
}`,
                                        explanation: "During render, inputRef.current may still be null."
                                    },
                                    {
                                        description: "Correct",
                                        code: `function App() {
    const inputRef = useRef(null);

    function handleClick() {
        inputRef.current?.focus();
    }

    return (
        <>
            <input ref={inputRef} />
            <button onClick={handleClick}>
                Focus
            </button>
        </>
    );
}`,
                                        explanation: "The ref is accessed in an event after the DOM node has been committed."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "React - forwardRef - https://react.dev/reference/react/forwardRef",
                            "React - Referencing Values with Refs - https://react.dev/learn/referencing-values-with-refs",
                            "React - Legacy APIs - https://react.dev/reference/react/legacy"
                        ]
                    }
                ]
            },

            {
                title: "6. HOCs, Custom Hooks, Context, and Modern Alternatives",
                definitions: [
                    "Core Definition: HOCs are one technique for sharing component behavior, but modern React provides custom Hooks, Context, composition, and direct component patterns that often express the same concerns with less wrapper complexity.",
                    "Technical Definition: Custom Hooks share stateful logic between function components without introducing a new component boundary, while Context supplies values deeply through the tree; React's documentation recommends considering simpler approaches before adding complexity. :contentReference[oaicite:11]{index=11}",
                    "Beginner-Friendly Explanation: HOCs can reuse behavior, but in modern React a custom Hook is often easier when you only need to share logic instead of wrapping the whole component."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "HOC versus custom Hook for online status.",
                                    code: `import React, { useEffect, useState } from "react";

// Reusable custom Hook.
function useOnlineStatus() {
    // Store the current status.
    const [isOnline, setIsOnline] =
        useState(navigator.onLine);

    useEffect(() => {
        // Handle browser online events.
        function handleOnline() {
            setIsOnline(true);
        }

        // Handle browser offline events.
        function handleOffline() {
            setIsOnline(false);
        }

        // Register listeners.
        window.addEventListener(
            "online",
            handleOnline
        );

        window.addEventListener(
            "offline",
            handleOffline
        );

        // Clean up listeners.
        return () => {
            window.removeEventListener(
                "online",
                handleOnline
            );

            window.removeEventListener(
                "offline",
                handleOffline
            );
        };
    }, []);

    // Return the reusable state.
    return isOnline;
}

// Use the Hook directly.
function StatusText() {
    // Reuse the online-status logic.
    const isOnline = useOnlineStatus();

    // Render the result.
    return (
        <p>
            Status:{" "}
            {isOnline
                ? "Online"
                : "Offline"}
        </p>
    );
}

export default function App() {
    return <StatusText />;
}`,
                                    explanations: [
                                        "The Hook contains the reusable state and Effect logic.",
                                        "The component consumes the logic directly.",
                                        "No wrapper component is required.",
                                        "This is one major reason custom Hooks are often preferred for new logic reuse. :contentReference[oaicite:17]{index=17}"
                                    ]
                                },
                                {
                                    description: "Context as an alternative to repetitive prop passing.",
                                    code: `import React, { createContext, useContext } from "react";

// Create a context.
const ThemeContext =
    createContext("light");

// Read the context.
function Button() {
    const theme =
        useContext(ThemeContext);

    return (
        <button>
            Theme: {theme}
        </button>
    );
}

// Provide the context value.
export default function App() {
    return (
        <ThemeContext value="dark">
            <Button />
        </ThemeContext>
    );
}`,
                                    explanations: [
                                        "ThemeContext stores a shared value.",
                                        "Button reads it directly with useContext.",
                                        "Intermediate components do not need to forward the value.",
                                        "Current React documentation describes Context as a way to pass data deeply through the component tree. :contentReference[oaicite:18]{index=18}"
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Logic reuse using a custom Hook rather than a HOC.",
                                codeExample: {
                                    code: `import React, { useState } from "react";

// Create reusable counter logic.
function useCounter(initialValue = 0) {
    // Store counter state.
    const [count, setCount] =
        useState(initialValue);

    // Increment the counter.
    function increment() {
        setCount(value => value + 1);
    }

    // Return reusable logic.
    return {
        count,
        increment
    };
}

// Component one uses the Hook.
function CounterA() {
    const {
        count,
        increment
    } = useCounter(0);

    return (
        <button
            onClick={increment}
        >
            A: {count}
        </button>
    );
}

// Component two uses the same logic.
function CounterB() {
    const {
        count,
        increment
    } = useCounter(10);

    return (
        <button
            onClick={increment}
        >
            B: {count}
        </button>
    );
}

// Application.
export default function App() {
    return (
        <>
            <CounterA />
            <CounterB />
        </>
    );
}`,
                                    explanations: [
                                        "useCounter encapsulates reusable stateful logic.",
                                        "CounterA has its own independent counter state.",
                                        "CounterB has a separate independent counter state.",
                                        "The Hook shares logic but does not share the same state instance. :contentReference[oaicite:19]{index=19}"
                                    ]
                                },
                                outputExample: {
                                    outputHTML: (
                                        <>
                                            <button>A: 0</button>
                                            <button>B: 10</button>
                                        </>
                                    ),
                                    explanations: [
                                        "Each component displays its own starting value.",
                                        "Clicking one button changes only its own Hook state."
                                    ]
                                }
                            },
                            {
                                description: "A decision-oriented example showing an HOC where component enhancement is meaningful.",
                                codeExample: {code: `import React from "react";

// Define an HOC for authorization.
function withAuthorization(WrappedComponent) {
    return function AuthorizedComponent({
        isAuthenticated,
        ...props
    }) {
        // Reject unauthorized users.
        if (!isAuthenticated) {
            return <p>Access denied.</p>;
        }

        // Render the protected component.
        return (
            <WrappedComponent
                {...props}
            />
        );
    };
}

// Protected page.
function AdminPage() {
    return <h1>Admin Dashboard</h1>;
}

// Create an enhanced page.
const ProtectedAdminPage =
    withAuthorization(
        AdminPage
    );

// Application.
export default function App() {
    return (
        <ProtectedAdminPage
            isAuthenticated={true}
        />
    );
}`,
                                    explanations: [
                                        "Authorization changes whether the wrapped component is rendered at all.",
                                        "The HOC expresses a component-level boundary.",
                                        "This is a structurally meaningful HOC example.",
                                        "For many ordinary reusable logic problems, a custom Hook may still be simpler."
                                    ]
                                },
                                outputExample: {
                                    outputHTML: (
                                        <>
                                            <h1>Admin Dashboard</h1>
                                        </>
                                    ),
                                    explanations: [
                                        "isAuthenticated is true, so the protected component renders.",
                                        "If it were false, Access denied. would render instead."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To migrate legacy authentication HOCs into Hook-based components where practical.",
                            "To replace HOCs used solely for shared stateful logic with custom Hooks.",
                            "To replace excessive prop drilling with Context when the same value is needed deeply.",
                            "To retain HOCs when consuming third-party packages that expose HOC-based APIs."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using a HOC only to share a small piece of stateful logic.",
                                codeExamples: [
                                    {
                                        description: "Incorrect / unnecessarily complex",
                                        code: `function withCounter(WrappedComponent) {
    return function Enhanced(props) {
        const [count, setCount] =
            React.useState(0);

        return (
            <WrappedComponent
                {...props}
                count={count}
                increment={() =>
                    setCount(c => c + 1)
                }
            />
        );
    };
}`,
                                        explanation: "The wrapper may work, but the primary requirement is reusable stateful logic; a custom Hook can often express that concern without an additional component boundary."
                                    },
                                    {
                                        description: "Correct modern alternative",
                                        code: `function useCounter() {
    const [count, setCount] =
        React.useState(0);

    function increment() {
        setCount(c => c + 1);
    }

    return {
        count,
        increment
    };
}`,
                                        explanation: "The logic is extracted without requiring a wrapper component."
                                    }
                                ]
                            },
                            {
                                description: "Replacing props with Context unnecessarily.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `const ThemeContext =
    React.createContext("light");

function Button() {
    const theme =
        React.useContext(
            ThemeContext
        );

    return <button>{theme}</button>;
}`,
                                        explanation: "Context can be useful, but if a value is only passed one level to one child, ordinary props may make the dependency clearer. React explicitly recommends considering props before using Context. :contentReference[oaicite:20]{index=20}"
                                    },
                                    {
                                        description: "Correct",
                                        code: `function Button({ theme }) {
    return <button>{theme}</button>;
}

function App() {
    return (
        <Button
            theme="dark"
        />
    );
}`,
                                        explanation: "For a simple direct parent-to-child relationship, props make the data dependency explicit."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "React - Reusing Logic with Custom Hooks - https://react.dev/learn/reusing-logic-with-custom-hooks",
                            "React - Passing Data Deeply with Context - https://react.dev/learn/passing-data-deeply-with-context",
                            "React - Passing Props to a Component - https://react.dev/learn/passing-props-to-a-component",
                            "React - memo - https://react.dev/reference/react/memo",
                            "React - useMemo - https://react.dev/reference/react/useMemo",
                            "React - cloneElement - https://react.dev/reference/react/cloneElement",
                            "React - Legacy APIs - https://react.dev/reference/react/legacy"
                        ]
                    }
                ]
            },

            {
                title: "7. Debugging, Performance, and Production Design Considerations for HOCs",
                definitions: [
                    "Core Definition: HOC debugging and performance analysis involve identifying wrapper-induced complexity, unnecessary renders, unstable component identity, prop churn, and confusing component trees.",
                    "Technical Definition: HOCs add component boundaries and can interact with React's reconciliation, memoization, prop comparison, state identity, and development tooling. Performance behavior should be measured rather than assumed.",
                    "Beginner-Friendly Explanation: HOCs can make an application harder to understand or sometimes slower, so inspect the component tree and measure actual behavior before optimizing."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Memoizing an expensive wrapped component.",
                                    code: `import React from "react";

// Define an expensive component.
function Report({ data }) {
    return (
        <pre>
            {JSON.stringify(
                data,
                null,
                2
            )}
        </pre>
    );
}

// Memoize only when useful.
const MemoReport =
    React.memo(Report);

// Parent component.
export default function App({
    data
}) {
    return (
        <MemoReport
            data={data}
        />
    );
}`,
                                    explanations: [
                                        "React.memo creates a memoized component.",
                                        "If the data prop is considered unchanged by the memo comparison, React may skip the child re-render.",
                                        "Memoization is a performance optimization and should be justified by actual rendering behavior. :contentReference[oaicite:27]{index=27}"
                                    ]
                                },
                                {
                                    description: "Avoiding an always-new object prop when memoization matters.",
                                    code: `import React, { useMemo } from "react";

// Memoized child.
const Profile =
    React.memo(
        function Profile({ person }) {
            return (
                <h2>
                    {person.name}
                </h2>
            );
        }
    );

export default function App({
    name,
    age
}) {
    // Stabilize the object when appropriate.
    const person = useMemo(
        () => ({
            name,
            age
        }),
        [name, age]
    );

    return (
        <Profile
            person={person}
        />
    );
}`,
                                    explanations: [
                                        "Without useMemo, a new object could be created on each App render.",
                                        "React.memo compares props and object references differ when new objects are created.",
                                        "useMemo can stabilize the object when the optimization is actually useful. :contentReference[oaicite:28]{index=28}"
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using stable props with memoized output.",
                                codeExample: {
                                    code: `import React, {
    useMemo,
    useState
} from "react";

// Memoized child component.
const UserCard =
    React.memo(
        function UserCard({ user }) {
            console.log(
                "UserCard rendered"
            );

            return (
                <h2>
                    {user.name}
                </h2>
            );
        }
    );

// Parent component.
export default function App() {
    const [count, setCount] =
        useState(0);

    // Keep the object stable when
    // count changes.
    const user = useMemo(
        () => ({
            name: "Jordan"
        }),
        []
    );

    return (
        <>
            <button
                onClick={() =>
                    setCount(
                        count + 1
                    )
                }
            >
                Count: {count}
            </button>

            <UserCard
                user={user}
            />
        </>
    );
}`,
                                    explanations: [
                                        "count changes when the button is clicked.",
                                        "user remains referentially stable because useMemo has an empty dependency list.",
                                        "The memoized UserCard can skip re-rendering when its user prop is unchanged.",
                                        "This optimization should be justified by actual performance needs. :contentReference[oaicite:30]{index=30}"
                                    ]
                                },
                                outputExample: {
                                    outputHTML: (
                                        <>
                                            <button>Count: 0</button>
                                            <h2>Jordan</h2>
                                        </>
                                    ),
                                    explanations: [
                                        "The initial count is 0.",
                                        "The user name is displayed below the button.",
                                        "Clicking the button changes count while the user object remains stable."
                                    ]
                                }
                            },
                            {
                                description: "A debugging HOC that exposes wrapper activity.",
                                codeExample: {
                                    code: `import React from "react";

// Development-oriented debugging HOC.
function withDebug(WrappedComponent) {
    return function DebugComponent(props) {
        console.group(
            \`HOC: \${WrappedComponent.name}\`
        );

        console.log(
            "Received props:",
            props
        );

        console.groupEnd();

        return (
            <WrappedComponent
                {...props}
            />
        );
    };
}

// Base component.
function Settings({
    theme
}) {
    return (
        <p>
            Theme: {theme}
        </p>
    );
}

// Apply debugging wrapper.
const DebugSettings =
    withDebug(Settings);

// Render.
export default function App() {
    return (
        <DebugSettings
            theme="dark"
        />
    );
}`,
                                    explanations: [
                                        "The wrapper logs its received props.",
                                        "The wrapped component receives the same theme prop.",
                                        "This is useful for isolating prop flow errors during development."
                                    ]
                                },
                                outputExample: {
                                    outputHTML: (
                                        <>
                                            <p>Theme: dark</p>
                                        </>
                                    ),
                                    explanations: [
                                        "The UI displays the theme.",
                                        "The console additionally shows the props entering the HOC."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To diagnose unexpected renders in deeply enhanced legacy applications.",
                            "To inspect prop changes entering wrapper components.",
                            "To identify performance regressions caused by unstable props.",
                            "To evaluate whether a HOC should be replaced with a simpler abstraction."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using memoization to hide a correctness bug.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `const BrokenComponent =
    React.memo(
        function BrokenComponent({
            value
        }) {
            // Incorrect rendering logic.
            return <h1>Wrong value</h1>;
        }
    );`,
                                        explanation: "Memoization does not fix incorrect rendering logic."
                                    },
                                    {
                                        description: "Correct",
                                        code: `function CorrectComponent({
    value
}) {
    // First fix correctness.
    return <h1>{value}</h1>;
}

const OptimizedComponent =
    React.memo(
        CorrectComponent
    );`,
                                        explanation: "Correctness is established first; memoization is optional optimization."
                                    }
                                ]
                            },
                            {
                                description: "Passing a new object to a memoized component on every render.",
                                codeExamples: [
                                    {
                                        description: "Potentially inefficient",
                                        code: `function App() {
    return (
        <Profile
            person={{
                name: "Taylor"
            }}
        />
    );
}`,
                                        explanation: "The object literal is newly created during rendering, so its reference can change on every render and defeat shallow memo comparison."
                                    },
                                    {
                                        description: "Potential optimization",
                                        code: `function App() {
    const person =
        React.useMemo(
            () => ({
                name: "Taylor"
            }),
            []
        );

    return (
        <Profile
            person={person}
        />
    );
}`,
                                        explanation: "The object reference remains stable. Whether this is worthwhile depends on measured rendering cost. :contentReference[oaicite:31]{index=31}"
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "React - memo - https://react.dev/reference/react/memo",
                            "React - useMemo - https://react.dev/reference/react/useMemo",
                            "React - useCallback - https://react.dev/reference/react/useCallback",
                            "React - React Compiler Introduction - https://react.dev/learn/react-compiler/introduction",
                            "React - Legacy Higher-Order Components - https://legacy.reactjs.org/docs/higher-order-components.html"
                        ]
                    }
                ]
            }
        ]
    }
]