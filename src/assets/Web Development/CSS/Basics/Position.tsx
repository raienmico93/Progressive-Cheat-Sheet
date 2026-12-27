import { type Components } from "../../../../components/Documentation"

export const CSSPosition: Components[] = [
    {
        title: "CSS Position",
        definitions: [
            "Core Definition: CSS position is a property that determines how an element is placed in the document, controlling its location relative to its normal flow, containing block, or viewport.",
            "Technical Definition: The position property specifies the positioning scheme used to calculate an element's box offset from its normal position, a containing block, the viewport, or a sticky constraint rectangle, via the top, right, bottom, left, and z-index properties.",
            "Beginner-Friendly Explanation: CSS position is like telling a web page where exactly to put things—whether they stay in normal order, shift slightly, float above others, stay fixed on screen, or stick when you scroll."
        ],
        lists: [
            // Core Concept: static
            {
                title: 'position: static',
                definitions: [
                    "Core Definition: The default position value where an element follows the normal document flow.",
                    "Technical Definition: The element is positioned according to the normal flow of the document; the top, right, bottom, left, and z-index properties have no effect. It does not establish a new containing block for absolutely positioned descendants.",
                    "Beginner-Friendly Explanation: Static means the element just sits where it naturally would on the page, like a normal paragraph; you can't nudge it with left or top."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic syntax for static positioning",
                                    code: `/* No offset properties needed */\nselector {\n    position: static;\n}`,
                                    explanations: [
                                        "position property set to static.",
                                        "This is the default value and often omitted.",
                                        "The element remains in normal flow."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: "Default static positioning demonstrates normal flow.",
                                codeExamples: [
                                    {
                                        description: "HTML and CSS for a static element",
                                        code: `<!-- HTML -->
<div class="box">Static Element</div>

/* CSS */
.box {
    position: static; /* default, can be omitted */
    background-color: lightblue;
    padding: 10px;
}`,
                                        explanations: [
                                            "The element has position: static.",
                                            "It is placed in the document according to normal flow (one after another).",
                                            "No offsets are applied, so it remains at its natural location."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Rendered output: A light blue box with text "Static Element" appears exactly where it would naturally be in the document flow, no visual shift.`,
                                    explanations: [
                                        "Because position is static, the browser ignores any potential offset properties.",
                                        "The box is placed in its normal position among other elements."
                                    ]
                                },
                                explanations: [
                                    "Program execution flow: Browser parses HTML, builds DOM tree, applies CSS rules, computes layout using normal flow algorithm; since position is static, the box is laid out at its natural inline/block location."
                                ]
                            },
                            {
                                description: "Offsets are ignored in static positioning.",
                                codeExamples: [
                                    {
                                        description: "Attempt to move a static element with offsets",
                                        code: `/* CSS */
.box {
    position: static;
    top: 100px;   /* ignored */
    left: 50px;   /* ignored */
    background-color: coral;
}`,
                                        explanations: [
                                            "The top and left properties are specified.",
                                            "Because position is static, these offsets are completely ignored.",
                                            "The element will render exactly as if no offsets were present."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Rendered output: The coral box appears in its natural position without any downward or rightward shift.`,
                                    explanations: [
                                        "No visual change occurs because offsets do not apply to static elements."
                                    ]
                                },
                                explanations: [
                                    "Program execution flow: CSS parser sees position: static, so offset declarations are discarded during layout calculation."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Default paragraphs, images, and most content in articles where natural flow is desired.",
                            "Resetting an element to normal flow after it was accidentally positioned.",
                            "Baseline before applying relative or absolute positioning to a child."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: "Expecting offsets to move a static element.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `.box {
    position: static;
    top: 20px;  /* expected to shift down */
}`,
                                        explanations: [
                                            "Developer expects the element to move 20px down.",
                                            "Static positioning ignores top, so no movement occurs."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `.box {
    position: relative; /* change to relative */
    top: 20px;
}`,
                                        explanations: [
                                            "Using position: relative allows the top offset to take effect.",
                                            "The element will shift down by 20px while preserving its original space."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Debugging technique: Inspect the element in browser DevTools; if the position value is static, all offsets are ignored. Change to relative or another positioned value."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN Web Docs: position - https://developer.mozilla.org/en-US/docs/Web/CSS/position",
                            "W3C CSS Positioned Layout Module Level 3 - https://www.w3.org/TR/css-position-3/"
                        ]
                    }
                ]
            },

            // Core Concept: relative
            {
                title: 'position: relative',
                definitions: [
                    "Core Definition: Positions an element relative to its normal position while reserving its original space in the layout.",
                    "Technical Definition: The box is offset relative to its normal position in the flow; it remains in flow and continues to occupy its original space. It establishes a new containing block for absolutely positioned descendants.",
                    "Beginner-Friendly Explanation: Relative positioning lets you nudge an element from where it would normally be, but the space it originally took up is still kept, so other content doesn't move into that space."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic syntax for relative positioning with offsets",
                                    code: `selector {
    position: relative;
    top: 10px;
    left: 20px;
}`,
                                    explanations: [
                                        "position: relative enables offset properties.",
                                        "top moves the element down by 10px from its normal top edge.",
                                        "left moves the element right by 20px from its normal left edge."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: "Simple relative offset with preserved space.",
                                codeExamples: [
                                    {
                                        description: "HTML and CSS for a relative shift",
                                        code: `<!-- HTML -->
<p>Paragraph before</p>
<div class="box">Relative Box</div>
<p>Paragraph after</p>

/* CSS */
.box {
    position: relative;
    top: 15px;
    left: 30px;
    background-color: lightgreen;
    padding: 5px;
}`,
                                        explanations: [
                                            "The .box is positioned relative to its normal spot.",
                                            "It moves 15px down and 30px right.",
                                            "The original space where it would have been remains empty, so the following paragraph does not move up."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Rendered output: The green box appears shifted right and down from its normal spot. The paragraphs before and after remain in their original positions, leaving an empty gap where the box would have been.`,
                                    explanations: [
                                        "Because position: relative preserves layout space, the following paragraph starts after the original space, not after the moved box."
                                    ]
                                },
                                explanations: [
                                    "Program execution flow: Browser calculates normal flow positions first, then applies relative offsets to the box's visual rendering while keeping the flow layout unchanged."
                                ]
                            },
                            {
                                description: "Relative parent as containing block for absolute child.",
                                codeExamples: [
                                    {
                                        description: "Using relative to constrain absolute positioning",
                                        code: `<!-- HTML -->
<div class="parent">
    Parent
    <div class="child">Absolute Child</div>
</div>

/* CSS */
.parent {
    position: relative;
    width: 300px;
    height: 150px;
    background-color: #f0f0f0;
}
.child {
    position: absolute;
    top: 20px;
    right: 20px;
    background-color: tomato;
    color: white;
    padding: 5px;
}`,
                                        explanations: [
                                            "The parent has position: relative, making it the containing block.",
                                            "The child uses position: absolute and offsets relative to the parent's padding box.",
                                            "The child is removed from flow and placed 20px from the top and 20px from the right of the parent."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Rendered output: A grey parent box 300x150px; a red child box appears in the top-right corner, 20px from top and right edges of the parent. The child does not affect parent's layout.`,
                                    explanations: [
                                        "Without relative on the parent, the absolute child would position relative to the nearest positioned ancestor or viewport."
                                    ]
                                },
                                explanations: [
                                    "Program execution flow: The browser establishes the parent as the containing block due to position: relative; the absolute child's offsets are then computed relative to that parent's padding box."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Small adjustments to icons or text without altering layout.",
                            "Creating a positioning context for dropdown menus or tooltips.",
                            "Offsetting a decorative element slightly from its normal location.",
                            "Setting up a parent container for a badge or notification dot."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: "Confusing percentage offsets to refer to element size instead of containing block.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `.box {
    position: relative;
    top: 50%;   /* developer expects 50% of its own height */
    left: 50%;  /* expects 50% of its own width */
}`,
                                        explanations: [
                                            "Percentage offsets for relative positioning are relative to the containing block's dimensions, not the element's own size.",
                                            "This may cause unexpected large shifts if the containing block is much larger."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `.box {
    position: relative;
    top: 10px; /* use pixel values for precise control */
    left: 10px;
}`,
                                        explanations: [
                                            "Use pixel values for fine-tuning relative offsets.",
                                            "If percentage is needed, ensure the containing block dimensions are understood."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Debugging technique: Use DevTools to inspect the computed style and check the containing block size; adjust offset values accordingly."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN Web Docs: position - https://developer.mozilla.org/en-US/docs/Web/CSS/position",
                            "W3C CSS Positioned Layout Module Level 3 - https://www.w3.org/TR/css-position-3/"
                        ]
                    }
                ]
            },

            // Core Concept: absolute
            {
                title: 'position: absolute',
                definitions: [
                    "Core Definition: Removes the element from normal flow and positions it relative to the nearest positioned ancestor or the initial containing block.",
                    "Technical Definition: The box is removed from normal flow and no space is reserved. It is positioned relative to the padding box of its nearest positioned ancestor (position not static) or the initial containing block if no such ancestor exists. Offsets specify distances from corresponding edges.",
                    "Beginner-Friendly Explanation: Absolute takes an element out of the normal flow and places it exactly where you tell it, based on the nearest parent that is not static; if there is none, it uses the whole page."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic syntax for absolute positioning",
                                    code: `selector {
    position: absolute;
    top: 20px;
    right: 30px;
    /* bottom and left can also be used */
}`,
                                    explanations: [
                                        "position: absolute removes the element from normal flow.",
                                        "top and right position it relative to the containing block's top and right edges.",
                                        "If only one offset from an axis is specified, the other is auto."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: "Absolute badge inside a relatively positioned card.",
                                codeExamples: [
                                    {
                                        description: "HTML and CSS for a notification badge",
                                        code: `<!-- HTML -->
<div class="card">
    <img src="avatar.jpg" alt="Avatar">
    <span class="badge">3</span>
</div>

/* CSS */
.card {
    position: relative; /* containing block */
    display: inline-block;
}
.badge {
    position: absolute;
    top: -5px;
    right: -5px;
    background-color: red;
    color: white;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    text-align: center;
    line-height: 20px;
    font-size: 12px;
}`,
                                        explanations: [
                                            ".card is position: relative, so .badge positions relative to it.",
                                            ".badge is absolutely positioned at top -5px and right -5px, slightly outside the card.",
                                            "The badge is removed from flow and does not affect card layout."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Rendered output: A red circular badge with the number 3 appears at the top-right corner of the card, overlapping slightly outside the card's border. The card itself maintains its size; the badge does not push content.`,
                                    explanations: [
                                        "Negative offsets move the badge outside the card, a common pattern for notification badges."
                                    ]
                                },
                                explanations: [
                                    "Program execution flow: Browser determines .card as containing block due to position: relative; then positions .badge relative to .card's padding box, removed from flow."
                                ]
                            },
                            {
                                description: "Full-cover overlay using inset: 0.",
                                codeExamples: [
                                    {
                                        description: "Overlay covering entire parent",
                                        code: `<!-- HTML -->
<div class="container">
    <img src="photo.jpg" alt="Photo">
    <div class="overlay">Overlay Text</div>
</div>

/* CSS */
.container {
    position: relative;
    display: inline-block;
}
.overlay {
    position: absolute;
    inset: 0; /* shorthand for top:0; right:0; bottom:0; left:0; */
    background-color: rgba(0,0,0,0.5);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
}`,
                                        explanations: [
                                            ".container is relative; .overlay is absolute.",
                                            "inset: 0 sets all four offsets to 0, making the overlay stretch to cover the entire container's padding box.",
                                            "The overlay is removed from flow and overlays the image."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Rendered output: A semi-transparent black overlay covers the entire photo inside the container, with "Overlay Text" centered horizontally and vertically. The image remains visible beneath the overlay.`,
                                    explanations: [
                                        "Using inset:0 is equivalent to top:0; right:0; bottom:0; left:0, causing the absolutely positioned element to fill the containing block."
                                    ]
                                },
                                explanations: [
                                    "Program execution flow: The containing block (.container) has its padding box measured; the absolutely positioned .overlay with all offsets set to 0 is stretched to match that box, then flex centers its content."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Modal dialogs and popups centered over content.",
                            "Dropdown menus attached to a button.",
                            "Tooltips near an icon or link.",
                            "Image captions or gradient overlays.",
                            "Notification badges and indicator dots."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: "No positioned ancestor causing unexpected positioning relative to viewport.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `<!-- HTML -->
<div class="parent">
    <div class="child">Child</div>
</div>

/* CSS */
.parent {
    /* no position set, remains static */
}
.child {
    position: absolute;
    top: 0;
    left: 0;
}`,
                                        explanations: [
                                            "The .parent is static, so it is not a containing block.",
                                            "The absolutely positioned child will position relative to the nearest positioned ancestor or viewport, not the parent.",
                                            "This causes unexpected placement, often at the top-left of the page."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `.parent {
    position: relative; /* make parent positioned */
}
.child {
    position: absolute;
    top: 0;
    left: 0;
}`,
                                        explanations: [
                                            "Adding position: relative to the parent makes it the containing block.",
                                            "The child now positions at the top-left corner of the parent."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Debugging technique: In DevTools, check the computed position of ancestors. If none are positioned, the viewport is used. Add position: relative to the desired ancestor."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN Web Docs: position - https://developer.mozilla.org/en-US/docs/Web/CSS/position",
                            "W3C CSS Positioned Layout Module Level 3 - https://www.w3.org/TR/css-position-3/"
                        ]
                    }
                ]
            },

            // Core Concept: fixed
            {
                title: 'position: fixed',
                definitions: [
                    "Core Definition: Positions the element relative to the viewport, so it remains fixed during scrolling.",
                    "Technical Definition: The box is removed from normal flow and positioned relative to the viewport, unless an ancestor has a transform, perspective, filter, or will-change that establishes a containing block. Offsets are relative to the viewport.",
                    "Beginner-Friendly Explanation: Fixed puts an element in a spot on your screen that doesn't move when you scroll, like a chat button always visible."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic syntax for fixed positioning",
                                    code: `selector {
    position: fixed;
    bottom: 20px;
    right: 20px;
}`,
                                    explanations: [
                                        "position: fixed removes from flow and fixes to viewport.",
                                        "bottom and right offset from viewport edges.",
                                        "Element will stay at that position while scrolling."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: "Fixed back-to-top button.",
                                codeExamples: [
                                    {
                                        description: "HTML and CSS for a fixed button",
                                        code: `<!-- HTML -->
<button class="back-to-top">↑ Top</button>

/* CSS */
.back-to-top {
    position: fixed;
    bottom: 20px;
    right: 20px;
    padding: 10px 15px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}`,
                                        explanations: [
                                            "The button is fixed 20px from the bottom and right of the viewport.",
                                            "It will remain in that exact screen location while the page scrolls.",
                                            "No space is reserved for it in the layout."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Rendered output: A blue button labeled "↑ Top" is visible at the bottom-right corner of the browser window and remains there even when scrolling up or down.`,
                                    explanations: [
                                        "Because it is fixed to the viewport, its position is static relative to the browser window, not the document."
                                    ]
                                },
                                explanations: [
                                    "Program execution flow: Browser calculates viewport dimensions and positions the fixed element relative to the viewport; during scrolling, the element's coordinates remain unchanged because they are not tied to the document's scroll offset."
                                ]
                            },
                            {
                                description: "Fixed header that stays on top.",
                                codeExamples: [
                                    {
                                        description: "CSS for a fixed header",
                                        code: `/* CSS */
.header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    background-color: #333;
    color: white;
    padding: 15px;
    z-index: 1000;
}
.main-content {
    margin-top: 80px; /* offset for fixed header height */
}`,
                                        explanations: [
                                            "The header is fixed to the top-left of viewport with full width.",
                                            "z-index ensures it stays above other content.",
                                            "Main content needs a top margin equal to header height to avoid being hidden underneath."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Rendered output: A dark header bar remains at the top of the browser window even when scrolling. The main content starts below it because of the margin-top.`,
                                    explanations: [
                                        "Fixed positioning removes the header from flow; without margin-top, content would begin behind the header."
                                    ]
                                },
                                explanations: [
                                    "Program execution flow: The header is positioned at viewport top-left; because it's removed from flow, the following content's normal position is at top 0, so margin-top is used to push it down."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Sticky navigation bars that remain visible while scrolling.",
                            "Floating action buttons (e.g., chat support, back-to-top).",
                            "Cookie consent banners fixed to bottom.",
                            "Persistent shopping cart summary or notification icons.",
                            "Modal backdrops and dialogs that stay centered on screen."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: "Fixed element moves with scroll due to transformed ancestor.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `<!-- HTML -->
<div class="ancestor" style="transform: translateX(0);">
    <div class="fixed-child" style="position: fixed; top: 0; left: 0;">Fixed?</div>
</div>`,
                                        explanations: [
                                            "The ancestor has a transform, which makes it the containing block for fixed descendants.",
                                            "The child behaves like absolute relative to that ancestor, not the viewport, so it will scroll with the ancestor.",
                                            "Unexpected behavior if developer intended viewport fixation."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `<!-- Remove transform from ancestor or move fixed element outside -->
<div class="ancestor">
    <!-- no transform -->
    <div class="fixed-child" style="position: fixed; top: 0; left: 0;">Fixed</div>
</div>

/* Or place the fixed element as a direct child of body */`,
                                        explanations: [
                                            "To ensure viewport fixation, avoid transforms/filters/perspective on ancestors of fixed elements.",
                                            "Move the fixed element outside any transformed containers."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Debugging technique: Use DevTools to inspect ancestors for transform, filter, perspective, or will-change. Remove or relocate the fixed element."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN Web Docs: position - https://developer.mozilla.org/en-US/docs/Web/CSS/position",
                            "W3C CSS Positioned Layout Module Level 3 - https://www.w3.org/TR/css-position-3/"
                        ]
                    }
                ]
            },

            // Core Concept: sticky
            {
                title: 'position: sticky',
                definitions: [
                    "Core Definition: A hybrid of relative and fixed positioning; the element is treated as relative until a scroll threshold is crossed, then it sticks like fixed within its containing block.",
                    "Technical Definition: The box is treated as relative until its containing block edge crosses a specified threshold (e.g., top: 0), after which it becomes stuck like fixed until the containing block's opposite edge is reached. It remains in normal flow and creates a new containing block for absolutely positioned descendants.",
                    "Beginner-Friendly Explanation: Sticky is like a magnet: an element scrolls normally, but when it reaches a certain point (like the top of the screen), it sticks there until its container scrolls away."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic syntax for sticky positioning",
                                    code: `selector {
    position: sticky;
    top: 0;
    /* or bottom, left, right with appropriate thresholds */
}`,
                                    explanations: [
                                        "position: sticky enables sticky behavior.",
                                        "top: 0 defines the threshold: the element sticks when its top edge reaches 0px from the top of the scroll container/viewport.",
                                        "Without a threshold, sticky behaves like relative."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: "Sticky table header.",
                                codeExamples: [
                                    {
                                        description: "HTML and CSS for sticky table header",
                                        code: `<!-- HTML -->
<div class="table-container">
    <table>
        <thead>
            <tr><th>Header 1</th><th>Header 2</th></tr>
        </thead>
        <tbody>
            <!-- many rows -->
        </tbody>
    </table>
</div>

/* CSS */
.table-container {
    max-height: 300px;
    overflow-y: auto; /* scroll container */
}
thead th {
    position: sticky;
    top: 0;
    background-color: #f0f0f0;
}`,
                                        explanations: [
                                            ".table-container has overflow-y: auto, making it the scroll container.",
                                            "th elements are sticky with top: 0.",
                                            "When scrolling the container, header cells stick to the top of the container until the table scrolls past."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Rendered output: A scrollable table with max-height 300px. When you scroll down, the table header row stays visible at the top of the scroll container, while body rows scroll underneath.`,
                                    explanations: [
                                        "The sticky th elements are constrained within their parent (thead/tr), but they remain visible until the table's bottom edge reaches the top of the scroll container."
                                    ]
                                },
                                explanations: [
                                    "Program execution flow: The scroll container is determined; as the container scrolls, the th's top edge approaches 0 (the container's top). Once it reaches 0, the th is visually fixed at that position but remains within its containing block, so it stops sticking when the table's bottom edge pushes it away."
                                ]
                            },
                            {
                                description: "Sticky sidebar within a flex container.",
                                codeExamples: [
                                    {
                                        description: "Sticky sidebar alongside content",
                                        code: `<!-- HTML -->
<div class="layout">
    <aside class="sidebar">Sticky Sidebar</aside>
    <main class="content">Main content with long text...</main>
</div>

/* CSS */
.layout {
    display: flex;
    align-items: flex-start;
}
.sidebar {
    position: sticky;
    top: 20px;
    width: 200px;
}`,
                                        explanations: [
                                            "The sidebar is a flex item with position: sticky and top: 20px.",
                                            "It scrolls normally with the page until its top edge reaches 20px from the viewport top.",
                                            "Then it sticks until the bottom of its parent (.layout) reaches it."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Rendered output: On page scroll, the sidebar moves with the content initially; when its top edge is 20px from the viewport top, it stays fixed at that position while the main content continues scrolling. It releases when the layout container's bottom edge catches up.`,
                                    explanations: [
                                        "The sticky element is constrained by its parent's height, so it cannot stick beyond the parent's bottom."
                                    ]
                                },
                                explanations: [
                                    "Program execution flow: The browser tracks the scroll position and the sticky element's containing block. When the threshold is met, the element is painted as fixed relative to the viewport, but layout space remains. Its sticking region is limited by the containing block's dimensions."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Sticky navigation bars that become fixed after scrolling past hero.",
                            "Table headers in long tables.",
                            "Section headings that stay visible while reading within a section.",
                            "Sticky sidebars or filters in e-commerce or dashboards.",
                            "Back-to-top button that becomes sticky after scrolling down."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: "Sticky not working because parent has overflow: hidden.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `<!-- HTML -->
<div style="overflow: hidden; height: 100px;">
    <div style="position: sticky; top: 0;">Sticky item</div>
</div>`,
                                        explanations: [
                                            "The parent has overflow: hidden, which clips any content outside its box.",
                                            "The sticky element cannot stick relative to the viewport because the parent prevents it from moving outside, and the parent itself does not scroll.",
                                            "Result: no sticking effect."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `<div style="overflow: visible; /* or make parent the scroll container with overflow-y: auto */">
    <div style="position: sticky; top: 0;">Sticky item</div>
</div>`,
                                        explanations: [
                                            "Ensure no ancestor between the sticky element and the scroll container has overflow: hidden/scroll/auto unless it is the intended scroll container.",
                                            "If a parent must have overflow hidden, consider making it the scroll container with overflow-y: auto and a fixed height."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Debugging technique: Inspect ancestors for overflow values. Remove overflow hidden or set it to visible, or assign the scroll container appropriately."
                                ]
                            },
                            {
                                description: "Sticky element not sticking because missing threshold.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `.sticky {
    position: sticky;
    /* no top/right/bottom/left specified */
}`,
                                        explanations: [
                                            "Without a threshold, sticky behaves like relative and never sticks.",
                                            "The element will scroll normally."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `.sticky {
    position: sticky;
    top: 0; /* required */
}`,
                                        explanations: [
                                            "Specifying at least one offset threshold activates sticky behavior."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Debugging technique: Check if any offset property is set; sticky requires at least one of top, right, bottom, or left."
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN Web Docs: position - https://developer.mozilla.org/en-US/docs/Web/CSS/position",
                            "W3C CSS Positioned Layout Module Level 3 - https://www.w3.org/TR/css-position-3/",
                            "Can I use: CSS position: sticky - https://caniuse.com/css-sticky"
                        ]
                    }
                ]
            }
        ]
    }
]