import { type Components } from "../../../../components/Documentation"

export const CSSDisplay: Components[] = [
    {
        title: "CSS Display",
        definitions: [
            "CSS Display is a property that determines how an element is rendered in the document layout, controlling its box type and participation in formatting contexts.",
            "The display property specifies the display behavior (the type of rendering box) of an element. It defines whether an element is treated as block or inline, and establishes a new formatting context such as flex or grid for its children. The property can take values like block, inline, inline-block, none, flex, grid, and others, each changing the element's outer and inner display types.",
            "Think of display as the role an element plays on the page. It decides whether an element is a full-width block, an inline piece of text, a flexible container, or hidden entirely."
        ],
        lists: [
            // Core Concept: Display Block
            {
                title: 'Display: Block',
                definitions: [
                    "Block display makes an element generate a block-level box, filling the full width available in its parent and stacking vertically.",
                    "With display: block, the element's outer display type is block, meaning it participates in a block formatting context. The element generates a block container box that occupies the full width of its containing block, starts on a new line, and allows vertical margins to collapse. The inner display type defaults to flow, laying out children in normal flow.",
                    "Block elements are like full-width containers that stack one after another vertically. They take up the whole row, and you can set width, height, margins, and padding on them easily."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Setting display to block',
                                    code: `.element {
    display: block;
}`,
                                    explanations: [
                                        "This sets the outer display type to block.",
                                        "Inner display type defaults to flow, meaning normal document flow for children."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Converting a span to block',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<span class="block-span">This span is now block-level.</span>
<span>This is a normal inline span.</span>`,
                                        explanation: 'Two spans, first with class block-span.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.block-span {
    display: block;
    background-color: lightblue;
    padding: 10px;
    margin: 10px 0;
}`,
                                        explanation: 'The first span becomes a block-level element, taking full width and allowing vertical margin.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<span style="display:block; background-color:lightblue; padding:10px; margin:10px 0;">This span is now block-level.</span><span>This is a normal inline span.</span>`,
                                    explanations: [
                                        "The first span is displayed as a block, so it starts on a new line, takes full width, and the margin creates space above and below.",
                                        "The second span remains inline, so it appears on the same line as the first span's end (if there is space) but after the block's margin."
                                    ]
                                }
                            },
                            {
                                description: 'Using block for layout container',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="container">
    <div class="item">Item 1</div>
    <div class="item">Item 2</div>
</div>`,
                                        explanation: 'A container with two block item divs.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.container {
    display: block;
    width: 300px;
    background-color: #eee;
    padding: 10px;
}
.item {
    display: block;
    background-color: lightcoral;
    margin: 5px 0;
    padding: 5px;
}`,
                                        explanation: 'Both container and items are block, stacking vertically with margins.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="display:block; width:300px; background-color:#eee; padding:10px;">
    <div style="display:block; background-color:lightcoral; margin:5px 0; padding:5px;">Item 1</div>
    <div style="display:block; background-color:lightcoral; margin:5px 0; padding:5px;">Item 2</div>
</div>`,
                                    explanations: [
                                        "The container is a 300px block, and each item is a block inside it.",
                                        "Items stack vertically, with 5px top and bottom margins between them (margins may collapse)."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Using <div> elements as structural containers for sections of a page.",
                            "Setting an <a> tag to block to create a full-width clickable area in a menu.",
                            "Overriding the default inline behavior of an element to enable vertical spacing."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Assuming inline elements become block by default when setting width',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `span {
    width: 200px; /* width ignored on inline */
}`,
                                        explanation: 'Inline elements ignore width. The span remains as wide as its content.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `span {
    display: block;
    width: 200px;
}`,
                                        explanation: 'Add display: block to make width effective.'
                                    }
                                ]
                            },
                            {
                                description: 'Forgetting that vertical margins collapse',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.item1 { margin-bottom: 20px; }
.item2 { margin-top: 30px; }
/* expecting 50px gap but gets 30px */`,
                                        explanation: 'Vertical margins collapse, so the gap is the larger of the two (30px), not the sum.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.item1 { margin-bottom: 50px; } /* set total desired gap on one side */`,
                                        explanation: 'Set the total desired space on one element to avoid collapsing confusion.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: display - https://developer.mozilla.org/en-US/docs/Web/CSS/display",
                            "W3C CSS Display Module Level 3: block - https://www.w3.org/TR/css-display-3/#valdef-display-block",
                            "CSS-Tricks: display - https://css-tricks.com/almanac/properties/d/display/"
                        ]
                    }
                ]
            },

            // Core Concept: Display Inline
            {
                title: 'Display: Inline',
                definitions: [
                    "Inline display makes an element generate inline-level boxes, flowing within text and not starting on a new line.",
                    "With display: inline, the element's outer display type is inline, meaning it participates in an inline formatting context. The element does not start on a new line; it only takes up as much width as necessary and does not respect width, height, or vertical margins. Padding and horizontal margins are respected but vertical padding may overlap with other lines.",
                    "Inline elements are like words in a sentence: they sit next to each other on the same line, only taking as much space as their content needs, and they can't have a fixed width or height."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Setting display to inline',
                                    code: `.element {
    display: inline;
}`,
                                    explanations: [
                                        "This sets the outer display type to inline.",
                                        "Inner display type defaults to flow, but inline elements typically contain only text and inline elements."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Styling inline text',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<p>This is a <span class="highlight">highlighted text</span> inside a paragraph.</p>`,
                                        explanation: 'A span with class highlight.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.highlight {
    display: inline;
    background-color: yellow;
    padding: 0 5px;
    color: red;
}`,
                                        explanation: 'The span remains inline, so it flows with the text; horizontal padding adds space around the text but doesn\'t break the line.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<p>This is a <span style="display:inline; background-color:yellow; padding:0 5px; color:red;">highlighted text</span> inside a paragraph.</p>`,
                                    explanations: [
                                        "The highlighted text is inline, so it does not start on a new line.",
                                        "Horizontal padding creates space to the left and right of the text, and background only covers the text plus padding, not full width."
                                    ]
                                }
                            },
                            {
                                description: 'Inline element ignoring width',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<span class="try-width">Trying to set width</span>`,
                                        explanation: 'A span with class try-width.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.try-width {
    display: inline;
    width: 200px; /* ignored */
    background-color: lightblue;
}`,
                                        explanation: 'The width is ignored; the span remains as wide as its text.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<span style="display:inline; width:200px; background-color:lightblue;">Trying to set width</span>`,
                                    explanations: [
                                        "The background only covers the text area, not 200px, because inline elements cannot have a specified width.",
                                        "The width property is simply ignored."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Applying styles to a portion of text, such as <strong>, <em>, <a>.",
                            "Highlighting keywords in a paragraph without disrupting text flow.",
                            "Using <span> for micro-interactions like tooltips that should remain inline."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Trying to set width or height on inline element',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `span {
    display: inline;
    width: 200px;
    height: 100px;
}`,
                                        explanation: 'Width and height are ignored for inline elements. The span will not change size.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `span {
    display: inline-block;
    width: 200px;
    height: 100px;
}`,
                                        explanation: 'Use inline-block to allow width and height while still flowing inline.'
                                    }
                                ]
                            },
                            {
                                description: 'Expecting vertical padding to increase line height',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `span {
    display: inline;
    padding: 10px 0;
    background-color: yellow;
}`,
                                        explanation: 'Vertical padding may overlap adjacent lines and does not increase the line box height. Text above or below may be obscured by the background.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `span {
    display: inline-block;
    padding: 10px 0;
    background-color: yellow;
}`,
                                        explanation: 'Use inline-block to make vertical padding affect layout and line height.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: display - https://developer.mozilla.org/en-US/docs/Web/CSS/display",
                            "W3C CSS Display Module Level 3: inline - https://www.w3.org/TR/css-display-3/#valdef-display-inline",
                            "CSS-Tricks: Inline vs Inline-Block - https://css-tricks.com/almanac/properties/d/display/"
                        ]
                    }
                ]
            },

            // Core Concept: Display Inline-Block
            {
                title: 'Display: Inline-Block',
                definitions: [
                    "Inline-block display makes an element generate a block-level box that flows inline with surrounding content, combining characteristics of both inline and block.",
                    "With display: inline-block, the element's outer display type is inline, so it sits in the inline flow, but its inner display type is flow-root (or block), so it establishes a block formatting context. This means the element respects width, height, margins, and padding like a block, but does not start on a new line; it is placed inline with other inline elements or text.",
                    "Inline-block is like a box that can sit next to other boxes on the same line, but inside it behaves like a block: you can set its width, height, and vertical margins. It's perfect for navigation items or image galleries."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Setting display to inline-block',
                                    code: `.element {
    display: inline-block;
}`,
                                    explanations: [
                                        "This sets the outer display type to inline and inner to block.",
                                        "The element will flow inline but respect block properties."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Creating a horizontal navigation menu',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<ul class="nav">
    <li><a href="#">Home</a></li>
    <li><a href="#">About</a></li>
    <li><a href="#">Services</a></li>
</ul>`,
                                        explanation: 'A list for navigation.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.nav {
    list-style: none;
    padding: 0;
    font-size: 0; /* remove whitespace gaps */
}
.nav li {
    display: inline-block;
    font-size: 16px;
    margin-right: 10px;
}
.nav a {
    display: block;
    padding: 10px 15px;
    background-color: #eee;
    text-decoration: none;
    color: #333;
}`,
                                        explanation: 'List items are inline-block, so they sit side by side. Font-size 0 on parent removes whitespace gaps; font-size restored on li. Links are block inside li for full clickable area.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<ul style="list-style:none; padding:0; font-size:0;">
    <li style="display:inline-block; font-size:16px; margin-right:10px;"><a href="#" style="display:block; padding:10px 15px; background-color:#eee; text-decoration:none; color:#333;">Home</a></li>
    <li style="display:inline-block; font-size:16px; margin-right:10px;"><a href="#" style="display:block; padding:10px 15px; background-color:#eee; text-decoration:none; color:#333;">About</a></li>
    <li style="display:inline-block; font-size:16px; margin-right:10px;"><a href="#" style="display:block; padding:10px 15px; background-color:#eee; text-decoration:none; color:#333;">Services</a></li>
</ul>`,
                                    explanations: [
                                        "The list items are displayed inline-block, so they appear side by side with a 10px gap on the right of each.",
                                        "The font-size:0 on the ul eliminates the whitespace gap that would otherwise appear between inline-block items.",
                                        "Each link is block inside its li, filling the entire inline-block area."
                                    ]
                                }
                            },
                            {
                                description: 'Inline-block for buttons with vertical margins',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="buttons">
    <button class="btn">Button 1</button>
    <button class="btn">Button 2</button>
</div>`,
                                        explanation: 'Two buttons inside a div.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.btn {
    display: inline-block;
    padding: 10px 20px;
    margin: 10px;
    background-color: #4CAF50;
    color: white;
    border: none;
    cursor: pointer;
    vertical-align: middle;
}`,
                                        explanation: 'Buttons are inline-block, allowing vertical margin and padding while sitting next to each other.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div class="buttons">
    <button class="btn" style="display:inline-block; padding:10px 20px; margin:10px; background-color:#4CAF50; color:white; border:none; cursor:pointer; vertical-align:middle;">Button 1</button>
    <button class="btn" style="display:inline-block; padding:10px 20px; margin:10px; background-color:#4CAF50; color:white; border:none; cursor:pointer; vertical-align:middle;">Button 2</button>
</div>`,
                                    explanations: [
                                        "The buttons are inline-block, so they appear on the same line, each with a 10px margin around them.",
                                        "Vertical margins are respected, so they are separated vertically from any surrounding content, and the buttons themselves have equal vertical space."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Creating horizontal navigation bars without flexbox.",
                            "Building image galleries where images sit side by side with gaps.",
                            "Aligning form elements like labels and inputs on the same line.",
                            "Making a group of buttons or tags flow inline with spacing."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Whitespace gaps between inline-block elements',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `<div>
    <span style="display:inline-block;">Item 1</span>
    <span style="display:inline-block;">Item 2</span>
</div>`,
                                        explanation: 'The newline/space between the spans in HTML creates a visible horizontal gap because inline-block respects whitespace.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `<div style="font-size:0;">
    <span style="display:inline-block; font-size:16px;">Item 1</span>
    <span style="display:inline-block; font-size:16px;">Item 2</span>
</div>`,
                                        explanation: 'Set font-size:0 on parent and restore on children, or remove whitespace in HTML, or use flexbox.'
                                    }
                                ]
                            },
                            {
                                description: 'Forgetting vertical-align causing misalignment',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `<div>
    <span style="display:inline-block; height:50px; background:red;">Tall</span>
    <span style="display:inline-block; height:20px; background:blue;">Short</span>
</div>`,
                                        explanation: 'The two inline-block elements with different heights may align at their baselines, causing them to appear misaligned.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `<div>
    <span style="display:inline-block; height:50px; background:red; vertical-align:top;">Tall</span>
    <span style="display:inline-block; height:20px; background:blue; vertical-align:top;">Short</span>
</div>`,
                                        explanation: 'Use vertical-align: top (or middle/bottom) to align them as desired.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: display - https://developer.mozilla.org/en-US/docs/Web/CSS/display",
                            "W3C CSS Display Module Level 3: inline-block - https://www.w3.org/TR/css-display-3/#valdef-display-inline-block",
                            "CSS-Tricks: Inline-Block - https://css-tricks.com/almanac/properties/d/display/"
                        ]
                    }
                ]
            },

            // Core Concept: Display None
            {
                title: 'Display: None',
                definitions: [
                    "Display: none removes an element from the document layout entirely, as if it does not exist; it takes no space and is not visible.",
                    "When display: none is applied, the element and its descendants are not rendered. The element does not generate any box, so it does not occupy space in the layout. It remains in the DOM and can be accessed via JavaScript, but it is not accessible via screen readers in some cases and is not focusable. Changing display from none to another value re-renders the element, potentially causing reflow.",
                    "Display: none is like hiding something completely—it's not just invisible, it's removed from the layout as if it was never there, so surrounding content moves to fill the space."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Hiding an element',
                                    code: `.hidden {
    display: none;
}`,
                                    explanations: [
                                        "The element with class 'hidden' will not be displayed and will not take space."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Hiding a modal by default',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="modal hidden">This modal is hidden.</div>
<button>Toggle Modal</button>`,
                                        explanation: 'A modal div with class hidden, and a button (JavaScript would toggle the class).'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.modal {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: white;
    padding: 20px;
    border: 1px solid #ccc;
}
.modal.hidden {
    display: none;
}`,
                                        explanation: 'The modal has default styles, but when it also has class hidden, display: none hides it completely.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div class="modal hidden" style="position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); background:white; padding:20px; border:1px solid #ccc; display:none;">This modal is hidden.</div>
<button>Toggle Modal</button>`,
                                    explanations: [
                                        "The modal is not visible and takes no space; only the button is shown.",
                                        "If the hidden class is removed via JavaScript, the modal appears centered on screen."
                                    ]
                                }
                            },
                            {
                                description: 'Responsive hiding with media queries',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="desktop-only">Visible only on desktop</div>
<div class="mobile-only">Visible only on mobile</div>`,
                                        explanation: 'Two divs with different visibility intent.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `/* Show desktop-only on screens >= 768px */
@media (min-width: 768px) {
    .desktop-only { display: block; }
    .mobile-only { display: none; }
}
/* Show mobile-only on screens < 768px */
@media (max-width: 767px) {
    .desktop-only { display: none; }
    .mobile-only { display: block; }
}`,
                                        explanation: 'Media queries toggle display between none and block to show appropriate content for screen size.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div class="desktop-only" style="display:block;">Visible only on desktop</div>
<div class="mobile-only" style="display:none;">Visible only on mobile</div>`,
                                    explanations: [
                                        "In this example, we're assuming a desktop screen ≥768px, so desktop-only is shown (display:block) and mobile-only is hidden (display:none).",
                                        "On a mobile screen, the styles would swap."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Hiding dropdown menus or modal dialogs until triggered.",
                            "Conditionally displaying content based on user interaction (tabs, accordions).",
                            "Responsive design: hiding non-essential elements on smaller screens.",
                            "Temporarily hiding form elements that are not applicable based on previous choices."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Expecting transition on display: none',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.element {
    display: none;
    transition: display 1s;
}`,
                                        explanation: 'Display cannot be transitioned; the element will instantly hide/show, ignoring the transition.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.element {
    opacity: 0;
    visibility: hidden;
    transition: opacity 1s, visibility 1s;
}
.element.visible {
    opacity: 1;
    visibility: visible;
}`,
                                        explanation: 'Use opacity and visibility for fade effects, or use keyframes with display if needed.'
                                    }
                                ]
                            },
                            {
                                description: 'Forgetting that display:none removes from accessibility tree',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `<div style="display:none;">Important info for screen readers</div>`,
                                        explanation: 'Screen readers will not announce this content, which may be an accessibility issue if it is supposed to be accessible.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `<div style="position:absolute; left:-9999px;">Important info for screen readers</div>`,
                                        explanation: 'Use visually hidden techniques that keep content accessible but off-screen.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: display - https://developer.mozilla.org/en-US/docs/Web/CSS/display",
                            "W3C CSS Display Module Level 3: none - https://www.w3.org/TR/css-display-3/#valdef-display-none",
                            "MDN: visibility - https://developer.mozilla.org/en-US/docs/Web/CSS/visibility"
                        ]
                    }
                ]
            },

            // Core Concept: Display Flex
            {
                title: 'Display: Flex',
                definitions: [
                    "Display: flex makes an element a flex container, establishing a flex formatting context for its direct children (flex items).",
                    "With display: flex, the element's inner display type becomes flex, and its outer display type remains block. The element becomes a flex container, and its direct children become flex items, laid out according to the flexbox layout model: items can be aligned, justified, ordered, and sized flexibly along a main axis and cross axis. The container itself behaves like a block-level element.",
                    "Flexbox (display: flex) is a modern layout tool that arranges children in a row or column and gives you powerful control over their alignment, spacing, and order. It's like a smart container that automatically distributes space among items."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Basic flex container',
                                    code: `.container {
    display: flex;
}`,
                                    explanations: [
                                        "Sets the element as a block-level flex container.",
                                        "All direct children become flex items, laid out in a row by default."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Simple flex row with centering',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="flex-container">
    <div class="item">1</div>
    <div class="item">2</div>
    <div class="item">3</div>
</div>`,
                                        explanation: 'A container with three items.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.flex-container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 200px;
    border: 1px solid #ccc;
}
.item {
    background-color: lightblue;
    padding: 20px;
    margin: 0 10px;
}`,
                                        explanation: 'The container is flex, items are centered both horizontally (justify-content) and vertically (align-items).'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="display:flex; justify-content:center; align-items:center; height:200px; border:1px solid #ccc;">
    <div style="background-color:lightblue; padding:20px; margin:0 10px;">1</div>
    <div style="background-color:lightblue; padding:20px; margin:0 10px;">2</div>
    <div style="background-color:lightblue; padding:20px; margin:0 10px;">3</div>
</div>`,
                                    explanations: [
                                        "The three items are laid out in a row, centered horizontally with equal space? Actually justify-content: center centers them as a group, not distributing space between them. The margins add some spacing.",
                                        "They are vertically centered within the 200px height container."
                                    ]
                                }
                            },
                            {
                                description: 'Flex column with space between',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="flex-col">
    <div class="item">Top</div>
    <div class="item">Middle</div>
    <div class="item">Bottom</div>
</div>`,
                                        explanation: 'A container with three items.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.flex-col {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 300px;
    border: 1px solid #ccc;
}
.item {
    padding: 10px;
    background-color: lightcoral;
}`,
                                        explanation: 'Flex direction column lays items vertically, space-between distributes extra space between them, with equal gaps.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="display:flex; flex-direction:column; justify-content:space-between; height:300px; border:1px solid #ccc;">
    <div style="padding:10px; background-color:lightcoral;">Top</div>
    <div style="padding:10px; background-color:lightcoral;">Middle</div>
    <div style="padding:10px; background-color:lightcoral;">Bottom</div>
</div>`,
                                    explanations: [
                                        "Items are stacked vertically, with the first at top, last at bottom, and equal space between each item.",
                                        "The container has a fixed height, so space-between distributes the extra vertical space."
                                    ]
                                }
                            },
                            {
                                description: 'Using flex properties on items',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="flex">
    <div class="item grow">A</div>
    <div class="item">B</div>
    <div class="item">C</div>
</div>`,
                                        explanation: 'Three items, first has class grow.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.flex {
    display: flex;
}
.item {
    padding: 10px;
    background-color: lightgreen;
    margin-right: 5px;
}
.grow {
    flex-grow: 1; /* this item will take remaining space */
}`,
                                        explanation: 'The first item has flex-grow:1, so it expands to fill leftover space, while others keep their natural width.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="display:flex;">
    <div style="padding:10px; background-color:lightgreen; margin-right:5px; flex-grow:1;">A</div>
    <div style="padding:10px; background-color:lightgreen; margin-right:5px;">B</div>
    <div style="padding:10px; background-color:lightgreen;">C</div>
</div>`,
                                    explanations: [
                                        "Item A stretches to fill all available space after B and C have taken their content-based widths.",
                                        "B and C remain at their natural widths."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Creating navigation bars with evenly spaced links.",
                            "Centering content both vertically and horizontally in a hero section.",
                            "Building card layouts where cards have equal heights and are aligned.",
                            "Implementing responsive layouts that stack on mobile and row on desktop using flex-wrap.",
                            "Aligning form elements like labels and inputs on the same line with flexible widths."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Forgetting that flex items are direct children only',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `<div class="flex-container">
    <div class="wrapper">
        <div class="item">Item 1</div>
        <div class="item">Item 2</div>
    </div>
</div>`,
                                        explanation: 'The items are inside a wrapper div, so they are not direct children of the flex container and will not be flex items. Instead, the wrapper is the flex item.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `<div class="flex-container">
    <div class="item">Item 1</div>
    <div class="item">Item 2</div>
</div>`,
                                        explanation: 'Make the items direct children of the flex container.'
                                    }
                                ]
                            },
                            {
                                description: 'Trying to use float on flex items',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.flex-item {
    float: left; /* ignored */
}`,
                                        explanation: 'Float is ignored on flex items; they are laid out according to flex rules.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.flex-item {
    flex: 1; /* use flex properties */
}`,
                                        explanation: 'Use flex properties for sizing and alignment.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: display - https://developer.mozilla.org/en-US/docs/Web/CSS/display",
                            "MDN: Flexbox - https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Flexbox",
                            "W3C CSS Flexbox Module Level 1 - https://www.w3.org/TR/css-flexbox-1/",
                            "CSS-Tricks: A Complete Guide to Flexbox - https://css-tricks.com/snippets/css/a-guide-to-flexbox/"
                        ]
                    }
                ]
            },

            // Core Concept: Display Grid
            {
                title: 'Display: Grid',
                definitions: [
                    "Display: grid makes an element a grid container, establishing a grid formatting context for its direct children, allowing two-dimensional layouts with rows and columns.",
                    "With display: grid, the element's inner display type becomes grid, and its outer display type remains block. The element becomes a grid container, and its direct children become grid items, placed into a defined grid structure of rows and columns. The grid layout system provides precise control over alignment, spanning, and gap between items, enabling complex two-dimensional layouts.",
                    "Grid is like a spreadsheet layout for web pages. You define rows and columns, and then place items into specific cells or let them flow automatically. It's the most powerful tool for creating complex, responsive layouts."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Basic grid container',
                                    code: `.container {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px;
}`,
                                    explanations: [
                                        "Sets the element as a block-level grid container.",
                                        "Defines three equal columns using fr units.",
                                        "gap: 10px sets both row and column gaps."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Simple 3-column grid',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="grid-container">
    <div class="item">1</div>
    <div class="item">2</div>
    <div class="item">3</div>
    <div class="item">4</div>
    <div class="item">5</div>
    <div class="item">6</div>
</div>`,
                                        explanation: 'A container with six items.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.grid-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
}
.item {
    background-color: lightblue;
    padding: 20px;
    text-align: center;
}`,
                                        explanation: 'Creates three equal columns; items are placed into each cell automatically, wrapping to next row after three items.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:10px;">
    <div style="background-color:lightblue; padding:20px; text-align:center;">1</div>
    <div style="background-color:lightblue; padding:20px; text-align:center;">2</div>
    <div style="background-color:lightblue; padding:20px; text-align:center;">3</div>
    <div style="background-color:lightblue; padding:20px; text-align:center;">4</div>
    <div style="background-color:lightblue; padding:20px; text-align:center;">5</div>
    <div style="background-color:lightblue; padding:20px; text-align:center;">6</div>
</div>`,
                                    explanations: [
                                        "The items are arranged in a 3-column grid: first row 1,2,3; second row 4,5,6.",
                                        "Each column takes equal fraction of available space (1fr each).",
                                        "Gap of 10px separates all items."
                                    ]
                                }
                            },
                            {
                                description: 'Grid with named areas',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="page">
    <header class="header">Header</header>
    <nav class="nav">Navigation</nav>
    <main class="main">Main Content</main>
    <footer class="footer">Footer</footer>
</div>`,
                                        explanation: 'A page layout with header, nav, main, footer.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.page {
    display: grid;
    grid-template-areas:
        "header header"
        "nav main"
        "footer footer";
    grid-template-columns: 200px 1fr;
    grid-template-rows: auto 1fr auto;
    gap: 10px;
    min-height: 100vh;
}
.header { grid-area: header; background: lightcoral; }
.nav { grid-area: nav; background: lightblue; }
.main { grid-area: main; background: lightgreen; }
.footer { grid-area: footer; background: lightgray; }`,
                                        explanation: 'Uses grid-template-areas to assign elements to areas. Header spans two columns, nav and main side by side, footer spans two columns.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="display:grid; grid-template-areas:'header header' 'nav main' 'footer footer'; grid-template-columns:200px 1fr; grid-template-rows:auto 1fr auto; gap:10px; min-height:100vh;">
    <header style="grid-area:header; background:lightcoral;">Header</header>
    <nav style="grid-area:nav; background:lightblue;">Navigation</nav>
    <main style="grid-area:main; background:lightgreen;">Main Content</main>
    <footer style="grid-area:footer; background:lightgray;">Footer</footer>
</div>`,
                                    explanations: [
                                        "The header spans both columns as per grid-template-areas first row 'header header'.",
                                        "Nav takes the first column (200px) and main the second (1fr) on the second row.",
                                        "Footer spans both columns on the third row.",
                                        "Grid rows are sized auto for header/footer, and 1fr for middle row to fill remaining space."
                                    ]
                                }
                            },
                            {
                                description: 'Item spanning rows/columns',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="grid">
    <div class="item wide">Wide item</div>
    <div class="item">Normal</div>
    <div class="item">Normal</div>
    <div class="item">Normal</div>
</div>`,
                                        explanation: 'A grid with items, one has class wide.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
}
.item {
    background-color: lightgoldenrodyellow;
    padding: 20px;
}
.wide {
    grid-column: span 2; /* spans two columns */
}`,
                                        explanation: 'The wide item spans two columns, so it takes up two cells in the first row, pushing the next items accordingly.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:10px;">
    <div style="background-color:lightgoldenrodyellow; padding:20px; grid-column:span 2;">Wide item</div>
    <div style="background-color:lightgoldenrodyellow; padding:20px;">Normal</div>
    <div style="background-color:lightgoldenrodyellow; padding:20px;">Normal</div>
    <div style="background-color:lightgoldenrodyellow; padding:20px;">Normal</div>
</div>`,
                                    explanations: [
                                        "The first item spans two columns (of three), so it occupies the first two cells of the first row.",
                                        "The second item goes into the third cell of the first row.",
                                        "The remaining items flow into the next row."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Building entire page layouts with header, sidebar, main content, footer.",
                            "Creating responsive card grids where cards automatically adjust number of columns based on screen size.",
                            "Designing dashboard interfaces with widgets of varying sizes.",
                            "Making image galleries with precise alignment and gaps.",
                            "Implementing complex forms with aligned fields."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Forgetting that grid items are direct children',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `<div class="grid-container">
    <div class="wrapper">
        <div class="item">Item 1</div>
        <div class="item">Item 2</div>
    </div>
</div>`,
                                        explanation: 'The items are inside a wrapper; the wrapper becomes the grid item, not the individual item divs.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `<div class="grid-container">
    <div class="item">Item 1</div>
    <div class="item">Item 2</div>
</div>`,
                                        explanation: 'Make the items direct children of the grid container.'
                                    }
                                ]
                            },
                            {
                                description: 'Using float on grid items',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.grid-item {
    float: left;
}`,
                                        explanation: 'Float is ignored on grid items; they are placed according to grid rules.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.grid-item {
    grid-column: 1 / 3; /* use grid properties */
}`,
                                        explanation: 'Use grid placement properties.'
                                    }
                                ]
                            },
                            {
                                description: 'Overlapping grid items unintentionally',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.item1 {
    grid-column: 1 / 3;
}
.item2 {
    grid-column: 2 / 4;
}`,
                                        explanation: 'These two items overlap in column 2, causing a visual mess unless intended.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.item1 {
    grid-column: 1 / 2;
}
.item2 {
    grid-column: 3 / 4;
}`,
                                        explanation: 'Ensure items do not occupy overlapping grid areas unless you want them to.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: display - https://developer.mozilla.org/en-US/docs/Web/CSS/display",
                            "MDN: CSS Grid Layout - https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout",
                            "W3C CSS Grid Layout Module Level 1 - https://www.w3.org/TR/css-grid-1/",
                            "CSS-Tricks: A Complete Guide to Grid - https://css-tricks.com/snippets/css/complete-guide-grid/"
                        ]
                    }
                ]
            },

            // Core Concept: Other Display Values (Contents, Flow-Root, Table, List-Item)
            {
                title: 'Other Display Values (Contents, Flow-Root, Table, List-Item)',
                definitions: [
                    "In addition to block, inline, inline-block, none, flex, and grid, CSS provides several other display values for specific layout needs: contents, flow-root, table-related values, and list-item.",
                    "Display: contents makes the element itself not generate a box, but its children are rendered as if they were direct children of the parent. Display: flow-root creates a block container that establishes a new block formatting context. Table display values (table, table-row, table-cell, etc.) emulate HTML table behavior. List-item makes an element behave like a list item, generating a marker box.",
                    "These are specialized display modes: contents makes the wrapper disappear but keeps its children in the layout; flow-root clears floats without hacks; table values mimic table layout for non-table elements; list-item adds bullet points."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Various special display values',
                                    code: `/* contents */
.wrapper { display: contents; }

/* flow-root */
.container { display: flow-root; }

/* table */
.table { display: table; }
.row { display: table-row; }
.cell { display: table-cell; }

/* list-item */
.item { display: list-item; }`,
                                    explanations: [
                                        "Contents: wrapper's box is removed, children become direct children of parent.",
                                        "Flow-root: establishes block formatting context.",
                                        "Table values emulate table structure.",
                                        "List-item adds a marker."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Using display: contents to flatten wrapper',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="grid">
    <div class="wrapper">
        <div class="item">Item 1</div>
        <div class="item">Item 2</div>
    </div>
    <div class="item">Item 3</div>
</div>`,
                                        explanation: 'A grid container with a wrapper div containing two items, and a third item directly.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
}
.wrapper {
    display: contents; /* wrapper box removed, children become grid items */
}
.item {
    background-color: lightblue;
    padding: 20px;
}`,
                                        explanation: 'The wrapper has display: contents, so its two child divs become direct grid items of .grid, allowing them to participate in the grid layout as if the wrapper didn\'t exist.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div class="grid" style="display:grid; grid-template-columns:repeat(3,1fr); gap:10px;">
    <div class="item" style="background-color:lightblue; padding:20px;">Item 1</div>
    <div class="item" style="background-color:lightblue; padding:20px;">Item 2</div>
    <div class="item" style="background-color:lightblue; padding:20px;">Item 3</div>
</div>`,
                                    explanations: [
                                        "The grid now sees three items, so all three are placed in a single row of three columns.",
                                        "The wrapper div is not rendered; its children are treated as if they were direct children of the grid container."
                                    ]
                                }
                            },
                            {
                                description: 'Using flow-root to contain floats',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="container">
    <div class="float-left">Floated left</div>
    <p>Text after float, but container should wrap around float.</p>
</div>`,
                                        explanation: 'A container with a floated div and a paragraph.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.container {
    display: flow-root;
    border: 1px solid #ccc;
    padding: 10px;
}
.float-left {
    float: left;
    width: 100px;
    height: 50px;
    background: lightcoral;
    margin-right: 10px;
}`,
                                        explanation: 'display: flow-root makes the container establish a new BFC, so it contains the float, preventing it from overflowing the container.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div class="container" style="display:flow-root; border:1px solid #ccc; padding:10px;">
    <div class="float-left" style="float:left; width:100px; height:50px; background:lightcoral; margin-right:10px;"></div>
    <p>Text after float, but container should wrap around float.</p>
</div>`,
                                    explanations: [
                                        "The container's height includes the floated element because flow-root contains floats.",
                                        "Without flow-root (or overflow:hidden), the container would collapse and the float might overflow."
                                    ]
                                }
                            },
                            {
                                description: 'Using table display for layout',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="table">
    <div class="row">
        <div class="cell">Cell 1</div>
        <div class="cell">Cell 2</div>
    </div>
    <div class="row">
        <div class="cell">Cell 3</div>
        <div class="cell">Cell 4</div>
    </div>
</div>`,
                                        explanation: 'A table-like structure using divs.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.table {
    display: table;
    width: 100%;
    border-collapse: collapse;
}
.row {
    display: table-row;
}
.cell {
    display: table-cell;
    border: 1px solid #ccc;
    padding: 10px;
}`,
                                        explanation: 'Divs are styled to behave like a table, row, and cells, producing a table layout.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="display:table; width:100%; border-collapse:collapse;">
    <div style="display:table-row;">
        <div style="display:table-cell; border:1px solid #ccc; padding:10px;">Cell 1</div>
        <div style="display:table-cell; border:1px solid #ccc; padding:10px;">Cell 2</div>
    </div>
    <div style="display:table-row;">
        <div style="display:table-cell; border:1px solid #ccc; padding:10px;">Cell 3</div>
        <div style="display:table-cell; border:1px solid #ccc; padding:10px;">Cell 4</div>
    </div>
</div>`,
                                    explanations: [
                                        "The divs are displayed as a table with two rows and two columns, borders collapsed, cells equally distributed.",
                                        "This technique is less common now with flex/grid but still used for vertical alignment in legacy code."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Using display: contents to flatten wrappers in grid or flex layouts where the wrapper interferes with layout.",
                            "Using flow-root as a modern clearfix to contain floats without extra elements.",
                            "Using table display for vertical centering in older browsers or for data presentation where HTML tables are not desired.",
                            "Using list-item to create custom list markers on non-list elements."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Using display: contents and expecting the element to remain accessible',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `<div class="hidden-accessible" style="display:contents;">Important content</div>`,
                                        explanation: 'Historically, display: contents removed the element from accessibility tree, making its content inaccessible. Modern browsers fixed this, but some older screen readers may still have issues. Avoid for critical content.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `Use semantic HTML or visually hidden techniques for accessibility.`,
                                        explanation: 'If accessibility is a concern, use other methods to hide the wrapper but keep content accessible.'
                                    }
                                ]
                            },
                            {
                                description: 'Using table display without proper nesting',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `<div style="display:table;">
    <div style="display:table-cell;">Cell without row</div>
</div>`,
                                        explanation: 'A table-cell should be inside a table-row, which is inside a table. Missing table-row may cause unpredictable layout or fallback to block.',
                                    },
                                    {
                                        description: 'Correct',
                                        code: `<div style="display:table;">
    <div style="display:table-row;">
        <div style="display:table-cell;">Cell</div>
    </div>
</div>`,
                                        explanation: 'Ensure proper nesting: table > table-row > table-cell.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: display - https://developer.mozilla.org/en-US/docs/Web/CSS/display",
                            "MDN: display: contents - https://developer.mozilla.org/en-US/docs/Web/CSS/display#contents",
                            "MDN: display: flow-root - https://developer.mozilla.org/en-US/docs/Web/CSS/display#flow-root",
                            "W3C CSS Display Module Level 3 - https://www.w3.org/TR/css-display-3/"
                        ]
                    }
                ]
            }
        ]
    }
]/*[
    {
        title: 'What is Display?', definitions: [
            'The display property is the ultimate controller of web layout.',
            'It defines an element\'s formatting context, essentially deciding how it acts on its own and how it interacts with neighboring elements.'
        ]
    }, {
        title: 'Classic Layout Models', lists: [
            {
                title: 'display: block;', definition: 'Starts on a new line and stretches out to fill the entire horizontal space of its parent container.', example: {
                    codeExamples: [
                        {description: 'HTML', code: `<span class="block-element">I'm a span but displayed as block</span>\n<span class="block-element">This starts on a new line</span>`},
                        {description: 'CSS', code: `.block-element {\n    display: block;\n    width: 300px;\n    height: 100px;\n    background: lightblue;\n    margin: 10px 0;\n}`}
                    ],
                    outputExample: {outputHTML: <>
                    <span className="block w-[200px] h-[100px] bg-[lightblue] m-[10px_0]">I'm a span but displayed as block</span>
                    <span className="block w-[200px] h-[100px] bg-[lightblue] m-[10px_0]">This starts on a new line</span></>},
                    explanation: 'Even though <span> is normally inline, display: block forces it to behave like a <div> - taking full width, stacking vertically with line breaks before and after.'
                }
            }, {
                title: 'display: inline;', definition: 'Sits directly in line with surrounding text and content, taking up only as much width as its content needs.', example: {
                    codeExamples: [
                        {description: 'HTML', code: `<p>This paragraph has \n    <div class="inline-element">a div displayed as inline</div> \n    and it flows with text.\n</p>`},
                        {description: 'CSS', code: `.inline-element {\n    display: inline;\n    background: lightgreen;\n    padding: 5px;\n    /* Width, height, and top and bottom margins have no effect /\n}`}
                    ],
                    outputExample: {outputHTML: <p>This paragraph has 
    <div className="inline bg-[lightgreen] p-[5px]">a div displayed as inline</div> 
    and it flows with text.
</p>},
                    explanation: 'Even though <div> is normally block-level, display: inline makes it behave like text - flowing in the same line, ignoring width/height properties.'
                }
            }, {
                title: 'display: inline-block;', definition: 'The element stays inline with text (doesn\'t force a new line), but it fully respects width, height, and all margins/paddings.', example: {
                    codeExamples: [
                        {description: 'HTML', code: `<div class="inline-block-element">Box 1</div>\n<div class="inline-block-element">Box 2</div>\n<div class="inline-block-element">Box 3</div>`},
                        {description: 'CSS', code: `.inline-block-element {\n    display: inline-block;\n    width: 150px;\n    height: 50px;\n    background: coral;\n    margin: 10px;\n    padding: 10px;\n    vertical-align: top;\n}`}
                    ],
                    outputExample: {outputHTML: <>
                    <div className="inline-block w-[150px] h-[50px] bg-[coral] m-[10px] p-[10px] align-top">Box 1</div>
                    <div className="inline-block w-[150px] h-[50px] bg-[coral] m-[10px] p-[10px] align-top">Box 2</div>
                    <div className="inline-block w-[150px] h-[50px] bg-[coral] m-[10px] p-[10px] align-top">Box 3</div></>},
                    explanation: 'All three boxes sit on the same line (like inline) but respect dimensions and spacing (like block). Great for creating grid-like layouts without floats.'
                }
            }, {
                title: 'display: none;', definition: 'Completely removes the element from the document layout. It behaves as if the HTML tag didn\'t exist at all.', example: {
                    codeExamples: [
                        {description: 'HTML', code: `<div class="visible">I'm visible</div>\n<div class="hidden">I'm hidden and take no space</div>\n<div class="visible">I'm visible too</div>`},
                        {description: 'CSS', code: `.hidden {\n    display: none;\n}\n.visible {\n    display: block;\n    background: tomato;\n    padding: 20px;\n}`},
                    ],
                    outputExample: {outputHTML: <>
                    <div className="block bg-[tomato] p-[20px]">I'm visible</div>
                    <div className="hidden">I'm hidden and take no space</div>
                    <div className="block bg-[tomato] p-[20px]">I'm visible too</div></>},
                    explanation: 'The hidden element is completely removed - the two visible elements will appear adjacent with no gap. The hidden element cannot be seen or interacted with.'
                }
            }
        ]
    }, {
        title: 'Modern Container Layouts', lists: [
            {
                title: 'display: flex;', definition: 'Turns the element into a flex container, providing an automatic layout framework geared toward one-dimensional control (either a single row or a single column).', example: {
                    codeExamples: [
                        {description: 'HTML', code: `<div class="flex-container">\n    <div class="flex-item">Item 1</div>\n    <div class="flex-item">Item 2</div>\n    <div class="flex-item">Item 3</div>\n</div>`},
                        {description: 'CSS', code: `.flex-container {\n   display: flex;\n   justify-content: space-around;\n   align-items: center;\n   background: #f0f0f0;\n   height: 100px;\n   padding: 20px;\n}
.flex-item {\n    background: #4CAF50;\n    padding: 20px;\n    color: white;\n    width: 100px;\n}`},
                    ],
                    outputExample: {outputHTML: <div className="flex justify-around items-center bg-[#f0f0f0] h-[100px] p-5">
    <div className="bg-[#4CAF50] p-5 text-white w-[100px]">Item 1</div>
    <div className="bg-[#4CAF50] p-5 text-white w-[100px]">Item 2</div>
    <div className="bg-[#4CAF50] p-5 text-white w-[100px]">Item 3</div>
</div>},
                    explanations: [
                        'The container becomes a flexbox, distributing items evenly with space-around.',
                        'Items automatically align vertically centered. Perfect for navigation bars, card layouts, and responsive designs.'
                    ]
                }
            }, {
                title: 'display: grid;', definition: 'Turns the element into a grid container, establishing a rigid, robust two-dimensional layout framework built for columns **and** rows simultaneously.', example: {
                    codeExamples: [
                        {description: 'HTML', code: `<div class="grid-container">
    <div class="grid-item">1</div>\n    <div class="grid-item">2</div>\n    <div class="grid-item">3</div>
    <div class="grid-item">4</div>\n    <div class="grid-item">5</div>\n    <div class="grid-item">6</div>\n</div>`},
                        {description: 'CSS', code: `.grid-container {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    grid-gap: 20px;\n    background: #e0e0e0;\n    padding: 20px;\n}
.grid-item {\n    background: #2196F3;\n    padding: 30px;\n    color: white;\n    text-align: center;\n}`},
                    ],
                    outputExample: {outputHTML: <div className="grid grid-cols-3 gap-5 bg-gray-300 p-5">
    <div className="bg-blue-500 p-8 text-center text-white">1</div>
    <div className="bg-blue-500 p-8 text-center text-white">2</div>
    <div className="bg-blue-500 p-8 text-center text-white">3</div>
    <div className="bg-blue-500 p-8 text-center text-white">4</div>
    <div className="bg-blue-500 p-8 text-center text-white">5</div>
    <div className="bg-blue-500 p-8 text-center text-white">6</div>
</div>},
                    explanation: ''
                }
            }
        ]
    }
]


### `display: contents;`

* **Definition:** Makes the container element itself disappear from layout calculations, acting as a "ghost" element so that its children act as direct children of the next parent up.
* **Example:**

```css
.wrapper-only-for-accessibility {
  display: contents;
}

```

* **Explanation:** Imagine you need an extra wrapper `<div>` purely for semantic reasons, accessibility, or JavaScript targeting, but that wrapper ruins a CSS Flex or Grid structure. Applying `display: contents;` uncurtains the children inside, causing them to participate directly in whatever parent layout surrounds the wrapper.

### `display: flow-root;`

* **Definition:** Generates a block element box that creates a brand new Block Formatting Context (BFC).
* **Example:**

```css
.clearfix-container {
  display: flow-root;
}

```

* **Explanation:** If you have historical `float: left;` or `float: right;` items inside a box, they often spill out, breaking the container's layout boundaries. Setting `display: flow-root;` guarantees the parent scales automatically to contain those floating elements without relying on messy old `.clearfix` hacks.

7. display: inline-flex
Definition: Behaves like inline-block but creates a flex container, flowing inline while maintaining flex capabilities.

Example:

css
.inline-flex-container {
  display: inline-flex;
  background: #ff9800;
  padding: 10px;
  gap: 10px;
}
html
<p>Text before 
  <span class="inline-flex-container">
    <span>Flex</span>
    <span>Items</span>
  </span> 
  text after in the same line.
</p>
Explanation: The flex container sits inline with text while its children use flex layout. Unlike block flex, it doesn't force a line break.

8. display: inline-grid
Definition: Creates an inline grid container that flows with text content.

Example:

css
.inline-grid-container {
  display: inline-grid;
  grid-template-columns: auto auto auto;
  gap: 5px;
  background: #9C27B0;
  padding: 10px;
}
html
<p>Text 
  <span class="inline-grid-container">
    <span>A</span>
    <span>B</span>
    <span>C</span>
  </span> 
  continues here inline.
</p>
Explanation: The grid container stays in the text flow while arranging its children in a grid. Perfect for inline editing tools or badge layouts.

9. display: table
Definition: Makes an element behave like a <table> element, enabling table-like layout without using table tags.

Example:

css
.table-container {
  display: table;
  width: 100%;
  border-collapse: collapse;
}
.table-row {
  display: table-row;
}
.table-cell {
  display: table-cell;
  border: 1px solid #ccc;
  padding: 10px;
}
html
<div class="table-container">
  <div class="table-row">
    <div class="table-cell">Header 1</div>
    <div class="table-cell">Header 2</div>
  </div>
  <div class="table-row">
    <div class="table-cell">Data 1</div>
    <div class="table-cell">Data 2</div>
  </div>
</div>
Explanation: Creates a table structure using divs. Useful when you need table behavior but want semantic HTML or need to avoid table tags for styling purposes.

10. display: list-item
Definition: Makes an element behave like a list item (<li>), complete with bullet points or numbering.

Example:

css
.list-item {
  display: list-item;
  list-style-type: square;
  margin-left: 30px;
  padding: 5px;
}
html
<div class="list-item">First custom list item</div>
<div class="list-item">Second custom list item</div>
<div class="list-item">Third custom list item</div>
Explanation: Regular divs are transformed into list items with square bullets. Useful when you need list behavior but want to style specific elements differently.

11. display: flow-root
Definition: Establishes a new block formatting context, containing floats and preventing margin collapse.

Example:

css
.flow-root-container {
  display: flow-root;
  background: #e8f5e9;
  padding: 10px;
  border: 2px solid #4CAF50;
}
.float-child {
  float: left;
  width: 100px;
  height: 100px;
  background: #66BB6A;
  margin: 10px;
}
html
<div class="flow-root-container">
  <div class="float-child">Floated</div>
  <p>This text wraps around the float but the container properly contains everything.</p>
</div>
Explanation: Unlike regular block elements, flow-root ensures the container expands to contain floated children. It's a modern replacement for clearfix hacks.

12. display: contents
Definition: Makes the element's box disappear while its children retain their styling and layout.

Example:

css
.container {
  display: flex;
  gap: 20px;
  background: #fff3e0;
  padding: 20px;
}
.contents-parent {
  display: contents;
  background: red; /* This won't be visible /
}
.child {
  background: #ff9800;
  padding: 20px;
}
html
<div class="container">
  <div>Item 1</div>
  <div class="contents-parent">
    <div class="child">Child A</div>
    <div class="child">Child B</div>
  </div>
  <div>Item 4</div>
</div>
Explanation: The contents-parent element is invisible but its children are still rendered. This is useful for DOM structure while keeping visual hierarchy flat.

13. display: inherit
Definition: Forces the element to inherit the display value from its parent element.

Example:

css
.parent {
  display: flex;
}
.child {
  display: inherit;
}
html
<div class="parent">
  <div class="child">I inherit flex from parent</div>
  <div class="child">I'm also flex</div>
</div>
Explanation: The child elements adopt the parent's display: flex value. Useful for maintaining consistent display behavior across nested elements.

14. display: initial
Definition: Resets the display property to its default value for the element type.

Example:

css
div {
  display: initial; /* For div, this is 'block' /
}
span {
  display: initial; /* For span, this is 'inline' /
}
Explanation: display: initial sets the property back to browser default. For <div> it's block, for <span> it's inline. This is useful when you want to override inherited styles.

15. display: revert
Definition: Resets to the browser's default style for the element, considering user agent stylesheets.

Example:

css
.custom-style {
  display: flex;
}
.reset-style {
  display: revert; /* Returns to browser default /
}
html
<div class="custom-style">Flex container</div>
<div class="custom-style reset-style">Reverted to block</div>
Explanation: display: revert returns the element to its browser default, which may differ from initial when user agent stylesheets are involved.

16. display: unset
Definition: If inheritable, acts like inherit; if not, acts like initial.

Example:

css
.parent {
  display: flex;
}
.child-unset {
  display: unset; /* For display (non-inheritable), this acts like initial /
}
Explanation: Since display is not inheritable, unset acts like initial, reverting to the element's default display value.

Quick Reference Table
Value	Type	Line Break	Width	Height	Children Layout
block	Block	Yes	Full	Yes	Normal
inline	Inline	No	Content	No	Normal
inline-block	Inline	No	Can set	Can set	Normal
flex	Block	Yes	Full	Yes	Flex
grid	Block	Yes	Full	Yes	Grid
none	-	Removed	Removed	Removed	Removed
table	Block	Yes	Full	Yes	Table
inline-flex	Inline	No	Content	Can set	Flex
inline-grid	Inline	No	Content	Can set	Grid
Browser Support Notes
All modern browsers support: block, inline, inline-block, none, flex, grid, inline-flex, inline-grid, table, list-item, inherit, initial, unset

flow-root: Supported in all modern browsers

contents: Supported in modern browsers (Chrome 65+, Firefox 37+, Safari 11.1+)

revert: Supported in modern browsers (Chrome 84+, Firefox 67+, Safari 9.1+)


*/