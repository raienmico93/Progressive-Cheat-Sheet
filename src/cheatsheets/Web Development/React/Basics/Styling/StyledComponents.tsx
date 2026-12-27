import { type Components } from "../../../../../components/Documentation"

export const ReactStyledComponents: Components[] = [
  {
    title: "React Styled Components",
    definitions: [
      "Styled Components is a CSS-in-JS library for React and React Native that allows developers to write actual CSS syntax inside JavaScript components, using tagged template literals to create styled React components with scoped styles, dynamic props, and theme support.",
      "Styled Components is a library that utilises tagged template literals (a feature of ES6) to style React components. It generates unique class names, injects critical CSS into the DOM, and automatically manages style updates based on component props or theme changes. It is part of the broader CSS-in-JS ecosystem.",
      "Imagine you want to style a button in your React app. Normally, you’d write a CSS file and add class names. With Styled Components, you write the CSS directly inside your JavaScript, right next to the button code. It’s like creating a mini CSS file for each component, but it’s all in one place, and it can change based on your component’s data."
    ],
    lists: [
      // ---------------------------------------
      // CORE CONCEPT 1: Creating Styled Components
      // ---------------------------------------
      {
        title: "Creating Styled Components",
        definitions: [
          "The process of generating a React component that has associated CSS styles, using the styled API and a HTML tag or component.",
          "Styled Components exposes a `styled` object that contains a property for every HTML element (e.g., `styled.div`, `styled.button`) and a function that accepts tagged template literals containing CSS. This function returns a React component with the styles bound to it.",
          "You write something like `const StyledButton = styled.button` and then immediately write CSS inside backticks. The result is a new React component that looks like a button but has your custom styles."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Basic syntax for creating a styled component from an HTML tag",
                  code: `const ComponentName = styled.tag\`
  CSS property: value;
  /* comments and nested selectors allowed */
\`;`,
                  explanations: [
                    "`styled` is imported from 'styled-components'.",
                    "`tag` is any valid HTML tag name (e.g., div, button, a, section).",
                    "The template literal contains standard CSS rules.",
                    "The result is a React component named `ComponentName` that can be used like `<ComponentName />`."
                  ]
                },
                {
                  description: "Creating a styled component from another React component (custom)",
                  code: `const CustomStyled = styled(MyComponent)\`
  color: red;
  font-size: 16px;
\`;`,
                  explanations: [
                    "`styled(MyComponent)` accepts a React component (function or class) and applies the styles to it.",
                    "The component must pass `className` to its DOM element for the styles to apply.",
                    "This is useful for styling third-party components or extending existing styled components."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Create a simple styled button and use it in a React component",
                codeExamples: [{
                    description:'First, Install styled-components',
                    code: `npm install styled-components`
                }, {
                  code: `import React from 'react';
import styled from 'styled-components';

// Create a styled button component
const StyledButton = styled.button\`
  background-color: #4CAF50;
  border: none;
  color: white;
  padding: 10px 20px;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 16px;
  border-radius: 5px;
  cursor: pointer;
\`;

function App() {
  return <StyledButton>Click Me</StyledButton>;
}
export default App;`,
                  explanations: [
                    "Import `styled` from styled-components.",
                    "Define `StyledButton` using `styled.button` with CSS inside backticks.",
                    "Use `<StyledButton>` as a normal React component; it renders a `<button>` element with the specified styles.",
                    "The CSS is automatically scoped to this component, generating a unique class name."
                  ]
                }],
                outputExample: {
                  outputHTML: <button style={{backgroundColor: "rgb(76, 175, 80)", border: "none", color: "white", padding: "10px 20px", textAlign: "center", textDecoration: "none", display: "inline-block", fontSize: "16px", borderRadius: "5px", cursor: "pointer"}}>Click Me</button>,
                  explanations: [
                    "The browser renders a `<button>` element with a generated class (e.g., `sc-bdVaJa`) and the CSS rules applied.",
                    "The `style` attribute shown is for illustration; actual styles are in a `<style>` tag in the document head.",
                    "No inline styles are used by default; the class name links to the injected CSS."
                  ]
                }
              },
              {
                description: "Style a custom React component (that forwards className)",
                codeExample: {
                  code: `import React from 'react';
import styled from 'styled-components';

// Custom component that accepts className prop
const CustomDiv = ({ className, children }) => (
  <div className={className}>{children}</div>
);

// Style the custom component
const StyledCustomDiv = styled(CustomDiv)\`
  background: lightblue;
  padding: 20px;
  font-weight: bold;
\`;

function App() {
  return <StyledCustomDiv>Hello Styled!</StyledCustomDiv>;
}`,
                  explanations: [
                    "Define a functional component `CustomDiv` that passes `className` to its DOM element.",
                    "Use `styled(CustomDiv)` to create a new styled version of that component.",
                    "The resulting component inherits all props of the original component and gets the className injected.",
                    "The styles are applied to the underlying `<div>`."
                  ]
                },
                outputExample: {
                  outputHTML: <div style={{background: "lightblue", padding: "20px", fontWeight: "bold"}}>Hello Styled!</div>,
                  explanations: [
                    "The custom component receives the generated className and renders it.",
                    "The CSS is associated with the class, giving the div a light blue background, padding, and bold text."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Creating a design system of reusable UI elements (buttons, cards, inputs).",
              "Styling a component that needs to be reused with consistent styling across an application.",
              "Quickly prototyping UI without switching between JSX and CSS files."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Forgetting to import styled",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `// Missing import
const Button = styled.button\`...\`;`,
                    explanation: "`styled` is not defined; a ReferenceError will be thrown."
                  },
                  {
                    description: 'Correct',
                    code: `import styled from 'styled-components';
const Button = styled.button\`...\`;`,
                    explanation: "Properly import `styled` before using it."
                  }
                ]
              },
              {
                description: "Styling a custom component that does not pass className",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const MyComponent = (props) => <div {...props}>Text</div>;
const Styled = styled(MyComponent)\`color: red;\`;`,
                    explanation: "`Styled` will pass className to MyComponent, but if MyComponent spreads props, it will include className and apply it. However, if MyComponent does not forward className to a DOM element, the styles will not appear. Common mistake: not passing className to the rendered DOM node."
                  },
                  {
                    description: 'Correct',
                    code: `const MyComponent = ({ className, children }) => <div className={className}>{children}</div>;
const Styled = styled(MyComponent)\`color: red;\`;`,
                    explanation: "Explicitly accept `className` and attach it to the DOM element."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "Styled Components Official Documentation - https://styled-components.com/docs",
              "Styled Components GitHub Repository - https://github.com/styled-components/styled-components",
              "React Official Documentation - https://reactjs.org/docs/getting-started.html"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 2: Dynamic Styling with Props
      // ---------------------------------------
      {
        title: "Dynamic Styling with Props",
        definitions: [
          "The ability to change a styled component's CSS based on React props passed to the component, allowing conditional and responsive styling.",
          "Styled Components allows interpolation functions inside the template literal. These functions receive the component's props as an argument and return a CSS string or value, enabling dynamic style computation.",
          "Imagine a button that can be primary or secondary. Instead of writing two separate buttons, you write one styled component that checks a prop like `primary` and changes its background color accordingly."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Using a function to conditionally set a property",
                  code: `const Button = styled.button\`
  background: \${props => props.primary ? 'blue' : 'gray'};
  color: white;
\`;`,
                  explanations: [
                    "The interpolation `${props => ...}` receives the props object.",
                    "Inside the function, return the CSS value for the property.",
                    "When the component is rendered with `primary` prop true, background becomes blue; otherwise gray.",
                    "The function runs on every render if the prop changes."
                  ]
                },
                {
                  description: "Using a helper function for multiple properties",
                  code: `const getBackground = (props) => {
  if (props.variant === 'success') return 'green';
  if (props.variant === 'danger') return 'red';
  return 'blue';
};

const Alert = styled.div\`
  background: \${getBackground};
  padding: 10px;
\`;`,
                  explanations: [
                    "A separate function `getBackground` is defined outside the styled component.",
                    "The function is passed as an interpolation; it receives props and returns a value.",
                    "This improves readability for complex logic.",
                    "You can also use arrow functions directly."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Button with primary and secondary variants using props",
                codeExample: {
                  code: `import styled from 'styled-components';

const Button = styled.button\`
  background: \${props => props.primary ? 'navy' : 'white'};
  color: \${props => props.primary ? 'white' : 'navy'};
  border: 2px solid navy;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;

  &:hover {
    background: \${props => props.primary ? 'darkblue' : 'lightgray'};
  }
\`;

function App() {
  return (
    <div>
      <Button primary>Primary</Button>
      <Button>Secondary</Button>
    </div>
  );
}`,
                  explanations: [
                    "The styled button uses interpolation functions for `background` and `color` based on the `primary` prop.",
                    "Also uses a nested pseudo-class `&:hover` that also depends on `primary`.",
                    "When rendered, the first button will have navy background and white text; the second will have white background and navy text.",
                    "Props are passed directly: `<Button primary>` sets primary to true."
                  ]
                },
                outputExample: {
                  outputHTML: <><button style={{background: "navy", color: "white", border: "2px solid navy", padding: "8px 16px", borderRadius: "4px", cursor: "pointer", fontSize: "16px"}}>Primary</button>
<button style={{background: "white", color: "navy", border: "2px solid navy", padding: "8px 16px", borderRadius: "4px", cursor: "pointer", fontSize: "16px"}}>Secondary</button></>,
                  explanations: [
                    "The first button receives primary=true, so background becomes navy and text white.",
                    "The second button (no primary prop) gets white background and navy text.",
                    "Hover styles are also dynamic but not shown here."
                  ]
                }
              },
              {
                description: "Using transient props to avoid invalid DOM attributes",
                codeExample: {
                  code: `import styled from 'styled-components';

const Input = styled.input\`
  padding: 8px;
  border: 1px solid \${props => props.$error ? 'red' : 'gray'};
  \${props => props.$error && 'background-color: #ffeeee;'};
\`;

function Form() {
  const [hasError, setHasError] = React.useState(false);
  return <Input $error={hasError} onChange={() => setHasError(true)} />;
}`,
                  explanations: [
                    "The prop `$error` is a transient prop; it is used only in styling and not forwarded to the DOM.",
                    "The interpolation checks `props.$error` to set border color and optionally add background.",
                    "Using `$` prevents React from passing `error` as an attribute on the input element.",
                    "This is important for custom props that are not valid HTML attributes."
                  ]
                },
                outputExample: {
                  outputHTML: <input style={{padding: "8px", border: "1px solid red", backgroundColor: "rgb(255, 238, 238)"}}/>,
                  explanations: [
                    "When `hasError` is true, `$error` is true, so border becomes red and background light red.",
                    "The DOM element does not have an `error` attribute because it is transient.",
                    "The class name is still generated and contains the styles."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Building a button with multiple variants (primary, secondary, danger).",
              "Creating a form input that shows error state based on validation.",
              "Implementing a theme-aware component that changes with light/dark mode.",
              "Making a responsive component that adapts based on screen size using props."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Passing a custom prop to the DOM causing React warning",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const Button = styled.button\`
  background: \${props => props.primary ? 'blue' : 'gray'};
\`;
<Button primary>Click</Button>`,
                    explanation: "React will warn: `React does not recognize the 'primary' prop on a DOM element`. The `primary` attribute is not valid on a `<button>`."
                  },
                  {
                    description: 'Correct',
                    code: `const Button = styled.button\`
  background: \${props => props.$primary ? 'blue' : 'gray'};
\`;
<Button $primary>Click</Button>`,
                    explanation: "Prefix the prop with `$` to make it transient; it won't be passed to the DOM and the warning disappears."
                  }
                ]
              },
              {
                description: "Using undefined prop leads to unexpected CSS",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const Text = styled.p\`
  color: \${props => props.color};
\`;
<Text>Hello</Text>`,
                    explanation: "If `color` prop is not passed, `props.color` is `undefined`, which results in `color: undefined;` (invalid CSS). The text will not be colored as expected."
                  },
                  {
                    description: 'Correct',
                    code: `const Text = styled.p\`
  color: \${props => props.color || 'black'};
\`;
<Text>Hello</Text>`,
                    explanation: "Provide a fallback value using `||` or default parameters."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "Styled Components: Adapting based on props - https://styled-components.com/docs/basics#adapting-based-on-props",
              "Styled Components: Transient props - https://styled-components.com/docs/api#transient-props"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 3: Theming
      // ---------------------------------------
      {
        title: "Theming with ThemeProvider",
        definitions: [
          "Theming is the capability to define a global theme object (colors, fonts, spacing, etc.) and access it in styled components via props, enabling consistent design and easy switching between themes.",
          "Styled Components provides a `<ThemeProvider>` wrapper component that accepts a `theme` prop and makes it available to all styled components within its tree via the `theme` prop in interpolation functions.",
          "Think of a theme as a central configuration file for your app's design. You wrap your app with ThemeProvider and then any styled component can read values like `theme.colors.primary` without hardcoding them."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Setting up ThemeProvider and accessing theme",
                  code: `import { ThemeProvider } from 'styled-components';

const theme = {
  colors: {
    primary: 'blue',
    secondary: 'gray',
  },
  fontSizes: {
    small: '12px',
    medium: '16px',
  },
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Button>Click</Button>
    </ThemeProvider>
  );
}

const Button = styled.button\`
  background: \${props => props.theme.colors.primary};
  font-size: \${props => props.theme.fontSizes.medium};
\`;`,
                  explanations: [
                    "Import `ThemeProvider` from styled-components.",
                    "Define a `theme` object with design tokens.",
                    "Wrap the component tree with `<ThemeProvider theme={theme}>`.",
                    "Inside the styled component, `props.theme` contains the theme object.",
                    "You can access nested properties like `props.theme.colors.primary`."
                  ]
                },
                {
                  description: "Using a function to access theme values",
                  code: `const Button = styled.button\`
  padding: \${props => props.theme.spacing(2)}px;
  color: \${props => props.theme.mode === 'dark' ? 'white' : 'black'};
\`;`,
                  explanations: [
                    "The theme can also include functions or dynamic values.",
                    "Access theme via `props.theme` inside interpolation functions.",
                    "Conditional logic can be based on theme properties."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Light/Dark theme toggle",
                codeExample: {
                  code: `import React, { useState } from 'react';
import { ThemeProvider } from 'styled-components';
import styled from 'styled-components';

const lightTheme = {
  background: '#ffffff',
  text: '#000000',
};

const darkTheme = {
  background: '#222222',
  text: '#ffffff',
};

const Container = styled.div\`
  background: \${props => props.theme.background};
  color: \${props => props.theme.text};
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
\`;

function App() {
  const [isDark, setIsDark] = useState(false);
  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeProvider theme={theme}>
      <Container>
        <h1>Current Theme: {isDark ? 'Dark' : 'Light'}</h1>
        <button onClick={() => setIsDark(!isDark)}>Toggle Theme</button>
      </Container>
    </ThemeProvider>
  );
}`,
                  explanations: [
                    "Define two theme objects: light and dark.",
                    "Use React state to switch between them.",
                    "Pass the selected theme object to ThemeProvider.",
                    "The `Container` styled component uses `props.theme.background` and `props.theme.text`.",
                    "When state changes, the theme prop changes, and all styled components update automatically."
                  ]
                },
                outputExample: {
                  outputHTML: `<!-- Light mode -->
<div class="sc-bdVaJa" style="background: rgb(255, 255, 255); color: rgb(0, 0, 0); min-height: 100vh; display: flex; justify-content: center; align-items: center; flex-direction: column;">
  <h1>Current Theme: Light</h1>
  <button>Toggle Theme</button>
</div>
<!-- Dark mode (after toggle) -->
<div class="sc-bdVaJa" style="background: rgb(34, 34, 34); color: rgb(255, 255, 255); min-height: 100vh; ...">
  <h1>Current Theme: Dark</h1>
  <button>Toggle Theme</button>
</div>`,
                  explanations: [
                    "The div's background and text color change based on the theme object.",
                    "No inline styles; the class's CSS rules are updated when the theme changes.",
                    "The button toggles the `isDark` state, causing re-render with new theme."
                  ]
                }
              },
              {
                description: "Using theme with nested providers",
                codeExample: {
                  code: `const outerTheme = { color: 'red' };
const innerTheme = { color: 'blue' };

const ThemedText = styled.p\`
  color: \${props => props.theme.color};
\`;

function App() {
  return (
    <ThemeProvider theme={outerTheme}>
      <ThemedText>Outer</ThemedText>
      <ThemeProvider theme={innerTheme}>
        <ThemedText>Inner</ThemedText>
      </ThemeProvider>
    </ThemeProvider>
  );
}`,
                  explanations: [
                    "Two theme providers nested.",
                    "The first ThemedText gets `outerTheme` (red).",
                    "The second ThemedText is inside a nested ThemeProvider with `innerTheme`, so it gets blue.",
                    "Nested providers override for their subtree."
                  ]
                },
                outputExample: {
                  outputHTML: `<p class="sc-abc" style="color: red;">Outer</p>
<p class="sc-def" style="color: blue;">Inner</p>`,
                  explanations: [
                    "Outer text is red, inner text is blue as per the themes."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Implementing dark mode/light mode toggles.",
              "Creating a multi-brand theme system for white-label products.",
              "Managing design tokens across a large application.",
              "Providing context-specific theming (e.g., admin panel vs. user portal)."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Using theme without ThemeProvider",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const Button = styled.button\`
  background: \${props => props.theme.primary};
\`;
<Button /> // no ThemeProvider`,
                    explanation: "`props.theme` is `undefined`, causing an error when trying to access `props.theme.primary`."
                  },
                  {
                    description: 'Correct',
                    code: `// Wrap with ThemeProvider
<ThemeProvider theme={myTheme}>
  <Button />
</ThemeProvider>`,
                    explanation: "Ensure the component is inside a ThemeProvider with a theme object."
                  }
                ]
              },
              {
                description: "Mutating theme object without creating new reference",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `theme.colors.primary = 'green'; // mutate directly`,
                    explanation: "Styled-components may not detect the change because the theme object reference is the same. Components might not re-render with new styles."
                  },
                  {
                    description: 'Correct',
                    code: `const newTheme = { ...theme, colors: { ...theme.colors, primary: 'green' } };
setTheme(newTheme);`,
                    explanation: "Create a new object to trigger re-rendering."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "Styled Components Theming - https://styled-components.com/docs/advanced#theming",
              "React Context API - https://reactjs.org/docs/context.html"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 4: Global Styles
      // ---------------------------------------
      {
        title: "Global Styles",
        definitions: [
          "Global styles are CSS rules that apply to the entire document or application, such as resets, body styles, or font imports, using the `createGlobalStyle` helper.",
          "`createGlobalStyle` is a function that returns a component which, when rendered, injects a `<style>` tag with global CSS into the document head. It supports template literals like styled components but does not generate a class; the styles are global.",
          "Global styles are like the traditional CSS files but integrated into your React app. You write CSS that applies to `body`, `h1`, `*`, etc., and it's automatically added to your page."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Creating and using global styles",
                  code: `import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle\`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: 'Arial', sans-serif;
    background-color: #f0f0f0;
  }

  a {
    text-decoration: none;
    color: inherit;
  }
\`;

function App() {
  return (
    <>
      <GlobalStyle />
      <YourAppContent />
    </>
  );
}`,
                  explanations: [
                    "Import `createGlobalStyle` from styled-components.",
                    "Define a `GlobalStyle` component using the template literal.",
                    "Render `<GlobalStyle />` anywhere in your component tree (usually at the top level).",
                    "The CSS inside is applied globally; no class names are generated.",
                    "You can include any valid CSS, including resets and element selectors."
                  ]
                },
                {
                  description: "Dynamic global styles using props or theme",
                  code: `const GlobalStyle = createGlobalStyle\`
  body {
    background-color: \${props => props.theme.mode === 'dark' ? '#222' : '#fff'};
    color: \${props => props.theme.mode === 'dark' ? '#fff' : '#000'};
  }
\`;

// Usage inside ThemeProvider
<GlobalStyle />`,
                  explanations: [
                    "The global style can access the theme via props (if placed inside ThemeProvider) or custom props.",
                    "Dynamic values are evaluated when the component re-renders.",
                    "This allows global styles to change with theme or other props."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Complete reset and base typography",
                codeExample: {
                  code: `import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle\`
  /* CSS Reset */
  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body, #root {
    height: 100%;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }

  h1, h2, h3, h4, h5, h6 {
    font-weight: 600;
    line-height: 1.2;
  }

  a {
    color: #007bff;
    text-decoration: none;
  }

  a:hover {
    text-decoration: underline;
  }
\`;

export default GlobalStyle;`,
                  explanations: [
                    "Defines a comprehensive global reset and basic typography.",
                    "Uses modern CSS resets (box-sizing, margin, padding).",
                    "Sets font-family and smooth rendering.",
                    "Exports as default for use in the root component."
                  ]
                },
                outputExample: {
                  outputHTML: `<style data-styled="active" data-styled-version="5.3.0">
  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  html, body, #root {
    height: 100%;
  }
  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }
  /* ... other rules */
</style>`,
                  explanations: [
                    "The injected style tag contains the global CSS without any generated class names.",
                    "The browser applies these styles to all matching elements.",
                    "The `data-styled` attributes are for internal management."
                  ]
                }
              },
              {
                description: "Dynamic global background with theme",
                codeExample: {
                  code: `import React from 'react';
import { ThemeProvider, createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle\`
  body {
    background-color: \${props => props.theme.background};
    transition: background-color 0.3s ease;
  }
\`;

const lightTheme = { background: '#fff' };
const darkTheme = { background: '#222' };

function App() {
  const [isDark, setIsDark] = React.useState(false);
  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <button onClick={() => setIsDark(!isDark)}>Toggle Theme</button>
    </ThemeProvider>
  );
}`,
                  explanations: [
                    "`GlobalStyle` uses `props.theme.background` to set body background.",
                    "When theme toggles, the global style updates and body background changes with a transition.",
                    "GlobalStyle must be inside ThemeProvider to access theme."
                  ]
                },
                outputExample: {
                  outputHTML: `<!-- In head -->
<style data-styled="active">
  body {
    background-color: #fff;
    transition: background-color 0.3s ease;
  }
</style>
<!-- After toggle -->
<style data-styled="active">
  body {
    background-color: #222;
    transition: background-color 0.3s ease;
  }
</style>`,
                  explanations: [
                    "The body background color changes dynamically.",
                    "The transition property allows a smooth visual change.",
                    "The style tag content is updated, not duplicated."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Applying a CSS reset or normalize.css equivalent.",
              "Setting global font imports using `@import` or `@font-face`.",
              "Defining CSS variables for theme-independent custom properties.",
              "Making global adjustments for accessibility (e.g., focus outlines)."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Rendering GlobalStyle multiple times",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `function Component() {
  return (
    <div>
      <GlobalStyle />
      <SomeOther />
    </div>
  );
}
// Render Component multiple times, each mounts GlobalStyle`,
                    explanation: "Each instance of GlobalStyle injects its own style tag; duplicates can cause style conflicts and unnecessary overhead."
                  },
                  {
                    description: 'Correct',
                    code: `// Render GlobalStyle once at the app root
function App() {
  return (
    <>
      <GlobalStyle />
      <Routes />
    </>
  );
}`,
                    explanation: "Place it at the top level so it is mounted only once for the entire app."
                  }
                ]
              },
              {
                description: "Using component-scoped selectors in global styles",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const GlobalStyle = createGlobalStyle\`
  .button { color: red; }
\`;`,
                    explanation: "This works but is not truly global; it styles any element with class 'button' anywhere, which can cause unintended side effects. It's better to use styled components for component-scoped styles."
                  },
                  {
                    description: 'Correct',
                    code: `// Use global styles only for base elements or resets
const GlobalStyle = createGlobalStyle\`
  body { color: red; }
\`;`,
                    explanation: "Keep global styles for document-level selectors."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "Styled Components Global Styles - https://styled-components.com/docs/api#createglobalstyle",
              "MDN CSS Resets - https://developer.mozilla.org/en-US/docs/Web/CSS/All_About_The_Containing_Block"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 5: Extending Styles
      // ---------------------------------------
      {
        title: "Extending Styles",
        definitions: [
          "Extending styles is the ability to create a new styled component based on an existing styled component, inheriting its styles and adding or overriding CSS rules.",
          "Styled Components allows using the `styled()` function on an already styled component: `styled(ExistingStyledComponent)`. This creates a new component that shares the same base styles and can append additional styles or modify them.",
          "If you have a Button component with base styles, you can create a PrimaryButton by extending that Button and just adding a different background color, without rewriting the common styles."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Extending a styled component",
                  code: `const BaseButton = styled.button\`
  padding: 10px 20px;
  border-radius: 4px;
  font-weight: bold;
\`;

const PrimaryButton = styled(BaseButton)\`
  background-color: blue;
  color: white;
\`;

const DangerButton = styled(BaseButton)\`
  background-color: red;
  color: white;
\`;`,
                  explanations: [
                    "`BaseButton` is a styled button with common styles.",
                    "`PrimaryButton` extends `BaseButton` by wrapping it with `styled(BaseButton)` and adding background and text color.",
                    "`DangerButton` similarly extends with red background.",
                    "All three buttons share padding, border-radius, and font-weight."
                  ]
                },
                {
                  description: "Overriding a specific property from base",
                  code: `const BaseText = styled.p\`
  color: black;
  font-size: 16px;
  line-height: 1.5;
\`;

const LargeText = styled(BaseText)\`
  font-size: 24px;
\`;`,
                  explanations: [
                    "`LargeText` inherits color and line-height from `BaseText`.",
                    "The `font-size` is overridden to 24px; the later rule in the stylesheet overrides the earlier one due to order."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Design system buttons",
                codeExample: {
                  code: `import styled from 'styled-components';

const Button = styled.button\`
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
\`;

const PrimaryButton = styled(Button)\`
  background: #007bff;
  color: white;
  &:hover {
    background: #0056b3;
  }
\`;

const SecondaryButton = styled(Button)\`
  background: #6c757d;
  color: white;
  &:hover {
    background: #5a6268;
  }
\`;

function App() {
  return (
    <div>
      <PrimaryButton>Save</PrimaryButton>
      <SecondaryButton>Cancel</SecondaryButton>
    </div>
  );
}`,
                  explanations: [
                    "`Button` defines common properties.",
                    "`PrimaryButton` and `SecondaryButton` extend `Button` and add their own background and hover styles.",
                    "No repetition of padding, border, etc.",
                    "Each variant can be used independently."
                  ]
                },
                outputExample: {
                  outputHTML: `<button class="sc-abc123" style="padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; font-size: 14px; transition: background 0.2s; background: rgb(0, 123, 255); color: white;">Save</button>
<button class="sc-def456" style="padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; font-size: 14px; transition: background 0.2s; background: rgb(108, 117, 125); color: white;">Cancel</button>`,
                  explanations: [
                    "Both buttons share the base styles, but have different background colors.",
                    "Hover styles are defined in the extension and will apply on hover.",
                    "The class names are different because they are distinct components."
                  ]
                }
              },
              {
                description: "Overriding a specific property from a third-party styled component",
                codeExample: {
                  code: `import styled from 'styled-components';
import { Link } from 'react-router-dom';

const StyledLink = styled(Link)\`
  color: blue;
  text-decoration: none;
\`;

const BoldLink = styled(StyledLink)\`
  font-weight: bold;
  color: red; /* override color */
\`;

function Nav() {
  return <BoldLink to="/home">Home</BoldLink>;
}`,
                  explanations: [
                    "`Link` is a third-party component from react-router-dom that forwards className.",
                    "`StyledLink` styles it with blue color.",
                    "`BoldLink` extends `StyledLink`, adds bold, and overrides color to red.",
                    "The final link will be bold and red."
                  ]
                },
                outputExample: {
                  outputHTML: <a className="sc-ghi789" href="/home" style={{color: "red", textDecoration: "none", fontWeight: "bold"}}>Home</a>,
                  explanations: [
                    "The color is red (override), text-decoration none (inherited), font-weight bold (added).",
                    "The `href` is set by the Link component's `to` prop."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Building a design system with base components and variants.",
              "Customizing third-party components from libraries (e.g., React Router Link, Material-UI components).",
              "Creating responsive variants of a component (e.g., `MobileCard` extends `Card` with different padding)."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Extending a component that does not forward className",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const MyComponent = (props) => <div>Hello</div>;
const StyledMyComponent = styled(MyComponent)\`color: red;\`;`,
                    explanation: "`MyComponent` does not accept or pass `className`, so the generated className from styled() is not applied, and styles won't show."
                  },
                  {
                    description: 'Correct',
                    code: `const MyComponent = ({ className }) => <div className={className}>Hello</div>;
const StyledMyComponent = styled(MyComponent)\`color: red;\`;`,
                    explanation: "Make sure the underlying component forwards className to its DOM element."
                  }
                ]
              },
              {
                description: "Base styles not being overridden due to specificity",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const Base = styled.div\`
  color: red !important;
\`;
const Extended = styled(Base)\`
  color: blue;
\`;`,
                    explanation: "The `!important` in base prevents the extension from overriding color without also using `!important` or a higher specificity selector."
                  },
                  {
                    description: 'Correct',
                    code: `const Base = styled.div\`
  color: red;
\`;
const Extended = styled(Base)\`
  color: blue; /* This will override because it comes later */
\`;`,
                    explanation: "Without `!important`, the later rule overrides due to order."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "Styled Components Extending Styles - https://styled-components.com/docs/basics#extending-styles",
              "React Forwarding Refs - https://reactjs.org/docs/forwarding-refs.html"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 6: Animations and Keyframes
      // ---------------------------------------
      {
        title: "Animations and Keyframes",
        definitions: [
          "Animations in styled-components are handled through the `keyframes` helper, which creates a named CSS animation that can be used in styled components, or by using inline CSS animations within template literals.",
          "The `keyframes` function from styled-components is a tagged template literal that returns an animation name which can be referenced in the `animation` property of styled components. It generates a unique keyframes name to avoid global collisions.",
          "If you want a loading spinner that rotates, you define the animation steps with `keyframes` and then apply it to your styled component. It's like writing `@keyframes` in CSS but tied to your component."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Defining and using keyframes",
                  code: `import styled, { keyframes } from 'styled-components';

const rotate = keyframes\`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
\`;

const Spinner = styled.div\`
  width: 40px;
  height: 40px;
  border: 4px solid lightgray;
  border-top-color: blue;
  border-radius: 50%;
  animation: \${rotate} 1s linear infinite;
\`;`,
                  explanations: [
                    "Import `keyframes` along with `styled`.",
                    "Create an animation named `rotate` using `keyframes` and defining `from` and `to` states.",
                    "In the styled component, use `animation: ${rotate} 1s linear infinite;` to apply it.",
                    "The keyframes definition will be injected as a global `@keyframes` with a unique name."
                  ]
                },
                {
                  description: "Using keyframes with dynamic values",
                  code: `const pulse = keyframes\`
  0% { opacity: 0; }
  50% { opacity: 1; }
  100% { opacity: 0; }
\`;

const PulsingText = styled.span\`
  animation: \${pulse} \${props => props.duration || '2s'} ease-in-out infinite;
\`;`,
                  explanations: [
                    "The keyframes are static, but the animation duration can be dynamic via props.",
                    "Interpolation in the animation property allows adjusting timing or other parameters."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Loading spinner with rotation animation",
                codeExample: {
                  code: `import React from 'react';
import styled, { keyframes } from 'styled-components';

const spin = keyframes\`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
\`;

const Spinner = styled.div\`
  border: 4px solid rgba(0, 0, 0, 0.1);
  border-left-color: #09f;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  animation: \${spin} 0.8s linear infinite;
  margin: 20px auto;
\`;

function Loading() {
  return <Spinner />;
}`,
                  explanations: [
                    "Define `spin` keyframes from 0 to 360 degrees.",
                    "The Spinner styled component uses the animation in its `animation` property.",
                    "The border-left-color is a different color to create a spinner effect.",
                    "The animation runs infinitely with linear easing."
                  ]
                },
                outputExample: {
                  outputHTML: `<div class="sc-bdVaJa" style="border: 4px solid rgba(0,0,0,0.1); border-left-color: #09f; border-radius: 50%; width: 36px; height: 36px; animation: 0.8s linear 0s infinite normal none running sc-dnqmqq-0; margin: 20px auto;"></div>`,
                  explanations: [
                    "The div has the spinner styles.",
                    "The `animation` property includes the generated keyframes name (e.g., `sc-dnqmqq-0`).",
                    "The animation is infinite linear rotation."
                  ]
                }
              },
              {
                description: "Fade-in animation on mount",
                codeExample: {
                  code: `import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes\`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
\`;

const FadeInBox = styled.div\`
  animation: \${fadeIn} 0.5s ease-out;
  background: lightblue;
  padding: 20px;
  border-radius: 8px;
\`;

function App() {
  return <FadeInBox>I fade in!</FadeInBox>;
}`,
                  explanations: [
                    "Define `fadeIn` keyframes starting with opacity 0 and moving up.",
                    "Apply the animation to `FadeInBox`; it runs once on mount (no infinite or count).",
                    "The box fades in and slides down slightly."
                  ]
                },
                outputExample: {
                  outputHTML: `<div class="sc-bdVaJa" style="animation: 0.5s ease-out 0s 1 normal none running sc-dnqmqq-1; background: lightblue; padding: 20px; border-radius: 8px;">I fade in!</div>`,
                  explanations: [
                    "The animation runs once with a duration of 0.5s.",
                    "The final state is opacity 1 and translateY(0), so the box is fully visible."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Creating loading spinners and progress indicators.",
              "Adding entrance animations (fade, slide) for modals or toasts.",
              "Implementing pulsing or attention-grabbing effects for notifications.",
              "Building animated icons or hover effects."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Forgetting to import keyframes",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const spin = keyframes\`...\`; // keyframes not imported`,
                    explanation: "ReferenceError: keyframes is not defined."
                  },
                  {
                    description: 'Correct',
                    code: `import { keyframes } from 'styled-components';
const spin = keyframes\`...\`;`,
                    explanation: "Import keyframes before using."
                  }
                ]
              },
              {
                description: "Using keyframes inside component render causing re-creation",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `function Component() {
  const fade = keyframes\`...\`;
  const Box = styled.div\`
    animation: \${fade} 1s;
  \`;
  return <Box />;
}`,
                    explanation: "Every time Component renders, a new keyframes animation and a new styled component are created, leading to performance issues and potential style leaks."
                  },
                  {
                    description: 'Correct',
                    code: `const fade = keyframes\`...\`;
const Box = styled.div\`
  animation: \${fade} 1s;
\`;
function Component() {
  return <Box />;
}`,
                    explanation: "Define keyframes and styled component outside the render function."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "Styled Components Animations - https://styled-components.com/docs/basics#animations",
              "MDN CSS Animations - https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations/Using_CSS_animations"
            ]
          }
        ]
      }
    ]
  }
]