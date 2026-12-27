import { type Components } from "../../../../components/Documentation"

export const CSSMathFunc: Components[] = [
  {
    title: "CSS Math Functions",
    definitions: [
      "Core Definition: CSS math functions are built-in functions that perform calculations directly within CSS property values. They allow arithmetic operations, comparisons, and other mathematical computations to determine dynamic values based on other properties, viewport sizes, or user settings.",
      "Technical Definition: CSS math functions are defined primarily in the CSS Values and Units Module Level 4 specification. They include calc(), min(), max(), clamp(), round(), mod(), rem(), sin(), cos(), tan(), pow(), sqrt(), and others. These functions can be used in place of any <length>, <frequency>, <angle>, <time>, <percentage>, <number>, or <integer> value. They are resolved at computed-value time, enabling responsive and dynamic styling without JavaScript.",
      "Beginner-Friendly Explanation: CSS math functions are like having a calculator built into your stylesheets. For example, you can write width: calc(100% - 20px) to make an element fill its parent minus 20 pixels. Functions like min(), max(), and clamp() help you choose the best size from several options or keep a value within limits. They make CSS smarter and reduce the need for media queries or extra JavaScript."
    ],
    lists: [
      {
        title: "calc()",
        definitions: [
          "Core Definition: The calc() function performs basic arithmetic operations—addition, subtraction, multiplication, and division—on CSS numeric values. It allows mixing of different units, such as percentages and pixels, within a single expression to compute a dynamic value.",
          "Technical Definition: calc() is defined in CSS Values and Units Module Level 3. Syntax: calc( <calc-sum> ), where <calc-sum> consists of <calc-product> and <calc-value> combined by + and - operators. Multiplication (*) and division (/) are allowed in Level 4 but with restrictions (e.g., at least one operand must be a <number>). Operators + and - require surrounding whitespace; * and / do not. The result type matches the context (e.g., <length>, <percentage>). calc() can be nested.",
          "Beginner-Friendly Explanation: calc() is a calculator inside CSS. You can write things like width: calc(100% - 50px) to make an element 50 pixels less than its parent's width. It can add, subtract, multiply, and divide, and mix units like px and %. It's especially useful for responsive designs where you need to combine fixed and fluid sizes."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic addition and subtraction with mixed units.",
                  code: "width: calc(100% - 30px);\npadding: calc(1em + 5px);",
                  explanations: [
                    "The first example subtracts 30px from the parent's width.",
                    "The second adds 5px to 1em.",
                    "Whitespace around - and + is required."
                  ]
                },
                {
                  description: "Multiplication and division.",
                  code: "font-size: calc(1rem * 1.5);\nwidth: calc(100% / 3);",
                  explanations: [
                    "Multiplication: 1rem times 1.5.",
                    "Division: one third of parent width.",
                    "No spaces needed around * and /, but allowed."
                  ]
                },
                {
                  description: "Nested calc() with custom property.",
                  code: ":root { --gap: 20px; }\n.container {\n  width: calc(100% - var(--gap) * 2);\n}",
                  explanations: [
                    "Uses a custom property inside calc().",
                    "Multiplies the gap by 2 and subtracts from 100%.",
                    "Demonstrates mixing variables and math."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Creating a full-width container with fixed side padding.",
                codeExample: {
                  code: ".container {\n  width: calc(100% - 2 * 20px);\n  margin: 0 auto;\n  padding: 10px;\n  box-sizing: content-box;\n}",
                  explanations: [
                    "The width is the parent width minus 40px total (20px each side).",
                    "Using calc allows the container to always fit within its parent with a fixed gap.",
                    "This is a common pattern for centered containers with gutters."
                  ]
                },
                outputExample: {
                  outputCode: "A container that is exactly 40px narrower than its parent, centered with auto margins.",
                  explanations: [
                    "The calculation ensures the container never overflows its parent.",
                    "If the parent is 600px wide, the container is 560px wide."
                  ]
                }
              },
              {
                description: "Fluid typography using calc with viewport units.",
                codeExample: {
                  code: "h1 {\n  font-size: calc(16px + 2vw);\n}",
                  explanations: [
                    "Starts with a base of 16px and adds 2% of viewport width.",
                    "As the viewport grows, the font size scales fluidly.",
                    "This is a simple fluid typography technique."
                  ]
                },
                outputExample: {
                  outputCode: "The h1 font size grows linearly with the viewport width. At 1000px viewport, font-size = 16px + 20px = 36px.",
                  explanations: [
                    "The result is a responsive font size without media queries."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To calculate the width of a sidebar as the remainder after a fixed-width main content.",
              "To create fluid spacing that adjusts with viewport while maintaining a minimum gap.",
              "To compute a centered element's width with equal margins using calc((100% - max-width)/2).",
              "To adjust font size based on viewport and base size."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Missing whitespace around + or - operators.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "width: calc(100%-20px);",
                    explanation: "Without whitespace, the - is interpreted as part of the number or unit, making the expression invalid. The declaration is ignored."
                  },
                  {
                    description: "Correct",
                    code: "width: calc(100% - 20px);",
                    explanation: "Spaces around the minus sign are required."
                  }
                ]
              },
              {
                description: "Using multiplication with two lengths, which is invalid.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "width: calc(10px * 2px);",
                    explanation: "Multiplication of two lengths is not allowed; at least one operand must be a number."
                  },
                  {
                    description: "Correct",
                    code: "width: calc(10px * 2);",
                    explanation: "Multiply length by a unitless number."
                  }
                ]
              },
              {
                description: "Resulting value not valid for the property.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "color: calc(red + blue);",
                    explanation: "Colors cannot be calculated with +; the result is invalid, and the property becomes unset."
                  },
                  {
                    description: "Correct",
                    code: "width: calc(red + blue); /* also invalid */",
                    explanation: "Use calc only with numeric types."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - calc() - https://developer.mozilla.org/en-US/docs/Web/CSS/calc()",
              "W3C CSS Values and Units Module Level 4 - Mathematical Expressions - https://www.w3.org/TR/css-values-4/#calc-notation",
              "Can I use calc() - https://caniuse.com/calc"
            ]
          }
        ]
      },
      {
        title: "min()",
        definitions: [
          "Core Definition: The min() function takes one or more comma-separated expressions and returns the smallest value among them. It is commonly used to set a maximum size in responsive design, ensuring an element does not exceed a certain length.",
          "Technical Definition: min() is defined in CSS Values and Units Module Level 4. Syntax: min( <calc-sum># ), where # indicates a comma-separated list of one or more calc expressions. The function evaluates each expression and uses the smallest resulting value. The expressions can involve math functions, custom properties, and mixed units. If any expression is invalid, the entire function is invalid.",
          "Beginner-Friendly Explanation: min() picks the smallest number from a list. For example, width: min(100%, 600px) means the element will be 100% of its parent, but never wider than 600px. It's like saying \"use whichever is smaller\". This is great for making things responsive without media queries."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic usage to set a max width.",
                  code: ".card {\n  width: min(100%, 400px);\n}",
                  explanations: [
                    "The width will be the smaller of 100% of parent and 400px.",
                    "If parent is 300px wide, width = 300px; if parent is 500px, width = 400px.",
                    "This caps the width at 400px while allowing it to shrink on smaller screens."
                  ]
                },
                {
                  description: "Multiple arguments.",
                  code: "font-size: min(4vw, 2em, 24px);",
                  explanations: [
                    "The font size will be the smallest among 4% of viewport width, 2em, or 24px.",
                    "This ensures the font never gets too large.",
                    "Useful for fluid typography with a ceiling."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Responsive container with max width.",
                codeExample: {
                  code: ".container {\n  width: min(100% - 2rem, 1200px);\n  margin-inline: auto;\n}",
                  explanations: [
                    "First argument: 100% of parent minus 2rem padding.",
                    "Second argument: 1200px maximum.",
                    "The container will be at most 1200px wide but will shrink with parent width minus padding.",
                    "margin-inline: auto centers it when width is less than parent."
                  ]
                },
                outputExample: {
                  outputCode: "On a 800px viewport, container width = 800px - 2rem; on a 1400px viewport, width = 1200px.",
                  explanations: [
                    "The smaller value is chosen automatically, providing a fluid layout with a cap."
                  ]
                }
              },
              {
                description: "Fluid font size with cap.",
                codeExample: {
                  code: "h2 {\n  font-size: min(5vw, 3rem);\n}",
                  explanations: [
                    "5vw grows with viewport, but 3rem is the maximum.",
                    "On small screens, 5vw may be smaller than 3rem, so font size scales with viewport.",
                    "On large screens, it stops growing at 3rem."
                  ]
                },
                outputExample: {
                  outputCode: "At 600px viewport, 5vw = 30px; 3rem = 48px; font-size = 30px. At 1200px viewport, 5vw = 60px > 48px, so font-size = 48px.",
                  explanations: [
                    "This prevents oversized text on large monitors."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To set a maximum width on a container that otherwise uses a percentage.",
              "To create fluid typography that scales with viewport but stops at a readable size.",
              "To limit the size of images or media to their intrinsic dimensions and container width.",
              "To set a maximum padding or margin based on viewport."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Providing arguments of incompatible types.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "width: min(100%, 2em, red);",
                    explanation: "red is not a length, so the entire min() is invalid."
                  },
                  {
                    description: "Correct",
                    code: "width: min(100%, 2em, 600px);",
                    explanation: "All arguments are lengths."
                  }
                ]
              },
              {
                description: "Forgetting that percentages resolve against a reference; may not work as expected in some contexts.",
                codeExamples: [
                  {
                    description: "Incorrect assumption",
                    code: "margin: min(10%, 20px); /* Percentages for margin refer to containing block width, not element width */",
                    explanation: "The percentage may resolve differently than intended, leading to unexpected spacing."
                  },
                  {
                    description: "Correct",
                    code: "margin: min(5vw, 20px);",
                    explanation: "Use viewport units if you want relative to viewport, or understand percentage reference."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - min() - https://developer.mozilla.org/en-US/docs/Web/CSS/min()",
              "W3C CSS Values and Units Level 4 - Comparison Functions - https://www.w3.org/TR/css-values-4/#comp-func",
              "Can I use min() - https://caniuse.com/mdn-css_types_min"
            ]
          }
        ]
      },
      {
        title: "max()",
        definitions: [
          "Core Definition: The max() function takes one or more comma-separated expressions and returns the largest value among them. It is often used to set a minimum size in responsive design, ensuring an element does not become smaller than a specified threshold.",
          "Technical Definition: max() is defined in CSS Values and Units Module Level 4. Syntax: max( <calc-sum># ). It evaluates each expression and uses the largest resulting value. Like min(), it can accept mixed units and math functions. If any argument is invalid, the function is invalid.",
          "Beginner-Friendly Explanation: max() picks the biggest number from a list. For example, width: max(50%, 300px) means the element will be at least 300px wide, but can grow larger if 50% of the parent is bigger. It's like saying \"use whichever is larger\". This is perfect for ensuring minimum tap targets or readable sizes."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic usage to set a min width.",
                  code: ".button {\n  min-width: max(100px, 10vw);\n}",
                  explanations: [
                    "The min-width will be the larger of 100px and 10% of viewport width.",
                    "On a 500px viewport, 10vw = 50px, so min-width = 100px.",
                    "On a 1200px viewport, 10vw = 120px > 100px, so min-width = 120px.",
                    "This ensures the button is at least 100px but can grow with viewport."
                  ]
                },
                {
                  description: "Using max() with calc().",
                  code: "padding: max(1rem, calc(2vw + 5px));",
                  explanations: [
                    "Compares 1rem with a calculated value.",
                    "Chooses the larger, ensuring a minimum padding of 1rem but allowing more on large screens."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Ensuring a minimum tap target size.",
                codeExample: {
                  code: ".icon-button {\n  width: max(44px, 6vw);\n  height: max(44px, 6vw);\n}",
                  explanations: [
                    "Width and height will be at least 44px (recommended touch target).",
                    "On larger screens, they can grow with viewport for better visibility.",
                    "Improves accessibility on touch devices."
                  ]
                },
                outputExample: {
                  outputCode: "On a 320px viewport, 6vw = 19.2px, so size = 44px; on a 1024px viewport, 6vw = 61.44px > 44px, so size = 61.44px.",
                  explanations: [
                    "The button never becomes too small to tap."
                  ]
                }
              },
              {
                description: "Fluid spacing with a minimum.",
                codeExample: {
                  code: ".section {\n  margin-bottom: max(2rem, 5vh);\n}",
                  explanations: [
                    "The bottom margin is at least 2rem.",
                    "On tall viewports, 5vh may be larger, providing more vertical rhythm.",
                    "Combines fixed and viewport-relative spacing."
                  ]
                },
                outputExample: {
                  outputCode: "On a 800px tall viewport, 5vh = 40px; 2rem = 32px; margin-bottom = 40px.",
                  explanations: [
                    "Ensures a comfortable gap on all devices."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To enforce minimum touch target sizes for interactive elements.",
              "To set a minimum readable font size that scales up on larger screens.",
              "To ensure spacing never falls below a certain threshold.",
              "To create responsive padding that starts from a base and grows with viewport."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using incompatible types.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "width: max(100%, 2s);",
                    explanation: "2s is a time, not a length, so invalid."
                  },
                  {
                    description: "Correct",
                    code: "width: max(100%, 200px);",
                    explanation: "Both are lengths."
                  }
                ]
              },
              {
                description: "Assuming percentages always refer to viewport.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "height: max(50%, 300px); /* In a normal flow, percentage height may not resolve as expected if parent height not set */",
                    explanation: "Percentage height refers to containing block height, which may be auto, causing the percentage to be treated as auto and invalid in comparison."
                  },
                  {
                    description: "Correct",
                    code: "height: max(50vh, 300px);",
                    explanation: "Use viewport units for viewport-relative minimum."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - max() - https://developer.mozilla.org/en-US/docs/Web/CSS/max()",
              "W3C CSS Values and Units Level 4 - Comparison Functions - https://www.w3.org/TR/css-values-4/#comp-func",
              "Can I use max() - https://caniuse.com/mdn-css_types_max"
            ]
          }
        ]
      },
      {
        title: "clamp()",
        definitions: [
          "Core Definition: The clamp() function takes three parameters—a minimum value, a preferred value, and a maximum value—and returns the preferred value constrained between the minimum and maximum. It is a shorthand for min(max(MIN, PREFERRED), MAX) and is ideal for fluid typography and spacing.",
          "Technical Definition: clamp() is defined in CSS Values and Units Module Level 4. Syntax: clamp( <min>, <preferred>, <max> ), where all three are <calc-sum> expressions. The function computes the preferred value, then clamps it so that it is not less than min and not greater than max. It is equivalent to max(min, min(preferred, max)). If any argument is invalid, the function is invalid.",
          "Beginner-Friendly Explanation: clamp() is like a thermostat: you set a minimum, a preferred, and a maximum. It will use the preferred value, but if that preferred goes too low or too high, it sticks to the minimum or maximum. For example, font-size: clamp(16px, 4vw, 24px) means the font will be 4% of the viewport width, but never smaller than 16px and never larger than 24px. Perfect for responsive text."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Fluid font size with clamp.",
                  code: "h1 {\n  font-size: clamp(1.5rem, 4vw + 1rem, 3rem);\n}",
                  explanations: [
                    "Minimum: 1.5rem",
                    "Preferred: 4vw + 1rem (fluid)",
                    "Maximum: 3rem",
                    "The font size scales with viewport but stays within the bounds."
                  ]
                },
                {
                  description: "Clamp with calc inside preferred.",
                  code: ".container {\n  width: clamp(300px, 100% - 2rem, 1200px);\n}",
                  explanations: [
                    "Minimum width 300px.",
                    "Preferred: 100% of parent minus 2rem.",
                    "Maximum: 1200px.",
                    "The container never gets too narrow or too wide."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Responsive heading with fluid scaling.",
                codeExample: {
                  code: "h2 {\n  font-size: clamp(1.25rem, 2vw + 0.5rem, 2.5rem);\n}",
                  explanations: [
                    "Minimum 1.25rem (20px).",
                    "Preferred 2vw + 0.5rem, which grows with viewport.",
                    "Maximum 2.5rem (40px).",
                    "Ensures the heading is never too small or too large."
                  ]
                },
                outputExample: {
                  outputCode: "At 400px viewport: 2vw=8px, preferred=8+8=16px, min=20px -> clamped to 20px. At 1200px: 2vw=24px, preferred=24+8=32px -> within range, font-size=32px. At 1600px: 2vw=32px, preferred=40px, max=40px -> clamped to 40px.",
                  explanations: [
                    "The font size scales smoothly between the bounds."
                  ]
                }
              },
              {
                description: "Spacing that grows with viewport but has limits.",
                codeExample: {
                  code: ".section {\n  padding-block: clamp(1rem, 5vh, 3rem);\n}",
                  explanations: [
                    "Vertical padding is at least 1rem, at most 3rem.",
                    "Preferred 5vh scales with viewport height.",
                    "Creates a balanced vertical rhythm."
                  ]
                },
                outputExample: {
                  outputCode: "On a 600px tall viewport: 5vh=30px, min=16px, max=48px -> padding=30px. On a very tall 1200px viewport: 5vh=60px, max=48px -> padding=48px.",
                  explanations: [
                    "The padding never feels cramped or overly spacious."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To set fluid typography that respects readability on all devices.",
              "To define responsive container widths with min and max constraints.",
              "To create spacing that adapts to viewport but stays within a comfortable range.",
              "To implement fluid images or media that scale between intrinsic and maximum sizes."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Providing min and max in wrong order (but still works due to clamping; if min > max, result is min).",
                codeExamples: [
                  {
                    description: "Incorrect (logical mistake)",
                    code: "width: clamp(600px, 50%, 300px);",
                    explanation: "Here min=600px, max=300px. Since min > max, the result will always be at least 600px, effectively ignoring the max. This is usually not intended."
                  },
                  {
                    description: "Correct",
                    code: "width: clamp(300px, 50%, 600px);",
                    explanation: "Ensure min <= max for intended clamping."
                  }
                ]
              },
              {
                description: "Using different unit types that cannot be compared.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "font-size: clamp(1rem, 2vw, 20px); /* all are lengths, so actually valid */",
                    explanation: "Actually all lengths are compatible. An example of invalid would be using a time or angle. So this error is less common. But if one argument is a number and others lengths, invalid."
                  },
                  {
                    description: "Correct",
                    code: "font-size: clamp(1rem, 2vw, 20px);",
                    explanation: "All are lengths, so valid."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - clamp() - https://developer.mozilla.org/en-US/docs/Web/CSS/clamp()",
              "W3C CSS Values and Units Level 4 - Comparison Functions - https://www.w3.org/TR/css-values-4/#comp-func",
              "Can I use clamp() - https://caniuse.com/mdn-css_types_clamp"
            ]
          }
        ]
      }
    ]
  }
]