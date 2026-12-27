import styled from "styled-components";
import { type Components } from "../../../../components/Documentation"

const CSS = styled.div<{ $style?: string }>`${(props) => props.$style || ''}`;


export const CSSSelectors: Components[] = [
  {
    title: "CSS Basic Selectors",
    definitions: [
      "Core Definition: CSS basic selectors are the fundamental patterns used in Cascading Style Sheets to identify and target HTML elements for styling. They enable developers to apply rules to specific elements based on their type, attributes, relationship, or state, forming the foundation of web page presentation.",
      "Technical Definition: In the CSS specification, a selector is a pattern that matches elements in a document tree. Basic selectors consist of simple selectors (type, universal, attribute, class, ID, pseudo-class) and combinators that combine simple selectors (descendant, child, adjacent sibling, general sibling). The selector grammar is defined in the Selectors Level 3 and 4 W3C recommendations, where a selector’s specificity determines which declarations take precedence in the cascade.",
      "Beginner-Friendly Explanation: Think of CSS selectors as instructions that tell the browser which parts of a webpage to style. Just like you can point to a specific person in a room by saying 'the person wearing a red hat' (class selector) or 'the tallest person' (ID selector), CSS selectors let you pick out HTML elements so you can change their colors, sizes, positions, and more."
    ],
    lists: [
      {
        title: "Universal Selector",
        definitions: [
          "Core Definition: The universal selector matches any single element in the document, regardless of its type, and is represented by the asterisk (*). It can be used alone or combined with other selectors to apply styles to all elements or as part of a descendant selector to target all elements within a container.",
          "Technical Definition: As defined in the Selectors Level 3 specification, the universal selector is a simple selector that matches elements of any type. Its specificity is (0,0,0), making it the least specific selector. It can be written as * or *|* (namespace universal), and when combined with a namespace, it selects elements from that namespace only.",
          "Beginner-Friendly Explanation: The asterisk (*) is like a wildcard that selects every single HTML tag on the page. If you write * { color: blue; }, every text element becomes blue. It’s rarely used alone because it affects everything, but it’s handy for resetting margins or padding on all elements."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic universal selector – selects all elements.",
                  code: "* {\n  margin: 0;\n  padding: 0;\n}",
                  explanations: [
                    "The asterisk * is the universal selector.",
                    "The declaration block sets margin and padding to 0 for every element.",
                    "This is a common CSS reset snippet used to remove default spacing."
                  ]
                },
                {
                  description: "Namespace-prefixed universal selector (CSS Namespaces Module).",
                  code: "@namespace svg url(http://www.w3.org/2000/svg);\nsvg|* {\n  fill: currentColor;\n}",
                  explanations: [
                    "Declares a namespace prefix svg bound to the SVG namespace URL.",
                    "svg|* selects all elements in the SVG namespace.",
                    "Applies fill: currentColor to SVG elements."
                  ]
                },
                {
                  description: "Universal selector as descendant – selects all elements inside .container.",
                  code: ".container * {\n  box-sizing: border-box;\n}",
                  explanations: [
                    "The descendant combinator (space) combines .container with the universal selector.",
                    "This targets every element that is a descendant of an element with class 'container'.",
                    "Useful for scoping style resets to a specific part of the page."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Global reset to remove default margins and paddings.",
                codeExample: {
                  code: "* {\n  margin: 0;\n  padding: 0;\n}\n\nh1 {\n  color: navy;\n}",
                  explanations: [
                    "The universal selector sets margin and padding to zero for all elements.",
                    "The h1 rule then sets the color to navy, overriding the reset for h1 (no conflict because reset did not set color).",
                    "This demonstrates a typical reset pattern."
                  ]
                },
                outputExample: {
                  outputHTML: <CSS $style="* { margin: 0; padding: 0; } h1 { color: navy; }"><h1>Hello World</h1></CSS>,
                  explanations: [
                    "Since this is CSS, output is applied to the rendered page.",
                    "Every element loses its default spacing, causing elements to collapse together unless other styles add spacing."
                  ]
                }
              },
              {
                description: "Scoped box-sizing using universal descendant.",
                codeExample: {
                  code: ".card * {\n  box-sizing: border-box;\n}\n\n.card {\n  width: 200px;\n  padding: 20px;\n  border: 1px solid #ccc;\n}",
                  explanations: [
                    "All elements inside .card get box-sizing: border-box.",
                    "The .card itself is not selected because it is not a descendant of .card, so its box-sizing remains default content-box.",
                    "This ensures padding and border are included in the width of child elements, not the parent."
                  ]
                },
                outputExample: {
                  outputHTML: <CSS $style={".card * {\n  box-sizing: border-box;\n}\n\n.card {\n  width: 200px;\n  padding: 20px;\n  border: 1px solid #ccc;\n}"}>
                    <div className="card">
  <h2>Card Title</h2>
  <p>This is a simple card component. The styling ensures the padding and border are included in the total 300px width.</p>
  <button>Read More</button>
</div>

                  </CSS>,
                  explanations: [
                    'A .card element of width 200px (content + padding + border = 200px if set on parent, but not inherited). Children inside .card will include their padding/border in their specified width.',
                    "The parent .card still uses content-box, so its actual rendered width is 300px + 20px padding + 1px border = 342px.",
                    "Children with width: 100% will be 100% of the parent's content area but their own padding/border are included, preventing overflow."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To perform a CSS reset, such as removing all default margins and paddings at the start of a stylesheet.",
              "To set box-sizing: border-box on all elements inside a specific component to simplify layout math.",
              "To apply a temporary outline to all elements for debugging layout and element boundaries."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Accidentally overriding specific styles due to specificity misunderstanding.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "* { color: red; }\n#special { color: blue; }\n/* Expect #special to be blue, but if #special is not applied due to typo? Actually correct. Example of wrong assumption: */\n* { color: red !important; }\n#special { color: blue; } /* Still red because of !important */",
                    explanation: "Using !important on a low-specificity selector like * causes it to override higher-specificity rules, breaking the cascade."
                  },
                  {
                    description: "Correct",
                    code: "* { color: red; }\n#special { color: blue; }",
                    explanation: "Avoid !important. The ID selector has higher specificity and will correctly override the universal selector."
                  }
                ]
              },
              {
                description: "Performance degradation when using * repeatedly in complex selectors.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "div * * * { margin: 0; } /* Extremely expensive matching */",
                    explanation: "Each * requires traversing all descendants, and multiple nested * multiplies the matching cost."
                  },
                  {
                    description: "Correct",
                    code: ".reset-margins * { margin: 0; }",
                    explanation: "Limit the universal selector to a specific container to reduce the number of elements the browser must inspect."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - Universal selectors - https://developer.mozilla.org/en-US/docs/Web/CSS/Universal_selectors",
              "W3C Selectors Level 3 - Universal selector - https://www.w3.org/TR/selectors-3/#universal-selector",
              "CSS Namespaces Module - https://www.w3.org/TR/css-namespaces-3/"
            ]
          }
        ]
      },
      {
        title: "Type Selector",
        definitions: [
          "Core Definition: A type selector matches elements by their node name (tag name), such as h1, p, or div. It is the most straightforward selector in CSS and targets all instances of a specific HTML element in the document.",
          "Technical Definition: According to the CSS specification, a type selector is a simple selector that represents an instance of the element type in the document tree. It has a specificity of (0,0,1) because it counts as one element name. Type selectors are written as the element name without angle brackets, and are case-insensitive in HTML but case-sensitive in XML.",
          "Beginner-Friendly Explanation: If you want to style every paragraph on your page the same way, you use the type selector 'p'. It’s like saying 'find all <p> tags and make them blue'. It doesn’t care about class or id, just the tag name."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic type selector.",
                  code: "p {\n  line-height: 1.6;\n  color: #333;\n}",
                  explanations: [
                    "The selector 'p' targets all <p> elements.",
                    "Sets line-height and color properties.",
                    "Applies globally to every paragraph."
                  ]
                },
                {
                  description: "Multiple type selectors as a list.",
                  code: "h1, h2, h3 {\n  font-family: 'Segoe UI', sans-serif;\n  margin-bottom: 0.5em;\n}",
                  explanations: [
                    "A selector list applies the same declarations to multiple element types.",
                    "Targets h1, h2, and h3 elements.",
                    "Common for heading style normalization."
                  ]
                },
                {
                  description: "Type selector with class qualifier.",
                  code: "p.intro {\n  font-size: 1.2em;\n}",
                  explanations: [
                    "Combines type selector 'p' with class selector '.intro'.",
                    "Targets only <p> elements that have class='intro'.",
                    "Specificity is (0,1,1) – one class and one type."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Styling all list items in an unordered list.",
                codeExample: {
                  code: "li {\n  list-style-type: square;\n  padding-left: 5px;\n}",
                  explanations: [
                    "Targets every <li> element.",
                    "Changes bullet style to square and adds left padding.",
                    "Affects all lists unless overridden by more specific selectors."
                  ]
                },
                outputExample: {
                  outputCode: "All list items display with square bullets and 5px left padding.",
                  explanations: [
                    "The bullet style changes from default disc to square.",
                    "Padding shifts the content slightly away from the bullet."
                  ]
                }
              },
              {
                description: "Type selector with attribute presence.",
                codeExample: {
                  code: "a {\n  color: blue;\n  text-decoration: underline;\n}\na[target='_blank'] {\n  text-decoration: none;\n  color: green;\n}",
                  explanations: [
                    "First rule styles all <a> elements with blue underline.",
                    "Second rule uses attribute selector to target only links with target='_blank' and overrides color/text-decoration.",
                    "Demonstrates combining type with attribute selector."
                  ]
                },
                outputExample: {
                  outputCode: "Normal links are blue underlined; links that open in new tab are green without underline.",
                  explanations: [
                    "The attribute selector has higher specificity (0,1,1) vs type (0,0,1), so it wins.",
                    "Allows differentiation of external links."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To set default font sizes and line heights for all heading levels in a typography system.",
              "To remove default list styles from all ul and ol elements as part of a reset.",
              "To apply consistent margins to all block-level elements like p, div, and section."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Forgetting that HTML is case-insensitive but assuming case sensitivity.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "P { color: red; } /* Works in HTML but not in XML */",
                    explanation: "In HTML, P matches <p>, but in XML documents, it would not, leading to no styling if the document is XML."
                  },
                  {
                    description: "Correct",
                    code: "p { color: red; }",
                    explanation: "Always use lowercase for HTML element names to ensure compatibility with both HTML and XML."
                  }
                ]
              },
              {
                description: "Styling too broadly with a common type like div, affecting unintended elements.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "div { border: 1px solid black; }\n/* Now every div on the page has a border, even those used for layout containers without semantic need */",
                    explanation: "Overly broad styling can cause visual clutter and require many overrides later."
                  },
                  {
                    description: "Correct",
                    code: ".content-box { border: 1px solid black; }\n/* Apply class to specific divs that need a border */",
                    explanation: "Using a class instead of type selector limits the style to intended elements and improves maintainability."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - Type selectors - https://developer.mozilla.org/en-US/docs/Web/CSS/Type_selectors",
              "W3C Selectors Level 3 - Type selector - https://www.w3.org/TR/selectors-3/#type-selectors",
              "CSS Syntax Module Level 3 - https://www.w3.org/TR/css-syntax-3/"
            ]
          }
        ]
      },
      {
        title: "Class Selector",
        definitions: [
          "Core Definition: A class selector matches elements that have a specific class attribute value. Classes are reusable identifiers that allow developers to apply the same styles to multiple elements regardless of type, and multiple classes can be assigned to one element.",
          "Technical Definition: In CSS, a class selector is a simple selector that matches elements based on the contents of their class attribute. It is written with a period (.) followed by the class name. The class attribute can contain multiple space-separated class names; the selector matches if any of them equal the selector's class name. Specificity is (0,1,0), giving it higher weight than type selectors.",
          "Beginner-Friendly Explanation: A class is like a label you put on an element to say 'this is a special button' or 'this is an important note'. In CSS, you write a dot followed by the label name (like .important) and then style it. You can reuse the same label on many elements and even give an element multiple labels."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic class selector.",
                  code: ".highlight {\n  background-color: yellow;\n  font-weight: bold;\n}",
                  explanations: [
                    "The selector .highlight targets all elements with class='highlight'.",
                    "Sets background color and font weight.",
                    "Elements without the class are unaffected."
                  ]
                },
                {
                  description: "Multiple classes on one element.",
                  code: ".button {\n  padding: 10px;\n  border-radius: 4px;\n}\n.primary {\n  background-color: blue;\n  color: white;\n}",
                  explanations: [
                    "Two separate class rules.",
                    "An element with class='button primary' will receive both sets of styles.",
                    "The cascade merges declarations; later rules with same specificity override earlier ones for conflicting properties."
                  ]
                },
                {
                  description: "Chained class selectors for higher specificity.",
                  code: ".error.message {\n  border: 2px solid red;\n}",
                  explanations: [
                    "Only elements that have both class='error' and class='message' (e.g., class='error message') are matched.",
                    "Specificity is (0,2,0).",
                    "No whitespace between class selectors."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Styling a reusable button component.",
                codeExample: {
                  code: ".btn {\n  display: inline-block;\n  padding: 8px 16px;\n  font-size: 14px;\n  cursor: pointer;\n}\n.btn-primary {\n  background-color: #007bff;\n  color: white;\n}\n.btn-disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n}",
                  explanations: [
                    "Base .btn class provides layout and typography for all buttons.",
                    "Modifier classes .btn-primary and .btn-disabled change appearance.",
                    "An element can have class='btn btn-primary' or class='btn btn-disabled'.",
                    "Specificity for .btn-primary is (0,1,0) same as .btn; if both set background, the later rule in stylesheet wins if equal specificity."
                  ]
                },
                outputExample: {
                  outputCode: "A button with class 'btn btn-primary' appears blue with white text; a button with 'btn btn-disabled' appears semi-transparent with not-allowed cursor.",
                  explanations: [
                    "Combining classes allows modular styling.",
                    "The base .btn sets common properties, while modifiers add or override specific properties."
                  ]
                }
              },
              {
                description: "Chained classes to target specific state.",
                codeExample: {
                  code: ".card {\n  border: 1px solid #ddd;\n  padding: 15px;\n}\n.card.featured {\n  border-color: gold;\n  box-shadow: 0 0 5px gold;\n}",
                  explanations: [
                    "All .card elements get basic border and padding.",
                    "Only .card elements that also have class 'featured' get gold border and shadow.",
                    "The chained selector .card.featured has specificity (0,2,0) and overrides border-color."
                  ]
                },
                outputExample: {
                  outputCode: "A div with class='card featured' has a gold glowing border and shadow, while a div with only class='card' has a gray border.",
                  explanations: [
                    "The more specific selector wins for border-color.",
                    "This pattern is used for highlighting special cards."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To style buttons of different variants (primary, secondary, danger) using base and modifier classes.",
              "To mark form validation states with classes like .error and .success on input fields.",
              "To create layout utilities like .container, .row, .col in grid frameworks."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using a digit as the first character of a class name, which is invalid CSS.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".2col { width: 50%; } /* Invalid selector */",
                    explanation: "CSS identifiers cannot start with a digit unless escaped. The browser ignores the rule."
                  },
                  {
                    description: "Correct",
                    code: ".col-2 { width: 50%; }",
                    explanation: "Use a letter, underscore, or hyphen as the first character."
                  }
                ]
              },
              {
                description: "Spelling or case mismatch between HTML and CSS class names.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "/* HTML: <div class='Button'> */\n.button { color: red; } /* No match because case-sensitive */",
                    explanation: "Class 'Button' does not equal 'button'."
                  },
                  {
                    description: "Correct",
                    code: "/* HTML: <div class='Button'> */\n.Button { color: red; }",
                    explanation: "Ensure exact case match, or adopt lowercase convention for both."
                  }
                ]
              },
              {
                description: "Assuming multiple class selectors separated by spaces are chained (they are descendants).",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".card .featured { border-color: gold; } /* Descendant selector, not chained */",
                    explanation: "This selects .featured elements that are descendants of .card, not elements that have both classes."
                  },
                  {
                    description: "Correct",
                    code: ".card.featured { border-color: gold; }",
                    explanation: "Remove the space to chain classes on the same element."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - Class selectors - https://developer.mozilla.org/en-US/docs/Web/CSS/Class_selectors",
              "W3C Selectors Level 3 - Class selectors - https://www.w3.org/TR/selectors-3/#class-html",
              "CSS Syntax Module Level 3 - Identifiers - https://www.w3.org/TR/css-syntax-3/#identifier"
            ]
          }
        ]
      },
      {
        title: "ID Selector",
        definitions: [
          "Core Definition: An ID selector matches a single, unique element based on its id attribute value. The ID must be unique within the document, and the selector is prefixed with a hash (#). It is the most specific basic selector and should be used sparingly for unique components or anchors.",
          "Technical Definition: Per CSS specification, an ID selector is a simple selector that matches an element with a specific id attribute. It is written as # followed by the ID value. Specificity is (1,0,0), which is significantly higher than class and type selectors. ID values are case-sensitive and must be unique within a document for valid HTML.",
          "Beginner-Friendly Explanation: An ID is like a name tag that only one person in a room can have. In CSS, you write # followed by that name (like #header) to style exactly that one element. You shouldn't give two elements the same ID, because then it's confusing and HTML says it's invalid."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic ID selector.",
                  code: "#main-header {\n  background-color: #333;\n  color: white;\n  padding: 10px;\n}",
                  explanations: [
                    "Targets the element with id='main-header'.",
                    "Applies dark background and white text.",
                    "Only one such element should exist."
                  ]
                },
                {
                  description: "ID with descendant selector.",
                  code: "#sidebar a {\n  text-decoration: none;\n  color: #0066cc;\n}",
                  explanations: [
                    "Targets all <a> elements that are descendants of the element with id='sidebar'.",
                    "The ID part contributes specificity (1,0,0), while the type part adds (0,0,1) for total (1,0,1).",
                    "Allows styling within a unique container."
                  ]
                },
                {
                  description: "ID combined with class for additional specificity.",
                  code: "#submit.button {\n  background-color: green;\n}",
                  explanations: [
                    "Matches an element that has both id='submit' and class='button'.",
                    "Specificity is (1,1,0).",
                    "Not commonly used, but shows chaining."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Styling a unique page header.",
                codeExample: {
                  code: "#page-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-bottom: 2px solid #ccc;\n}\n#page-header .logo {\n  font-size: 24px;\n  font-weight: bold;\n}",
                  explanations: [
                    "Styles the element with id='page-header' as a flex container.",
                    "Nested selector targets .logo elements within that header.",
                    "Demonstrates scoped styling using an ID as root."
                  ]
                },
                outputExample: {
                  outputCode: "A header bar with content spread horizontally, logo text large and bold, and a bottom border.",
                  explanations: [
                    "Flexbox layout applies only to the header element.",
                    "Logo style is scoped to prevent affecting other .logo elements elsewhere."
                  ]
                }
              },
              {
                description: "Overriding with ID specificity.",
                codeExample: {
                  code: ".warning {\n  color: orange;\n}\n#critical-warning {\n  color: red;\n  font-weight: bold;\n}",
                  explanations: [
                    "All elements with class 'warning' get orange text.",
                    "The element with id='critical-warning' also has class 'warning' but gets red bold text due to higher ID specificity.",
                    "This demonstrates how IDs win over classes."
                  ]
                },
                outputExample: {
                  outputCode: "A div with class='warning' and id='critical-warning' appears red and bold, not orange.",
                  explanations: [
                    "Specificity of #critical-warning is (1,0,0) vs .warning (0,1,0).",
                    "Even if the class rule comes later, ID rule overrides."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To style the main navigation bar that appears once per page, e.g., #navbar.",
              "To target a specific modal dialog like #login-modal for unique overlays.",
              "To define anchor points: <h2 id='section1'> and then link with href='#section1'."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using the same ID on multiple elements, causing CSS to apply to all but JavaScript to break.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "<!-- HTML -->\n<div id='main'>First</div>\n<div id='main'>Second</div>\n/* CSS */\n#main { color: red; } /* Both divs get red, but document invalid */",
                    explanation: "IDs must be unique. Browsers may still apply CSS to all, but behavior is undefined and can cause issues with JavaScript and anchors."
                  },
                  {
                    description: "Correct",
                    code: "<!-- HTML -->\n<div class='main'>First</div>\n<div class='main'>Second</div>\n/* CSS */\n.main { color: red; }",
                    explanation: "Use classes for multiple elements; reserve IDs for truly unique elements."
                  }
                ]
              },
              {
                description: "Using an ID selector for a component that appears multiple times (e.g., in a loop).",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "/* In a PHP loop generating cards */\n<div id='card'>...</div>\n<!-- repeated -->\n#card { border: 1px solid #000; } /* Only first may be styled; invalid HTML */",
                    explanation: "Cannot reuse ID. Should use a class like .card."
                  },
                  {
                    description: "Correct",
                    code: "/* In loop */\n<div class='card'>...</div>\n.card { border: 1px solid #000; }",
                    explanation: "Class selector applies to all generated cards."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - ID selectors - https://developer.mozilla.org/en-US/docs/Web/CSS/ID_selectors",
              "W3C Selectors Level 3 - ID selectors - https://www.w3.org/TR/selectors-3/#id-selectors",
              "HTML Living Standard - The id attribute - https://html.spec.whatwg.org/multipage/dom.html#the-id-attribute"
            ]
          }
        ]
      },
    ]
  }
]