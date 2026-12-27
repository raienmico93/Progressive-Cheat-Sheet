import { type Components } from "../../../../components/Documentation"
/*
import styled from "styled-components";

const htmlTextInput: React.ReactElement = <p>My first paragraph that add padding</p>;

const padding: string = `p {\n    background-color: yellow;\n    padding: 10px; \n}`;
const P1 = styled.div`${padding}`;

const paddingSide: string = `p { 
    background-color: yellow;
    padding-top: 10px; 
    padding-right: 20px; 
    padding-bottom: 30px; 
    padding-left: 40px; 
}`;
const P2 = styled.div`${paddingSide}`;

const htmlTextInput2: React.ReactElement = (
    <>
        <p id="p1">My first paragraph that add padding</p>
        <p id="p2">My second paragraph that add padding</p>
        <p id="p3">My third paragraph that add padding</p>
        <p id="p4">My fourth paragraph that add padding</p>
    </>
);

const paddingShorthand: string = `#p1 {\n    background-color: yellow;\n    padding: 20px;\n}\n
#p2 {\n    background-color: pink;\n    padding: 20px 10px;\n}\n
#p3 {\n    background-color: lightgreen;\n    padding: 20px 10px 30px;\n}\n
#p4 {\n    background-color: lightblue;\n    padding: 20px 10px 30px 40px\n}`;
const P3 = styled.div`${paddingShorthand}`;*/


export const CSSPadding: Components[] = [
    {
        title: "CSS Padding",
        definitions: [
            "CSS Padding is the space between an element's content and its border.",
            "In the CSS box model, padding is the area inside the border that separates the content from the border edge. It is part of the element's box and, by default (box-sizing: content-box), it adds to the specified width and height, increasing the element's total rendered size.",
            "Padding is the inner cushion inside an element, like the space between the text and the edges of a box. It makes content look less cramped."
        ],
        lists: [
            // Core Concept 1: Padding Shorthand Property
            {
                title: 'Padding Shorthand Property',
                definitions: [
                    "The 'padding' shorthand property sets the padding for all four sides of an element in a single declaration.",
                    "Syntax: padding: <top> <right> <bottom> <left> | <top> <left&right> <bottom> | <top&bottom> <left&right> | <all>. The number of values determines which sides are affected, similar to margin.",
                    "Instead of writing padding-top, padding-right, etc., separately, you can set them all at once with one line, just like margin."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'General syntax with 1 to 4 values',
                                    code: `/* 1 value: all sides */
padding: 10px;

/* 2 values: vertical | horizontal */
padding: 10px 20px;

/* 3 values: top | horizontal | bottom */
padding: 10px 20px 30px;

/* 4 values: top | right | bottom | left */
padding: 10px 20px 30px 40px;`,
                                    explanations: [
                                        "For 1 value, all four paddings are 10px.",
                                        "For 2 values, top/bottom = 10px, left/right = 20px.",
                                        "For 3 values, top = 10px, left/right = 20px, bottom = 30px.",
                                        "For 4 values, each side individually set in clockwise order starting from top."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Setting uniform padding',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="box">Uniform Padding</div>`,
                                        explanation: 'A div element with class "box".'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.box {
    width: 200px;
    background-color: lightblue;
    padding: 25px;
}`,
                                        explanation: 'Applies 25px padding on all sides, creating space inside the border, around the content.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="width:200px;background-color:lightblue;padding:25px;">Uniform Padding</div>`,
                                    explanations: [
                                        "The text is pushed 25px away from all edges of the box.",
                                        "The background color extends into the padding area, filling the whole box including padding.",
                                        "The total width of the element becomes 250px if box-sizing is content-box (default): 200px + 25px left + 25px right."
                                    ]
                                }
                            },
                            {
                                description: 'Two-value shorthand for vertical/horizontal',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="box">Vertical/Horizontal</div>`,
                                        explanation: 'A div with class box.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.box {
    width: 200px;
    background-color: lightgreen;
    padding: 10px 30px;
}`,
                                        explanation: 'Top and bottom padding are 10px, left and right are 30px.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="width:200px;background-color:lightgreen;padding:10px 30px;">Vertical/Horizontal</div>`,
                                    explanations: [
                                        "Vertical space (top and bottom) is 10px, horizontal space (left and right) is 30px inside the box.",
                                        "The content area is narrower than the full element width because of horizontal padding."
                                    ]
                                }
                            },
                            {
                                description: 'Four-value shorthand',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="box">Four Values</div>`,
                                        explanation: 'A div with class box.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.box {
    width: 200px;
    background-color: lightcoral;
    padding: 5px 10px 15px 20px;
}`,
                                        explanation: 'Sets top=5px, right=10px, bottom=15px, left=20px.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="width:200px;background-color:lightcoral;padding:5px 10px 15px 20px;">Four Values</div>`,
                                    explanations: [
                                        "The content is pushed differently from each side, creating asymmetric internal spacing."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Setting consistent inner spacing for all card components in a grid.",
                            "Creating uniform gutters inside list items for better readability.",
                            "Adjusting padding of a button to make the label comfortably spaced."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Using more than 4 values',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `padding: 10px 20px 30px 40px 50px;`,
                                        explanation: 'Invalid because shorthand accepts at most four values.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `padding: 10px 20px 30px 40px;`,
                                        explanation: 'Removed the extra 50px.'
                                    }
                                ]
                            },
                            {
                                description: 'Trying to use auto or negative value',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `padding: auto; /* or padding: -5px; */`,
                                        explanation: 'Padding cannot be auto or negative; this is invalid and will be ignored.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `padding: 0; /* or padding: 10px; */`,
                                        explanation: 'Use non-negative lengths or percentages for padding.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN Web Docs: padding shorthand - https://developer.mozilla.org/en-US/docs/Web/CSS/padding",
                            "W3C CSS Box Model Module Level 3 - https://www.w3.org/TR/css-box-3/#padding",
                            "CSS-Tricks: padding shorthand - https://css-tricks.com/almanac/properties/p/padding/"
                        ]
                    }
                ]
            },

            // Core Concept 2: Individual Padding Properties
            {
                title: 'Individual Padding Properties',
                definitions: [
                    "Individual padding properties (padding-top, padding-right, padding-bottom, padding-left) set the padding on a specific side of an element.",
                    "Each property accepts a single non-negative length or percentage value, and they are part of the CSS box model.",
                    "These are like separate dials for each side of an element's inner spacing, letting you set different padding on each side."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Syntax for each property',
                                    code: `padding-top: <value>;
padding-right: <value>;
padding-bottom: <value>;
padding-left: <value>;`,
                                    explanations: [
                                        "<value> can be a non-negative length (px, em, rem) or a percentage.",
                                        "Negative values and 'auto' are not allowed.",
                                        "Initial value is 0."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Setting different paddings per side',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="box">Asymmetric Padding</div>`,
                                        explanation: 'Div with class box.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.box {
    width: 200px;
    background-color: lightgoldenrodyellow;
    padding-top: 10px;
    padding-right: 20px;
    padding-bottom: 30px;
    padding-left: 40px;
}`,
                                        explanation: 'Sets different padding on each side: top 10px, right 20px, bottom 30px, left 40px.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="width:200px;background-color:lightgoldenrodyellow;padding-top:10px;padding-right:20px;padding-bottom:30px;padding-left:40px;">Asymmetric Padding</div>`,
                                    explanations: [
                                        "The content inside the div is pushed differently from each side, creating asymmetric internal spacing.",
                                        "The background fills all padding areas equally."
                                    ]
                                }
                            },
                            {
                                description: 'Using padding-left to create space for an icon',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<button class="icon-button">🔍 Search</button>`,
                                        explanation: 'Button with an icon (emoji) and text.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.icon-button {
    padding: 10px 15px;
    padding-left: 40px; /* extra left padding for icon */
    background-color: #e0e0e0;
    border: 1px solid #ccc;
    border-radius: 4px;
}`,
                                        explanation: 'The button has uniform padding then overridden left padding to 40px, creating space for the icon to sit without overlapping text.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<button style="padding:10px 15px; padding-left:40px; background-color:#e0e0e0; border:1px solid #ccc; border-radius:4px;">🔍 Search</button>`,
                                    explanations: [
                                        "The icon (🔍) is positioned at the left edge of the content area, but the text 'Search' is pushed 40px from the left, so the icon does not overlap the text.",
                                        "The rest of the padding (top, right, bottom) remains as 10px/15px from the shorthand."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Adjusting spacing between an element's border and its content when the content is not symmetric (e.g., list items with bullet icons).",
                            "Creating a text input with extra left padding for an embedded icon or placeholder.",
                            "Fine-tuning the padding of a button to accommodate an icon and text without overlap."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Using negative value',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.element {
    padding-top: -10px;
}`,
                                        explanation: 'Negative padding is invalid and will be ignored. The computed value remains 0 or previous value.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.element {
    padding-top: 10px;
}`,
                                        explanation: 'Use a non-negative length.'
                                    }
                                ]
                            },
                            {
                                description: 'Order conflict with shorthand',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.element {
    padding-left: 20px;
    padding: 10px; /* shorthand later overrides padding-left */
}`,
                                        explanation: 'The shorthand resets padding-left to 10px, overriding the earlier 20px. This may not be intended.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.element {
    padding: 10px;
    padding-left: 20px; /* individual after shorthand */
}`,
                                        explanation: 'Place individual property after shorthand to override only the left side.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: padding-top - https://developer.mozilla.org/en-US/docs/Web/CSS/padding-top",
                            "MDN: padding-right - https://developer.mozilla.org/en-US/docs/Web/CSS/padding-right",
                            "MDN: padding-bottom - https://developer.mozilla.org/en-US/docs/Web/CSS/padding-bottom",
                            "MDN: padding-left - https://developer.mozilla.org/en-US/docs/Web/CSS/padding-left"
                        ]
                    }
                ]
            },

            // Core Concept 3: Percentage Padding
            {
                title: 'Percentage Padding',
                definitions: [
                    "Percentage padding is a padding value specified as a percentage relative to the width of the containing block, regardless of the side (top, right, bottom, left) it is applied to.",
                    "For all four padding properties, a percentage value computes to a length equal to the percentage of the containing block's width. This includes vertical padding.",
                    "When you set padding as a percentage like padding: 10%, the actual pixel value depends on the width of the element's parent container, not its height."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Percentage padding syntax',
                                    code: `.element {
    padding: 10%; /* all sides 10% of container width */
}`,
                                    explanations: [
                                        "10% of parent's width is used as padding on all sides.",
                                        "For example, if parent width is 500px, padding = 50px on each side."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Responsive padding scaling',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="container">
    <div class="box">Responsive Padding</div>
</div>`,
                                        explanation: 'Container with child box.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.container {
    width: 80%;
    max-width: 800px;
    background-color: #eee;
}
.box {
    padding: 5%;
    background-color: lightblue;
}`,
                                        explanation: 'Box has 5% padding relative to container width. As container resizes, padding scales.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="width:80%;max-width:800px;background-color:#eee;"><div style="padding:5%;background-color:lightblue;">Responsive Padding</div></div>`,
                                    explanations: [
                                        "The padding inside the box changes when the container width changes because 5% of container width is recalculated.",
                                        "Creates fluid internal spacing."
                                    ]
                                }
                            },
                            {
                                description: 'Using percentage padding for aspect-ratio (legacy)',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="aspect-ratio-box">
    <div class="content">16:9</div>
</div>`,
                                        explanation: 'A box that maintains a 16:9 aspect ratio using padding-top: 56.25%.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.aspect-ratio-box {
    width: 100%;
    background-color: lightgray;
    position: relative;
}
.aspect-ratio-box::before {
    content: "";
    display: block;
    padding-top: 56.25%; /* 9/16 = 0.5625 */
}
.content {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: lightcoral;
}`,
                                        explanation: 'The pseudo-element creates height based on width percentage (56.25% of width) to maintain 16:9 ratio. Content is absolutely positioned to fill the box.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="width:100%;background-color:lightgray;position:relative;"><div style="position:absolute;top:0;left:0;width:100%;height:100%;background-color:lightcoral;">16:9</div></div>`,
                                    explanations: [
                                        "The parent's height is determined by the pseudo-element's padding-top, which is 56.25% of the parent's width.",
                                        "This creates a responsive container that always maintains a 16:9 aspect ratio.",
                                        "Note: This is a legacy technique; modern CSS uses aspect-ratio: 16/9."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Creating responsive card padding that scales with viewport width.",
                            "Implementing aspect-ratio boxes for videos or images (legacy).",
                            "Scaling padding proportionally in a fluid grid layout."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Assuming vertical percentage padding is relative to height',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.element {
    padding-top: 20%;
}`,
                                        explanation: 'Developer expects padding-top to be 20% of parent height, but it is 20% of parent width. May cause unexpected spacing.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.element {
    padding-top: 10vh; /* if relative to viewport height needed */
}`,
                                        explanation: 'Use viewport-relative units (vh) if you want height-based spacing.'
                                    }
                                ]
                            },
                            {
                                description: 'Container width not defined causing erratic percentages',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.container {
    /* no width set */
}
.child {
    padding: 5%;
}`,
                                        explanation: 'Container width may be auto, causing percentage to be relative to something unpredictable, possibly resulting in 0 padding or unexpected scaling.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.container {
    width: 100%; /* or specific width */
}
.child {
    padding: 5%;
}`,
                                        explanation: 'Set a definite width on container so percentage padding resolves consistently.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: padding - https://developer.mozilla.org/en-US/docs/Web/CSS/padding#percentage",
                            "W3C CSS Values and Units: Percentages - https://www.w3.org/TR/css-values-3/#percentages",
                            "CSS-Tricks: Percentage Padding - https://css-tricks.com/percentage-padding-margin/"
                        ]
                    }
                ]
            },

            // Core Concept 4: Box-Sizing and Padding
            {
                title: 'Box-Sizing and Padding',
                definitions: [
                    "Box-sizing is a CSS property that determines whether the padding and border are included in an element's specified width and height (border-box) or added to it (content-box).",
                    "With box-sizing: content-box (default), the width and height properties set the size of the content area only; padding and border are added outside, increasing the total rendered size. With box-sizing: border-box, width and height include content, padding, and border, so the total size remains fixed.",
                    "Box-sizing changes how padding affects the element's size. By default, padding makes the element bigger, but with border-box, padding is included in the width/height, so the element stays the same size."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Setting box-sizing',
                                    code: `/* content-box (default) */
.box {
    box-sizing: content-box;
    width: 200px;
    padding: 20px;
    /* total width = 200 + 40 = 240px */
}

/* border-box */
.box {
    box-sizing: border-box;
    width: 200px;
    padding: 20px;
    /* total width = 200px, content width = 200 - 40 = 160px */
}`,
                                    explanations: [
                                        "With content-box, padding adds to the element's width.",
                                        "With border-box, padding is included in the width, so content area shrinks."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Default content-box behavior',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="box">Content-Box</div>`,
                                        explanation: 'A div with class box.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.box {
    width: 200px;
    padding: 30px;
    background-color: lightblue;
    box-sizing: content-box; /* default */
}`,
                                        explanation: 'Width is 200px for content, padding adds 60px total, so element becomes 260px wide.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="width:200px;padding:30px;background-color:lightblue;box-sizing:content-box;">Content-Box</div>`,
                                    explanations: [
                                        "The content area is 200px wide, but the total visible width (including padding) is 260px.",
                                        "This can cause layout shifts if the parent container expects a 200px element."
                                    ]
                                }
                            },
                            {
                                description: 'Using border-box for fixed size',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="box">Border-Box</div>`,
                                        explanation: 'A div with class box.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.box {
    width: 200px;
    padding: 30px;
    background-color: lightgreen;
    box-sizing: border-box;
}`,
                                        explanation: 'Total width remains 200px; content area shrinks to 140px (200 - 60px padding).'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="width:200px;padding:30px;background-color:lightgreen;box-sizing:border-box;">Border-Box</div>`,
                                    explanations: [
                                        "The element's total width stays 200px, so it fits exactly in a 200px container.",
                                        "The text has less horizontal space because padding consumes part of the width."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Using border-box globally to simplify responsive grid calculations.",
                            "Preventing buttons from becoming larger when padding is increased.",
                            "Ensuring cards maintain consistent outer dimensions regardless of internal padding."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Forgetting that default is content-box',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.button {
    width: 120px;
    padding: 10px 20px;
}`,
                                        explanation: 'Without border-box, the button will be wider than 120px (160px total), potentially breaking layout in a tight container.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.button {
    width: 120px;
    padding: 10px 20px;
    box-sizing: border-box;
}`,
                                        explanation: 'Add border-box to keep the button exactly 120px wide, including padding.'
                                    }
                                ]
                            },
                            {
                                description: 'Large padding causing zero content area in border-box',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.element {
    box-sizing: border-box;
    width: 100px;
    padding: 0 60px; /* total horizontal padding 120px > width */
}`,
                                        explanation: 'The content area becomes negative or zero, causing overflow or layout issues. Text may overflow the element.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.element {
    box-sizing: border-box;
    width: 200px;
    padding: 0 60px; /* content width = 200 - 120 = 80px */
}`,
                                        explanation: 'Ensure width is large enough to accommodate padding while leaving positive content area.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: box-sizing - https://developer.mozilla.org/en-US/docs/Web/CSS/box-sizing",
                            "W3C CSS Box Model: box-sizing - https://www.w3.org/TR/css-box-3/#box-sizing",
                            "CSS-Tricks: Box Sizing - https://css-tricks.com/box-sizing/"
                        ]
                    }
                ]
            },

            // Core Concept 5: Padding on Inline Elements
            {
                title: 'Padding on Inline Elements',
                definitions: [
                    "Padding on inline elements (like <span>, <a>, <em>) affects the horizontal spacing around the content, but vertical padding (top/bottom) may not increase the line box height and can cause overlap with adjacent lines.",
                    "In CSS, inline elements participate in inline formatting context. Horizontal padding works as expected, pushing adjacent inline content away. Vertical padding is applied but does not affect the line height; it may overlap with content in lines above or below.",
                    "When you add padding to an inline element like a span, the left and right padding will create space between the text and neighboring content, but top and bottom padding might cause the background to extend beyond the line, potentially overlapping other lines."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Padding on inline element',
                                    code: `span {
    padding: 5px 10px;
    background-color: lightyellow;
}`,
                                    explanations: [
                                        "Horizontal padding (10px) will create space between the span's text and adjacent content.",
                                        "Vertical padding (5px) may cause the background to extend above and below the text, potentially overlapping other lines."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Inline element with padding causing overlap',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<p>This is a paragraph with an <span class="highlight">inline highlighted text</span> that has padding.</p>`,
                                        explanation: 'Paragraph with inline span having padding and background.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.highlight {
    padding: 10px 5px;
    background-color: yellow;
}`,
                                        explanation: 'The span has top/bottom padding of 10px, which will extend the yellow background above and below the text, but the line height stays the same, causing overlap with lines above/below.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<p>This is a paragraph with an <span style="padding:10px 5px;background-color:yellow;">inline highlighted text</span> that has padding.</p>`,
                                    explanations: [
                                        "The yellow background extends 10px above and below the text, potentially covering parts of the previous and next lines.",
                                        "The line height is not increased, so the text lines remain at the same vertical positions, and the yellow background may overlap adjacent lines, making text less readable."
                                    ]
                                }
                            },
                            {
                                description: 'Changing to inline-block for proper vertical padding',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<p>This is a paragraph with an <span class="highlight">inline-block highlighted text</span> that has padding.</p>`,
                                        explanation: 'Paragraph with span but now using inline-block.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.highlight {
    display: inline-block;
    padding: 10px 5px;
    background-color: yellow;
}`,
                                        explanation: 'By setting display: inline-block, vertical padding now affects the element\'s box height, increasing the line height to accommodate it, preventing overlap.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<p>This is a paragraph with an <span style="display:inline-block;padding:10px 5px;background-color:yellow;">inline-block highlighted text</span> that has padding.</p>`,
                                    explanations: [
                                        "The span now behaves like an inline-level block, so its padding contributes to the line box height, increasing the space between lines.",
                                        "The yellow background no longer overlaps adjacent lines; it stays within the expanded line area."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Highlighting text with a background without breaking the line height (use small vertical padding or inline-block).",
                            "Creating clickable chips or tags with padding, often using inline-block.",
                            "Adjusting space around inline icons in a paragraph."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Expecting vertical padding to increase line height',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `span {
    padding: 10px 0;
}`,
                                        explanation: 'Developer expects the line height to increase, but vertical padding on inline element does not affect line height; background may overlap.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `span {
    display: inline-block;
    padding: 10px 0;
}`,
                                        explanation: 'Change display to inline-block to make vertical padding affect the line box.'
                                    }
                                ]
                            },
                            {
                                description: 'Using large vertical padding causing overlap',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `a {
    padding: 20px 5px;
    background: lightblue;
}`,
                                        explanation: 'Links may have large vertical padding, causing background to overlap adjacent lines and make text unreadable.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `a {
    padding: 2px 5px; /* small vertical padding */
    background: lightblue;
}`,
                                        explanation: 'Keep vertical padding small or use inline-block if larger padding is needed.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: Inline elements and padding - https://developer.mozilla.org/en-US/docs/Web/HTML/Inline_elements#padding",
                            "CSS Inline Layout Module Level 3 - https://www.w3.org/TR/css-inline-3/",
                            "CSS-Tricks: Inline vs Inline-Block - https://css-tricks.com/almanac/properties/d/display/"
                        ]
                    }
                ]
            },

            // Core Concept 6: Padding vs Margin
            {
                title: 'Padding vs Margin',
                definitions: [
                    "Padding and margin are both CSS spacing properties, but they occupy different areas of the box model: padding is inside the border, margin is outside the border.",
                    "Padding creates space between the content and the border, and is included in the element's background. Margin creates space outside the border, separating the element from other elements; it is transparent and not part of the element's background.",
                    "Think of padding as the space inside a picture frame (around the picture), and margin as the space between picture frames on a wall."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Demonstrating difference',
                                    code: `.box-padding {
    padding: 20px;
    background-color: lightblue;
    /* background extends 20px into padding */
}
.box-margin {
    margin: 20px;
    background-color: lightgreen;
    /* background only covers content, margin is transparent outside */
}`,
                                    explanations: [
                                        "Padding creates space inside the border; margin creates space outside.",
                                        "Background extends to the border, covering padding area."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Visual difference between padding and margin',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="container">
    <div class="with-padding">Padding Box</div>
    <div class="with-margin">Margin Box</div>
</div>`,
                                        explanation: 'Two boxes to compare.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.container {
    background: #f0f0f0;
    padding: 10px;
}
.with-padding {
    background-color: lightblue;
    padding: 20px;
}
.with-margin {
    background-color: lightgreen;
    margin: 20px;
}`,
                                        explanation: 'Padding box has blue background extending into padding. Margin box has green background only over content; 20px transparent margin outside creates separation from container edges.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="background:#f0f0f0;padding:10px;"><div style="background-color:lightblue;padding:20px;">Padding Box</div><div style="background-color:lightgreen;margin:20px;">Margin Box</div></div>`,
                                    explanations: [
                                        "The padding box's blue background covers the padding area, making the element appear larger.",
                                        "The margin box has green background only around the text; the margin is transparent, so the gray container background shows through, creating a gap around the green box."
                                    ]
                                }
                            },
                            {
                                description: 'Using auto margin for centering vs padding',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="centered">Centered with margin auto</div>`,
                                        explanation: 'A block to center.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.centered {
    width: 300px;
    margin: 0 auto; /* centers horizontally */
    padding: 20px;
    background-color: lightpink;
}`,
                                        explanation: 'Margin auto centers the block; padding adds internal spacing. Padding cannot center, but margin can.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="width:300px;margin:0 auto;padding:20px;background-color:lightpink;">Centered with margin auto</div>`,
                                    explanations: [
                                        "The block is centered because of margin auto; padding inside just adds space between text and border."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Using padding to create a colored background that extends beyond text, like a highlight.",
                            "Using margin to create space between cards, where background should not extend.",
                            "Centering a fixed-width element with margin: 0 auto, while using padding for internal content spacing."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Using margin to add background space',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.element {
    background-color: yellow;
    margin: 20px; /* trying to make yellow background larger */
}`,
                                        explanation: 'Margin is transparent; yellow background only covers content, not the margin. The element remains same visual size.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.element {
    background-color: yellow;
    padding: 20px; /* background extends into padding */
}`,
                                        explanation: 'Use padding to make the background area larger.'
                                    }
                                ]
                            },
                            {
                                description: 'Using padding to center element',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.element {
    width: 200px;
    padding: 0 auto; /* invalid, padding cannot be auto */
}`,
                                        explanation: 'Padding does not accept auto; this rule is invalid and will be ignored.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.element {
    width: 200px;
    margin: 0 auto;
}`,
                                        explanation: 'Use margin auto for centering.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: CSS Box Model - https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Box_Model",
                            "MDN: padding vs margin - https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/The_box_model#padding_and_margin",
                            "CSS-Tricks: The CSS Box Model - https://css-tricks.com/the-css-box-model/"
                        ]
                    }
                ]
            }
        ]
    }
]/*[
    {
        title: "What is CSS Padding?",
        definitions: [
            "Padding is the space inside an element, between its content and border.",
            "It increases the size of the element."
        ],
        example: {
            codeExamples: [
                {description: "HTML", code: `<p>My first paragraph that add padding</p>`},
                {description: "CSS",  code: padding,}
            ],
            outputExample: {outputHTML: <P1>{htmlTextInput}</P1>},
        }
    }, {
        title: "Padding Individual Properties",
        definition: "You can control each side individually using the following properties:",
        example: {
            codeExample: {description: "CSS", code: paddingSide,},
            outputExample: {outputHTML: <P2>{htmlTextInput}</P2>},
        },
        table: {
            caption: "Properties",
            th: ['Property', 'Description'],
            td: [
                ['padding-top', 'Sets the top padding'],
                ['padding-right', 'Sets the right padding'],
                ['padding-bottom', 'Sets the bottom padding'],
                ['padding-left', 'Sets the left padding']
            ]
        }
    }, {
        title: "Padding Shorthand Property",
        definition: "It allows you to specify values for multiple sides in a single declaration The order follows a clockwise pattern (Top, Right, Bottom, Left)",
        example: {
            codeExamples: [
                {
                    description: "HTML",
                    code: `<p id="p1">My first paragraph that add padding</p>
<p id="p2">My second paragraph that add padding</p>
<p id="p3">My third paragraph that add padding</p>
<p id="p4">My fourth paragraph that add padding</p>`
                },{description: "CSS",code: paddingShorthand,}
            ],
            outputExample: {outputHTML: <P3>{htmlTextInput2}</P3>},
        },
        table: {
            caption: "Properties",
            th: ['Number of Values', 'Description'],
            td: [
                ['1', 'Sets all sides'],
                ['2', <ul>
                    <li>First: <strong>Top and Bottom</strong></li>
                    <li>Second: <strong>Left and Right</strong></li>
                </ul>],
                ['3', <ul>
                    <li>First: <strong>Top</strong></li>
                    <li>Second: <strong>Left and Right</strong></li>
                    <li>Third: <strong>Bottom</strong></li>
                </ul>],
                ['4', <ul>
                    <li>First: <strong>Top</strong></li>
                    <li>Second: <strong>Right</strong></li>
                    <li>Third: <strong>Bottom</strong></li>
                    <li>Fourth: <strong>Left</strong></li>
                </ul>]
            ]
        }
    }
]*/