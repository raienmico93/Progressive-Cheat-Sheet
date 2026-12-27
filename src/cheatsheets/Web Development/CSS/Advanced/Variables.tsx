import { type Components } from "../../../../components/Documentation"

export const CSSVariables: Components[] = [
  {
    title: "CSS Variables",
    definitions: [
      "Core Definition: CSS variables, officially known as custom properties, are user-defined entities that store specific values for reuse throughout a stylesheet. They allow developers to assign a value to a custom property name (prefixed with --) and then reference that value using the var() function, enabling dynamic and maintainable styling.",
      "Technical Definition: CSS custom properties are defined as properties whose names start with two hyphens (--). They participate in the CSS cascade and inherit their values from parent elements unless overridden. The var() function substitutes the value of a custom property at computed-value time. Custom properties are case-sensitive, and their values are token streams that can be used in place of any property value, including inside other custom properties. They are defined in the CSS Custom Properties for Cascading Variables Module Level 1 specification.",
      "Beginner-Friendly Explanation: Think of CSS variables like labeled containers where you can store a color, a size, or any value you use over and over. Instead of writing the same color code many times, you put it in a container named --main-color and then use var(--main-color) wherever you need it. If you ever want to change that color, you only change it in one place."
    ],
    lists: [
      {
        title: "Custom Properties (--*)",
        definitions: [
          "Core Definition: A custom property is a CSS property whose name starts with two hyphens (e.g., --brand-color). It can be assigned any valid CSS value and is used as a variable that can be referenced later with the var() function.",
          "Technical Definition: Custom properties are defined in a CSS rule using the standard property syntax: --property-name: value;. They are case-sensitive and can hold any sequence of tokens, including those that are not valid for other properties (e.g., a custom property can hold an incomplete value). They are subject to the cascade and inheritance, and their computed value is determined by the var() function when used.",
          "Beginner-Friendly Explanation: A custom property is like giving a nickname to a value. You write --favorite-color: blue; and now you can use --favorite-color anywhere instead of the word blue. The two dashes at the start tell CSS that this is your own special variable, not a built-in property."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Defining a custom property on the :root pseudo-class.",
                  code: ":root {\n  --primary-color: #3498db;\n  --font-stack: 'Helvetica Neue', sans-serif;\n  --spacing-unit: 8px;\n}",
                  explanations: [
                    ":root is the highest-level element (html), so these variables are globally available.",
                    "Each custom property is assigned a value: a color, a font stack, and a length.",
                    "The double hyphen prefix indicates a custom property.",
                    "These variables can now be used anywhere in the document."
                  ]
                },
                {
                  description: "Defining a custom property on a specific selector.",
                  code: ".alert {\n  --alert-bg: #f8d7da;\n  --alert-text: #721c24;\n  background-color: var(--alert-bg);\n  color: var(--alert-text);\n}",
                  explanations: [
                    "Custom properties are defined on the .alert class.",
                    "They are scoped to elements with that class and their descendants.",
                    "The var() function is used to apply the values.",
                    "This allows component-specific theming."
                  ]
                },
                {
                  description: "Multiple custom properties in a single declaration block.",
                  code: ":root {\n  --brand-color: #e74c3c;\n  --secondary-color: #2ecc71;\n  --base-padding: 12px;\n}",
                  explanations: [
                    "Several variables can be defined at once.",
                    "They are independent and can be used separately.",
                    "Best practice is to define all global variables in :root for organization."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Defining and using a global color variable.",
                codeExample: {
                  code: ":root {\n  --main-text-color: #333;\n}\nbody {\n  color: var(--main-text-color);\n}\nh1 {\n  color: var(--main-text-color);\n}",
                  explanations: [
                    "The variable --main-text-color is defined on :root.",
                    "Both body and h1 use var(--main-text-color) to set their text color.",
                    "If the variable is changed, both elements update automatically."
                  ]
                },
                outputExample: {
                  outputCode: "All text in body and h1 elements appears dark gray (#333). Changing the value of --main-text-color in :root would update both.",
                  explanations: [
                    "This demonstrates the reuse and centralization benefits of custom properties."
                  ]
                }
              },
              {
                description: "Scoped variable override.",
                codeExample: {
                  code: ":root {\n  --theme-color: blue;\n}\n.special {\n  --theme-color: red;\n}\n.button {\n  background-color: var(--theme-color);\n}",
                  explanations: [
                    "Global variable --theme-color is blue.",
                    "Within .special, the variable is overridden to red.",
                    "If a .button is inside .special, it will use red; otherwise blue.",
                    "This shows cascading and inheritance."
                  ]
                },
                outputExample: {
                  outputCode: "A .button outside .special has a blue background; a .button inside .special has a red background.",
                  explanations: [
                    "The custom property follows normal cascade: the more specific or later definition wins for the element and its descendants."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To define a brand color palette once in :root and reuse it across all components.",
              "To create a spacing scale (e.g., --space-1, --space-2) for consistent padding and margins.",
              "To store complex values like a full box-shadow or transition definition for reuse.",
              "To enable theme switching by overriding variables in a container class (e.g., .dark-theme)."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Forgetting the double hyphen prefix when defining or using a variable.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ":root { primary-color: blue; }\nbody { color: var(primary-color); }",
                    explanation: "Custom properties must start with --; without it, the definition is invalid and var() cannot find it."
                  },
                  {
                    description: "Correct",
                    code: ":root { --primary-color: blue; }\nbody { color: var(--primary-color); }",
                    explanation: "Use the double hyphen prefix consistently."
                  }
                ]
              },
              {
                description: "Case mismatch in variable names.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ":root { --MainColor: red; }\nbody { color: var(--maincolor); }",
                    explanation: "Custom properties are case-sensitive; --MainColor and --maincolor are different, so var() will not find a match and may use fallback or be invalid."
                  },
                  {
                    description: "Correct",
                    code: ":root { --MainColor: red; }\nbody { color: var(--MainColor); }",
                    explanation: "Use exact same case for definition and usage."
                  }
                ]
              },
              {
                description: "Defining variables after they are used (order does not matter for custom properties, but if using var() without fallback in older browsers, might matter).",
                codeExamples: [
                  {
                    description: "Incorrect (assumption)",
                    code: "body { color: var(--my-color); }\n:root { --my-color: green; }",
                    explanation: "Actually order doesn't matter because custom properties are resolved at computed-value time, but some developers mistakenly think it does. However, if the browser doesn't support custom properties, the color will be invalid. Not an error per se, but a potential issue.",
                  },
                  {
                    description: "Correct",
                    code: "body { color: var(--my-color, green); } /* with fallback */",
                    explanation: "Use fallback to handle cases where variable is not defined or unsupported."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - Using CSS custom properties (variables) - https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties",
              "W3C CSS Custom Properties for Cascading Variables Module Level 1 - https://www.w3.org/TR/css-variables-1/",
              "Can I use CSS variables - https://caniuse.com/css-variables"
            ]
          }
        ]
      },
      {
        title: "var() Function",
        definitions: [
          "Core Definition: The var() function is used to insert the value of a custom property into another property. It allows a CSS declaration to reference a variable defined elsewhere.",
          "Technical Definition: The var() function is defined in the CSS Custom Properties Module. Its syntax is var(--custom-property, fallback?), where the first argument is the custom property name (including the leading --) and the optional second argument is a fallback value used if the custom property is invalid or not defined. The function is substituted at computed-value time, meaning it can be used in any property that accepts a value, and the substitution respects the cascade and inheritance of the custom property.",
          "Beginner-Friendly Explanation: var() is like a placeholder that gets replaced by the actual value of a variable. You write var(--my-color) and the browser looks up what --my-color is and puts that value there. If the variable is missing, you can provide a backup value inside var()."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic usage of var() without fallback.",
                  code: ".button {\n  background-color: var(--button-bg);\n}",
                  explanations: [
                    "The var(--button-bg) will be replaced by the value of --button-bg if defined.",
                    "If --button-bg is not defined, the background-color will be invalid (treated as unset)."
                  ]
                },
                {
                  description: "Using var() with a fallback value.",
                  code: ".button {\n  background-color: var(--button-bg, #007bff);\n}",
                  explanations: [
                    "If --button-bg is defined and valid, its value is used.",
                    "If --button-bg is not defined (or its value is invalid for background-color), the fallback #007bff is used.",
                    "The fallback is a normal CSS value."
                  ]
                },
                {
                  description: "Nested var() fallbacks.",
                  code: ".text {\n  color: var(--text-color, var(--default-text, black));\n}",
                  explanations: [
                    "If --text-color is not defined, it falls back to var(--default-text, black).",
                    "If --default-text is also not defined, it ultimately uses black.",
                    "This allows multiple levels of fallback."
                  ]
                },
                {
                  description: "Using var() inside a shorthand property.",
                  code: ".card {\n  margin: var(--card-margin, 10px 20px);\n}",
                  explanations: [
                    "The entire margin shorthand value can be a custom property.",
                    "Fallback is a two-value margin.",
                    "Shows that var() can hold multi-part values."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Using var() with fallback for backward compatibility.",
                codeExample: {
                  code: ".box {\n  background-color: #ccc; /* Fallback for browsers without var support */\n  background-color: var(--box-bg, #ccc);\n}",
                  explanations: [
                    "The first declaration sets a default background color.",
                    "The second declaration with var() overrides it in supporting browsers.",
                    "If --box-bg is undefined, it uses #ccc, which is same as the first.",
                    "This pattern ensures some styling even in old browsers."
                  ]
                },
                outputExample: {
                  outputCode: "In modern browsers, if --box-bg is set, the box uses that color; otherwise it uses light gray. In IE, only the first declaration applies, also light gray.",
                  explanations: [
                    "Provides graceful degradation."
                  ]
                }
              },
              {
                description: "var() within complex values.",
                codeExample: {
                  code: ":root {\n  --shadow: 0 2px 4px rgba(0,0,0,0.2);\n}\n.card {\n  box-shadow: var(--shadow);\n  padding: 15px;\n}",
                  explanations: [
                    "The custom property --shadow holds the full box-shadow value.",
                    "The .card rule uses var(--shadow) to apply that entire shadow.",
                    "This avoids repeating the shadow definition."
                  ]
                },
                outputExample: {
                  outputCode: "The .card element has a subtle shadow as defined by the variable.",
                  explanations: [
                    "The var() substitution inserts the entire value list into the box-shadow property."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To apply a consistent brand color to multiple properties: color, border-color, background-color via var(--brand).",
              "To define a spacing unit and use it in padding, margin, gap with var(--spacing).",
              "To switch themes by changing the value of custom properties at a high-level container.",
              "To provide fallback values for critical styles when a custom property might not be defined."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Forgetting the double hyphen inside var().",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "color: var(primary-color);",
                    explanation: "var() requires the custom property name with --, otherwise it's invalid and the property may be ignored."
                  },
                  {
                    description: "Correct",
                    code: "color: var(--primary-color);",
                    explanation: "Include the -- prefix."
                  }
                ]
              },
              {
                description: "Using var() in a context where it is not allowed (e.g., media query).",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "@media (min-width: var(--breakpoint)) { ... }",
                    explanation: "Custom properties and var() are not allowed in media query conditions; they cannot be resolved at that stage."
                  },
                  {
                    description: "Correct",
                    code: "/* Use a preprocessor or fixed values */\n@media (min-width: 768px) { ... }",
                    explanation: "Media queries cannot use CSS variables; consider using CSS preprocessors or CSS custom media (not widely supported)."
                  }
                ]
              },
              {
                description: "Providing a fallback that is itself invalid for the property.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "color: var(--text-color, 24px);",
                    explanation: "The fallback 24px is not a valid color, so if --text-color is missing, the color property becomes invalid and inherits."
                  },
                  {
                    description: "Correct",
                    code: "color: var(--text-color, black);",
                    explanation: "Use a fallback that matches the property's expected value type."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - var() - https://developer.mozilla.org/en-US/docs/Web/CSS/var()",
              "W3C CSS Custom Properties Module Level 1 - The var() function - https://www.w3.org/TR/css-variables-1/#using-variables",
              "CSS Custom Properties in Depth - https://web.dev/at-property/"
            ]
          }
        ]
      },
      {
        title: "Inheritance and Scope",
        definitions: [
          "Core Definition: Custom properties follow the CSS cascade and inheritance rules. They are inherited from parent elements to child elements, and their values can be overridden at any level, allowing for scoped theming and local adjustments.",
          "Technical Definition: Custom properties are normal properties that participate in the cascade. They inherit by default (inherited: yes), meaning if a custom property is not set on an element, it takes the computed value from its parent. They can be overridden on any element by assigning a new value in a rule that targets that element. The specificity of the selector and source order determine which value applies, just like any other property.",
          "Beginner-Friendly Explanation: Variables in CSS can be passed down from parent to child like family traits. If you set --theme-color: blue on the body, every element inside body can use that blue unless a child defines its own --theme-color. This lets you change a whole section's look by just overriding a few variables on a container."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Global definition and inherited use.",
                  code: ":root {\n  --font-size-base: 16px;\n}\nbody {\n  font-size: var(--font-size-base);\n}\np {\n  /* p inherits font-size from body, which uses the variable */\n}",
                  explanations: [
                    "The variable --font-size-base is defined on :root.",
                    "body sets its font-size using the variable.",
                    "Since font-size is inherited, p also gets that size.",
                    "The custom property itself is also inherited, but here it's only used on body."
                  ]
                },
                {
                  description: "Scoped override on a container.",
                  code: ":root {\n  --theme-bg: white;\n}\n.dark-section {\n  --theme-bg: #333;\n}\n.dark-section .content {\n  background-color: var(--theme-bg);\n}",
                  explanations: [
                    "Global --theme-bg is white.",
                    "Within .dark-section, the variable is redefined to dark gray.",
                    "The .content inside .dark-section will use the dark background because it inherits the overridden value from .dark-section.",
                    "Outside .dark-section, var(--theme-bg) would still be white."
                  ]
                },
                {
                  description: "Using inheritance with fallback.",
                  code: ".card {\n  --card-padding: 20px;\n  padding: var(--card-padding);\n}\n.card.compact {\n  --card-padding: 10px;\n}\n/* .card.compact will have 10px padding; regular .card 20px */",
                  explanations: [
                    "The base .card defines --card-padding and uses it for padding.",
                    "The modifier .card.compact overrides --card-padding to a smaller value.",
                    "The padding property uses var(), so it updates automatically.",
                    "This pattern is common in component libraries."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Theme switching using scoped variables.",
                codeExample: {
                  code: ":root {\n  --bg: white;\n  --text: black;\n}\n.dark-theme {\n  --bg: #222;\n  --text: #eee;\n}\nbody {\n  background-color: var(--bg);\n  color: var(--text);\n}",
                  explanations: [
                    "Default theme is light.",
                    "Adding class 'dark-theme' to body (or any container) overrides the variables.",
                    "body uses the variables, so it updates automatically.",
                    "Scoped theming is achieved by toggling a class."
                  ]
                },
                outputExample: {
                  outputCode: "Initially, body has white background and black text. Adding class='dark-theme' to body changes background to dark and text to light.",
                  explanations: [
                    "This demonstrates the power of inheritance and scoped overrides for theming."
                  ]
                }
              },
              {
                description: "Nested scopes with different values.",
                codeExample: {
                  code: ":root { --accent: blue; }\n.sidebar { --accent: green; }\n.sidebar .widget { --accent: purple; }\n.accent-text { color: var(--accent); }",
                  explanations: [
                    "Global accent is blue.",
                    "Inside .sidebar, accent becomes green.",
                    "Inside .sidebar .widget, accent becomes purple.",
                    "Any .accent-text element will use the nearest ancestor's accent value."
                  ]
                },
                outputExample: {
                  outputCode: "An .accent-text outside .sidebar is blue; inside .sidebar but not widget is green; inside .widget is purple.",
                  explanations: [
                    "Shows how variable scope follows the DOM hierarchy."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To implement a dark/light theme by defining a set of variables on :root and overriding them in a .dark class.",
              "To create reusable components that accept style overrides via custom properties (e.g., --button-padding) set on the component root.",
              "To adjust spacing or colors within a specific section without affecting the rest of the page.",
              "To allow user customization by setting variables on a high-level container via JavaScript."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Expecting a variable to not inherit, leading to unintended styling.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".parent { --size: 10px; }\n.child { /* no --size defined */ }\n.child { width: var(--size); } /* inherits 10px from parent */",
                    explanation: "Custom properties always inherit, so .child will get 10px even if you didn't define it there."
                  },
                  {
                    description: "Correct (if you want to reset)",
                    code: ".child { --size: initial; /* or a specific value */ width: var(--size, 5px); }",
                    explanation: "Explicitly set the variable on the child to override inheritance."
                  }
                ]
              },
              {
                description: "Overriding a variable with a less specific selector but expecting it to win.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".card { --padding: 20px; }\n#special { --padding: 10px; }\n/* ID has higher specificity, so #special's value wins even if .card appears later */",
                    explanation: "The cascade applies; specificity decides. If you want .card to override #special, you need higher specificity or !important."
                  },
                  {
                    description: "Correct",
                    code: "/* Use consistent specificity or more specific selector */\n.card.special { --padding: 10px; }",
                    explanation: "Adjust selectors to achieve intended override."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - Inheritance of custom properties - https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties#inheritance_of_custom_properties",
              "W3C CSS Custom Properties Module Level 1 - Cascading and Inheritance - https://www.w3.org/TR/css-variables-1/#cascading-variables",
              "A Complete Guide to Custom Properties - https://css-tricks.com/a-complete-guide-to-custom-properties/"
            ]
          }
        ]
      },
      {
        title: "Fallback Values and Invalid Variables",
        definitions: [
          "Core Definition: Fallback values are secondary values provided in the var() function that are used when a custom property is not defined or its value is invalid for the property where it is used. Invalid variables occur when the substituted value does not make sense for the property, causing the declaration to be invalid at computed-value time.",
          "Technical Definition: In the var() function, the second argument (after a comma) is the fallback value. It is used only if the custom property referenced is not defined (i.e., no value can be found via inheritance or local definition) or if the value of the custom property is invalid for the property where var() is used. If the fallback itself is invalid, the declaration becomes invalid at computed-value time, and the property takes its inherited or initial value (becomes 'unset'). The fallback can be any valid CSS value, including another var() reference.",
          "Beginner-Friendly Explanation: A fallback is like a plan B. You say \"use this variable, but if it's missing or wrong, use this backup value instead.\" If the variable's value doesn't work for the property (like using a color for a width), the browser will ignore it and either use the fallback or just not apply the style."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Simple fallback for a color.",
                  code: "color: var(--text-color, black);",
                  explanations: [
                    "If --text-color is not defined, black is used.",
                    "If --text-color is defined but invalid for color (e.g., 20px), the fallback black is used.",
                    "If --text-color is defined and valid (e.g., red), red is used."
                  ]
                },
                {
                  description: "Fallback with multiple values.",
                  code: "margin: var(--card-margin, 10px 20px);",
                  explanations: [
                    "Fallback is a two-value margin.",
                    "If --card-margin is missing or invalid for margin, the whole fallback list is used.",
                    "Note: the fallback must be valid for margin property."
                  ]
                },
                {
                  description: "Nested fallbacks.",
                  code: "font-family: var(--body-font, var(--fallback-font, sans-serif));",
                  explanations: [
                    "If --body-font missing, try --fallback-font.",
                    "If --fallback-font also missing, use sans-serif.",
                    "This creates a chain of defaults."
                  ]
                },
                {
                  description: "Fallback for invalid variable value.",
                  code: ":root { --bad-size: 24px; }\n.example {\n  color: var(--bad-size, red);\n}",
                  explanations: [
                    "The variable --bad-size is defined as 24px, which is not a valid color.",
                    "Because the variable's value is invalid for color, the fallback red is used.",
                    "This shows fallback used when the variable exists but is inappropriate."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Providing fallback for a theme color.",
                codeExample: {
                  code: ".button {\n  background-color: var(--button-bg, #6c757d);\n}",
                  explanations: [
                    "If --button-bg is defined, use it; otherwise use gray.",
                    "This ensures buttons always have a background color."
                  ]
                },
                outputExample: {
                  outputCode: "Buttons appear with the custom background if set; otherwise gray.",
                  explanations: [
                    "The fallback protects against missing variables."
                  ]
                }
              },
              {
                description: "Handling invalid value with fallback.",
                codeExample: {
                  code: ":root { --size: 12px; }\n.text {\n  font-size: var(--size, 16px);\n}",
                  explanations: [
                    "If --size is 12px (valid for font-size), 12px is used.",
                    "If --size were set to something invalid like 'red', fallback 16px would be used.",
                    "Demonstrates fallback on invalidity."
                  ]
                },
                outputExample: {
                  outputCode: "With --size: 12px, text is 12px. If --size changed to red, text becomes 16px.",
                  explanations: [
                    "The fallback provides a sensible default."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To ensure that a component still has a usable style even if a design token is not defined.",
              "To provide a default theme when a custom theme variable is missing.",
              "To create a safe fallback for color contrast or spacing when variables are dynamically set and may contain unexpected values.",
              "To use nested fallbacks for multiple levels of configuration."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Providing a fallback that is invalid for the property, causing the declaration to be invalid anyway.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "width: var(--width, blue);",
                    explanation: "Fallback 'blue' is not a valid width, so if --width is missing, width becomes invalid."
                  },
                  {
                    description: "Correct",
                    code: "width: var(--width, 100px);",
                    explanation: "Use a valid width value as fallback."
                  }
                ]
              },
              {
                description: "Forgetting that fallback is only used when the variable is invalid for the property, not when the variable is set but overridden elsewhere.",
                codeExamples: [
                  {
                    description: "Incorrect assumption",
                    code: ".parent { --color: red; }\n.child { --color: blue; color: var(--color, green); } /* green not used because --color is blue */",
                    explanation: "The fallback is only for missing/invalid, not for when a more specific override exists."
                  },
                  {
                    description: "Correct understanding",
                    code: ".parent { --color: red; }\n.child { --color: blue; color: var(--color, green); } /* result blue */",
                    explanation: "The fallback would only be used if --color were undefined or invalid on .child."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - var() fallback - https://developer.mozilla.org/en-US/docs/Web/CSS/var()#fallback_values",
              "W3C CSS Custom Properties Module Level 1 - Invalid variables - https://www.w3.org/TR/css-variables-1/#invalid-variables",
              "CSS-Tricks - Using CSS fallback values - https://css-tricks.com/using-css-custom-properties-css-variables/#fallbacks"
            ]
          }
        ]
      },// Core Concept 6: CSS Variables for Colors
            {
                title: 'CSS Variables for Colors',
                definitions: [
                    "CSS custom properties (variables) allow you to store color values and reuse them throughout your stylesheet, enabling dynamic theming and easier maintenance.",
                    "Custom properties are defined with a double dash (--name) and accessed using the var() function. They can hold any CSS value, including colors, and are resolved at computed-value time.",
                    "Think of CSS variables as labeled containers for colors. Instead of repeating the same hex code everywhere, you store it once and refer to it by name."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Defining and using color variables',
                                    code: `:root {
    --primary-color: #3498db;
    --text-color: #333;
    --background-color: #fff;
}

body {
    color: var(--text-color);
    background-color: var(--background-color);
}

.button {
    background-color: var(--primary-color);
}`,
                                    explanations: [
                                        "Variables are defined in :root for global scope.",
                                        "Used with var() function.",
                                        "Fallback can be provided as second argument: var(--missing, #000)."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Simple theming with variables',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="card">
    <h1>Title</h1>
    <p>Some text</p>
</div>`,
                                        explanation: 'Card component.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `:root {
    --card-bg: #ffffff;
    --card-text: #333333;
    --card-border: #dddddd;
}
.card {
    background-color: var(--card-bg);
    color: var(--card-text);
    border: 1px solid var(--card-border);
    padding: 20px;
}`,
                                        explanation: 'Variables define card colors; component uses them.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="background-color:var(--card-bg, #ffffff);color:var(--card-text, #333333);border:1px solid var(--card-border, #dddddd);padding:20px;"><h1>Title</h1><p>Some text</p></div>`,
                                    explanations: [
                                        "The card uses the variable values. Changing the variable in :root would update all cards."
                                    ]
                                }
                            },
                            {
                                description: 'Dark mode by overriding variables',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<body class="dark-theme">
    <div class="content">Content</div>
</body>`,
                                        explanation: 'Body with dark theme class.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `:root {
    --bg: white;
    --text: black;
}
.dark-theme {
    --bg: #222;
    --text: #eee;
}
.content {
    background-color: var(--bg);
    color: var(--text);
}`,
                                        explanation: 'The .dark-theme overrides variables; all children using them update.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<body class="dark-theme"><div class="content" style="background-color:var(--bg, #222);color:var(--text, #eee);">Content</div></body>`,
                                    explanations: [
                                        "When the dark-theme class is applied, the variables change, and the content background and text colors update automatically."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Implementing a brand color palette across a large site.",
                            "Allowing users to switch between light and dark themes.",
                            "Creating design tokens for a design system."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Using var() with undefined variable without fallback',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.box { color: var(--missing-color); }`,
                                        explanation: 'If --missing-color is not defined, the color becomes invalid and may fall back to inherited or initial.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.box { color: var(--missing-color, #000); }`,
                                        explanation: 'Provide a fallback color.'
                                    }
                                ]
                            },
                            {
                                description: 'Defining variables with invalid values',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `:root { --color: not-a-color; }`,
                                        explanation: 'The variable holds an invalid value; using it will cause the property to be invalid.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `:root { --color: #ff0000; }`,
                                        explanation: 'Ensure stored value is valid for the intended property.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: Using CSS custom properties - https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties",
                            "W3C CSS Custom Properties for Cascading Variables Module Level 1 - https://www.w3.org/TR/css-variables-1/"
                        ]
                    }
                ]
            },
      {
        title: "CSS Variables in JavaScript",
        definitions: [
          "Core Definition: CSS variables can be accessed and manipulated using JavaScript via the CSSOM (CSS Object Model). This allows dynamic runtime updates to styles by setting or retrieving custom property values on elements.",
          "Technical Definition: JavaScript can interact with custom properties using the style property's setProperty() and getPropertyValue() methods. Custom properties are part of the element's inline style and can also be read from computed styles via getComputedStyle(). This enables dynamic theming, user customization, and real-time style updates without re-rendering.",
          "Beginner-Friendly Explanation: Just like you can change CSS variables from the browser's developer tools, you can also change them with JavaScript code. For example, a button click could change --theme-color on the page, and all elements using that variable will update instantly."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Setting a custom property on the root element.",
                  code: "document.documentElement.style.setProperty('--primary-color', '#ff6600');",
                  explanations: [
                    "Selects the <html> element.",
                    "Sets the custom property --primary-color to orange.",
                    "All elements using var(--primary-color) will update."
                  ]
                },
                {
                  description: "Reading a computed custom property value.",
                  code: "const color = getComputedStyle(document.body).getPropertyValue('--primary-color');",
                  explanations: [
                    "Gets the computed value of --primary-color as inherited by body.",
                    "Returns a string with the value."
                  ]
                },
                {
                  description: "Removing a custom property.",
                  code: "document.documentElement.style.removeProperty('--primary-color');",
                  explanations: [
                    "Removes the inline custom property, allowing inherited or fallback values to take effect."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Theme toggle with JavaScript.",
                codeExample: {
                  code: "document.querySelector('#theme-toggle').addEventListener('click', () => {\n  const root = document.documentElement;\n  const current = getComputedStyle(root).getPropertyValue('--bg-color').trim();\n  if (current === 'white') {\n    root.style.setProperty('--bg-color', '#222');\n    root.style.setProperty('--text-color', '#eee');\n  } else {\n    root.style.setProperty('--bg-color', 'white');\n    root.style.setProperty('--text-color', 'black');\n  }\n});",
                  explanations: [
                    "Listens for a button click.",
                    "Reads current --bg-color.",
                    "Toggles between light and dark by setting variables on root.",
                    "All dependent styles update automatically."
                  ]
                },
                outputExample: {
                  outputCode: "Clicking the button toggles the page between light and dark themes instantly.",
                  explanations: [
                    "Demonstrates dynamic runtime theming."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To implement a dark mode toggle that stores user preference in localStorage and applies on load.",
              "To allow users to adjust font size or color contrast through UI controls.",
              "To synchronize CSS variables with application state in frameworks like React or Vue.",
              "To animate custom properties for dynamic effects (requires @property)."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Trying to access custom property as a direct style property.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "element.style['--my-var'] = 'red'; // Does nothing",
                    explanation: "Custom properties are not reflected as direct properties of the style object; use setProperty."
                  },
                  {
                    description: "Correct",
                    code: "element.style.setProperty('--my-var', 'red');",
                    explanation: "Use setProperty method."
                  }
                ]
              },
              {
                description: "Forgetting to include the leading -- when using setProperty/getPropertyValue.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "element.style.setProperty('my-var', 'blue');",
                    explanation: "Missing double hyphen; the property won't be recognized as a custom property."
                  },
                  {
                    description: "Correct",
                    code: "element.style.setProperty('--my-var', 'blue');",
                    explanation: "Always include --."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - Using CSS custom properties in JavaScript - https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties#values_in_javascript",
              "W3C CSS Custom Properties Module Level 1 - CSSOM - https://www.w3.org/TR/css-variables-1/#cssom",
              "MDN Web Docs - CSS Properties and Values API (@property) - https://developer.mozilla.org/en-US/docs/Web/API/CSS_Properties_and_Values_API"
            ]
          }
        ]
      }
    ]
  }
]