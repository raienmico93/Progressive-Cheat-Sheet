import type { CSSProperties } from "styled-components"
import { type Components } from "../../../../components/Documentation"
// import styled from "styled-components";

export const CSSFlex: Components[] = [
  {
    title: "CSS Flexbox",
    definitions: [
      "Core Definition: CSS Flexbox (Flexible Box Layout) is a one-dimensional layout model that provides a more efficient way to distribute space and align items within a container, even when their size is unknown or dynamic. It enables flexible, responsive layouts by allowing items to grow, shrink, and align along a main axis and a cross axis.",
      "Technical Definition: The CSS Flexible Box Layout Module Level 1 defines a layout model where a flex container (an element with display: flex or display: inline-flex) lays out its children (flex items) along a main axis, which can be horizontal or vertical. Flex items can be sized, ordered, and aligned using properties such as flex-grow, flex-shrink, flex-basis, justify-content, align-items, and align-self. The model solves many problems of traditional block layout, such as vertical centering, equal-height columns, and reordering without changing the HTML source.",
      "Beginner-Friendly Explanation: Flexbox is a set of CSS tools that makes it easy to arrange elements in a row or column and to control how they grow, shrink, and align. Instead of using floats or complicated positioning, you set a container to display: flex, and its children automatically become flexible items that can be laid out with simple properties. It's perfect for navigation bars, card layouts, and centering content."
    ],
    lists: [
      {
        title: "Flex Container (display: flex)",
        definitions: [
          "Core Definition: A flex container is an element that establishes a flex formatting context by setting its display property to flex or inline-flex. Its direct children become flex items and are laid out according to the flexbox algorithm.",
          "Technical Definition: The flex container is defined in CSS Flexible Box Layout Module Level 1. When an element's display is flex, it behaves as a block-level flex container; display: inline-flex creates an inline-level flex container. All children (except those with position: absolute or fixed, and certain other exclusions) become flex items. The container establishes a main axis and a cross axis based on flex-direction. The container's own box properties (width, height, margin, padding, border) apply normally.",
          "Beginner-Friendly Explanation: To start using flexbox, you just set a parent element's display to flex. That parent becomes the \"flex container,\" and its children automatically become flexible items that you can arrange in a row or column. It's like turning on a special layout mode for that container."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Basic flex container.",
                  code: ".container {\n  display: flex;\n}",
                  explanations: [
                    "The .container element becomes a block-level flex container.",
                    "Its direct children become flex items and are laid out horizontally (default row).",
                    "The container takes full width like a block element."
                  ]
                },
                {
                  description: "Inline flex container.",
                  code: ".container {\n  display: inline-flex;\n}",
                  explanations: [
                    "Behaves like inline-level, so it only takes as much width as needed.",
                    "Useful for a flex container that should sit inline with other content."
                  ]
                },
                {
                  description: "Flex container with direction set.",
                  code: ".container {\n  display: flex;\n  flex-direction: column;\n}",
                  explanations: [
                    "Sets the main axis to vertical (column).",
                    "Items are stacked from top to bottom."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Basic horizontal layout of three divs.",
                codeExamples: [
                    {description: 'HTML', code:`<div class='flex-container'>\n  <div class='item'>1</div>\n  <div class='item'>2</div>\n  <div class='item'>3</div>\n</div>`},
                    {description: 'CSS', code: ".flex-container {\n  display: flex;\n  background: #eee;\n}\n.item {\n  padding: 20px;\n  margin: 5px;\n  background: #ccc;\n}",
                  explanations: ["The container with display: flex arranges its children in a row.","Each .item is a flex item; margins and padding apply but do not collapse.","Default flex-direction is row, so items appear left to right."]
                }],
                outputExample: {
                  outputCode: "Three boxes displayed horizontally, each with padding and margin, inside a gray container.",
                  explanations: [
                    "The flex container lays out items along the main axis (left-to-right).",
                    "Items are aligned to the start (flex-start) by default."
                  ]
                }
              },
              {
                description: "Vertical layout with column direction.",
                codeExample: {
                  code: ".container {\n  display: flex;\n  flex-direction: column;\n}",
                  explanations: [
                    "Items stack vertically.",
                    "The main axis is now vertical; cross axis is horizontal."
                  ]
                },
                outputExample: {
                  outputCode: "Children are stacked from top to bottom.",
                  explanations: ["Changing flex-direction changes the main axis orientation."]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create a navigation bar with items laid out horizontally.",
              "To center a modal or card both horizontally and vertically using justify-content and align-items.",
              "To build a responsive footer with multiple sections that adjust using flex properties."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Forgetting to set display: flex on the parent, so items remain block-level and stack vertically.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".parent { /* no display: flex */ }\n.child { margin: 5px; }",
                    explanation: "The children are block elements and will not use flexbox layout."
                  },
                  {
                    description: "Correct",
                    code: ".parent {\n  display: flex;\n}\n.child { margin: 5px; }",
                    explanation: "Set display: flex to activate flexbox."
                  }
                ]
              },
              {
                description: "Trying to use flex properties on non-flex containers, which have no effect.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".not-flex {\n  justify-content: center; /* does nothing */\n}",
                    explanation: "justify-content only works on flex containers or grid containers."
                  },
                  {
                    description: "Correct",
                    code: ".flex {\n  display: flex;\n  justify-content: center;\n}",
                    explanation: "Ensure the element is a flex container before using flex properties."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - Basic concepts of flexbox - https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout/Basic_Concepts_of_Flexbox",
              "W3C CSS Flexible Box Layout Module Level 1 - https://www.w3.org/TR/css-flexbox-1/",
              "Can I use Flexbox - https://caniuse.com/flexbox"
            ]
          }
        ]
      },
      {
        title: "Flex Direction",
        definitions: [
          "Core Definition: The flex-direction property sets the direction of the main axis in a flex container, determining whether flex items are laid out horizontally (row) or vertically (column), and whether the order is normal or reversed.",
          "Technical Definition: flex-direction is a property that establishes the main-axis direction. Values: row (default) - main axis is horizontal, left to right in LTR writing mode; row-reverse - horizontal, right to left; column - vertical, top to bottom; column-reverse - vertical, bottom to top. The cross axis is perpendicular to the main axis. It affects layout order but not the reading order of content for accessibility.",
          "Beginner-Friendly Explanation: flex-direction tells flexbox whether to arrange items in a row (side by side) or a column (stacked), and also if you want to reverse the order. For example, flex-direction: column makes items go from top to bottom, like a vertical list."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Row (default).",
                  code: ".container {\n  display: flex;\n  flex-direction: row;\n}",
                  explanations: ["Items flow from left to right (in LTR).","Main axis is horizontal.","Cross axis is vertical."]
                },
                {
                  description: "Column.",
                  code: ".container {\n  display: flex;\n  flex-direction: column;\n}",
                  explanations: ["Items stack from top to bottom.","Main axis is vertical.","Cross axis is horizontal."]
                },
                {
                  description: "Row reverse.",
                  code: ".container {\n  display: flex;\n  flex-direction: row-reverse;\n}",
                  explanations: ["Items flow right to left (LTR).","Visual order reversed; DOM order unchanged."]
                },
                {
                  description: "Column reverse.",
                  code: ".container {\n  display: flex;\n  flex-direction: column-reverse;\n}",
                  explanations: ["Items stack bottom to top.","Main axis vertical but reversed."]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Horizontal navigation bar.",
                codeExample: {
                  code: ".nav {\n  display: flex;\n  flex-direction: row;\n}",
                  explanations: ["Items placed horizontally, typical for nav links."]
                },
                outputExample: {
                  outputCode: "Navigation items appear left to right.",
                  explanations: ["Row direction is suitable for horizontal menus."]
                }
              },
              {
                description: "Reversed column for stacking.",
                codeExample: {
                  code: ".list {\n  display: flex;\n  flex-direction: column-reverse;\n}",
                  explanations: ["Last item in DOM appears first visually.","Useful for chat messages where newest at top."]
                },
                outputExample: {
                  outputCode: "Items are displayed from bottom to top.",
                  explanations: ["Column-reverse can be used to show newest items first without reordering DOM."]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create a horizontal navbar (row).",
              "To stack cards vertically (column).",
              "To reverse order of list items for a specific visual effect (row-reverse).",
              "To display chat messages with latest at top (column-reverse)."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using flex-direction on flex items instead of container.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".item { flex-direction: column; }",
                    explanation: "flex-direction is a container property; it has no effect on flex items."
                  },
                  {
                    description: "Correct",
                    code: ".container { flex-direction: column; }",
                    explanation: "Apply it to the flex container."
                  }
                ]
              },
              {
                description: "Expecting row-reverse to reverse reading order for screen readers.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".container { flex-direction: row-reverse; }",
                    explanation: "Visual order changes but DOM order remains; screen readers may still read in source order, causing confusion."
                  },
                  {
                    description: "Correct",
                    code: "/* If order matters for accessibility, reorder DOM or use order property with caution */\n.container { flex-direction: row; }",
                    explanation: "Prefer changing DOM order or using order property with understanding of accessibility implications."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - flex-direction - https://developer.mozilla.org/en-US/docs/Web/CSS/flex-direction",
              "W3C CSS Flexbox - flex-direction property - https://www.w3.org/TR/css-flexbox-1/#flex-direction-property"
            ]
          }
        ]
      },
      {
        title: "Flex Wrap",
        definitions: [
          "Core Definition: The flex-wrap property controls whether flex items are forced onto a single line or can wrap onto multiple lines when they exceed the container's main axis size.",
          "Technical Definition: flex-wrap specifies whether the flex container is single-line or multi-line. Values: nowrap (default) - all items on one line, possibly overflowing; wrap - items wrap onto multiple lines, from cross-start to cross-end; wrap-reverse - wrap onto multiple lines, but cross-axis direction reversed (lines stacked bottom-to-top). When wrapping, each line is a flex line, and align-content applies.",
          "Beginner-Friendly Explanation: flex-wrap decides whether your items stay on one row (even if they overflow) or wrap to a new row when there isn't enough space. It's like text wrapping in a paragraph; you can set it to wrap or not."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "No wrap (default).",
                  code: ".container {\n  display: flex;\n  flex-wrap: nowrap;\n}",
                  explanations: ["All items stay on one line.","Items may shrink (if flex-shrink allows) or overflow the container.","Single-line flex container."]
                },
                {
                  description: "Wrap.",
                  code: ".container {\n  display: flex;\n  flex-wrap: wrap;\n}",
                  explanations: ["Items wrap to new line when needed.","Lines are laid out from cross-start to cross-end (top to bottom in LTR row).","Multi-line container; align-content works."]
                },
                {
                  description: "Wrap reverse.",
                  code: ".container {\n  display: flex;\n  flex-wrap: wrap-reverse;\n}",
                  explanations: ["Items wrap, but lines are stacked in reverse order (bottom to top).","Useful for chat interfaces where older messages at bottom? Actually it flips the cross axis."]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Responsive card grid using wrap.",
                codeExample: {
                  code: ".card-container {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.card {\n  flex: 1 1 200px; /* grow, shrink, basis */\n}",
                  explanations: [
                    "Cards will wrap onto new rows as needed.",
                    "flex-basis of 200px with grow/shrink allows flexible sizing.",
                    "Gap provides consistent spacing between items."
                  ]
                },
                outputExample: {
                  outputCode: "Cards are arranged in a grid-like pattern, wrapping to multiple rows as viewport narrows.",
                  explanations: [
                    "Wrap enables responsive multi-row layout without media queries."
                  ]
                }
              },
              {
                description: "Nowrap causing overflow.",
                codeExample: {
                  code: ".container {\n  display: flex;\n  flex-wrap: nowrap;\n}\n.item {\n  width: 300px;\n}",
                  explanations: [
                    "If container is smaller than total item widths, items overflow horizontally.",
                    "Nowrap prevents wrapping."
                  ]
                },
                outputExample: {
                  outputCode: "Items overflow the container horizontally if they cannot shrink or if flex-shrink is 0.",
                  explanations: [
                    "Demonstrates the need for wrap or responsive sizing."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create a responsive image gallery where thumbnails wrap to new lines.",
              "To build a multi-column layout for product listings that adapts to screen size.",
              "To allow tags or chips to wrap in a container.",
              "To implement a chat interface with wrap-reverse for latest messages at bottom? (Actually not common; wrap-reverse for reversed stacking of lines)."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using flex-wrap: wrap but items have flex-shrink: 0 and fixed widths, causing overflow instead of wrapping.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".container { display: flex; flex-wrap: wrap; }\n.item { width: 400px; flex-shrink: 0; }",
                    explanation: "Items cannot shrink and may not wrap if container is narrower than 400px; they will overflow because each item's min width exceeds container, but wrap should still occur if total > container? Actually if width is fixed and flex-basis is auto, wrap may occur only if items have widths that sum > container. With flex-shrink: 0, they won't shrink, so they may force overflow if container cannot fit even one? They will wrap when total width > container width, but if a single item is wider than container, it overflows. That's acceptable. So error is not understanding that wrap works on line level, not individual item."
                  },
                  {
                    description: "Correct",
                    code: ".container { display: flex; flex-wrap: wrap; }\n.item { flex: 1 1 300px; }",
                    explanation: "Use flex shorthand to allow items to grow/shrink and wrap appropriately."
                  }
                ]
              },
              {
                description: "Expecting wrap-reverse to reverse item order within lines, but it only reverses line order.",
                codeExamples: [
                  {
                    description: "Incorrect assumption",
                    code: ".container { flex-wrap: wrap-reverse; }",
                    explanation: "Items still appear in source order within each line; only the lines are stacked bottom-to-top."
                  },
                  {
                    description: "Correct usage",
                    code: "/* If you need reversed item order, use flex-direction: row-reverse along with wrap */\n.container { flex-direction: row-reverse; flex-wrap: wrap; }",
                    explanation: "Combine flex-direction reverse with wrap to get both reversed items and wrapping."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - flex-wrap - https://developer.mozilla.org/en-US/docs/Web/CSS/flex-wrap",
              "W3C CSS Flexbox - flex-wrap property - https://www.w3.org/TR/css-flexbox-1/#flex-wrap-property"
            ]
          }
        ]
      },
      {
        title: "Flex Flow (shorthand)",
        definitions: [
          "Core Definition: The flex-flow property is a shorthand for setting both flex-direction and flex-wrap in a single declaration.",
          "Technical Definition: flex-flow is a shorthand that combines flex-direction and flex-wrap. Its value can be one or two keywords: the first is a direction value (row, row-reverse, column, column-reverse) and the second is a wrap value (nowrap, wrap, wrap-reverse), in any order. Initial value is row nowrap.",
          "Beginner-Friendly Explanation: Instead of writing flex-direction and flex-wrap separately, you can use flex-flow to set both at once. For example, flex-flow: column wrap sets vertical direction with wrapping."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Row wrap.",
                  code: ".container {\n  flex-flow: row wrap;\n}",
                  explanations: ["Sets flex-direction: row and flex-wrap: wrap. Items flow horizontally and wrap to multiple lines."]
                },
                {
                  description: "Column nowrap (default wrap).",
                  code: ".container {\n  flex-flow: column nowrap;\n}",
                  explanations: ["Direction column, no wrapping. Equals flex-direction: column; flex-wrap: nowrap;"]
                },
                {
                  description: "Only one value (direction).",
                  code: ".container {\n  flex-flow: column;\n}",
                  explanations: ["Wrap defaults to nowrap. Short for flex-direction: column; flex-wrap: nowrap;"]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Common usage for responsive container.",
                codeExample: {
                  code: ".gallery {\n  display: flex;\n  flex-flow: row wrap;\n}",
                  explanations: ["Sets horizontal wrapping layout.","Common for image galleries."]
                },
                outputExample: {
                  outputCode: "Items are laid out in rows and wrap when needed.",
                  explanations: ["Efficient shorthand for direction and wrap."]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To define a responsive grid-like flex container with flex-flow: row wrap.",
              "To create a vertical stacking container with no wrap: flex-flow: column nowrap."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Providing two direction values or two wrap values.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".container { flex-flow: row column; }",
                    explanation: "Two direction values are invalid; the declaration is ignored."
                  },
                  {
                    description: "Correct",
                    code: ".container { flex-flow: row wrap; }",
                    explanation: "One direction and one wrap."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - flex-flow - https://developer.mozilla.org/en-US/docs/Web/CSS/flex-flow",
              "W3C CSS Flexbox - flex-flow property - https://www.w3.org/TR/css-flexbox-1/#flex-flow-property"
            ]
          }
        ]
      },
      {
        title: "Justify Content",
        definitions: [
          "Core Definition: The justify-content property aligns flex items along the main axis of the flex container, distributing extra space between or around items.",
          "Technical Definition: justify-content applies to flex containers and controls the alignment of flex items on the main axis when there is leftover space. Values include: flex-start (default) - items packed at start; flex-end - packed at end; center - centered; space-between - first and last items flush with edges, space distributed between; space-around - equal space around each item (half at edges); space-evenly - equal space between items and edges. It does not affect cross-axis alignment.",
          "Beginner-Friendly Explanation: justify-content controls how items are spaced along the main axis (horizontal if row, vertical if column). For example, justify-content: center will center all items in the container; space-between puts the first item at the left, last at right, with equal gaps between."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Center items.",
                  code: ".container {\n  display: flex;\n  justify-content: center;\n}",
                  explanations: ["Items are packed in the center of the main axis. Equal space on both sides if container is wider."]
                },
                {
                  description: "Space between.",
                  code: ".container {\n  display: flex;\n  justify-content: space-between;\n}",
                  explanations: ["First item at start, last at end, equal space between each pair. Common for headers with logo left, nav right."]
                },
                {
                  description: "Space evenly.",
                  code: ".container {\n  display: flex;\n  justify-content: space-evenly;\n}",
                  explanations: ["Equal space between any two adjacent items and at the ends. All gaps are equal."]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Centering a single item.",
                codeExample: {
                  code: ".container {\n  display: flex;\n  justify-content: center;\n}",
                  explanations: ["The item is centered horizontally in the container."]
                },
                outputExample: {
                  outputCode: "The item appears in the middle of the container horizontally.",
                  explanations: ["justify-content: center is a common way to center content."]
                }
              },
              {
                description: "Evenly spaced navigation.",
                codeExample: {
                  code: ".nav {\n  display: flex;\n  justify-content: space-evenly;\n}",
                  explanations: ["All nav items have equal space between them and the edges.","Modern alternative to space-around."]
                },
                outputExample: {
                  outputCode: "Navigation items are evenly distributed with equal gaps everywhere.",
                  explanations: [
                    "space-evenly ensures equal margins on all sides of each item relative to container."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To center a logo in a header.",
              "To space navigation links across the full width.",
              "To align buttons to the right (flex-end).",
              "To create equal gaps between card items in a row."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Expecting justify-content to work on flex items, but it's a container property.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".item { justify-content: center; }",
                    explanation: "justify-content only applies to flex/grid containers."
                  },
                  {
                    description: "Correct",
                    code: ".container { justify-content: center; }",
                    explanation: "Apply to the container."
                  }
                ]
              },
              {
                description: "Using space-evenly in IE11 without fallback.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".container { justify-content: space-evenly; } /* IE11 doesn't support */",
                    explanation: "In IE11, space-evenly is not recognized, so it falls back to flex-start."
                  },
                  {
                    description: "Correct",
                    code: ".container { justify-content: space-around; } /* or use flex-start with margins for older */",
                    explanation: "Use supported value or provide a fallback."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - justify-content - https://developer.mozilla.org/en-US/docs/Web/CSS/justify-content",
              "W3C CSS Flexbox - justify-content property - https://www.w3.org/TR/css-flexbox-1/#justify-content-property"
            ]
          }
        ]
      },
      {
        title: "Align Items",
        definitions: [
          "Core Definition: The align-items property aligns flex items along the cross axis of the flex container, setting the default alignment for all items (unless overridden by align-self).",
          "Technical Definition: align-items applies to flex containers and controls how flex items are aligned on the cross axis (perpendicular to the main axis). Values: stretch (default) - items stretch to fill the container's cross size; flex-start - align to cross-start; flex-end - align to cross-end; center - centered; baseline - align such that baselines line up. It affects all items in the container unless an item has align-self set.",
          "Beginner-Friendly Explanation: align-items controls how items are positioned vertically when flex-direction is row, or horizontally when column. For example, align-items: center will vertically center all items in a row, which is great for making equal-height columns or centering content."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Stretch (default).",
                  code: ".container {\n  display: flex;\n  align-items: stretch;\n}",
                  explanations: ["Items stretch to match the tallest item (or container height if set). Common for equal height columns."]
                }, {
                  description: "Center alignment.",
                  code: ".container {\n  display: flex;\n  align-items: center;\n}",
                  explanations: ["Items are centered along cross axis. Useful for vertically centering content in a row."]
                }, {
                  description: "Flex-start.",
                  code: ".container {\n  display: flex;\n  align-items: flex-start;\n}",
                  explanations: ["Items align to the start of cross axis. Prevents stretching."]
                }, {
                  description: "Baseline alignment.",
                  code: ".container {\n  display: flex;\n  align-items: baseline;\n}",
                  explanations: ["Items align so their text baselines line up. Useful for aligning text in different font sizes."]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Vertical centering of cards.",
                codeExample: {
                  code: ".container {\n  display: flex;\n  align-items: center;\n  height: 300px;\n}",
                  explanations: [
                    "Items are vertically centered within the container height.",
                    "Common for modals or banners."
                  ]
                },
                outputExample: {
                  outputCode: "All flex items are centered vertically in the 300px tall container.",
                  explanations: ["align-items: center overrides default stretch and centers items."]
                }
              },
              {
                description: "Equal height columns with stretch.",
                codeExample: {
                  code: ".row {\n  display: flex;\n  align-items: stretch; /* default */\n}",
                  explanations: ["Columns will stretch to equal height, regardless of content length."]
                },
                outputExample: {
                  outputCode: "All column items have equal height matching the tallest one.",
                  explanations: ["Stretch is default, so this is often implicit."]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To vertically center a button inside a navbar.",
              "To create equal-height cards in a row.",
              "To align text baselines across list items.",
              "To prevent stretching when items have different content lengths but should not be equal height."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Expecting align-items to align along main axis; it's cross axis.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".container { flex-direction: row; align-items: center; } /* thinking it centers horizontally */",
                    explanation: "align-items in row direction affects vertical alignment; use justify-content for horizontal."
                  },
                  {
                    description: "Correct",
                    code: ".container { flex-direction: row; justify-content: center; align-items: center; }",
                    explanation: "Use both for full centering."
                  }
                ]
              },
              {
                description: "Using align-items on flex items instead of container.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".item { align-items: center; }",
                    explanation: "align-items is a container property; it has no effect on items."
                  },
                  {
                    description: "Correct",
                    code: ".container { align-items: center; }",
                    explanation: "Apply to container."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - align-items - https://developer.mozilla.org/en-US/docs/Web/CSS/align-items",
              "W3C CSS Flexbox - align-items property - https://www.w3.org/TR/css-flexbox-1/#align-items-property"
            ]
          }
        ]
      },
      {
        title: "Align Content",
        definitions: [
          "Core Definition: The align-content property aligns flex lines within a multi-line flex container along the cross axis, distributing extra space between lines.",
          "Technical Definition: align-content applies to flex containers with multiple lines (flex-wrap: wrap or wrap-reverse). It controls how flex lines are aligned on the cross axis when there is leftover space. Values: stretch (default) - lines stretch to fill container; flex-start - lines packed at cross-start; flex-end; center; space-between; space-around; space-evenly. It has no effect on single-line flex containers.",
          "Beginner-Friendly Explanation: align-content is like justify-content but for the lines of items when they wrap. It decides how the rows (in row direction) or columns (in column direction) are spaced vertically or horizontally. For example, align-content: center will center all wrapped lines in the container."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Space between lines.",
                  code: ".container {\n  display: flex;\n  flex-wrap: wrap;\n  align-content: space-between;\n  height: 400px;\n}",
                  explanations: ["Lines are distributed with first at top, last at bottom, equal space between. Requires container height larger than total line heights."]
                },
                {
                  description: "Center lines.",
                  code: ".container {\n  display: flex;\n  flex-wrap: wrap;\n  align-content: center;\n  height: 400px;\n}",
                  explanations: ["All lines are centered vertically as a group."]
                },
                {
                  description: "Stretch (default).",
                  code: ".container {\n  display: flex;\n  flex-wrap: wrap;\n  align-content: stretch;\n}",
                  explanations: ["Lines stretch to fill the container's cross size. Each line gets equal height if container has fixed height."]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Evenly spaced rows in a gallery.",
                codeExample: {
                  code: ".gallery {\n  display: flex;\n  flex-wrap: wrap;\n  align-content: space-evenly;\n  height: 500px;\n}",
                  explanations: ["Rows are evenly spaced vertically.", "Each row has equal gap above and below."]
                },
                outputExample: {
                  outputCode: "All rows of images are equally spaced within the fixed height container.",
                  explanations: ["align-content distributes the extra vertical space."]
                }
              },
              {
                description: "Centering wrapped items vertically.",
                codeExample: {
                  code: ".container {\n  display: flex;\n  flex-wrap: wrap;\n  align-content: center;\n  height: 300px;\n}",
                  explanations: ["All flex lines are centered as a group in the container."]
                },
                outputExample: {
                  outputCode: "The wrapped lines appear vertically centered in the 300px tall container.",
                  explanations: ["Useful for centering multiple rows of content."]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To vertically center multiple rows of cards in a fixed-height container.",
              "To distribute rows evenly in a full-height layout.",
              "To align wrapped navigation items to the bottom of a header."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using align-content on a single-line flex container, expecting it to align items.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".container { display: flex; align-content: center; } /* no wrap */",
                    explanation: "align-content only affects multi-line containers; it does nothing here. Use align-items for single-line cross-axis alignment."
                  },
                  {
                    description: "Correct",
                    code: ".container { display: flex; align-items: center; }",
                    explanation: "For single-line, use align-items."
                  }
                ]
              },
              {
                description: "Forgetting to set height on container, so extra space is zero and align-content has no visible effect.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".container { flex-wrap: wrap; align-content: space-between; }",
                    explanation: "If container height is auto, there is no extra space; lines stack at top."
                  },
                  {
                    description: "Correct",
                    code: ".container { flex-wrap: wrap; height: 500px; align-content: space-between; }",
                    explanation: "Provide a fixed height to create extra space for distribution."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - align-content - https://developer.mozilla.org/en-US/docs/Web/CSS/align-content",
              "W3C CSS Flexbox - align-content property - https://www.w3.org/TR/css-flexbox-1/#align-content-property"
            ]
          }
        ]
      },
      {
        title: "Align Self",
        definitions: [
          "Core Definition: The align-self property overrides the align-items value for a specific flex item, allowing that item to be aligned differently on the cross axis.",
          "Technical Definition: align-self is a flex item property that aligns the item along the cross axis of its flex line, overriding the container's align-items. Values are the same as align-items: auto (default, inherits container's align-items), stretch, flex-start, flex-end, center, baseline. If the item's cross size is auto and align-self is stretch, it stretches.",
          "Beginner-Friendly Explanation: align-self lets you give one item a different vertical alignment than the others. For example, if all items are centered, you can make one item stick to the top using align-self: flex-start."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Override to flex-end.",
                  code: ".container {\n  display: flex;\n  align-items: center;\n}\n.special-item {\n  align-self: flex-end;\n}",
                  explanations: [
                    "All items centered, except .special-item aligned to end of cross axis.",
                    "Common for aligning a button to bottom while others centered."
                  ]
                },
                {
                  description: "Stretch a specific item.",
                  code: ".container {\n  display: flex;\n  align-items: flex-start;\n}\n.stretch-item {\n  align-self: stretch;\n}",
                  explanations: [
                    "Most items align to start, but .stretch-item stretches to fill container height.",
                    "Useful for equalizing height of a sidebar."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Aligning a single item to bottom.",
                codeExample: {
                  code: ".row {\n  display: flex;\n  align-items: center;\n}\n.row .action {\n  align-self: flex-end;\n}",
                  explanations: [
                    "All items vertically centered, but .action aligned to bottom."
                  ]
                },
                outputExample: {
                  outputCode: "The action item appears at the bottom of the container while others are centered.",
                  explanations: [
                    "align-self provides individual control."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To align a button to the bottom of a card while other content is top-aligned.",
              "To stretch a sidebar to full height while main content is auto.",
              "To align an icon to the top of a list item while text is centered."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Setting align-self on a non-flex item (not a child of flex container).",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".not-flex-child { align-self: center; }",
                    explanation: "align-self only works on flex items; if the parent is not flex, it has no effect."
                  },
                  {
                    description: "Correct",
                    code: ".flex-container { display: flex; }\n.flex-item { align-self: center; }",
                    explanation: "Ensure the item is inside a flex container."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - align-self - https://developer.mozilla.org/en-US/docs/Web/CSS/align-self",
              "W3C CSS Flexbox - align-self property - https://www.w3.org/TR/css-flexbox-1/#align-self-property"
            ]
          }
        ]
      },
      {
        title: "Flex Grow",
        definitions: [
          "Core Definition: The flex-grow property defines how much a flex item will grow relative to other flex items when there is extra space in the flex container along the main axis.",
          "Technical Definition: flex-grow is a flex item property that specifies the flex grow factor, a unitless number indicating the proportion of available space the item should take. If all items have flex-grow: 1, they share extra space equally. If one item has flex-grow: 2 and others 1, it receives twice as much extra space. Default is 0, meaning no growth. The extra space is distributed after all items' flex-basis sizes are accounted for.",
          "Beginner-Friendly Explanation: flex-grow decides if an item can grow to fill extra space. A value of 0 means \"don't grow\", 1 means \"grow equally with others\", 2 means \"grow twice as fast as items with 1\". It's useful for making flexible layouts where some elements expand while others stay fixed."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Equal growth.",
                  code: ".item {\n  flex-grow: 1;\n}",
                  explanations: [
                    "Each item grows equally to fill container.",
                    "If three items, each gets one-third of extra space."
                  ]
                },
                {
                  description: "Unequal growth.",
                  code: ".item-main {\n  flex-grow: 2;\n}\n.item-side {\n  flex-grow: 1;\n}",
                  explanations: [
                    "The main item gets twice the extra space as side items.",
                    "Useful for main content + sidebar layouts."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Full-width layout with flexible middle column.",
                codeExample: {
                  code: ".container {\n  display: flex;\n}\n.sidebar {\n  width: 200px;\n}\n.main {\n  flex-grow: 1;\n}",
                  explanations: [
                    "Sidebar fixed 200px.",
                    "Main content grows to fill remaining space.",
                    "Common for app layouts."
                  ]
                },
                outputExample: {
                  outputCode: "The main content area expands to fill the container width after the sidebar is accounted for.",
                  explanations: [
                    "flex-grow: 1 on .main consumes leftover space."
                  ]
                }
              },
              {
                description: "Equal columns.",
                codeExample: {
                  code: ".row {\n  display: flex;\n}\n.col {\n  flex-grow: 1;\n}",
                  explanations: [
                    "All columns share available space equally.",
                    "If container has extra space, columns expand equally."
                  ]
                },
                outputExample: {
                  outputCode: "Three columns of equal width if content is similar; but if content differs, base sizes differ, then extra space distributed equally.",
                  explanations: [
                    "flex-grow ensures they expand equally from their base size."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To make a main content area expand while sidebars remain fixed.",
              "To distribute extra space equally among navigation items.",
              "To create flexible form fields that expand to fill available width."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using flex-grow on container instead of items.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".container { flex-grow: 1; }",
                    explanation: "flex-grow is a flex item property, not container."
                  },
                  {
                    description: "Correct",
                    code: ".item { flex-grow: 1; }",
                    explanation: "Apply to items."
                  }
                ]
              },
              {
                description: "Forgetting that flex-grow only distributes extra space, not shrink items.",
                codeExamples: [
                  {
                    description: "Incorrect assumption",
                    code: ".item { flex-grow: 1; width: 500px; }",
                    explanation: "If container is smaller than total widths, items won't shrink unless flex-shrink is also set. Need flex-shrink to allow shrinking."
                  },
                  {
                    description: "Correct",
                    code: ".item { flex: 1 1 auto; }",
                    explanation: "Use flex shorthand to set grow, shrink, and basis."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - flex-grow - https://developer.mozilla.org/en-US/docs/Web/CSS/flex-grow",
              "W3C CSS Flexbox - flex-grow property - https://www.w3.org/TR/css-flexbox-1/#flex-grow-property"
            ]
          }
        ]
      },
      {
        title: "Flex Shrink",
        definitions: [
          "Core Definition: The flex-shrink property determines how much a flex item will shrink relative to other items when there is not enough space in the flex container.",
          "Technical Definition: flex-shrink is a flex item property that specifies the flex shrink factor, a unitless number indicating how the item should shrink when the total size of all items exceeds the container size. Default is 1, meaning all items shrink equally. A value of 0 prevents shrinking. The item's final size is flex-basis minus allocated deficit based on shrink factor and base size.",
          "Beginner-Friendly Explanation: flex-shrink decides if an item can shrink when there isn't enough room. A value of 1 (default) means it can shrink; 0 means it won't shrink and may overflow. It's useful for preventing certain elements (like a logo) from shrinking while allowing others to compress."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Default shrink (1).",
                  code: ".item {\n  flex-shrink: 1;\n}",
                  explanations: [
                    "Item can shrink to fit container.",
                    "All items shrink equally if they have same base size."
                  ]
                },
                {
                  description: "Prevent shrinking.",
                  code: ".no-shrink {\n  flex-shrink: 0;\n}",
                  explanations: [
                    "Item will not shrink below its base size.",
                    "May cause overflow if container too small."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Prevent logo from shrinking in navbar.",
                codeExample: {
                  code: ".navbar {\n  display: flex;\n}\n.logo {\n  flex-shrink: 0;\n}\n.nav-links {\n  flex-shrink: 1;\n}",
                  explanations: [
                    "Logo stays fixed width, nav links shrink if needed.",
                    "Ensures logo remains visible."
                  ]
                },
                outputExample: {
                  outputCode: "When container narrows, nav links shrink but logo keeps its size.",
                  explanations: [
                    "flex-shrink: 0 prevents logo from compressing."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To keep a logo or icon from shrinking in a responsive header.",
              "To allow text to truncate (with overflow hidden) while surrounding elements shrink.",
              "To control which columns shrink first in a table-like layout."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Setting flex-shrink: 0 on all items causing overflow.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".container { display: flex; }\n.item { flex-shrink: 0; width: 300px; }",
                    explanation: "If container is narrower than total, items overflow instead of shrinking."
                  },
                  {
                    description: "Correct",
                    code: ".container { display: flex; }\n.item { flex-shrink: 1; flex-basis: 300px; }",
                    explanation: "Allow shrinking with flex-shrink: 1."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - flex-shrink - https://developer.mozilla.org/en-US/docs/Web/CSS/flex-shrink",
              "W3C CSS Flexbox - flex-shrink property - https://www.w3.org/TR/css-flexbox-1/#flex-shrink-property"
            ]
          }
        ]
      },
      {
        title: "Flex Basis",
        definitions: [
          "Core Definition: The flex-basis property defines the initial main size of a flex item before any growing or shrinking occurs. It acts as the base size for the item along the main axis.",
          "Technical Definition: flex-basis is a flex item property that sets the initial main size. It can be a length (e.g., 200px), a percentage (relative to the flex container's main size), or the keyword auto (default) which uses the item's width or height property (depending on main axis). The final size after flex-grow and flex-shrink is derived from this base. If flex-basis is 0, the item's size is determined entirely by flex-grow/flex-shrink.",
          "Beginner-Friendly Explanation: flex-basis sets the starting size of an item before it grows or shrinks. Think of it as the item's \"preferred\" size along the main axis. If you don't set it, it uses the item's width (or height) if set, otherwise content size. Setting flex-basis: 0 can be useful to make items distribute space purely based on flex-grow."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Fixed basis of 200px.",
                  code: ".item {\n  flex-basis: 200px;\n}",
                  explanations: [
                    "Item starts at 200px wide (in row direction).",
                    "Can grow or shrink from that base."
                  ]
                },
                {
                  description: "Basis 0 for equal distribution.",
                  code: ".item {\n  flex-basis: 0;\n  flex-grow: 1;\n}",
                  explanations: [
                    "All items start at 0 and grow equally, resulting in equal widths.",
                    "Common for equal columns."
                  ]
                },
                {
                  description: "Auto (default).",
                  code: ".item {\n  flex-basis: auto;\n}",
                  explanations: [
                    "Uses width/height if set, else content size.",
                    "Default behavior."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Equal columns using basis 0 and grow 1.",
                codeExample: {
                  code: ".row {\n  display: flex;\n}\n.col {\n  flex-basis: 0;\n  flex-grow: 1;\n}",
                  explanations: [
                    "Each column starts at 0 and grows equally, resulting in equal widths regardless of content.",
                    "This is more predictable than flex-basis: auto with different content sizes."
                  ]
                },
                outputExample: {
                  outputCode: "All columns have equal width.",
                  explanations: [
                    "flex-basis: 0 removes content-based sizing."
                  ]
                }
              },
              {
                description: "Sidebar with fixed basis.",
                codeExample: {
                  code: ".container {\n  display: flex;\n}\n.sidebar {\n  flex-basis: 250px;\n  flex-shrink: 0;\n}\n.main {\n  flex-grow: 1;\n  flex-basis: auto;\n}",
                  explanations: [
                    "Sidebar fixed 250px basis and doesn't shrink.",
                    "Main grows to fill rest.",
                    "Common layout pattern."
                  ]
                },
                outputExample: {
                  outputCode: "Sidebar remains 250px wide; main fills remaining space.",
                  explanations: [
                    "Flex-basis sets initial size; flex-grow expands main."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create equal-width columns regardless of content.",
              "To set a preferred width for a sidebar or card.",
              "To define a minimum starting size for items that can grow."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Confusing flex-basis: 0 with flex-basis: auto; expecting equal widths with auto but content differs.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".item { flex-basis: auto; flex-grow: 1; }",
                    explanation: "Items start with content widths, so even with grow, they won't be equal unless content sizes are equal.",
                  },
                  {
                    description: "Correct",
                    code: ".item { flex-basis: 0; flex-grow: 1; }",
                    explanation: "Use flex-basis: 0 for equal columns."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - flex-basis - https://developer.mozilla.org/en-US/docs/Web/CSS/flex-basis",
              "W3C CSS Flexbox - flex-basis property - https://www.w3.org/TR/css-flexbox-1/#flex-basis-property"
            ]
          }
        ]
      },
      {
        title: "Flex (shorthand)",
        definitions: [
          "Core Definition: The flex property is a shorthand for setting flex-grow, flex-shrink, and flex-basis in a single declaration, providing a concise way to control how flex items grow, shrink, and their base size.",
          "Technical Definition: flex is a shorthand property that sets the flex-grow, flex-shrink, and flex-basis properties. Its value can be: one, two, or three values. Common values include: flex: <number> (sets grow, shrink to 1, basis 0), flex: auto (grow 1, shrink 1, basis auto), flex: initial (grow 0, shrink 1, basis auto), flex: none (grow 0, shrink 0, basis auto). The order is grow, shrink, basis.",
          "Beginner-Friendly Explanation: flex is a shortcut to set how an item grows, shrinks, and its starting size all at once. For example, flex: 1 means \"grow equally and can shrink, starting from 0\". flex: none means \"don't grow or shrink, use content size\"."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "flex: 1 (equal grow, shrink, basis 0).",
                  code: ".item {\n  flex: 1;\n}",
                  explanations: [
                    "Equivalent to flex-grow: 1; flex-shrink: 1; flex-basis: 0;",
                    "Common for equal-width items."
                  ]
                },
                {
                  description: "flex: auto.",
                  code: ".item {\n  flex: auto;\n}",
                  explanations: [
                    "Equivalent to flex-grow: 1; flex-shrink: 1; flex-basis: auto;",
                    "Uses content size as base, then grows/shrinks."
                  ]
                },
                {
                  description: "flex: none.",
                  code: ".item {\n  flex: none;\n}",
                  explanations: [
                    "Equivalent to flex-grow: 0; flex-shrink: 0; flex-basis: auto;",
                    "Item does not grow or shrink; stays at content size."
                  ]
                },
                {
                  description: "flex: 2 1 200px.",
                  code: ".item {\n  flex: 2 1 200px;\n}",
                  explanations: [
                    "Grow factor 2, shrink factor 1, basis 200px.",
                    "Full custom shorthand."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Equal columns with flex: 1.",
                codeExample: {
                  code: ".row {\n  display: flex;\n}\n.col {\n  flex: 1;\n}",
                  explanations: [
                    "All columns have equal width (basis 0, grow equally).",
                    "Very concise and common."
                  ]
                },
                outputExample: {
                  outputCode: "Three equal-width columns.",
                  explanations: [
                    "flex: 1 sets grow=1, shrink=1, basis=0."
                  ]
                }
              },
              {
                description: "Fixed sidebar with flex: 0 0 250px.",
                codeExample: {
                  code: ".sidebar {\n  flex: 0 0 250px;\n}",
                  explanations: [
                    "grow=0, shrink=0, basis=250px.",
                    "Sidebar stays fixed width, no growth or shrink."
                  ]
                },
                outputExample: {
                  outputCode: "Sidebar is 250px wide and does not change size.",
                  explanations: [
                    "Shorthand for fixed-size flex item."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create equal-width columns with flex: 1.",
              "To make a flexible main area with flex: 1 and sidebars fixed.",
              "To prevent shrinking with flex: none."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using flex: 1 expecting basis auto, but it's 0.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".item { flex: 1; width: 200px; }",
                    explanation: "flex: 1 sets basis to 0, ignoring width for basis calculation; the item may not start at 200px but still can grow/shrink. The width is overridden by flex-basis: 0."
                  },
                  {
                    description: "Correct",
                    code: ".item { flex: 1 1 200px; }",
                    explanation: "Specify basis to keep 200px starting size."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - flex - https://developer.mozilla.org/en-US/docs/Web/CSS/flex",
              "W3C CSS Flexbox - flex property - https://www.w3.org/TR/css-flexbox-1/#flex-property"
            ]
          }
        ]
      },
      {
        title: "Order",
        definitions: [
          "Core Definition: The order property controls the order in which flex items appear within a flex container, independent of their order in the source HTML.",
          "Technical Definition: order is a flex item property that specifies the ordinal group to which the item belongs. Items are laid out in ascending order of their order value; items with the same order are in source order. Default is 0. Can be a positive or negative integer. It affects visual order but not DOM order, which may impact accessibility and keyboard navigation.",
          "Beginner-Friendly Explanation: order lets you rearrange items visually without changing the HTML. For example, you can move a sidebar to the left on desktop even if it's after the main content in the DOM, by giving it a lower order value."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Reorder items.",
                  code: ".item-first {\n  order: -1;\n}\n.item-last {\n  order: 1;\n}",
                  explanations: [
                    "Item with order -1 appears before all default (0) items.",
                    "Item with order 1 appears after.",
                    "Can be used to move sidebar before main content."
                  ]
                },
                {
                  description: "Responsive reordering with media query.",
                  code: "@media (max-width: 600px) {\n  .sidebar {\n    order: 2;\n  }\n  .main {\n    order: 1;\n  }\n}",
                  explanations: [
                    "On small screens, main appears before sidebar even if sidebar is first in DOM.",
                    "Common for mobile-first adjustments."
                  ]
                }
              ]
            }
          },
          {
            header: "Examples",
            examples: [
              {
                description: "Moving a button to the end.",
                codeExample: {
                  code: ".container {\n  display: flex;\n}\n.button {\n  order: 1;\n}",
                  explanations: [
                    "Button appears last even if in middle of DOM.",
                    "Useful for aligning action items."
                  ]
                },
                outputExample: {
                  outputCode: "The button is visually placed after other items.",
                  explanations: [
                    "Order property repositions it."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To reorder navigation items at different breakpoints.",
              "To move a call-to-action button to the end of a card.",
              "To place an image above text on mobile but beside on desktop."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Forgetting that order affects visual order only, not DOM, causing accessibility issues.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".item { order: 1; } /* without considering screen reader order */",
                    explanation: "Visually the item moves, but screen readers still read in DOM order, possibly confusing users."
                  },
                  {
                    description: "Correct",
                    code: "/* If order change is critical, consider moving in DOM or use aria attributes */\n.item { order: 1; }\n/* Ensure tabindex or aria-flowto for accessibility */",
                    explanation: "Be aware and mitigate accessibility impact."
                  }
                ]
              }
            ]
          },
          {
            header: "References",
            references: [
              "MDN Web Docs - order - https://developer.mozilla.org/en-US/docs/Web/CSS/order",
              "W3C CSS Flexbox - order property - https://www.w3.org/TR/css-flexbox-1/#order-property"
            ]
          }
        ]
      },
      {
        title: "Gap (row-gap, column-gap)",
        definitions: [
          "Core Definition: The gap property (and its sub-properties row-gap and column-gap) sets the spacing between flex items, both horizontally and vertically, without affecting the outer edges of the container.",
          "Technical Definition: In flexbox, gap, row-gap, and column-gap apply to flex containers. The gap property is a shorthand for row-gap and column-gap, setting the gutters between flex items along the main and cross axes. Values can be a length or percentage (percentages resolve against the container's content box). It does not add space at the start or end of the container, only between items. It is part of CSS Box Alignment Module Level 3.",
          "Beginner-Friendly Explanation: gap is a simple way to add space between flex items without using margins. Instead of adding margin to each item and then removing it from the first/last, you just set gap: 20px on the container, and all items get a 20px gap between them. row-gap is for vertical gaps, column-gap for horizontal gaps."
        ],
        sublists: [
          {
            header: "Syntax",
            syntax: {
              codeExamples: [
                {
                  description: "Uniform gap.",
                  code: ".container {\n  display: flex;\n  gap: 20px;\n}",
                  explanations: [
                    "Sets both row-gap and column-gap to 20px.",
                    "Items have 20px space between them in both axes."
                  ]
                },
                {
                  description: "Different row and column gaps.",
                  code: ".container {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px 20px;\n}",
                  explanations: [
                    "row-gap: 10px; column-gap: 20px.",
                    "Vertical gaps 10px, horizontal gaps 20px."
                  ]
                },
                {
                  description: "Separate row-gap and column-gap.",
                  code: ".container {\n  display: flex;\n  flex-wrap: wrap;\n  row-gap: 15px;\n  column-gap: 25px;\n}",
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
                  code: ".card-grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.card {\n  flex: 1 1 200px;\n}",
                  explanations: [
                    "Cards have 16px gap between them in all directions.",
                    "No need for margin tricks."
                  ]
                },
                outputExample: {
                  outputCode: "Cards are spaced evenly with 16px gaps between each other and between rows.",
                  explanations: [
                    "Gap adds spacing only between items, not on edges."
                  ]
                }
              },
              {
                description: "Horizontal navigation with column-gap.",
                codeExample: {
                  code: ".nav {\n  display: flex;\n  column-gap: 24px;\n}",
                  explanations: [
                    "Only horizontal gaps between nav items.",
                    "Vertical gaps unaffected (though single row)."
                  ]
                },
                outputExample: {
                  outputCode: "Navigation items have 24px space between them horizontally.",
                  explanations: [
                    "column-gap is for main-axis gaps in row direction."
                  ]
                }
              }
            ]
          },
          {
            header: "Real-World Cases",
            definitions: [
              "To create a simple responsive card grid with consistent spacing.",
              "To space navigation links without extra margins.",
              "To add gutters between columns in a multi-column flex layout."
            ]
          },
          {
            header: "Common Errors",
            examples: [
              {
                description: "Using gap on non-flex containers (or older browsers) where it has no effect.",
                codeExamples: [
                  {
                    description: "Incorrect",
                    code: ".block { gap: 10px; } /* not flex/grid */",
                    explanation: "gap only works on flex and grid containers; on block it does nothing."
                  },
                  {
                    description: "Correct",
                    code: ".flex { display: flex; gap: 10px; }",
                    explanation: "Use on flex container."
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
      }
    ]
  }
]

export const CSSFlexParent: Components[] = [
    {
        title: 'display', definition: 'Defines a flex container and establishes a new flex formatting context for its immediate children.', example: {
            codeExamples: [
                {description: 'flex', code: `.container {\n    display: flex;\n}`,}, 
                {description: 'inline-flex', code: `.container {\n    display: inline-flex;\n}`}
            ], explanations: [
                'This turns the .container div into a block-level flex container.',
                'Its children instantly become flex items, aligning themselves in a row by default.'
            ]
        }
    }, {
        title: 'flex-direction', definition: 'Establishes the main axis, defining the direction flex items are placed in the container.',
        listsWithButtons: {
            columns: 4, lists: [
                {value: 'row', definition: 'Positions items horizontally from left to right in LTR languages.'}, 
                {value: 'row-reverse', definition: 'Positions items horizontally from right to left in LTR languages.'}, 
                {value: 'column', definition: 'Stacks items vertically from top to bottom.'}, 
                {value: 'column-reverse', definition: 'Stacks items vertically from bottom to top.'}].map((val) => (
                {
                    title: val.value, definition: val.definition, example: {
                        codeExample: {code: `.container {\n    display: flex;\n    flex-direction: ${val.value};\n    background-color: DodgerBlue;\n}`,},
                        outputExample: {outputHTML: <div style={{display: 'flex', flexDirection: val.value as CSSProperties['flexDirection'], backgroundColor: 'dodgerblue'}}>
                            {[1, 2, 3, 4, 5].map((index) => <div className="bg-[#f1f1f1] w-[50px] m-[10px] text-center text-[30px]">{index}</div>)}
                        </div>},
                        explanation: 'Stacks the flex items vertically from top to bottom, turning the vertical direction into your main axis and the horizontal direction into your cross axis.'
                    }
                }
            )), 
        }
    }, {
        title: 'flex-wrap', definition: 'Controls whether the flex container forces items onto a single line or allows them to wrap onto multiple lines if space runs out.',
        listsWithButtons: {
            lists: [
                {value: 'nowrap', definition: 'Items stay on one single line. They will shrink to try and fit, and will overflow the container if they cannot shrink further.'}, 
                {value: 'wrap', definition: 'Items break onto multiple lines from top to bottom as needed based on their size.'}, 
                {value: 'wrap-reverse', definition: 'Items break onto multiple lines, but the lines flow in reverse order (from bottom to top).'}].map((val) => (
                {
                    title: val.value, definition: val.definition, example: { 
                        codeExample: {code: `.container {\n    display: flex;\n    flex-wrap: ${val.value};\n    background-color: DodgerBlue;\n}`,},
                        outputExample: {outputHTML: <div style={{display: 'flex', flexWrap: val.value as CSSProperties['flexWrap'], backgroundColor: 'dodgerblue'}}>
                            {new Array(15).fill(0).map((_, index) => <div className="bg-[#f1f1f1] w-[50px] m-[10px] text-center text-[30px]">{index+1}</div>)}
                        </div>},
                    }
                }
            ))
        }
    }, {
        title: 'flex-flow', definition: 'A shorthand property that combines flex-direction and flex-wrap.', examplesWithDropdowns: 
            [
                'row nowrap', 'row wrap', 'row wrap-reverse', 
                'row-reverse nowrap', 'row-reverse wrap', 'row-reverse wrap-reverse',
                'column nowrap', 'column wrap', 'column wrap-reverse', 
                'column-reverse nowrap', 'column-reverse wrap', 'column-reverse wrap-reverse'
            ].map((val) => (
                {
                    description: val, 
                    codeExample: {code: `.container {\n    display: flex;\n    flex-flow: ${val};\n    background-color: DodgerBlue;\n}`,},
                    outputExample: {outputHTML: <div style={{display: 'flex', flexFlow: val as CSSProperties['flexFlow'], backgroundColor: 'dodgerblue'}}>
                            {new Array(15).fill(0).map((_, index) => <div className="bg-[#f1f1f1] w-[50px] m-[10px] text-center text-[30px]">{index+1}</div>)}
                        </div>},
                }
            ))
        
    }, {
        title: 'justify-content', definition: 'Aligns flex items along the main axis. It distributes extra free space when items don\'t take up the full width/height of the line.', 
        listsWithButtons: {
            lists: [
                {value: 'flex-start',    definition: <>Items pack tight against the <strong>start</strong> of the main axis.</>},
                {value: 'flex-end',      definition: <>Items pack tight against the <strong>end</strong> of the main axis.</>},
                {value: 'center',        definition: <>Items pack tightly together in the <strong>middle</strong>.</>},
                {value: 'space-between', definition: <>First item at the start, last item at the end, empty space <strong>split evenly</strong> between remaining gaps.</>},
                {value: 'space-around',  definition: <>Items distribute with <strong>equal space on both sides</strong> of each item. Outer edges have half the spacing of inner gaps.</>},
                {value: 'space-evenly',  definition: <><strong>Identical spacing</strong> everywhere, including both outer edges and between all items.</>},
            ].map((val) => (
                {
                    title: val.value, definition: val.definition,
                    example: {
                        codeExample: {code: `.container {\n    display: flex;\n    flex-direction: row;\n    justify-content: ${val.value};\n    background-color: DodgerBlue;\n}`,},
                        outputExample: {outputHTML: <div style={{display: 'flex', justifyContent: val.value as CSSProperties['justifyContent'], backgroundColor: 'dodgerblue'}}>
                                {new Array(4).fill(0).map((_, index) => <div className="bg-[#f1f1f1] p-[10px] w-[40px] m-[5px] text-center">{index+1}</div>)}
                            </div>},
                    }
                }
            ))
        }
    }, {
        title: 'align-content', definition: 'Aligns a flex container\'s lines when there is extra space in the cross axis. Note: This property only has an effect when there are multiple lines of items (i.e., flex-wrap: wrap is active).', 
        listsWithButtons: {
            columns: 4,
            lists: [
                {value: 'stretch', definition: 'Flex lines stretch to take up all remaining empty space.'},
                {value: 'center', definition: 'Packs all flex lines tightly together in the exact middle of the container.'},
                {value: 'flex-start', definition: 'Packs all flex lines tightly together at the beginning of the container.'},
                {value: 'flex-end', definition: 'Packs all flex lines tightly together at the end of the container.'},
                {value: 'space-between', definition: 'Evenly distributes lines. First line hits the top edge, last line hits the bottom edge.'},
                {value: 'space-around',  definition: 'Distributes lines evenly with equal space allocated around each individual line.'},
                {value: 'space-evenly',  definition: 'Distributes lines so that the space between any two lines (and the edges) is completely identical.'},
            ].map((val) => (
                {
                    title: val.value, definition: val.definition, example: {
                        isTwoCols: true,
                        codeExample: {
                            code: `.container {\n    display: flex;\n    flex-wrap: wrap;\n    align-content: ${val.value};\n    background-color: DodgerBlue;\n    width: 100px;\n    height: 250px;\n    padding: 5px;\n}\n\n\n`
                        },
                        outputExample: {outputHTML: <div className="flex bg-[dodgerblue] w-[200px] h-[250px] p-[5px]" style={{flexWrap: 'wrap', alignContent: val.value as CSSProperties['alignContent']}}>
                                {new Array(4).fill(0).map((_, index) => <div className="bg-[#f1f1f1] w-full h-[30px]">{index+1}</div>)}
                            </div>},
                        explanations: [
                            <><strong>flex-wrap: wrap;</strong> -  Required! Allows items to form multiple lines</>,
                            <><strong>height: 250px;</strong> - Required! Provides extra space to distribute</>
                        ]
                    }
                }
            ))
        }
    }, {
        title: 'align-items', definitions: ['Aligns flex items along the cross axis for the current flex line.','Think of it as justify-content but for the perpendicular axis.'], 
        listsWithButtons: {
            lists: [
                {value: 'stretch', definition: 'Items expand to fill the entire container along the cross axis (if heights/widths are not fixed).'},
                {value: 'center', definition: 'Items align perfectly in the middle of the cross axis.'},
                {value: 'flex-start', definition: 'Items align flush against the start edge of the cross axis.'},
                {value: 'flex-end', definition: 'Items align flush against the end edge of the cross axis.'},
                {value: 'baseline', definition: 'Items align matching the baseline of their internal text.'}
            ].map((val) => (
                {
                    title: val.value, definition: val.definition, example: {
                        isTwoCols: true,
                        codeExample: {
                            code: `.container {\n    width: 300px;\n    height: 200px;\n    border: 1px solid black;\n    display: flex;\n    flex-direction: row;\n    align-items: ${val.value};\n}\n\n`
                        },
                        outputExample: {
                            outputHTML: <div className="w-[300px] h-[200px] flex" style={{border: '1px solid black', flexDirection: 'row', alignItems: val.value}}>
  <div style={{backgroundColor: 'coral', minHeight: '50px'}}>min-height: 50px;</div>
  <div style={{backgroundColor: 'lightblue', minHeight: '100px'}}>min-height: 100px;</div>  
  <div style={{backgroundColor: 'lightgreen', minHeight: '150px'}}>min-height: 150px;</div>
</div>
                        }
                    }
                }
            ))
        }
    }, {
        title: 'gap (row-gap, column-gap)', definition: 'Explicitly sets the spacing (gutters) between flex items, preventing them from touching.',
        exampleForm: {
            inputsForms: [
                { label: 'How many gaps', value: '20'}
            ],
            example: (e) => ({
                codeExample: {code: `.container {\n    display: flex;\n    gap: ${e[0].value}px;\n}`},
                outputExample: {
                    outputHTML: <div className="flex bg-[dodgerblue] p-[5px] gap-[20px]" style={{gap: `${e[0].value}px`}}>
                        {new Array(4).fill(0).map((_, index) => <div className="bg-[#f1f1f1] w-[30px] h-[30px] text-center">{index+1}</div>)}
                    </div>
                },
                explanation: 'Puts exactly specific value of space between adjacent items without having to hassle with tricky margin calculations on individual child elements.'
            })
        }
    }
]

export const CSSFlexChild: Components[] = [
    {
        title: 'What is Java?'
    }
]

/*
2. Child Properties (The Flex Items)
These properties apply directly to the individual elements inside a flex container.

order
Definition: Controls the visual order in which items appear inside the container.

Values: Integer (default: 0)

Example:

CSS
.item-two {
  order: -1;
}
Explanation: Because its order is lower than the default 0 of the other items, .item-two will jump to the very front of the line visually, even if it is second in the HTML markup.

flex-grow
Definition: Defines the ability for a flex item to grow if necessary. It dictates what amount of the available space inside the container the item should take up.

Values: Number (default: 0)

Example:

CSS
.item-main {
  flex-grow: 2;
}
Explanation: If there is extra space left over in the container, this item will grab twice as much of that empty space as any item set to flex-grow: 1. If left at 0, it won't grow at all.

flex-shrink
Definition: Defines the ability for a flex item to shrink when space is scarce.

Values: Number (default: 1)

Example:

CSS
.item-stubborn {
  flex-shrink: 0;
}
Explanation: If the container gets squished, .item-stubborn refuses to shrink and will preserve its original size, forcing other items to shrink more aggressively to compensate.

flex-basis
Definition: Defines the default size of an element before the remaining space is distributed via growing or shrinking.

Values: auto (default) | Any length value (e.g., 200px, 25%)

Example:

CSS
.item {
  flex-basis: 250px;
}
Explanation: Tells the layout engine: "Try to start this item out at exactly 250px wide." From there, flex-grow or flex-shrink will scale it up or down if needed.

flex
Definition: The shorthand property for flex-grow, flex-shrink, and flex-basis combined. The second and third parameters are optional.

Values: Recommended default shorthands include auto (1 1 auto) and none (0 0 auto).

Example:

CSS
.item {
  flex: 1 0 300px;
}
Explanation: This expands to flex-grow: 1, flex-shrink: 0, and flex-basis: 300px. The item starts at 300px, refuses to shrink below that, but will happily grow to absorb extra space.

align-self
Definition: Allows the default alignment (or the one specified by align-items) to be overridden for an individual flex item.

Values: auto | stretch | flex-start | flex-end | center | baseline

Example:

CSS
.container {
  display: flex;
  align-items: flex-start;
}
.item-rebel {
  align-self: flex-end;
}
Explanation: While all other items hug the top of the container (flex-start), .item-rebel breaks ranks and aligns itself completely to the bottom edge (flex-end).
*/