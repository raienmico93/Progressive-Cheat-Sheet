// import styled from "styled-components";
import { type Components } from "../../../../components/Documentation"

export const CSSBoxModel: Components[] = [
  {
    title: "CSS Box Model", definitions: [
      "Core Definition: The CSS Box Model is the foundational concept that describes how every element on a web page is represented as a rectangular box. This box consists of four areas: content, padding, border, and margin, which together determine the element's size, spacing, and positioning in the document layout.",
      "Technical Definition: Per the CSS Box Model Module Level 3 specification, each element generates zero or more boxes as described by its display property. Each box has a content area (the element's content), optional padding, a border, and a margin. The dimensions of these areas are controlled by properties like width, height, padding, border, and margin. The total space taken by an element is the sum of its content size, padding, border, and margin, unless box-sizing: border-box is used, which includes padding and border within the specified width/height.",
      "Beginner-Friendly Explanation: Think of every HTML element as a box. Inside the box is the actual content (text, image). Around the content, you can add padding (space inside the box between content and edge). Then there's a border (the edge). Outside the border, there's margin (space between this box and other boxes). Understanding this box helps you control spacing and sizing of elements."
    ], lists: [
      {
        title: "Content Box (Content Area)",definitions: [
          "Core Definition: The content box is the innermost part of the CSS box model, containing the actual content of the element such as text, images, or child elements. Its size is determined by the width and height properties (or auto if not specified).",
          "Technical Definition: The content box is the region where the element's content is rendered. For non-replaced elements, its dimensions are given by the used values of width and height properties, which by default (box-sizing: content-box) set the content box size directly. The content area is bounded by the content edge, inside any padding. For replaced elements (like img), the intrinsic dimensions determine the content size.",
          "Beginner-Friendly Explanation: The content box is the space where your actual text or image sits. When you set width: 200px on a div, you're making the content area 200 pixels wide. Padding and border add extra space outside this area, making the whole element larger unless you use box-sizing: border-box."
        ], sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Setting width and height on a block element.",
                  code: ".box {\n  width: 300px;\n  height: 150px;\n}",
                  explanations: [
                    "The .box element will have a content box 300px wide and 150px tall.",
                    "Padding and border (if any) will be added outside these dimensions, increasing total size unless box-sizing is changed."
                  ]
                },{
                  description: "Content box with auto dimensions.",
                  code: ".box {\n  width: auto;\n  height: auto;\n}",
                  explanations: [
                    "For block-level elements, width auto expands to fill the containing block's content width; height auto fits the content.",
                    "This is the default if not specified."
                  ]
                }
              ]
            }
          },{
            header: "Examples", examples: [
              {
                description: "Basic div with explicit dimensions.",codeExample: {
                  code: "<div class='box' style='width: 200px; height: 100px; background: lightblue;'>Content</div>",
                  explanations: [
                    "Inline style sets width and height on the content box.",
                    "The background only covers the content area (plus padding if present).",
                    "No padding/border, so total size = content size."
                  ]
                },outputExample: {
                  outputCode: "A light blue rectangle 200px wide and 100px tall displaying 'Content'.",
                  explanations: [
                    "The content area is exactly 200x100 pixels."
                  ]
                }
              },
              {
                description: "Content area with padding.",codeExample: {
                  code: ".box {\n  width: 200px;\n  height: 100px;\n  padding: 20px;\n  background: lightgreen;\n}",
                  explanations: [
                    "Content area remains 200x100, but padding adds 20px on each side.",
                    "Total box width = 200 + 20*2 = 240px; total height = 100 + 20*2 = 140px.",
                    "Background extends under padding."
                  ]
                },outputExample: {
                  outputCode: "A light green rectangle that is 240px wide and 140px tall, with the content area only 200x100 in the center.",
                  explanations: [
                    "Padding increases the element's visible box size."
                  ]
                }
              }
            ]
          },{
            header: "Real-World Cases",definitions: [
              "To set the size of a card or container using width and height.",
              "To create a fixed-width layout by specifying widths on content boxes.",
              "To ensure an image scales within a content box using max-width: 100% and height: auto."
            ]
          },
          {
            header: "Common Errors",examples: [
              {
                description: "Expecting width to include padding and border by default.", codeExamples: [
                  {
                    description: "Incorrect assumption",
                    code: ".box { width: 200px; padding: 20px; border: 5px solid; }",
                    explanation: "The total width becomes 200 + 40 + 10 = 250px, not 200px. This can break layout if not accounted for."
                  },{
                    description: "Correct usage",
                    code: ".box { width: 200px; padding: 20px; border: 5px solid; box-sizing: border-box; }",
                    explanation: "With border-box, the total width is 200px, including padding and border."
                  }
                ]
              },{
                description: "Setting height: 100% on an element whose parent height is auto, expecting full height.",codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".parent { height: auto; }\n.child { height: 100%; }",
                    explanation: "Percentage height resolves against parent's explicit height; if parent's height is auto, child height becomes auto, not 100% of viewport."
                  },{
                    description: "Correct",
                    code: ".parent { height: 500px; }\n.child { height: 100%; }",
                    explanation: "Parent must have a definite height for percentage to work."
                  }
                ]
              }
            ]
          },{
            header: "References",references: [
              "MDN Web Docs - The box model - https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/The_box_model",
              "W3C CSS Box Model Module Level 3 - https://www.w3.org/TR/css-box-3/",
              "MDN Web Docs - width - https://developer.mozilla.org/en-US/docs/Web/CSS/width"
            ]
          }
        ]
      },{
        title: "Padding",definitions: [
          "Core Definition: Padding is the space between the content area and the border of an element. It creates internal spacing and is part of the element's background.",
          "Technical Definition: Padding is the area between the content edge and the padding edge. It is defined by the padding-top, padding-right, padding-bottom, padding-left properties, with shorthand padding. Padding values can be lengths or percentages (percentage relative to the width of the containing block). Padding is part of the element's box and is included in the element's background. It does not collapse and cannot be negative.",
          "Beginner-Friendly Explanation: Padding is like the cushion inside a box around the content. If you want your text to not touch the edges of a colored box, you add padding. It creates space inside the element, and the background color covers the padding area too."
        ],sublists: [
          {
            header: "Syntax",syntax: {
              codeExamples: [
                {
                  description: "Shorthand padding with one value (all sides).",
                  code: ".box {\n  padding: 20px;\n}",
                  explanations: ["Sets padding-top, right, bottom, left all to 20px.","Equivalent to padding: 20px 20px 20px 20px;"]
                },{
                  description: "Shorthand with two values (vertical horizontal).",
                  code: ".box {\n  padding: 10px 20px;\n}",
                  explanations: ["Vertical (top/bottom) = 10px, horizontal (left/right) = 20px."]
                },{
                  description: "Shorthand with three values (top horizontal bottom).",
                  code: ".box {\n  padding: 10px 20px 30px;\n}",
                  explanations: ["Top = 10px, left/right = 20px, bottom = 30px."]
                },{
                  description: "Shorthand with four values (top right bottom left).",
                  code: ".box {\n  padding: 10px 15px 20px 25px;\n}",
                  explanations: ["Top = 10px, right = 15px, bottom = 20px, left = 25px (clockwise from top)."]
                }
              ]
            }
          }, {
            header: "Examples", examples: [
              {
                description: "Adding padding to a button.",
                codeExample: {
                  code: ".button {\n  padding: 10px 20px;\n  background-color: #007bff;\n  color: white;\n  border: none;\n  border-radius: 4px;\n}",
                  explanations: [
                    "Creates a button with 10px top/bottom and 20px left/right padding.",
                    "The background color extends into the padding, making the clickable area larger.",
                    "No border; border-radius applies to the outer edge of padding area."
                  ]
                },
                outputExample: {
                  outputCode: "A blue button with text padded inside, total height = content height + 20px, total width = content width + 40px.",
                  explanations: ["Padding enhances the button's appearance and usability."]
                }
              }, {
                description: "Uneven padding for a card.",
                codeExample: {
                  code: ".card {\n  padding: 25px 15px 10px 20px;\n  border: 1px solid #ccc;\n}",
                  explanations: ["Top padding 25px, right 15px, bottom 10px, left 20px.","Creates asymmetric internal spacing for specific design."]
                },
                outputExample: {
                  outputCode: "A bordered box with different spacing on each side of its content.",
                  explanations: ["The four-value shorthand gives precise control."]}
              }
            ]
          }, {
            header: "Real-World Cases", definitions: [
              "To add internal spacing in cards, buttons, and form inputs.",
              "To create a consistent padding scale across a design system.",
              "To ensure text does not touch the border of a container.",
              "To increase the hit area of interactive elements without changing layout."
            ]
          }, {
            header: "Common Errors", examples: [
              {
                description: "Using negative padding.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".box { padding: -10px; }",
                    explanation: "Negative padding is invalid; the declaration is ignored."
                  }, {
                    description: "Correct",
                    code: ".box { padding: 10px; }",
                    explanation: "Use non-negative values."
                  }
                ]
              },{
                description: "Expecting percentage padding to resolve against height.",codeExamples: [
                  {
                    description: "Incorrect assumption",
                    code: ".box { padding-top: 50%; } /* many think it's 50% of height */",
                    explanation: "Percentage padding resolves against the containing block's width, not height. This can create unexpected aspect-ratio effects but is not height-relative."
                  },{
                    description: "Correct understanding",
                    code: ".box { padding-top: 50%; } /* if width is 200px, padding-top will be 100px, regardless of height */",
                    explanation: "Percentages are based on width."
                  }
                ]
              }
            ]
          },{
            header: "References",references: [
              "MDN Web Docs - padding - https://developer.mozilla.org/en-US/docs/Web/CSS/padding",
              "W3C CSS Box Model Module Level 3 - Padding - https://www.w3.org/TR/css-box-3/#padding-physical"
            ]
          }
        ]
      },
      {
        title: "Border",definitions: [
          "Core Definition: The border is the line or area surrounding the padding and content of an element, providing a visible outline or separation from other elements.",
          "Technical Definition: The border is defined by the border-width, border-style, and border-color properties, with shorthand border. It lies between the padding edge and the margin edge. Borders can have different widths, styles (solid, dashed, dotted, etc.), and colors on each side. Border widths cannot be negative. The border area is included in the element's total size (unless box-sizing: border-box). Border styles are required for a border to be visible (except when border-width is 0).",
          "Beginner-Friendly Explanation: A border is like the frame around a picture. You can make it thin or thick, change its color, and choose a style like solid or dashed. Borders help separate elements or emphasize them."
        ],sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Shorthand border with all properties.",
                  code: ".box {\n  border: 2px solid #333;\n}",
                  explanations: ["Sets width 2px, style solid, color #333 on all four sides.","Order: width style color."]
                },
                {
                  description: "Individual side border.",
                  code: ".box {\n  border-top: 3px dashed red;\n  border-bottom: 1px solid blue;\n}",
                  explanations: ["Top border: 3px dashed red.","Bottom border: 1px solid blue.","Left and right borders remain default (none)."]
                },
                {
                  description: "Using border-width, border-style, border-color separately.",
                  code: ".box {\n  border-width: 2px;\n  border-style: solid;\n  border-color: green;\n}",
                  explanations: ["Sets all sides to 2px solid green.","Can be more verbose but allows separate control."]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Adding a simple border to a card.",
                codeExample: {
                  code: ".card {\n  border: 1px solid #ddd;\n  border-radius: 8px;\n  padding: 16px;\n}",
                  explanations: [
                    "Thin gray solid border.",
                    "Rounded corners with border-radius.",
                    "Padding inside the border."
                  ]
                },
                outputExample: {
                  outputCode: "A card with a light gray border, rounded corners, and internal padding.",
                  explanations: ["Border and border-radius enhance visual design."]
                }
              },
              {
                description: "Focus outline using border.",
                codeExample: {
                  code: "input:focus {\n  border: 2px solid #007bff;\n  outline: none;\n}",
                  explanations: ["On focus, input gets a thicker blue border.","Removes default outline to avoid double lines.","Border is used to indicate focus state."]
                },
                outputExample: {
                  outputCode: "When input is focused, it displays a 2px solid blue border.",
                  explanations: ["Border-based focus styling."]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create container outlines for cards, buttons, and forms.",
              "To highlight focused elements for accessibility.",
              "To add decorative separators using border-bottom.",
              "To create image frames with border and border-radius."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Setting border-width without border-style, expecting a visible border.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".box { border-width: 2px; }",
                    explanation: "Default border-style is none, so no border is visible despite width set."
                  },
                  {
                    description: "Correct",
                    code: ".box { border: 2px solid black; }",
                    explanation: "Include style to make border appear."
                  }
                ]
              },
              {
                description: "Using negative border-width.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".box { border-width: -1px; }",
                    explanation: "Negative border widths are invalid."
                  },
                  {
                    description: "Correct",
                    code: ".box { border-width: 1px; }",
                    explanation: "Use non-negative values."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - border - https://developer.mozilla.org/en-US/docs/Web/CSS/border",
              "W3C CSS Box Model Module Level 3 - Border - https://www.w3.org/TR/css-box-3/#border-physical"
            ]
          }
        ]
      },
      {
        title: "Margin",
        definitions: [
          "Core Definition: Margin is the space outside the border of an element, creating distance between the element and adjacent elements.",
          "Technical Definition: Margin is the area outside the border edge, defined by margin-top, margin-right, margin-bottom, margin-left properties with shorthand margin. Margins can be lengths, percentages, or auto. Negative margins are allowed and can pull elements closer or overlap. Vertical margins of adjacent block-level elements can collapse (combine into a single margin). Margins do not have a background and are transparent.",
          "Beginner-Friendly Explanation: Margin is the space outside the border that separates the element from other elements. It's like the gap between two boxes on a table. You can use margin to push elements apart, center a block element with margin: auto, or even pull elements together with negative margins."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Shorthand margin with one value.",
                  code: ".box {\n  margin: 20px;\n}",
                  explanations: ["Sets margin on all sides to 20px."]
                },
                {
                  description: "Two values (vertical horizontal).",
                  code: ".box {\n  margin: 10px 30px;\n}",
                  explanations: ["Top/bottom = 10px, left/right = 30px."]
                },
                {
                  description: "Auto margins for centering.",
                  code: ".box {\n  width: 600px;\n  margin: 0 auto;\n}",
                  explanations: ["Top/bottom margins 0, left/right auto.","Auto left/right margins center the block element within its containing block."]
                },
                {
                  description: "Negative margin.",
                  code: ".box {\n  margin-top: -10px;\n}",
                  explanations: ["Pulls the element upward by 10px, potentially overlapping previous element."]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Spacing between paragraphs using margin.",
                codeExample: {
                  code: "p {\n  margin: 0 0 1em;\n}",
                  explanations: ["Removes top margin, sets bottom margin to 1em for each paragraph.","Creates consistent spacing between paragraphs without extra top gap."]
                },
                outputExample: {
                  outputCode: "Each paragraph has no top margin and 1em bottom margin, so spacing between paragraphs is uniform.",
                  explanations: [
                    "Using only bottom margin avoids margin collapse issues between siblings? Actually bottom margin can collapse with top margin of next if both set; but since next has margin-top 0, the bottom margin remains."
                  ]
                }
              },
              {
                description: "Centering a container.",
                codeExample: {
                  code: ".container {\n  max-width: 800px;\n  margin: 0 auto;\n  padding: 20px;\n}",
                  explanations: [
                    "max-width sets maximum content width; margin auto centers the container.",
                    "When viewport wider than 800px, container centered with equal margins.",
                    "When narrower, margins become 0."
                  ]
                },
                outputExample: {
                  outputCode: "The container is centered horizontally on large screens, full width on small screens.",
                  explanations: ["Auto margins distribute leftover space equally."]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To add spacing between list items, paragraphs, and sections.",
              "To center a fixed-width layout using margin: 0 auto.",
              "To create a card grid with consistent gaps using margin or gap (in flex/grid).",
              "To adjust positioning with negative margins in special layouts."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Unexpected margin collapsing causing less space than expected.",
                codeExamples: [
                  {
                    description: "Incorrect assumption",
                    code: ".parent { margin-bottom: 20px; }\n.child { margin-top: 30px; }",
                    explanation: "The vertical margins of parent and child may collapse; the larger margin (30px) is used, not the sum 50px."
                  },
                  {
                    description: "Correct approach",
                    code: ".parent { margin-bottom: 20px; padding-bottom: 1px; } /* prevents collapse */\n.child { margin-top: 30px; }",
                    explanation: "Adding padding or border to parent prevents margin collapse."
                  }
                ]
              },
              {
                description: "Using margin: auto for vertical centering in normal flow.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".box { height: 200px; margin: auto; }",
                    explanation: "Vertical auto margins do not center in normal flow; the box will stick to top. Use flex or grid for vertical centering."
                  },
                  {
                    description: "Correct",
                    code: ".parent { display: flex; align-items: center; height: 100vh; }\n.box { margin: auto; }",
                    explanation: "In flex container, auto margins can center both axes."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - margin - https://developer.mozilla.org/en-US/docs/Web/CSS/margin",
              "W3C CSS Box Model Module Level 3 - Margin - https://www.w3.org/TR/css-box-3/#margin-physical",
              "MDN Web Docs - Margin collapsing - https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Box_Model/Mastering_margin_collapsing"
            ]
          }
        ]
      },
      {
        title: "Box Sizing (content-box vs border-box)",
        definitions: [
          "Core Definition: The box-sizing property controls how the width and height properties are calculated: whether they apply to the content box only (content-box) or include padding and border (border-box).",
          "Technical Definition: box-sizing defines whether the width and height properties (and min/max) include the padding and border. content-box (default): width/height set the content box size, and padding/border add to total size. border-box: width/height include content, padding, and border; the content box is calculated by subtracting padding and border from the specified dimensions. This is defined in CSS Basic User Interface Module Level 3.",
          "Beginner-Friendly Explanation: Normally, when you set width: 200px, the content area is 200px, and padding/border are added on top, making the element larger. But if you set box-sizing: border-box, the whole element including padding and border will be 200px, so the content area shrinks to make room. Many developers prefer border-box because it's more intuitive—the size you set is what you get."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Default content-box.",
                  code: ".box {\n  box-sizing: content-box;\n  width: 200px;\n  padding: 20px;\n  border: 5px solid;\n}",
                  explanations: [
                    "Total width = 200 + 40 + 10 = 250px.",
                    "Content area remains 200px."
                  ]
                },
                {
                  description: "border-box.",
                  code: ".box {\n  box-sizing: border-box;\n  width: 200px;\n  padding: 20px;\n  border: 5px solid;\n}",
                  explanations: [
                    "Total width = 200px (includes padding and border).",
                    "Content area = 200 - 40 - 10 = 150px."
                  ]
                },
                {
                  description: "Global border-box reset.",
                  code: "*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}",
                  explanations: [
                    "Applies border-box to all elements and pseudo-elements.",
                    "Common practice in modern CSS."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Comparison of content-box vs border-box.",
                codeExample: {
                  code: ".content-box {\n  box-sizing: content-box;\n  width: 200px;\n  padding: 20px;\n  border: 5px solid;\n}\n.border-box {\n  box-sizing: border-box;\n  width: 200px;\n  padding: 20px;\n  border: 5px solid;\n}",
                  explanations: [
                    "Both have width 200px, padding 20px, border 5px.",
                    "content-box total width = 250px.",
                    "border-box total width = 200px; content area = 150px."
                  ]
                },
                outputExample: {
                  outputCode: "Two boxes: first is visibly wider (250px) than the second (200px) despite same width property.",
                  explanations: [
                    "box-sizing changes the meaning of width."
                  ]
                }
              },
              {
                description: "Using border-box for a grid layout.",
                codeExample: {
                  code: ".grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}\n.grid-item {\n  box-sizing: border-box;\n  padding: 20px;\n  border: 1px solid #ccc;\n}",
                  explanations: [
                    "Grid items with border-box ensure padding and border are included within their track size.",
                    "Prevents overflow from padding/border."
                  ]
                },
                outputExample: {
                  outputCode: "The grid items fit neatly within their columns without exceeding the track width.",
                  explanations: [
                    "border-box helps maintain layout integrity."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create predictable layouts where element width includes padding and border.",
              "To use padding on buttons without changing overall width.",
              "To build responsive grids where items don't overflow due to borders.",
              "To simplify calculations in design systems with consistent box sizing."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Forgetting to apply border-box globally, causing inconsistent sizing.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".card { width: 300px; padding: 20px; border: 1px solid; }",
                    explanation: "The card's total width becomes 342px, possibly breaking layout if expecting 300px."
                  },
                  {
                    description: "Correct",
                    code: "* { box-sizing: border-box; }\n.card { width: 300px; padding: 20px; border: 1px solid; }",
                    explanation: "With global border-box, card total width is 300px."
                  }
                ]
              },
              {
                description: "Using box-sizing: border-box but forgetting that margin still adds outside.",
                codeExamples: [
                  {
                    description: "Incorrect assumption",
                    code: ".box { box-sizing: border-box; width: 200px; margin: 20px; }",
                    explanation: "Total footprint = 200px (box) + 40px (margin left/right) = 240px. Margin is not included."
                  },
                  {
                    description: "Correct understanding",
                    code: ".box { box-sizing: border-box; width: 200px; margin: 20px; }",
                    explanation: "The box itself is 200px wide, but the space it occupies including margin is 240px."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - box-sizing - https://developer.mozilla.org/en-US/docs/Web/CSS/box-sizing",
              "W3C CSS Basic User Interface Module Level 3 - box-sizing - https://www.w3.org/TR/css-ui-3/#box-sizing"
            ]
          }
        ]
      }
    ]
  }
]