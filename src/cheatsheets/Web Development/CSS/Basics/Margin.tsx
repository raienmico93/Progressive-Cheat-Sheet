// import styled from "styled-components";
import { type Components } from "../../../../components/Documentation"
/*
const htmlTextInput: React.ReactElement = <p>My first paragraph that add margin</p>;

const padding: string = `p { \n    background-color: yellow;\n    margin: 10px; \n}`;
const P1 = styled.div`${padding}`;

const paddingSide: string = `p { 
    background-color: yellow;
    margin-top: 10px; 
    margin-right: 20px; 
    margin-bottom: 30px; 
    margin-left: 40px; 
}`;
const P2 = styled.div`${paddingSide}`;

const htmlTextInput2: React.ReactElement = (
    <>
        <p id="p1">My first paragraph that add margin</p>
        <p id="p2">My second paragraph that add margin</p>
        <p id="p3">My third paragraph that add margin</p>
        <p id="p4">My fourth paragraph that add margin</p>
    </>
);

const paddingShorthand: string = `#p1 {\n    background-color: yellow;\n    margin: 20px\n}\n
#p2 {\n    background-color: pink;\n    margin: 20px 10px\n}\n
#p3 {\n    background-color: lightgreen;\n    margin: 20px 10px 30px\n}\n
#p4 {\n    background-color: lightblue;\n    margin: 20px 10px 30px 40px\n}`;
const P3 = styled.div`${paddingShorthand}`;*/

export const CSSMargin: Components[] = [
    {
        title: "CSS Margin",
        definitions: [
            "CSS Margin is the space outside an element's border, separating it from neighboring elements or the viewport edge.",
            "In CSS box model, margin is the outermost layer that creates transparent space around an element's border. It does not affect the element's size or background; it only affects layout and positioning relative to other elements.",
            "Think of margin as the invisible cushion around an HTML element that pushes other elements away. It's like the gap between picture frames on a wall."
        ],
        lists: [
            {
                title: 'Margin Shorthand Property',
                definitions: [
                    "The 'margin' shorthand property sets all four sides of an element's margin in a single declaration.",
                    "Syntax: margin: <top> <right> <bottom> <left> | <top> <left&right> <bottom> | <top&bottom> <left&right> | <all>. The number of values determines which sides are affected.",
                    "Beginner explanation: Instead of writing margin-top, margin-right, margin-bottom, margin-left separately, you can set them all at once with one line."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            description: 'General syntax with 1 to 4 values',
                            codeExamples: [
                                {description: '1 value: all sides', code: `margin: 10px;`, explanation: 'For 1 value, all four margins are 10px.'},
                                {description: '2 values: vertical | horizontal', code: `margin: 10px 20px;`, explanation: 'For 2 values, top/bottom = 10px, left/right = 20px.'},
                                {description: '3 values: top | horizontal | bottom', code: `margin: 10px 20px 30px;`, explanation: 'For 3 values, top = 10px, left/right = 20px, bottom = 30px.'},
                                {description: '4 values: top | right | bottom | left', code: `margin: 10px 20px 30px 40px;`, explanation: 'For 4 values, each side individually set in clockwise order starting from top.'},
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Setting uniform margin',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="box">Uniform Margin</div>`,
                                        explanation: 'A div element with class "box".'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.box {
    width: 200px;
    background-color: lightblue;
    margin: 25px;
}`,
                                        explanation: 'Applies 25px margin on all sides, creating space around the box.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <div style={{width:"200px",backgroundColor:"lightblue",margin:"25px"}}>Uniform Margin</div>,
                                    explanations: ["The box is surrounded by 25px transparent space on every side, pushing other content away."]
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
    margin: 10px 30px;
}`,
                                        explanation: 'Top and bottom margins are 10px, left and right are 30px.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <div style={{width:"200px",backgroundColor:"lightgreen",margin:"10px 30px"}}>Vertical/Horizontal</div>,
                                    explanations: ["Vertical space (top and bottom) is 10px, horizontal space (left and right) is 30px."]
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
    margin: 5px 10px 15px 20px;
}`,
                                        explanation: 'Sets top=5px, right=10px, bottom=15px, left=20px.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <div style={{width:"200px",backgroundColor:"lightcoral",margin:"5px 10px 15px 20px"}}>Four Values</div>,
                                    explanations: ["The box has different margins on each side as specified."]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Setting consistent spacing around all card components in a grid.",
                            "Creating uniform gutters between list items using margin-bottom shorthand.",
                            "Centering a login form vertically and horizontally with margin: auto."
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
                                        code: `margin: 10px 20px 30px 40px 50px;`,
                                        explanation: 'Invalid because shorthand accepts at most four values.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `margin: 10px 20px 30px 40px;`,
                                        explanation: 'Removed the extra 50px.'
                                    }
                                ]
                            },
                            {
                                description: 'Mixing auto incorrectly (e.g., three values with auto in middle)',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `margin: 10px auto 20px;`,
                                        explanation: 'This is actually valid: top=10px, left/right=auto, bottom=20px. But some might misunderstand that auto for vertical margins doesn\'t center; it computes to 0 unless element is absolutely positioned or flex item.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `margin: 0 auto; /* horizontal centering */`,
                                        explanation: 'Use 0 auto for centering a block element with fixed width.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN Web Docs: margin shorthand - https://developer.mozilla.org/en-US/docs/Web/CSS/margin",
                            "W3C CSS Box Model Module Level 3 - https://www.w3.org/TR/css-box-3/#margins",
                            "CSS-Tricks: margin shorthand - https://css-tricks.com/almanac/properties/m/margin/"
                        ]
                    }
                ]
            },
            {
                title: 'Individual Margin Properties',
                definitions: [
                    "Individual margin properties (margin-top, margin-right, margin-bottom, margin-left) set the margin on a specific side of an element.",
                    "Each property accepts a single value: length, percentage, auto, or negative length. They are part of the CSS box model and can be set independently.",
                    "These are like separate dials for each side of an element, letting you set different spacing on each side."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Syntax for each property',
                                    code: `margin-top: <value>;
margin-right: <value>;
margin-bottom: <value>;
margin-left: <value>;`,
                                    explanations: [
                                        "<value> can be px, em, %, auto, etc.",
                                        "Negative values allowed.",
                                        "initial value is 0."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Setting different margins per side',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="box">Asymmetric Margins</div>`,
                                        explanation: 'Div with class box.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.box {
    width: 200px;
    background-color: lightgoldenrodyellow;
    margin-top: 10px;
    margin-right: 20px;
    margin-bottom: 30px;
    margin-left: 40px;
}`,
                                        explanation: 'Sets different margin on each side: top 10px, right 20px, bottom 30px, left 40px.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: <div style={{width:'200px',backgroundColor:'lightgoldenrodyellow',marginTop:'10px',marginRight:'20px',marginBottom:'30px',marginLeft:"40px"}}>Asymmetric Margins</div>,
                                    explanations: [
                                        "The element is pushed differently from each side, creating asymmetric spacing."
                                    ]
                                }
                            },
                            {
                                description: 'Using auto for horizontal centering',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="container"><div class="center">Centered</div></div>`,
                                        explanation: 'Container with a child div to center.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.container {
    width: 100%;
    background-color: #f0f0f0;
}
.center {
    width: 300px;
    margin-left: auto;
    margin-right: auto;
    background-color: lightblue;
}`,
                                        explanation: 'The child has fixed width and auto left/right margins, centering it horizontally within container.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="width:100%;background-color:#f0f0f0;"><div style="width:300px;margin-left:auto;margin-right:auto;background-color:lightblue;">Centered</div></div>`,
                                    explanations: [
                                        "Auto left and right margins distribute remaining space equally, centering the block."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Adjusting spacing between a heading and paragraph using margin-bottom.",
                            "Creating a sidebar with extra left margin to separate from main content.",
                            "Setting margin-top on a card to create separation from previous card."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Using auto for vertical margin expecting centering',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.element {
    margin-top: auto;
    margin-bottom: auto;
}`,
                                        explanation: 'In normal flow, vertical auto margins compute to 0; no centering occurs.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.element {
    margin-top: 20px;
    margin-bottom: 20px;
}`,
                                        explanation: 'Use specific lengths for vertical spacing, or use flexbox for vertical centering.'
                                    }
                                ]
                            },
                            {
                                description: 'Setting margin on inline element expecting vertical effect',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `span {
    margin-top: 20px;
}`,
                                        explanation: 'Inline elements ignore vertical margins (top/bottom) in normal flow.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `span {
    display: inline-block;
    margin-top: 20px;
}`,
                                        explanation: 'Change display to inline-block or block to allow vertical margins.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: margin-top - https://developer.mozilla.org/en-US/docs/Web/CSS/margin-top",
                            "MDN: margin-right - https://developer.mozilla.org/en-US/docs/Web/CSS/margin-right",
                            "MDN: margin-bottom - https://developer.mozilla.org/en-US/docs/Web/CSS/margin-bottom",
                            "MDN: margin-left - https://developer.mozilla.org/en-US/docs/Web/CSS/margin-left"
                        ]
                    }
                ]
            },
            {
                title: 'Auto Margins and Centering',
                definitions: [
                    "Auto margins automatically distribute remaining horizontal space equally between the left and right sides of a block-level element with a specified width, causing horizontal centering.",
                    "When both margin-left and margin-right are set to auto on a block element with a defined width, the browser calculates equal margins filling the available space in the containing block, centering the element.",
                    "Auto is a special value that tells the browser to automatically decide the margin size. If you set both left and right margins to auto on a fixed-width block, the element will be centered."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Horizontal centering',
                                    code: `.centered {
    width: 400px;
    margin-left: auto;
    margin-right: auto;
}`,
                                    explanations: [
                                        "Set a fixed width, then both left and right margins to auto.",
                                        "Shorthand: margin: 0 auto; is equivalent."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Centering a card horizontally',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="card">Centered Card</div>`,
                                        explanation: 'A div with class card.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.card {
    width: 300px;
    background-color: lightpink;
    margin: 0 auto;
}`,
                                        explanation: 'The card has fixed width 300px and margin 0 auto, centering it in its parent.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="width:300px;background-color:lightpink;margin:0 auto;">Centered Card</div>`,
                                    explanations: [
                                        "The card is centered horizontally; left and right spaces are equal.",
                                        "Top and bottom margins are 0."
                                    ]
                                }
                            },
                            {
                                description: 'Auto margins in flexbox to push item to right',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="flex-container"><div>Left</div><div class="push-right">Right</div></div>`,
                                        explanation: 'Flex container with two items.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.flex-container {
    display: flex;
    background-color: #eee;
}
.push-right {
    margin-left: auto;
    background-color: lightblue;
}`,
                                        explanation: 'The second item gets margin-left:auto, pushing it to the far right; remaining space is on left.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="display:flex;background-color:#eee;"><div>Left</div><div style="margin-left:auto;background-color:lightblue;">Right</div></div>`,
                                    explanations: [
                                        "Auto left margin on the second flex item absorbs all available space, pushing it to the right edge.",
                                        "First item stays at start."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Centering a website logo or navigation bar.",
                            "Aligning a modal dialog box in the center of the viewport (with fixed positioning and auto margins).",
                            "Pushing a login button to the right of a toolbar using flexbox auto margin."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'No width set',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.element {
    margin: 0 auto;
}`,
                                        explanation: 'Element width defaults to auto (stretches full width), so no extra space; centering ineffective.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.element {
    width: 50%;
    margin: 0 auto;
}`,
                                        explanation: 'Set a width smaller than container to create extra space for auto margins.'
                                    }
                                ]
                            },
                            {
                                description: 'Trying to center inline element',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `span {
    margin: 0 auto;
}`,
                                        explanation: 'Span is inline; auto margins do not work because inline elements don\'t have block-level width constraints.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `span {
    display: block;
    width: 200px;
    margin: 0 auto;
}`,
                                        explanation: 'Change display to block and set width to enable centering.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: margin - https://developer.mozilla.org/en-US/docs/Web/CSS/margin#auto",
                            "W3C CSS Box Model: auto margins - https://www.w3.org/TR/css-box-3/#auto-margins",
                            "CSS-Tricks: Centering with auto margins - https://css-tricks.com/centering-css-complete-guide/#horizontal-centering"
                        ]
                    }
                ]
            },
            {
                title: 'Margin Collapsing',
                definitions: [
                    "Margin collapsing occurs when the vertical margins of two adjacent block-level elements (or a parent and its first/last child) combine into a single margin equal to the larger of the two, rather than adding together.",
                    "In CSS, top and bottom margins of adjacent block boxes sometimes collapse into one margin. The resulting margin is the maximum of the two margins, and if both are negative, the most negative; if one is positive and one negative, the sum.",
                    "Margin collapsing is when two vertical spaces (margins) between elements or within a parent-child relationship merge into one, so the total gap is not the sum but the bigger one."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Demonstrating collapsing siblings',
                                    code: `.top {
    margin-bottom: 20px;
}
.bottom {
    margin-top: 30px;
}
/* The space between them will be 30px (not 50px) */`,
                                    explanations: [
                                        "Two adjacent block siblings with bottom and top margins.",
                                        "Margins collapse to the larger of the two."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Sibling margin collapsing',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="box1">Box 1</div>
<div class="box2">Box 2</div>`,
                                        explanation: 'Two sibling divs.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.box1 {
    margin-bottom: 20px;
    background-color: lightblue;
}
.box2 {
    margin-top: 30px;
    background-color: lightgreen;
}`,
                                        explanation: 'Box1 has bottom margin 20px, Box2 top margin 30px. They collapse to 30px.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="margin-bottom:20px;background-color:lightblue;">Box 1</div><div style="margin-top:30px;background-color:lightgreen;">Box 2</div>`,
                                    explanations: [
                                        "The visible gap between Box1 and Box2 is 30px, not 50px, because the margins collapsed.",
                                        "The larger of the two margins (30px) wins."
                                    ]
                                }
                            },
                            {
                                description: 'Parent-child collapsing',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="parent">
    <div class="child">Child</div>
</div>`,
                                        explanation: 'Parent div containing child div.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.parent {
    background-color: #f0f0f0;
    margin-top: 20px;
}
.child {
    margin-top: 40px;
    background-color: lightyellow;
}`,
                                        explanation: 'Parent has margin-top 20px, child has margin-top 40px. These collapse: child\'s margin "escapes" parent, and the larger (40px) applies above parent.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="background-color:#f0f0f0;margin-top:20px;"><div style="margin-top:40px;background-color:lightyellow;">Child</div></div>`,
                                    explanations: [
                                        "The top margin of the child collapses with the top margin of the parent, resulting in a 40px margin above the parent.",
                                        "Child's margin does not push it down inside parent; instead it moves the whole parent down."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Controlling vertical rhythm between paragraphs in an article.",
                            "Preventing unexpected spacing when a heading follows a paragraph.",
                            "Using flow-root to prevent parent-child collapsing when needed."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Assuming margins add up',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `/* Expecting 50px gap, but only 30px */
.element1 { margin-bottom: 20px; }
.element2 { margin-top: 30px; }`,
                                        explanation: 'Margins collapse to 30px; developer may think they add to 50px, leading to layout miscalculation.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `/* To get 50px gap, set only one margin to 50px */
.element1 { margin-bottom: 50px; }
.element2 { margin-top: 0; }`,
                                        explanation: 'Set the total desired space on one side to avoid collapsing ambiguity.'
                                    }
                                ]
                            },
                            {
                                description: 'Child margin escaping parent',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.parent {
    background: #eee;
}
.child {
    margin-top: 20px;
}`,
                                        explanation: 'Child\'s top margin collapses with parent, causing the entire parent to shift down, not just the child inside. Background of parent may not cover the moved area properly.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.parent {
    background: #eee;
    overflow: hidden; /* or display: flow-root; */
}
.child {
    margin-top: 20px;
}`,
                                        explanation: 'Adding overflow: hidden establishes a new block formatting context, preventing collapsing. Child margin stays inside parent.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: Mastering margin collapsing - https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Box_Model/Mastering_margin_collapsing",
                            "W3C CSS Box Model: Collapsing margins - https://www.w3.org/TR/css-box-3/#collapsing-margins",
                            "CSS-Tricks: What You Should Know About Collapsing Margins - https://css-tricks.com/what-you-should-know-about-collapsing-margins/"
                        ]
                    }
                ]
            },
            {
                title: 'Negative Margins',
                definitions: [
                    "Negative margins allow an element to be pulled in the opposite direction of normal flow, reducing the space between it and adjacent elements or even causing overlap.",
                    "A negative value for any margin property subtracts from the element's normal margin, effectively moving the element's border edge closer to (or past) the edge of its containing block or sibling.",
                    "Negative margins are like using a reverse force: instead of pushing away, they pull the element toward that side, potentially overlapping other content."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Using negative margins',
                                    code: `.overlap {
    margin-top: -20px;
    margin-left: -10px;
}`,
                                    explanations: [
                                        "Pulls the element up by 20px and left by 10px relative to its normal position.",
                                        "Can be used with any length unit or percentage (percentage relative to containing block width)."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Creating overlap effect',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="box1">Box 1</div>
<div class="box2">Box 2</div>`,
                                        explanation: 'Two divs stacked.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.box1 {
    height: 100px;
    background-color: lightblue;
}
.box2 {
    height: 100px;
    background-color: lightgreen;
    margin-top: -30px;
}`,
                                        explanation: 'Box2 has negative top margin, pulling it up to overlap Box1 by 30px.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="height:100px;background-color:lightblue;">Box 1</div><div style="height:100px;background-color:lightgreen;margin-top:-30px;">Box 2</div>`,
                                    explanations: [
                                        "Box2 moves up by 30px, overlapping the bottom of Box1.",
                                        "The total height occupied is reduced."
                                    ]
                                }
                            },
                            {
                                description: 'Expanding full-width element beyond container padding',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="container">
    <div class="full-width">Full width</div>
</div>`,
                                        explanation: 'Container with padding, child to break out.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.container {
    padding: 0 20px;
    background-color: #eee;
}
.full-width {
    margin-left: -20px;
    margin-right: -20px;
    background-color: lightcoral;
}`,
                                        explanation: 'Child uses negative margins equal to container padding to stretch full width of container (ignoring padding).'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="padding:0 20px;background-color:#eee;"><div style="margin-left:-20px;margin-right:-20px;background-color:lightcoral;">Full width</div></div>`,
                                    explanations: [
                                        "The child extends beyond the container's padding, touching its edges, effectively becoming full-bleed within the container."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Creating image overlays or badge positioning.",
                            "Bleeding a section across the viewport despite parent padding.",
                            "Adjusting spacing in navigation menus where items need slight overlap.",
                            "Fine-tuning alignment in CSS grid layouts."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Forgetting to account for overflow',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.parent {
    overflow: hidden;
    padding: 20px;
}
.child {
    margin-left: -40px;
}`,
                                        explanation: 'Negative margin pulls child left, but parent overflow:hidden clips it, possibly hiding content.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.parent {
    padding: 20px;
    /* no overflow hidden if child needs to extend */
}
.child {
    margin-left: -40px;
}`,
                                        explanation: 'Remove overflow hidden or adjust values to keep content visible.'
                                    }
                                ]
                            },
                            {
                                description: 'Using negative margin on inline element expecting vertical shift',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `span {
    margin-top: -10px;
}`,
                                        explanation: 'Inline element ignores vertical margins; negative margin-top has no effect.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `span {
    display: inline-block;
    margin-top: -10px;
}`,
                                        explanation: 'Change display to inline-block to apply vertical negative margin.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: margin - https://developer.mozilla.org/en-US/docs/Web/CSS/margin#negative",
                            "CSS-Tricks: Negative Margins - https://css-tricks.com/negative-margins/",
                            "W3C CSS Box Model: Negative margins - https://www.w3.org/TR/css-box-3/#margin-properties"
                        ]
                    }
                ]
            },
            {
                title: 'Percentage Margins',
                definitions: [
                    "Percentage margins are margin values specified as a percentage relative to the width of the containing block, regardless of the side (top, right, bottom, left) they are applied to.",
                    "For all four margin properties, a percentage value computes to a length equal to the percentage of the containing block's width. This applies to vertical margins as well, which is often surprising.",
                    "When you set margin as a percentage like margin: 10%, the actual pixel value depends on the width of the element's parent container, not its height."
                ],
                sublists: [
                    {
                        header: 'Syntax',
                        syntax: {
                            codeExamples: [
                                {
                                    description: 'Percentage margin syntax',
                                    code: `.element {
    margin: 10%; /* all sides 10% of container width */
}`,
                                    explanations: [
                                        "10% of parent's width is used as margin on all sides.",
                                        "For example, if parent width is 500px, margin = 50px on each side."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: 'Examples',
                        examples: [
                            {
                                description: 'Responsive margin scaling',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="container">
    <div class="box">Responsive Margin</div>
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
    margin: 5%;
    background-color: lightblue;
}`,
                                        explanation: 'Box has 5% margin relative to container width. As container resizes, margin scales.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="width:80%;max-width:800px;background-color:#eee;"><div style="margin:5%;background-color:lightblue;">Responsive Margin</div></div>`,
                                    explanations: [
                                        "The margin size changes when the container width changes because 5% of container width is recalculated.",
                                        "Creates fluid spacing."
                                    ]
                                }
                            },
                            {
                                description: 'Surprising vertical percentage margin',
                                codeExamples: [
                                    {
                                        description: 'HTML',
                                        code: `<div class="container">
    <div class="box">Vertical % Margin</div>
</div>`,
                                        explanation: 'Container with child.'
                                    },
                                    {
                                        description: 'CSS',
                                        code: `.container {
    width: 400px;
    background-color: #eee;
}
.box {
    margin-top: 20%;
    background-color: lightgreen;
}`,
                                        explanation: 'Margin-top: 20% = 20% of container width (400px) = 80px, not 20% of height.'
                                    }
                                ],
                                outputExample: {
                                    outputHTML: `<div style="width:400px;background-color:#eee;"><div style="margin-top:20%;background-color:lightgreen;">Vertical % Margin</div></div>`,
                                    explanations: [
                                        "Even though it's margin-top, the percentage is based on the container's width (400px), so 20% gives 80px top margin.",
                                        "Container height is not considered."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: 'Real-World Cases',
                        definitions: [
                            "Creating fluid card spacing in a responsive grid.",
                            "Scaling margins proportionally in a layout that uses width-based design.",
                            "Avoiding breakpoint-specific pixel margins by using percentages."
                        ]
                    },
                    {
                        header: 'Common Errors',
                        examples: [
                            {
                                description: 'Assuming vertical percentage is relative to height',
                                codeExamples: [
                                    {
                                        description: 'Incorrect',
                                        code: `.element {
    margin-top: 20%;
}`,
                                        explanation: 'Developer expects margin-top to be 20% of parent height, but it is 20% of parent width. May cause unexpected spacing.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.element {
    margin-top: 10vh; /* if relative to viewport height needed */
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
    margin: 5%;
}`,
                                        explanation: 'Container width may be auto, causing percentage to be relative to something unpredictable, possibly resulting in 0 margin or unexpected scaling.'
                                    },
                                    {
                                        description: 'Correct',
                                        code: `.container {
    width: 100%; /* or specific width */
}
.child {
    margin: 5%;
}`,
                                        explanation: 'Set a definite width on container so percentage margin resolves consistently.'
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: 'References',
                        references: [
                            "MDN: margin - https://developer.mozilla.org/en-US/docs/Web/CSS/margin#percentage",
                            "W3C CSS Values and Units: Percentages - https://www.w3.org/TR/css-values-3/#percentages",
                            "CSS-Tricks: Percentage Margins - https://css-tricks.com/percentage-margins-padding/"
                        ]
                    }
                ]
            }
        ]
    }
]/*[
    {
        title: "What is CSS Margin?",
        definitions: [
            "Margin is the space outside an element, between it and other elements.",
            "It creates separation between elements."
        ],
        example: {
            codeExamples: [
                {description: "HTML", code: `<p>My first paragraph that add padding</p>`},
                {description: "CSS",   code: padding,}
            ],
            outputExample: {outputHTML: <P1>{htmlTextInput}</P1>},
        }
    }, {
        title: "Margin Individual Properties",
        definition: "You can control each side individually using the following properties:",
        example: {
            codeExample: {description: "CSS", code: paddingSide,},
            outputExample: {outputHTML: <P2>{htmlTextInput}</P2>},
        },
        table: {
            caption: "Properties",
            th: ['Property', 'Description'],
            td: [
                ['margin-top', 'Sets the top padding'],
                ['margin-right', 'Sets the right padding'],
                ['margin-bottom', 'Sets the bottom padding'],
                ['margin-left', 'Sets the left padding']
            ]
        }
    }, {
        title: "Margin Shorthand Property",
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