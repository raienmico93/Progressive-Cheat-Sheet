import { type Components } from "../../../../components/Documentation"

export const CSSGrid: Components[] = [
  {
    title: "CSS Grid",
    definitions: [
      "Core Definition: CSS Grid Layout is a two-dimensional layout system for the web. It allows developers to create complex grid-based layouts with rows and columns, controlling the sizing, alignment, and placement of items in both dimensions simultaneously.",
      "Technical Definition: The CSS Grid Layout Module Level 1 defines a grid container (an element with display: grid or inline-grid) that establishes a grid formatting context. Direct children become grid items. The grid is defined by grid tracks (rows and columns) created with properties like grid-template-columns, grid-template-rows, and grid-template-areas. Items can be placed explicitly using grid-line numbers or named areas, or automatically using auto-placement. The system supports alignment, gaps, and flexible track sizing with functions like fr, minmax(), and repeat().",
      "Beginner-Friendly Explanation: CSS Grid is like a table layout, but more powerful and flexible. You define a grid on a parent element, specifying how many columns and rows you want. Then you can place child elements into the grid cells, span them across multiple cells, and control how they align. It's perfect for building entire page layouts, card grids, or any structure that requires precise control over both rows and columns."
    ],
    lists: [
      {
        title: "Display: Grid (Grid Container)",
        definitions: [
          "Core Definition: The display: grid property transforms an element into a grid container, establishing a grid formatting context for its direct children (grid items).",
          "Technical Definition: Per CSS Grid Layout Module Level 1, setting display to grid or inline-grid creates a grid container. The container's children become grid items, and the container establishes a grid with initially no explicit tracks (they can be defined later). The container itself is a block-level (grid) or inline-level (inline-grid) box. All direct children participate in grid layout, except those with position: absolute or fixed, which are taken out of flow.",
          "Beginner-Friendly Explanation: To start using CSS Grid, you set a parent element's display to grid. That parent becomes the \"grid container,\" and its direct children become grid items that you can arrange into rows and columns. It's like activating a two-dimensional layout engine on that container."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic grid container.",
                  code: ".container {\n  display: grid;\n}",
                  explanations: [
                    "The .container element becomes a block-level grid container.",
                    "Its direct children become grid items and are placed in a single column by default (auto rows).",
                    "The container takes full width like a block element."
                  ]
                },
                {
                  description: "Inline grid container.",
                  code: ".container {\n  display: inline-grid;\n}",
                  explanations: [
                    "Behaves like inline-level, so it only takes as much width as needed.",
                    "Useful for a grid container that should sit inline with other content."
                  ]
                },
                {
                  description: "Grid container with explicit tracks.",
                  code: ".container {\n  display: grid;\n  grid-template-columns: 100px 1fr;\n  grid-template-rows: auto;\n}",
                  explanations: [
                    "Sets two columns: first 100px, second flexible (1fr).",
                    "Rows auto-sized based on content.",
                    "Now grid items are laid out in a 2-column grid."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Basic grid with two columns.",
                codeExample: {
                  code: "<div class='grid-container'>\n  <div class='item'>1</div>\n  <div class='item'>2</div>\n  <div class='item'>3</div>\n</div>\n\n<style>\n.grid-container {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 10px;\n}\n.item {\n  background: #ccc;\n  padding: 20px;\n}\n</style>",
                  explanations: [
                    "The container with display: grid and two equal columns (1fr 1fr).",
                    "Three items are placed: first two in first row, third in second row left column.",
                    "Gap adds spacing between rows and columns."
                  ]
                },
                outputExample: {
                  outputCode: "Two columns of equal width, with items 1 and 2 in the first row, item 3 in the second row's first cell, leaving an empty second cell.",
                  explanations: [
                    "Grid places items in order, filling row by row.",
                    "The empty cell occurs because there are only three items and two columns, so the second row has one empty spot."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create a page layout with header, sidebar, main content, and footer.",
              "To build a responsive card grid where items automatically flow into columns.",
              "To define a dashboard layout with multiple panels arranged in a grid."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Forgetting to set display: grid, so items remain block-level and stack vertically.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".parent { /* no display: grid */ }\n.child { margin: 5px; }",
                    explanation: "The children are block elements and will not use grid layout."
                  },
                  {
                    description: "Correct",
                    code: ".parent {\n  display: grid;\n}\n.child { margin: 5px; }",
                    explanation: "Set display: grid to activate grid layout."
                  }
                ]
              },
              {
                description: "Trying to use grid properties on non-grid containers, which have no effect.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".not-grid {\n  grid-template-columns: 100px 100px; /* does nothing */\n}",
                    explanation: "grid-template-columns only works on grid containers."
                  },
                  {
                    description: "Correct",
                    code: ".grid {\n  display: grid;\n  grid-template-columns: 100px 100px;\n}",
                    explanation: "Ensure the element is a grid container before using grid properties."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - Basic concepts of grid layout - https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout/Basic_Concepts_of_Grid_Layout",
              "W3C CSS Grid Layout Module Level 1 - https://www.w3.org/TR/css-grid-1/",
              "Can I use CSS Grid - https://caniuse.com/css-grid"
            ]
          }
        ]
      },
      {
        title: "grid-template-columns and grid-template-rows",
        definitions: [
          "Core Definition: The grid-template-columns and grid-template-rows properties define the line names and track sizing functions for the grid's columns and rows, creating an explicit grid structure.",
          "Technical Definition: These properties specify the track list for the grid container. Each value in the space-separated list defines a track; values can be lengths, percentages, fr units, minmax(), auto, or fit-content(). Lines between tracks can be named by putting line names in square brackets before/after track sizes. The number of tracks determines the explicit grid's column and row counts.",
          "Beginner-Friendly Explanation: These properties let you set how many columns and rows your grid has, and how wide or tall each one should be. For example, grid-template-columns: 200px 1fr 1fr creates three columns: the first is 200 pixels wide, the second and third share the remaining space equally. You can also name the lines between tracks for easier item placement."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic three-column layout.",
                  code: ".container {\n  display: grid;\n  grid-template-columns: 200px 1fr 1fr;\n}",
                  explanations: [
                    "Defines three columns: 200px, then two flexible columns that share remaining space equally.",
                    "Rows are not explicitly defined, so they will be auto-sized based on content."
                  ]
                },
                {
                  description: "Using repeat() and minmax().",
                  code: ".container {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(100px, 1fr));\n}",
                  explanations: [
                    "Creates four columns, each at least 100px and flexible up to equal share of remaining space.",
                    "repeat() simplifies writing repeated track sizes."
                  ]
                },
                {
                  description: "Named grid lines.",
                  code: ".container {\n  display: grid;\n  grid-template-columns: [main-start] 1fr [content-start] 2fr [content-end] 1fr [main-end];\n  grid-template-rows: [header] auto [body] 1fr [footer] auto;\n}",
                  explanations: [
                    "Assigns names to specific lines for later placement with grid-column and grid-row.",
                    "Makes code more readable and maintainable."
                  ]
                }
              ],
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Responsive card grid using auto-fit.",
                codeExample: {
                  code: ".card-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 20px;\n}",
                  explanations: [
                    "auto-fit automatically determines the number of columns based on container width, each at least 200px.",
                    "minmax(200px, 1fr) ensures columns are at least 200px and can grow equally.",
                    "This creates a responsive grid without media queries."
                  ]
                },
                outputExample: {
                  outputCode: "The grid shows as many columns as fit, each at least 200px, stretching to fill the container.",
                  explanations: [
                    "The number of columns changes with viewport width; cards reflow automatically."
                  ]
                }
              },
              {
                description: "Fixed sidebar with flexible main area.",
                codeExample: {
                  code: ".layout {\n  display: grid;\n  grid-template-columns: 250px 1fr;\n  grid-template-rows: auto 1fr auto;\n}",
                  explanations: [
                    "Two columns: sidebar 250px, main 1fr.",
                    "Three rows: header auto, content 1fr, footer auto.",
                    "Common page layout pattern."
                  ]
                },
                outputExample: {
                  outputCode: "A layout with a fixed-width left sidebar, flexible main content, and header/footer rows that size to their content.",
                  explanations: ["The grid provides a two-dimensional structure."]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create a multi-column responsive gallery where items adjust width automatically.",
              "To define a page skeleton with header, sidebar, content, and footer.",
              "To build a dashboard with fixed and flexible panels."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using invalid track size values, causing the declaration to be ignored.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".container { grid-template-columns: 100 200; } /* missing units */",
                    explanation: "Length values require units like px, em, %, fr. '100' is invalid."
                  },
                  {
                    description: "Correct",
                    code: ".container { grid-template-columns: 100px 200px; }",
                    explanation: "Provide valid units."
                  }
                ]
              },
              {
                description: "Misunderstanding fr unit when combined with fixed tracks.",
                codeExamples: [
                  {
                    description: "Incorrect expectation",
                    code: ".container { grid-template-columns: 200px 1fr 2fr; }",
                    explanation: "The fr tracks share the remaining space after 200px is subtracted, but not in a 1:2 ratio of total container; only remaining space is divided proportionally."
                  },
                  {
                    description: "Correct understanding",
                    code: ".container { grid-template-columns: 200px 1fr 2fr; }",
                    explanation: "The remaining space is divided into 3 parts: second column gets 1 part, third gets 2 parts."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - grid-template-columns - https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-columns",
              "MDN Web Docs - grid-template-rows - https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-rows",
              "W3C CSS Grid Layout Module Level 1 - Track Sizing - https://www.w3.org/TR/css-grid-1/#track-sizing"
            ]
          }
        ]
      },
      {
        title: "grid-template-areas",
        definitions: [
          "Core Definition: The grid-template-areas property defines named grid areas by referencing the names of grid items (via their grid-area property) and creating a visual template of the grid layout using strings of area names.",
          "Technical Definition: This property specifies named grid areas by providing a sequence of strings, each string representing a row, and each word in the string representing a cell. Cells with the same name form a named area. Periods (.) denote empty cells. The number of columns in the template is determined by the number of words in each string, which must be consistent across rows. The area names must correspond to the grid-area property values of items.",
          "Beginner-Friendly Explanation: With grid-template-areas, you can visually design your grid layout using text. You write out the names of areas row by row, like a simple ASCII diagram. For example:\n\"header header header\"\n\"sidebar content content\"\n\"footer footer footer\"\nThis creates a grid with a header spanning all columns, a sidebar and content area, and a footer spanning all columns. You then assign each item to an area name using grid-area."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic page layout with grid-template-areas.",
                  code: ".container {\n  display: grid;\n  grid-template-areas:\n    \"header header header\"\n    \"sidebar main main\"\n    \"footer footer footer\";\n}\n.header { grid-area: header; }\n.sidebar { grid-area: sidebar; }\n.main { grid-area: main; }\n.footer { grid-area: footer; }",
                  explanations: [
                    "The template defines a 3-column layout with 3 rows.",
                    "Header and footer span all three columns.",
                    "Sidebar and main areas are in the middle row.",
                    "Each item is assigned to an area using grid-area."
                  ]
                },
                {
                  description: "Template with empty cells.",
                  code: ".container {\n  display: grid;\n  grid-template-areas:\n    \"a . b\"\n    \"c d d\";\n}",
                  explanations: [
                    "The period creates an empty cell in the first row, second column.",
                    "Area d spans two columns in the second row."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Responsive layout using grid-template-areas with media query.",
                codeExample: {
                  code: ".container {\n  display: grid;\n  grid-template-areas:\n    \"header\"\n    \"sidebar\"\n    \"main\"\n    \"footer\";\n}\n@media (min-width: 768px) {\n  .container {\n    grid-template-areas:\n      \"header header\"\n      \"sidebar main\"\n      \"footer footer\";\n    grid-template-columns: 200px 1fr;\n  }\n}",
                  explanations: [
                    "Mobile: single column, stacked areas.",
                    "Tablet/desktop: two columns with sidebar and main side by side.",
                    "The same area names are reused; only the template changes."
                  ]
                },
                outputExample: {
                  outputCode: "On small screens, areas stack vertically; on larger screens, header spans two columns, sidebar is fixed width, main flexible, footer spans two columns.",
                  explanations: [
                    "grid-template-areas makes responsive redefinition intuitive."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To define a standard page layout (header, nav, content, sidebar, footer).",
              "To create a dashboard with named panels that can be rearranged via media queries.",
              "To build a complex application shell with multiple regions."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Inconsistent number of columns in template strings.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "grid-template-areas:\n  \"a b c\"\n  \"d e\";",
                    explanation: "Row 1 has 3 columns, row 2 has 2; invalid, the declaration is ignored."
                  },
                  {
                    description: "Correct",
                    code: "grid-template-areas:\n  \"a b c\"\n  \"d e c\";",
                    explanation: "All rows must have the same number of words."
                  }
                ]
              },
              {
                description: "Using an area name not assigned to any item (or typo).",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "grid-template-areas: \"header main\";\n.item { grid-area: hedder; }",
                    explanation: "The item's grid-area name 'hedder' does not match any area name, so it won't be placed there."
                  },
                  {
                    description: "Correct",
                    code: "grid-template-areas: \"header main\";\n.item { grid-area: header; }",
                    explanation: "Ensure area names match exactly."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - grid-template-areas - https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-areas",
              "W3C CSS Grid Layout Module Level 1 - Named Areas - https://www.w3.org/TR/css-grid-1/#named-areas"
            ]
          }
        ]
      },
      {
        title: "Grid Gap (gap, row-gap, column-gap)",
        definitions: [
          "Core Definition: The gap property (and its sub-properties row-gap and column-gap) sets the gutters between grid rows and columns, providing consistent spacing between grid items without affecting the outer edges of the grid container.",
          "Technical Definition: In CSS Grid, gap, row-gap, and column-gap apply to grid containers. The gap property is a shorthand for row-gap and column-gap, setting the size of the gutters between rows and columns. Values can be lengths or percentages (percentages resolve against the container's content box). It does not add space at the start or end of the grid, only between tracks. It is part of CSS Box Alignment Module Level 3.",
          "Beginner-Friendly Explanation: gap is a simple way to add space between grid items. Instead of adding margins to each item and then removing them from the edges, you just set gap: 20px on the grid container, and all items get a 20px gap between them, both horizontally and vertically. row-gap controls vertical spacing, column-gap controls horizontal spacing."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Uniform gap.",
                  code: ".container {\n  display: grid;\n  gap: 20px;\n}",
                  explanations: [
                    "Sets both row-gap and column-gap to 20px.",
                    "Items have 20px space between them in both axes."
                  ]
                },
                {
                  description: "Different row and column gaps.",
                  code: ".container {\n  display: grid;\n  gap: 10px 20px;\n}",
                  explanations: [
                    "row-gap: 10px; column-gap: 20px.",
                    "Vertical gaps 10px, horizontal gaps 20px."
                  ]
                },
                {
                  description: "Separate row-gap and column-gap.",
                  code: ".container {\n  display: grid;\n  row-gap: 15px;\n  column-gap: 25px;\n}",
                  explanations: [
                    "Equivalent to gap: 15px 25px;",
                    "Useful when setting individually."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Card grid with gap.",
                codeExample: {
                  code: ".card-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}",
                  explanations: [
                    "Cards have 16px gap between them in all directions.",
                    "No need for margin tricks."
                  ]
                },
                outputExample: {
                  outputCode: "Three columns with 16px gaps between columns and rows.",
                  explanations: [
                    "Gap adds spacing only between items, not on edges."
                  ]
                }
              },
              {
                description: "Dashboard with different row and column gaps.",
                codeExample: {
                  code: ".dashboard {\n  display: grid;\n  grid-template-columns: 200px 1fr 1fr;\n  grid-template-rows: auto;\n  row-gap: 20px;\n  column-gap: 10px;\n}",
                  explanations: [
                    "Larger vertical gaps than horizontal for better separation of rows.",
                    "Common in dashboards."
                  ]
                },
                outputExample: {
                  outputCode: "Rows have 20px spacing, columns have 10px spacing.",
                  explanations: [
                    "Custom gap control improves visual hierarchy."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create a simple responsive card grid with consistent spacing.",
              "To space dashboard panels without extra margins.",
              "To add gutters between rows and columns in a complex layout."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using gap on non-grid containers where it has no effect.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".block { gap: 10px; } /* not grid/flex */",
                    explanation: "gap only works on grid and flex containers; on block it does nothing."
                  },
                  {
                    description: "Correct",
                    code: ".grid { display: grid; gap: 10px; }",
                    explanation: "Use on grid container."
                  }
                ]
              },
              {
                description: "Expecting gap to add space around container edges; it only adds between items.",
                codeExamples: [
                  {
                    description: "Incorrect assumption",
                    code: ".container { gap: 20px; padding: 0; } /* expecting outer spacing */",
                    explanation: "Gap does not add space at container's start/end; use padding for outer spacing."
                  },
                  {
                    description: "Correct usage",
                    code: ".container { gap: 20px; padding: 20px; }",
                    explanation: "Combine gap for between items and padding for outer spacing."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - gap - https://developer.mozilla.org/en-US/docs/Web/CSS/gap",
              "W3C CSS Box Alignment Module Level 3 - gap properties - https://www.w3.org/TR/css-align-3/#gap-shorthand"
            ]
          }
        ]
      },
      {
        title: "Grid Lines and Placement (grid-column, grid-row)",
        definitions: [
          "Core Definition: Grid lines are the horizontal and vertical dividing lines that create the structure of the grid. The grid-column and grid-row properties allow grid items to be placed by specifying which lines they start and end at.",
          "Technical Definition: In CSS Grid, each grid line has an index (starting at 1) and optionally a custom name. The grid-column property is shorthand for grid-column-start and grid-column-end; grid-row similarly. Values can be line numbers, line names, span keywords, or auto. The item is placed from the start line to the end line, spanning across tracks. Negative numbers count from the end. The span keyword indicates how many tracks to span.",
          "Beginner-Friendly Explanation: Imagine your grid has lines like a spreadsheet: column lines are numbered 1,2,3 from left to right, and row lines from top to bottom. You can tell an item \"start at column line 2 and end at column line 4\" using grid-column: 2 / 4. That item will occupy columns 2 and 3. You can also name lines for easier reference."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic placement by line numbers.",
                  code: ".item {\n  grid-column: 2 / 4;\n  grid-row: 1 / 3;\n}",
                  explanations: [
                    "Item starts at column line 2, ends at column line 4 (spans columns 2 and 3).",
                    "Starts at row line 1, ends at row line 3 (spans rows 1 and 2)."
                  ]
                },
                {
                  description: "Using span keyword.",
                  code: ".item {\n  grid-column: 1 / span 2;\n  grid-row: 3;\n}",
                  explanations: [
                    "Item starts at column line 1 and spans 2 columns (covers columns 1 and 2).",
                    "Row: placed at row line 3 (auto-placement may adjust).",
                    "span makes it easier to specify length without knowing end line."
                  ]
                },
                {
                  description: "Using negative line numbers.",
                  code: ".item {\n  grid-column: 1 / -1;\n}",
                  explanations: [
                    "From first line to last line, spanning all columns.",
                    "Common for full-width elements."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Creating a grid item that spans full width.",
                codeExample: {
                  code: ".container {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n}\n.full-width {\n  grid-column: 1 / -1;\n}",
                  explanations: [
                    "The item with class 'full-width' spans all four columns.",
                    "1 / -1 means from first to last line.",
                    "Often used for headers or separators."
                  ]
                },
                outputExample: {
                  outputCode: "The full-width item occupies the entire row, while other items fill the remaining cells.",
                  explanations: [
                    "Negative line numbers simplify spanning all tracks."
                  ]
                }
              },
              {
                description: "Overlapping items using explicit placement.",
                codeExample: {
                  code: ".container {\n  display: grid;\n  grid-template-columns: 200px 200px;\n  grid-template-rows: 200px 200px;\n}\n.item-a {\n  grid-column: 1 / 3;\n  grid-row: 1 / 2;\n}\n.item-b {\n  grid-column: 2 / 3;\n  grid-row: 1 / 3;\n}",
                  explanations: [
                    "Item A spans both columns in first row.",
                    "Item B starts at column 2, row 1, spans to row 3 (two rows) overlapping part of A.",
                    "This creates layered effect."
                  ]
                },
                outputExample: {
                  outputCode: "Two items overlap; item B is on top if later in DOM or if z-index set higher.",
                  explanations: [
                    "Overlap is possible and useful for certain designs."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To make a header or footer span all columns.",
              "To create a featured item that is larger than others in a gallery.",
              "To build a complex dashboard where widgets occupy specific grid cells.",
              "To overlap decorative elements with content."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Forgetting that line numbers start at 1, not 0.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".item { grid-column: 0 / 2; }",
                    explanation: "There is no line 0; the first line is 1. This may be invalid or resolved as auto."
                  },
                  {
                    description: "Correct",
                    code: ".item { grid-column: 1 / 3; }",
                    explanation: "Use 1-based line numbers."
                  }
                ]
              },
              {
                description: "Specifying end line less than start line without realizing they are swapped.",
                codeExamples: [
                  {
                    description: "Incorrect assumption",
                    code: ".item { grid-column: 3 / 1; }",
                    explanation: "The values are swapped automatically, so it becomes 1 / 3. This may be intended but can cause confusion."
                  },
                  {
                    description: "Better clarity",
                    code: ".item { grid-column: 1 / 3; }",
                    explanation: "Write in ascending order for clarity."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - Grid layout using line-based placement - https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout/Line-based_Placement_with_CSS_Grid",
              "W3C CSS Grid Layout Module Level 1 - Placement - https://www.w3.org/TR/css-grid-1/#placement"
            ]
          }
        ]
      },
      {
        title: "grid-area (as shorthand and named areas)",
        definitions: [
          "Core Definition: The grid-area property is a shorthand for grid-row-start, grid-column-start, grid-row-end, and grid-column-end. It can also be used to assign a grid item to a named area defined in grid-template-areas.",
          "Technical Definition: grid-area can be specified as four line values separated by slashes (grid-row-start / grid-column-start / grid-row-end / grid-column-end) or as a single custom identifier that matches a named area in grid-template-areas. If used as a custom identifier, it assigns the item to that named area. As a shorthand, it sets the item's placement using line numbers or names.",
          "Beginner-Friendly Explanation: grid-area can do two things: either give an item a name that matches a grid-template-areas entry, or specify exactly where the item should go using four numbers/names for the grid lines. For example, grid-area: 1 / 1 / 3 / 4 means start at row 1, column 1, end at row 3, column 4. Or grid-area: header means \"this item goes into the 'header' area of the template\"."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Assigning to a named area.",
                  code: ".container {\n  display: grid;\n  grid-template-areas: \"header header\" \"main sidebar\" \"footer footer\";\n}\n.header { grid-area: header; }\n.main { grid-area: main; }\n.sidebar { grid-area: sidebar; }\n.footer { grid-area: footer; }",
                  explanations: [
                    "Each item is assigned to a named area using grid-area with the area name.",
                    "The template defines where each area is located."
                  ]
                },
                {
                  description: "Shorthand for line-based placement.",
                  code: ".item {\n  grid-area: 1 / 2 / 3 / 4;\n}",
                  explanations: [
                    "Row start line 1, column start line 2, row end line 3, column end line 4.",
                    "Equivalent to grid-row: 1 / 3; grid-column: 2 / 4;"
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Using grid-area with named areas for a responsive layout.",
                codeExample: {
                  code: ".container {\n  display: grid;\n  grid-template-areas:\n    \"header header\"\n    \"nav main\"\n    \"footer footer\";\n}\n@media (max-width: 600px) {\n  .container {\n    grid-template-areas:\n      \"header\"\n      \"nav\"\n      \"main\"\n      \"footer\";\n  }\n}\n.header { grid-area: header; }\n.nav { grid-area: nav; }\n.main { grid-area: main; }\n.footer { grid-area: footer; }",
                  explanations: [
                    "Items are assigned once with grid-area; only the template changes for responsive behavior.",
                    "Clean and maintainable."
                  ]
                },
                outputExample: {
                  outputCode: "On desktop, header spans two columns, nav and main side by side, footer spans two columns. On mobile, stacked vertically.",
                  explanations: [
                    "The same grid-area names are reused."
                  ]
                }
              },
              {
                description: "Using grid-area as full placement shorthand.",
                codeExample: {
                  code: ".item {\n  grid-area: 2 / 3 / 4 / 5;\n}",
                  explanations: [
                    "Item placed from row line 2 to 4, column line 3 to 5.",
                    "Spans 2 rows and 2 columns."
                  ]
                },
                outputExample: {
                  outputCode: "The item occupies cells in rows 2-3 and columns 3-4.",
                  explanations: [
                    "Concise placement."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To assign semantic areas in a page layout and easily rearrange them responsively.",
              "To place a specific item at a fixed grid location with one line of code.",
              "To combine with grid-template-areas for complex dashboard layouts."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Mismatched area name between grid-template-areas and grid-area.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: "grid-template-areas: \"header\";\n.item { grid-area: heading; }",
                    explanation: "The area is named 'header', but item uses 'heading', so it won't be placed there."
                  },
                  {
                    description: "Correct",
                    code: "grid-template-areas: \"header\";\n.item { grid-area: header; }",
                    explanation: "Ensure names match exactly."
                  }
                ]
              },
              {
                description: "Using four-value syntax with fewer than four values, expecting defaults.",
                codeExamples: [
                  {
                    description: "Incorrect assumption",
                    code: ".item { grid-area: 1 / 2; }",
                    explanation: "This sets grid-row-start: 1, grid-column-start: 2, and the end values are auto. It may not produce the intended span."
                  },
                  {
                    description: "Correct",
                    code: ".item { grid-area: 1 / 2 / 2 / 3; }",
                    explanation: "Specify all four values for full control."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - grid-area - https://developer.mozilla.org/en-US/docs/Web/CSS/grid-area",
              "W3C CSS Grid Layout Module Level 1 - grid-area property - https://www.w3.org/TR/css-grid-1/#propdef-grid-area"
            ]
          }
        ]
      },
      {
        title: "Justify Items and Align Items",
        definitions: [
          "Core Definition: The justify-items and align-items properties align grid items along the inline (row) and block (column) axes respectively within their grid areas.",
          "Technical Definition: justify-items applies to the grid container and aligns grid items along the inline axis within their grid area. align-items aligns along the block axis. Values include: stretch (default), start, end, center. The items are aligned within their individual grid areas, not the whole container. These properties set the default for all items; individual items can override with justify-self and align-self.",
          "Beginner-Friendly Explanation: These properties control how each item is positioned inside its own cell. For example, if a cell is larger than its content, justify-items: center will horizontally center the content, and align-items: center will vertically center it. The default is stretch, meaning items expand to fill their cell."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Centering all items in their areas.",
                  code: ".container {\n  display: grid;\n  justify-items: center;\n  align-items: center;\n}",
                  explanations: [
                    "All grid items are centered horizontally and vertically within their cells.",
                    "Common for card layouts with variable content height."
                  ]
                },
                {
                  description: "Stretch (default).",
                  code: ".container {\n  display: grid;\n  justify-items: stretch;\n  align-items: stretch;\n}",
                  explanations: [
                    "Items stretch to fill the full width and height of their grid area.",
                    "Useful for equal-height columns."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Centering a single item in a grid cell.",
                codeExample: {
                  code: ".grid {\n  display: grid;\n  grid-template-columns: 300px;\n  grid-template-rows: 300px;\n  justify-items: center;\n  align-items: center;\n}\n.item {\n  width: 100px;\n  height: 100px;\n}",
                  explanations: [
                    "The cell is 300x300, item is 100x100, centered both horizontally and vertically."
                  ]
                },
                outputExample: {
                  outputCode: "The small item appears in the center of the large cell.",
                  explanations: [
                    "justify-items and align-items center it."
                  ]
                }
              },
              {
                description: "Top-aligning items while stretching horizontally.",
                codeExample: {
                  code: ".container {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  justify-items: stretch;\n  align-items: start;\n}",
                  explanations: [
                    "Items fill column width but align to the top of their cells.",
                    "Useful for card grids where cards have different heights."
                  ]
                },
                outputExample: {
                  outputCode: "All items are full column width but have varying heights aligned to top.",
                  explanations: [
                    "align-items: start prevents stretching vertically."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To center content within grid cells, like buttons or icons.",
              "To align items to the top of cards while allowing them to have different heights.",
              "To create equal-height columns by stretching items."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Confusing justify-items with justify-content.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".container { justify-items: space-between; }",
                    explanation: "space-between is valid for justify-content, not justify-items. justify-items only accepts start, end, center, stretch."
                  },
                  {
                    description: "Correct",
                    code: ".container { justify-content: space-between; }",
                    explanation: "Use justify-content for aligning the grid tracks within the container."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - justify-items - https://developer.mozilla.org/en-US/docs/Web/CSS/justify-items",
              "MDN Web Docs - align-items - https://developer.mozilla.org/en-US/docs/Web/CSS/align-items",
              "W3C CSS Grid Layout Module Level 1 - Alignment - https://www.w3.org/TR/css-grid-1/#alignment"
            ]
          }
        ]
      },
      {
        title: "Justify Content and Align Content",
        definitions: [
          "Core Definition: The justify-content and align-content properties align the grid tracks themselves within the grid container when the total size of the tracks is less than the container size.",
          "Technical Definition: justify-content aligns the grid along the inline axis; align-content aligns along the block axis. They apply when the grid is smaller than the container. Values include: start, end, center, stretch, space-between, space-around, space-evenly. For a grid with fixed track sizes, these distribute the leftover space. For flexible tracks (fr), they may have no effect because tracks fill the container.",
          "Beginner-Friendly Explanation: These properties control the position of the whole grid inside its container. If your grid columns are fixed and don't fill the full width, justify-content: center will center the whole grid horizontally. align-content does the same vertically. It's like aligning a smaller box inside a bigger box."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Centering a fixed grid.",
                  code: ".container {\n  display: grid;\n  grid-template-columns: 200px 200px;\n  justify-content: center;\n  align-content: center;\n  height: 100vh;\n}",
                  explanations: [
                    "Two fixed columns total 400px; if container wider, the columns are centered horizontally.",
                    "Height 100vh with align-content center centers the rows vertically."
                  ]
                },
                {
                  description: "Space between tracks.",
                  code: ".container {\n  display: grid;\n  grid-template-columns: repeat(4, 150px);\n  justify-content: space-between;\n}",
                  explanations: [
                    "Four fixed columns; extra space distributed equally between columns, first at start, last at end."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Centering a small grid in the viewport.",
                codeExample: {
                  code: ".container {\n  display: grid;\n  grid-template-columns: 300px;\n  grid-template-rows: 200px;\n  justify-content: center;\n  align-content: center;\n  height: 100vh;\n}",
                  explanations: [
                    "A single-column grid 300px wide, centered horizontally and vertically in the viewport.",
                    "Common for login forms or modals."
                  ]
                },
                outputExample: {
                  outputCode: "The grid appears in the center of the screen.",
                  explanations: [
                    "justify-content and align-content center the grid container's content."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To center a fixed-width layout horizontally.",
              "To distribute columns evenly when the grid is narrower than the container.",
              "To vertically center a grid of fixed height within a taller container."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using justify-content on a grid where tracks use fr, expecting it to center them.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".container { grid-template-columns: 1fr 1fr; justify-content: center; }",
                    explanation: "The fr columns expand to fill the container, so there is no extra space; justify-content has no visible effect."
                  },
                  {
                    description: "Correct",
                    code: ".container { grid-template-columns: 200px 200px; justify-content: center; }",
                    explanation: "Use fixed track sizes to create free space for alignment."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - justify-content - https://developer.mozilla.org/en-US/docs/Web/CSS/justify-content",
              "MDN Web Docs - align-content - https://developer.mozilla.org/en-US/docs/Web/CSS/align-content",
              "W3C CSS Grid Layout Module Level 1 - Alignment - https://www.w3.org/TR/css-grid-1/#alignment"
            ]
          }
        ]
      },
      {
        title: "Grid Auto Flow (grid-auto-flow, grid-auto-rows, grid-auto-columns)",
        definitions: [
          "Core Definition: The grid-auto-flow property controls how auto-placed grid items are inserted into the grid. The grid-auto-rows and grid-auto-columns properties define the size of implicit tracks created when items are placed outside the explicit grid.",
          "Technical Definition: grid-auto-flow specifies the auto-placement algorithm: row (default) fills rows first, column fills columns first, dense attempts to fill gaps. grid-auto-rows and grid-auto-columns set the size of automatically created tracks in the implicit grid. Values can be lengths, percentages, fr, minmax(), etc. These properties only affect implicit tracks and auto-placement.",
          "Beginner-Friendly Explanation: When you have more items than defined cells, the browser automatically creates new rows or columns. grid-auto-flow decides whether to add new rows or columns, and grid-auto-rows/columns set their size. For example, if you have a two-column grid and five items, the browser will add a third row; grid-auto-rows controls how tall that row is."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Setting auto rows size.",
                  code: ".container {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  grid-auto-rows: 100px;\n}",
                  explanations: [
                    "Explicit columns: two equal columns.",
                    "Any new rows created will be 100px tall.",
                    "Items that don't fit in explicit rows will go into new implicit rows of 100px."
                  ]
                },
                {
                  description: "Auto flow column.",
                  code: ".container {\n  display: grid;\n  grid-auto-flow: column;\n  grid-auto-columns: 150px;\n}",
                  explanations: [
                    "Items are placed in columns first, then rows.",
                    "Implicit columns will be 150px wide."
                  ]
                },
                {
                  description: "Dense packing.",
                  code: ".container {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  grid-auto-flow: dense;\n}",
                  explanations: [
                    "Dense algorithm attempts to fill gaps left by larger items with smaller items.",
                    "Can result in items appearing out of source order."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Creating a Pinterest-style masonry effect with auto rows.",
                codeExample: {
                  code: ".masonry {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));\n  grid-auto-rows: 10px;\n  grid-auto-flow: dense;\n}\n.item {\n  grid-row-end: span 2; /* example span */\n}",
                  explanations: [
                    "Auto rows small (10px) and items span multiple rows to create variable heights.",
                    "Dense packing fills gaps.",
                    "Creates a masonry-like layout without JavaScript."
                  ]
                },
                outputExample: {
                  outputCode: "Items are packed into a grid with variable row spans, creating a dense masonry layout.",
                  explanations: [
                    "The small auto rows act as a unit for item heights."
                  ]
                }
              },
              {
                description: "Simple auto-placement with implicit row height.",
                codeExample: {
                  code: ".container {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  grid-auto-rows: 80px;\n}",
                  explanations: [
                    "Two columns, new rows are 80px tall.",
                    "All items placed in order."
                  ]
                },
                outputExample: {
                  outputCode: "Items are placed in two columns; any extra rows are 80px high, even if content is shorter.",
                  explanations: [
                    "grid-auto-rows overrides auto sizing for implicit rows."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To set a consistent height for rows in a card grid.",
              "To create a horizontal scrolling layout by auto-flowing columns.",
              "To implement a masonry layout with dense packing."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Forgetting to set grid-auto-rows, resulting in auto-sized rows that may be too tall or short.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".container { display: grid; grid-template-columns: 1fr 1fr; }",
                    explanation: "Implicit rows will be auto-sized based on content, which may not be desired."
                  },
                  {
                    description: "Correct",
                    code: ".container { display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: 100px; }",
                    explanation: "Set explicit height for implicit rows."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - grid-auto-flow - https://developer.mozilla.org/en-US/docs/Web/CSS/grid-auto-flow",
              "MDN Web Docs - grid-auto-rows - https://developer.mozilla.org/en-US/docs/Web/CSS/grid-auto-rows",
              "MDN Web Docs - grid-auto-columns - https://developer.mozilla.org/en-US/docs/Web/CSS/grid-auto-columns",
              "W3C CSS Grid Layout Module Level 1 - Auto-placement - https://www.w3.org/TR/css-grid-1/#auto-placement"
            ]
          }
        ]
      },
      {
        title: "fr Unit, minmax(), and repeat()",
        definitions: [
          "Core Definition: The fr (fraction) unit represents a fraction of the remaining space in a grid container. minmax() defines a size range for a track, and repeat() repeats a track pattern a specified number of times or using auto-fill/auto-fit.",
          "Technical Definition: The fr unit is a flexible length that represents a share of the leftover space after fixed and auto tracks are sized. minmax(min, max) defines a track size that is at least min and at most max. repeat() repeats a track list: repeat(4, 1fr) or repeat(auto-fill, minmax(200px, 1fr)). These are defined in CSS Grid Level 1.",
          "Beginner-Friendly Explanation: The fr unit is like saying \"take a portion of the remaining space.\" For example, 1fr 2fr 1fr means the middle column gets twice the space of the others. minmax() lets you set a minimum and maximum size for a column/row. repeat() saves you from writing the same size multiple times."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Using fr for flexible columns.",
                  code: ".container {\n  display: grid;\n  grid-template-columns: 1fr 2fr 1fr;\n}",
                  explanations: [
                    "Three columns; the middle gets twice the leftover space as each side column.",
                    "After any fixed/auto sizes, remaining space divided into 4 parts: 1fr=1 part, 2fr=2 parts."
                  ]
                },
                {
                  description: "Using minmax for responsive tracks.",
                  code: ".container {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(100px, 1fr));\n}",
                  explanations: [
                    "Three columns, each at least 100px, but can grow equally to fill available space.",
                    "Prevents columns from becoming too narrow."
                  ]
                },
                {
                  description: "Using repeat with auto-fit.",
                  code: ".container {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n}",
                  explanations: [
                    "Creates as many columns as fit, each at least 150px, stretching to fill space.",
                    "auto-fit collapses empty columns, so the grid always fills the container."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Responsive card grid using auto-fit.",
                codeExample: {
                  code: ".card-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n  gap: 20px;\n}",
                  explanations: [
                    "Creates responsive columns; each at least 250px, growing to fill.",
                    "auto-fit ensures no empty tracks when fewer items; columns stretch to fill container.",
                    "Common pattern for product listings."
                  ]
                },
                outputExample: {
                  outputCode: "The grid shows a variable number of columns depending on viewport width, always filling the container width.",
                  explanations: [
                    "The combination of auto-fit, minmax, and 1fr creates a fluid grid."
                  ]
                }
              },
              {
                description: "Fixed sidebar with flexible main using fr.",
                codeExample: {
                  code: ".layout {\n  display: grid;\n  grid-template-columns: 200px 1fr;\n}",
                  explanations: [
                    "Sidebar 200px fixed, main takes remaining space.",
                    "fr unit handles flexibility."
                  ]
                },
                outputExample: {
                  outputCode: "Main content expands to fill the rest of the container after sidebar.",
                  explanations: [
                    "Simple yet powerful."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create a responsive gallery that automatically adjusts column count.",
              "To define a flexible main content area with fixed sidebars.",
              "To set minimum widths on columns while allowing them to grow."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using minmax(1fr, 2fr) which is invalid.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".container { grid-template-columns: minmax(1fr, 2fr); }",
                    explanation: "The min value cannot be a flexible length (fr). It must be a definite length or auto."
                  },
                  {
                    description: "Correct",
                    code: ".container { grid-template-columns: minmax(200px, 1fr); }",
                    explanation: "Use a definite minimum like 200px."
                  }
                ]
              },
              {
                description: "Using repeat(auto-fit, 1fr) without minmax, causing all columns to have zero minimum and may collapse.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".container { grid-template-columns: repeat(auto-fit, 1fr); }",
                    explanation: "Without a minimum, auto-fit may create many zero-width tracks and collapse them, leading to unexpected layout."
                  },
                  {
                    description: "Correct",
                    code: ".container { grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); }",
                    explanation: "Always use a minmax with a definite minimum when using auto-fit/fill."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - fr unit - https://developer.mozilla.org/en-US/docs/Web/CSS/fr",
              "MDN Web Docs - minmax() - https://developer.mozilla.org/en-US/docs/Web/CSS/minmax()",
              "MDN Web Docs - repeat() - https://developer.mozilla.org/en-US/docs/Web/CSS/repeat()",
              "W3C CSS Grid Layout Module Level 1 - Flexible Lengths - https://www.w3.org/TR/css-grid-1/#fr-unit"
            ]
          }
        ]
      },
      {
        title: "Auto-fit vs Auto-fill",
        definitions: [
          "Core Definition: auto-fit and auto-fill are keywords used inside repeat() to automatically determine the number of grid tracks based on the container size. They differ in how they handle leftover space and empty tracks.",
          "Technical Definition: Both auto-fill and auto-fit create as many tracks as possible within the container, respecting the track sizing. The difference: auto-fill keeps empty tracks, preserving space; auto-fit collapses empty tracks to zero, allowing remaining space to be distributed among existing tracks (often with fr). In practice, with minmax(min, 1fr), auto-fill may leave empty tracks that still take up space, while auto-fit stretches existing tracks to fill the container.",
          "Beginner-Friendly Explanation: When you want a responsive grid that creates as many columns as fit, you use repeat(auto-fill or auto-fit, minmax(...)). auto-fill leaves empty columns if there aren't enough items, so there may be blank space. auto-fit collapses those empty columns, so the existing columns stretch to fill the whole width. It's like auto-fit \"fits\" the items to the container."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Using auto-fill.",
                  code: ".container {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));\n}",
                  explanations: [
                    "Creates as many columns as fit, each at least 150px.",
                    "If there are fewer items than columns, empty columns remain and occupy space (because min width 150px, max 1fr but with no items, tracks stay at min? Actually with 1fr max and min 150px, empty tracks would be 150px wide, creating blank space).",
                    "Result: container may not be fully filled if there are fewer items."
                  ]
                },
                {
                  description: "Using auto-fit.",
                  code: ".container {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n}",
                  explanations: [
                    "Similar, but empty tracks are collapsed to 0.",
                    "Existing items with fr tracks expand to fill the container.",
                    "Result: container is always fully filled (if at least one item)."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Auto-fit vs auto-fill with three items.",
                codeExample: {
                  code: "/* Using auto-fill */\n.container-fill {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));\n  gap: 10px;\n}\n/* Using auto-fit */\n.container-fit {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n  gap: 10px;\n}\n/* Both have 3 items */",
                  explanations: [
                    "Assume container width is 800px. With min 150px, 5 columns could fit (5*150 + gaps = 790).",
                    "auto-fill creates 5 tracks; 3 items placed in first 3, last 2 empty tracks remain with 150px width each, leaving blank space.",
                    "auto-fit creates 5 tracks but collapses last 2 to 0, then first 3 tracks (with fr) expand to fill width, so items stretch."
                  ]
                },
                outputExample: {
                  outputCode: "With auto-fill, there is empty space at the right. With auto-fit, the existing 3 items stretch to fill the container width.",
                  explanations: [
                    "The difference is visible when there are fewer items than possible tracks."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create a responsive gallery that fills the entire width even with few items (use auto-fit).",
              "To create a grid that maintains column structure even with fewer items, leaving blank columns (use auto-fill).",
              "To build dashboards where panels should stretch when there are few panels."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using auto-fit without minmax, leading to unpredictable results.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".container { grid-template-columns: repeat(auto-fit, 1fr); }",
                    explanation: "1fr has no minimum, so auto-fit may create many zero-width tracks; items may disappear or layout breaks."
                  },
                  {
                    description: "Correct",
                    code: ".container { grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); }",
                    explanation: "Provide a minimum size for track sizing."
                  }
                ]
              },
              {
                description: "Misunderstanding the difference and expecting auto-fill to stretch items.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".container { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }",
                    explanation: "If there are fewer items than tracks, the empty tracks remain, so items do not stretch to fill container."
                  },
                  {
                    description: "Correct",
                    code: ".container { grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }",
                    explanation: "Use auto-fit to stretch items and fill container."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - auto-fill and auto-fit - https://developer.mozilla.org/en-US/docs/Web/CSS/repeat()#auto-fill_and_auto-fit",
              "W3C CSS Grid Layout Module Level 1 - Repeat-to-fill - https://www.w3.org/TR/css-grid-1/#auto-repeat"
            ]
          }
        ]
      }
    ]
  }
]

export const CSSGridParent: Components[] = [
    {
        title: 'display', definition: 'Defines the element as a grid container and establishes a new grid formatting context for its direct children.', example: {
            codeExample: {code: `.container {\n    display: grid;\n}`},
            explanations: [
                'This is the ignition switch. Without it, none of the other grid properties will work.',
                'The container behaves like a block element, while display: inline-grid makes it behave like an inline element.'
            ]
        },
    }, {
        title: 'Explicit Tracks', definitions: [
            'Explicit tracks are the developer-defined rows and columns of a grid. Created using properties like grid-template-columns and grid-template-rows, they form the fixed foundation of your layout.',
            'If you need a quick-reference guide on how they work, here are the key concepts and code implementations.'
        ], lists: [
            {
                title: 'grid-template-columns', definitions: [
                    'The grid-template-columns property is the backbone of CSS Grid.',
                    'It defines the number of columns your grid will have, alongside the explicit width of each column track.'
                ], 
                exampleForms: [
                    {
                        inputsForms: [
                            {label: 'How many items inside container', value: '9'},
                            {label: 'What is Grid Template Columns Value', value: 'auto auto auto'}
                        ],
                        example: (e) => ({
                            description: 'Absolute Sizing (Pixels)',
                            codeExample: {
                                code: `.grid-container {\n    display: grid;\n    grid-template-columns: ${e[1].value};\n    background-color: dodgerblue;\n    padding: 5px;\n    gap: 5px;\n}`
                            },
                            outputExample: {
                                outputHTML: <div className="grid bg-[dodgerblue] p-[5px] gap-[5px]" style={{gridTemplateColumns: e[1].value}}>
                                    {new Array(Number(e[0].value)).fill(0).map((_, index) => (
                                        <div className="bg-[#f1f1f1] p-[10px] text-[1.2rem] text-center">{index+1}</div>
                                    ))}
                                </div>
                            }
                        })
                    }, {
                        inputsForms: [
                            {label: 'How many items inside container', value: '9'},
                            {label: 'What is Grid Template Columns Value in fr', value: '1 2 1'}
                        ],
                        example: (e) => ({
                            description: 'Fractional Sizing (Flexible)',
                            codeExample: {
                                code: `.grid-container {\n    display: grid;\n    grid-template-columns: ${e[1].value?.split(" ").map(v => `${v}fr`).join(" ")};\n    background-color: dodgerblue;\n    padding: 5px;\n    gap: 5px;\n}`
                            },
                            outputExample: {
                                outputHTML: <div className="grid bg-[dodgerblue] p-[5px] gap-[5px]" style={{gridTemplateColumns: e[1].value?.split(" ").map(v => `${v}fr`).join(" ")}}>
                                    {new Array(Number(e[0].value)).fill(0).map((_, index) => (
                                        <div className="bg-[#f1f1f1] p-[10px] text-[1.2rem] text-center">{index+1}</div>
                                    ))}
                                </div>
                            }, /*explanations: [
                                'Divides the available space using the Fractional Unit (fr).',
                                <>Total space is divided into {e[1].value?.split(" ").map(v => Number(v)).reduce((t, n) => t + n, 0)} equal fraction parts <u>{e[1].value?.split(" ").map(v => Number(v)).join(" + ")} = <strong>{e[1].value?.split(" ").map(v => Number(v)).reduce((t, n) => t+n, 0)} </strong></u>.<ul>
                                    {e[1].value?.split(" ").map((v, i) => (
                                        <li>Column {i+1}: {v} {Number(v) > 1 ? "parts" : "part"} ({(Number(v)*100 / e[1].value?.split(" ").map(v => Number(v)).reduce((t,n) => t+n, 0)).toFixed(1)}%)</li>
                                    ))}
                                </ul></>
                            ]*/
                        })
                    }
                ]
            }, {
                title: 'grid-template-rows', definitions: [
                    'Specifies the number of rows and the specific height of each row track in the explicit grid.',
                ], 
                exampleForm: {
                    inputsForms: [
                        {label: 'How many items inside container', value: '10'},
                        {label: 'What is Grid Template Columns Value', value: 'auto auto auto'},
                        {label: 'What is Grid Template Row Value', value: '150px 100px 50px'}
                    ],
                    example: (e) => ({
                        codeExample: {
                            code: `.grid-container {\n    display: grid;\n    grid-template-columns: ${e[1].value};\n    grid-template-rows: ${e[2].value};\n    background-color: dodgerblue;\n    padding: 5px;\n    gap: 5px;\n}`
                        },
                        outputExample: {
                            outputHTML: <div className="grid bg-[dodgerblue] p-[5px] gap-[5px]" style={{gridTemplateColumns: e[1].value, gridTemplateRows: e[2].value}}>
                                {new Array(Number(e[0].value)).fill(0).map((_, index) => (
                                    <div className="bg-[#f1f1f1] p-[10px] text-[1.2rem] text-center">{index+1}</div>
                                ))}
                            </div>
                        }
                    })
                }
            }
        ]
    }, {
        title: 'Sizing Units & Functions', lists: [
            {
                title: 'repeat()', definition: 'A functional notation that simplifies writing repetitive track listings by duplicating a pattern a specified number of times.',
                exampleForm: {
                    inputsForms: [
                        {label: 'How many items inside container', value: '10'},
                        {label: 'How many columns', value: '4'}
                    ],
                    example: (e) => ({
                        codeExample: {
                            code: `.grid-container {\n    display: grid;\n    grid-template-columns: repeat(${e[1].value}, 1fr);\n    background-color: dodgerblue;\n    padding: 5px;\n    gap: 5px;\n}`
                        },
                        outputExample: {
                            outputHTML: <div className="grid bg-[dodgerblue] p-[5px] gap-[5px]" style={{gridTemplateColumns: `repeat(${e[1].value}, 1fr)`}}>
                                {new Array(Number(e[0].value)).fill(0).map((_, index) => (
                                    <div className="bg-[#f1f1f1] p-[10px] text-[1.2rem] text-center">{index+1}</div>
                                ))}
                            </div>
                        },
                        explanation: `This replaces writing ${"1fr ".repeat(Number(e[1].value))}. It explicitly sets four identical, responsive column tracks that evenly share the container's width.`
                    })
                }
            }, {
                title: 'minmax()', definition: 'The minmax() function defines a size range greater than or equal to min and less than or equal to max.',
                exampleForm: {
                    inputsForms: [
                        {label: 'How many items inside container', value: '10'},
                        {label: 'What is the Minimum', value: '100px'},
                        {label: 'What is the Maximum', value: '1fr'},
                    ],
                    example: (e) => ({
                        codeExample: {
                            code: `.grid-container {\n    display: grid;\n    grid-template-columns: minmax(${e[1].value}, ${e[2].value}) 1fr;\n    background-color: dodgerblue;\n    padding: 5px;\n    gap: 5px;\n}`
                        },
                        outputExample: {
                            outputHTML: <div className="grid bg-[dodgerblue] p-[5px] gap-[5px]" style={{gridTemplateColumns: `minmax(${e[1].value}, ${e[2].value}) 1fr`}}>
                                {new Array(Number(e[0].value)).fill(0).map((_, index) => (
                                    <div className="bg-[#f1f1f1] p-[10px] text-[1.2rem] text-center">{index+1}</div>
                                ))}
                            </div>
                        },
                        explanation: `The column expands dynamically to grab all available free space. However, it will never compress to a width smaller than ${e[1].value}.`
                    })
                }
            }
        ]
    }, {
        title: 'gap', lists: [
            {
                title: 'row-gap', definitions: [
                    'The row-gap property defines the size of the vertical gutter space between your grid rows.',
                    'It separates grid boxes along the container\'s block (vertical) axis.'
                ], exampleForm: {
                    inputsForms: [
                        {label: 'How many items inside container', value: '10'},
                        {label: 'How many columns', value: '4'},
                        {label: 'How many row gaps', value: '20px'},
                        {label: 'What is the unit for row gaps. (px, %, em, rem, vw, wh)', value: 'px'}
                    ],
                    example: (e) => ({
                        codeExample: {code: `grid-container {\n    display: grid;\n    background-color: dodgerblue;\n    padding: 5px;\n    grid-template-rows: repeat(${e[1].value}, 1fr);\n    row-gap: ${e[2].value};\n}`},
                        outputExample: {
                            outputHTML: <div className="grid bg-[dodgerblue] p-[5px]" style={{gridTemplateColumns: `repeat(${e[1].value}, 1fr)`, rowGap: e[2].value}}>
                                {new Array(Number(e[0].value)).fill(0).map((_, index) => (
                                    <div className="bg-[#f1f1f1] p-[10px] text-[1.2rem] text-center">{index+1}</div>
                                ))}
                            </div>
                        },
                        explanations: [
                            `Creates a grid containing two equal rows. Places a strict ${e[2].value} spacing window vertically between row 1 and row 2.`,
                            `Leaves the top edge of row 1 and the bottom edge of row 2 completely flush against the container border.`
                        ]
                    })
                }
            }, {
                title: 'column-gap', definitions: [
                    'The column-gap property defines the size of the horizontal gutter space between your grid columns.',
                    'It separates grid boxes along the container\'s inline (horizontal) axis.'
                ], exampleForm: {
                    inputsForms: [
                        {label: 'How many items inside container', value: '10'},
                        {label: 'How many columns', value: '4'},
                        {label: 'How many column gaps', value: '20px'}
                    ],
                    example: (e) => ({
                        codeExample: {code: `grid-container {\n    display: grid;\n    background-color: dodgerblue;\n    padding: 5px;\n    grid-template-rows: repeat(${e[1].value}, 1fr);\n    column-gap: ${e[2].value};\n}`},
                        outputExample: {
                            outputHTML: <div className="grid bg-[dodgerblue] p-[5px]" style={{gridTemplateColumns: `repeat(${e[1].value}, 1fr)`, columnGap: e[2].value}}>
                                {new Array(Number(e[0].value)).fill(0).map((_, index) => (
                                    <div className="bg-[#f1f1f1] p-[10px] text-[1.2rem] text-center">{index+1}</div>
                                ))}
                            </div>
                        }, explanations: [
                            `Generates a grid layout with three columns of equal width.`, 
                            `Injects exactly ${e[2].value} of physical blank space between columns 1 and 2, and between columns 2 and 3.`,
                            `No extra spacing is added to the absolute left or right outer walls of the container.`
                        ]
                    })
                }
            }, {
                title: 'gap (Shorthand - Single Value)', definitions: [
                    'The gap property serves as a shorthand wrapper to instantly configure both row and column spacing simultaneously.',
                    'Giving it one single value applies that identical measurement to both dimensions.'
                ], exampleForm: {
                    inputsForms: [
                        {label: 'How many items inside container', value: '10'},
                        {label: 'How many columns', value: '4'},
                        {label: 'How many gaps', value: '20px'}
                    ],
                    example: (e) => ({
                        codeExample: {code:  `grid-container {\n    display: grid;\n    background-color: dodgerblue;\n    padding: 5px;\n    grid-template-rows: repeat(${e[1].value}, 1fr);\n    gap: ${e[2].value};\n}`},
                        outputExample: {
                            outputHTML: <div className="grid bg-[dodgerblue] p-[5px]" style={{gridTemplateColumns: `repeat(${e[1].value}, 1fr)`, gap: e[2].value}}>
                                {new Array(Number(e[0].value)).fill(0).map((_, index) => (
                                    <div className="bg-[#f1f1f1] p-[10px] text-[1.2rem] text-center">{index+1}</div>
                                ))}
                            </div>
                        },
                        explanations: [
                            `The browser reads a single value as matching settings: gap: ${e[2].value} ${e[2].value}.`,
                            `The row-to-row spacing receives a gap calculated as ${e[2].value} of the container's height.`,
                            `The column-to-column spacing receives a gap calculated as ${e[2].value} of the container's width.`
                        ]
                    })
                }
            }, {
                title: 'gap (Shorthand - Two Values)', definitions: [
                    'When you supply two distinct values to the gap property, it sets individual parameters for each axis in a precise structural order: gap: <row-gap> <column-gap>;.',
                ], exampleForm: {
                    inputsForms: [
                        {label: 'How many items inside container', value: '10'},
                        {label: 'How many columns', value: '4'},
                        {label: 'How many row gaps', value: '20px'},
                        {label: 'How many column gaps', value: '40px'}
                    ],
                    example: (e) => ({
                        codeExamplesWithButtons: [
                            {
                                description: 'style.css',
                                code: `.grid-container {\n    display: grid;\n    background-color: dodgerblue;\n    padding: 5px;\n    grid-template-rows: repeat(${e[1].value}, 1fr);\n    gap: ${e[2].value} ${e[3].value};\n}`,
                            }, {
                                description: 'index.html',
                                code: `<div class="grid-container">\n${new Array(Number(e[0].value)).fill(0).map((_, index) => (
                                    `    <div class="grid-item">${index+1}</div>\n`
                                )).join("")}</div>`,
                            }
                        ],
                        outputExample: {
                            outputHTML: <div className="grid bg-[dodgerblue] p-[5px]" style={{gridTemplateColumns: `repeat(${e[1].value}, 1fr)`, gap: `${e[2].value} ${e[3].value}`}}>
                                {new Array(Number(e[0].value)).fill(0).map((_, index) => (
                                    <div className="bg-[#f1f1f1] p-[10px] text-[1.2rem] text-center">{index+1}</div>
                                ))}
                            </div>
                        },
                        explanations: [
                            `The first argument (${e[2].value}) targets the horizontal line separators, setting a ${e[2].value} gap between rows. `,
                            `The second argument (${e[3].value}) targets the vertical line separators, creating a wider ${e[3].value} gap between columns.`
                        ]
                    })
                }
            }
        ]
    }, {
        title: 'grid-template-areas', definition: 'Defines a grid template by referencing the names of grid areas which are specified with the `grid-area` property on the items.',
        example: {
            codeExamplesWithButtons: [
                {
                    description: 'style.css',
                    code: `.container {
    display: grid;
    grid-template-areas: 
      'header header header header'
      'menu   main   main   right'
      'footer footer footer footer'
}`
                }, {
                    description: 'index.html',
                    code: `<div class="container">
    <div class="header">Header</div>
    <div class="menu"  >Menu</div>
    <div class="main"  >Main</div>
    <div class="right" >Right</div>
    <div class="footer">Footer</div>
</div>`
                }
            ], explanations: [
                'This creates a visual map of your layout directly in your CSS.',
                'The top row is entirely occupied by the header, the middle row splits into a sidebar and main content, and the bottom row is the footer.'
            ]
        }
    }
]

export const CSSGridChild: Components[] = [
    {
        title: 'What is Java?'
    }
]

/*


### 5. `justify-items` & `align-items`

* **Definition:** Aligns grid items along the inline (horizontal) axis or block (vertical) axis *inside* their respective grid cells.
* **Example:**
```css
.container {
  justify-items: center; /* Horizontal alignment */ /*
  align-items: stretch;  /* Vertical alignment */ /*
}

* **Explanation:** * `justify-items: center` centers the actual content elements horizontally inside their grid cells.
* `align-items: stretch` (the default) forces the items to stretch vertically to fill the full height of their cells. Other values include `start`, `end`, and `baseline`.



### 6. `justify-content` & `align-content`

* **Definition:** Aligns the grid *as a whole* inside the container if the total size of the grid tracks is smaller than the parent container.
* **Example:**
```css
.container {
  justify-content: space-between;
  align-content: center;
}

```


* **Explanation:** Think of this as aligning the entire chessboard within a larger room. `justify-content: space-between` distributes the extra horizontal space evenly between columns, pushing the outer columns to the edges. `align-content: center` bundles all rows together and centers them vertically.

---

## 🧩 Grid Item Properties (The Children)

### 1. `grid-column` & `grid-row`

* **Definition:** Shorthands for defining an item's size and placement within the grid by specifying which grid lines it starts and ends on.
* **Example:**
```css
.sidebar {
  /* start-line / end-line */ /*
  grid-column: 1 / 2; 
  /* start-line / span count */ /*
  grid-row: 2 / span 3; 
}

```


* **Explanation:** * The `.sidebar` will start at vertical grid line `1` and end at grid line `2` (spanning 1 column).
* Horizontally, it starts at row line `2` and spans across `3` rows downward.



### 2. `grid-area`

* **Definition:** Assigns an item a name so it can be positioned using `grid-template-areas`, OR acts as a massive shorthand for `grid-row-start / grid-column-start / grid-row-end / grid-column-end`.
* **Example (Naming method):**
```css
.main-header {
  grid-area: header;
}

```


* **Explanation:** This tells the browser that whenever it sees the word `"header"` in the parent's `grid-template-areas` layout map, this specific `.main-header` element is what belongs there.

### 3. `justify-self` & `align-self`

* **Definition:** Overrides the parent container's `justify-items` or `align-items` alignment for a single, specific grid item.
* **Example:**
```css
.special-item {
  justify-self: end;
  align-self: center;
}

```


* **Explanation:** While all other items might be stretching or centered, this single `.special-item` will break ranks—shoving itself to the horizontal right edge (`end`) of its cell and centering itself vertically (`center`).
*/